<script setup lang="ts">
import { state, scores } from '../game/store'

defineProps<{ highlight?: number }>()
const tints = ['bg-pink', 'bg-mint']
</script>

<template>
  <div class="grid grid-cols-2 gap-3">
    <div
      v-for="(team, i) in state.teams"
      :key="i"
      class="sticker-sm flex items-center gap-2 rounded-2xl px-3 py-2 transition-transform"
      :class="[tints[i], highlight === i ? '-rotate-1 scale-[1.03]' : highlight != null ? 'opacity-70' : '']"
    >
      <span class="text-2xl">{{ team.emoji }}</span>
      <span class="min-w-0 flex-1 truncate text-sm font-bold">{{ team.name }}</span>
      <span class="text-2xl font-bold tabular-nums">{{ scores[i] }}</span>
    </div>
  </div>
</template>
