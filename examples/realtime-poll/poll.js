import process from 'node:process'
import { parseArgs } from 'node:util'

const { values: { local, question, talk, action } } = parseArgs({
  options: {
    local: { type: 'boolean' },
    question: { type: 'string' },
    talk: { type: 'string' },
    action: { type: 'string' },
  },
})

function print(line) {
  process.stdout.write(`${line}\n`)
}

const token = process.env.INALIA_API_TOKEN
const api = new URL(local
  ? 'http://localhost:8000'
  : process.env.INALIA_API_URL || 'https://api.inalia.app')
const command = `pnpm --filter realtime-poll start${local ? ' --local' : ''}`

async function request(path, body) {
  const url = new URL(path, api)
  if (url.origin !== api.origin)
    throw new Error('Refusing to send the API token to another origin.')
  const response = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    redirect: 'error',
    signal: AbortSignal.timeout(15000),
  })

  if (!response.ok) {
    const result = await response.json().catch(() => null)
    const retry = response.headers.get('retry-after')
    const hint = retry
      ? ` Retry in ${retry}s.`
      : ''
    throw new Error(`${path}: ${response.status} ${result?.error?.message ?? response.statusText}${hint}`)
  }
  return response.json()
}

async function changeStatus(id, action) {
  const { data } = await request(`/v1/talks/${id}/${action}`, {})
  print(`Talk ${id}: ${data.status}`)
}

async function createPoll() {
  const now = new Date().toISOString()
  const { data: created } = await request('/v1/talks', {
    title: `Realtime workshop · ${now.slice(0, 16)} UTC`,
    description: 'Choose the first topic for our accessibility workshop.',
    scheduled_at: now,
    color: '#7F0BEB',
  })
  print(`Created "${created.title}" (talk ${created.id})`)

  const { data: poll } = await request(`/v1/talks/${created.id}/questions`, {
    question: 'Which topic should we cover first?',
    type: 'single_select',
    options: {
      label: 'Choose a topic',
      placeholder: 'Select one',
      selection_type: 'radio',
      chart_type: 'bar',
      choices: [
        { text: 'Keyboard navigation', value: 'keyboard' },
        { text: 'Color contrast', value: 'contrast' },
      ],
    },
  })
  return poll
}

function watch(poll, realtime) {
  if (poll.type !== 'single_select')
    throw new Error('Choose a single-choice question.')

  print(`Watch only: ${command} --question ${poll.id}`)
  if (!question)
    print(`Finish manually: ${command} --talk ${poll.talk_id} --action finish`)
  const seen = new Set()
  let other = 0
  const totals = new Map(poll.options.choices.map(({ value }) => [value, 0]))
  function count({ id, value }) {
    if (seen.has(id))
      return false
    seen.add(id)
    if (totals.has(value))
      totals.set(value, totals.get(value) + 1)
    else
      other++
    return true
  }
  function display() {
    const results = poll.options.choices.map(({ text, value }) => `${text}: ${totals.get(value)}`)
    if (other)
      results.push(`Other: ${other}`)
    print(`Votes: ${seen.size} | ${results.join(' | ')}`)
  }

  const socket = new WebSocket(realtime.url)
  let channel
  let renewal
  let starting
  let ready = false
  let stopped = false
  const handshake = setTimeout(() => stop(new Error('Subscription timed out.')), 30000)

  async function stop(error) {
    if (stopped)
      return
    stopped = true
    clearTimeout(handshake)
    clearTimeout(renewal)
    socket.close()
    if (!error && starting) {
      try {
        await starting
        await changeStatus(poll.talk_id, 'finish')
      }
      catch (failure) {
        error = failure
      }
    }
    if (error) {
      console.error(error.message)
      process.exitCode = 1
    }
  }

  async function authorize(socketId) {
    const grant = await request(realtime.auth_endpoint, { socket_id: socketId, question_id: poll.id })
    if (stopped)
      return
    if (!channel) {
      channel = grant.channel
      socket.send(JSON.stringify({
        event: 'pusher:subscribe',
        data: { channel, auth: grant.auth },
      }))
    }
    const renewAfter = grant.expires_in * 0.8
    renewal = setTimeout(() => authorize(socketId).catch(stop), renewAfter * 1000)
  }

  async function receive(message) {
    const { event, data, channel: source } = JSON.parse(message.data)
    const payload = typeof data === 'string'
      ? JSON.parse(data)
      : data
    if (event === 'pusher:connection_established')
      return authorize(payload.socket_id)
    if (event === 'pusher:ping')
      return socket.send(JSON.stringify({ event: 'pusher:pong', data: {} }))
    if (event === 'pusher:error' || event === 'pusher:subscription_error')
      throw new Error(payload.message ?? payload.error ?? event)
    if (!channel || source !== channel)
      return

    if (event === 'answer.created' && payload.question_id === poll.id) {
      const added = count(payload)
      if (ready && added)
        display()
    }

    if (event === 'pusher_internal:subscription_succeeded') {
      clearTimeout(handshake)
      let cursor
      do {
        const query = cursor
          ? `?cursor=${encodeURIComponent(cursor)}`
          : ''
        const page = await request(`/v1/questions/${poll.id}/results${query}`)
        if (stopped)
          return
        page.data.forEach(count)
        cursor = page.meta.next_cursor
      } while (cursor)
      if (!question) {
        starting = changeStatus(poll.talk_id, 'run')
        await starting
        if (stopped)
          return
      }
      ready = true
      print(`Vote: ${poll.answer_url}`)
      const exit = question ? 'stop watching' : 'finish the talk'
      print(`Live: ${poll.question} (Ctrl+C to ${exit})`)
      display()
    }
  }

  socket.onmessage = message => receive(message).catch(stop)
  socket.onerror = () => stop(new Error('Cannot connect to the WebSocket returned by /v1/realtime.'))
  socket.onclose = () => stop(new Error('Disconnected. Use the watch-only command above to catch up.'))
  process.once('SIGINT', () => stop())
}

async function main() {
  if (!token)
    throw new Error('Set INALIA_API_TOKEN to a Public API token.')
  if (talk !== undefined || action !== undefined) {
    if (question !== undefined || !/^[1-9]\d{0,17}$/.test(talk) || !['run', 'disable', 'finish'].includes(action))
      throw new Error('Use --talk ID --action run|disable|finish without --question.')
    return changeStatus(talk, action)
  }
  if (question !== undefined && !/^[1-9]\d{0,17}$/.test(question))
    throw new Error('--question needs a question ID.')

  const { data: realtime } = await request('/v1/realtime')
  if (realtime.protocol !== 'pusher' || !realtime.auth_endpoint?.startsWith('/') || new URL(realtime.auth_endpoint, api).origin !== api.origin)
    throw new Error('Unsupported realtime configuration.')
  const socketUrl = new URL(realtime.url)
  if (socketUrl.protocol !== 'wss:' && !(socketUrl.protocol === 'ws:' && api.protocol === 'http:'))
    throw new Error('Invalid or insecure WebSocket URL.')

  const poll = question
    ? (await request(`/v1/questions/${question}`)).data
    : await createPoll()
  watch(poll, realtime)
}

main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
