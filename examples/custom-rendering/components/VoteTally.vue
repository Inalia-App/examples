<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  choices: { label: string, count: number, color: string }[]
  snapshot: boolean
}>()

const total = computed(() => props.choices.reduce((sum, choice) => sum + choice.count, 0))
</script>

<template>
  <section aria-live="polite">
    <p>{{ snapshot ? 'Snapshot' : 'Live' }} · {{ total }} {{ total === 1 ? 'vote' : 'votes' }}</p>
    <p v-if="!total">
      No votes yet.
    </p>
    <ul v-else class="list-none space-y-4">
      <li v-for="choice in choices" :key="choice.label" class="flex items-center gap-4">
        <span class="w-32">{{ choice.label }}</span>
        <progress
          class="flex-1"
          :aria-label="choice.label"
          :style="{ accentColor: choice.color }"
          :value="choice.count"
          :max="total"
        />
        <span class="w-36 text-right tabular-nums">{{ choice.count }} ({{ Math.round(choice.count / total * 100) }}%)</span>
      </li>
    </ul>
  </section>
</template>
