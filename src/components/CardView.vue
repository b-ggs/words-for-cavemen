<script setup lang="ts">
import type { Card } from '../data/cards'

defineProps<{
  card: Card
  /** 'one' = going for the 1-point word; 'three' = 1-point word done, going for 3. */
  stage?: 'one' | 'three'
  small?: boolean
}>()
</script>

<template>
  <div
    class="sticker relative overflow-hidden rounded-[2rem] bg-white"
    :class="small ? 'text-base' : 'text-lg'"
  >
    <!-- 1-point half -->
    <div
      class="relative flex items-center gap-3 border-b-3 border-dashed border-ink bg-butter transition-all"
      :class="[small ? 'p-3' : 'p-5', stage === 'three' ? 'opacity-60' : '']"
    >
      <span class="sticker-sm grid size-10 shrink-0 place-items-center rounded-full bg-white font-display text-xl">1</span>
      <span
        class="font-display leading-tight break-words"
        :class="[small ? 'text-2xl' : 'text-4xl sm:text-5xl', stage === 'three' ? 'line-through decoration-4' : '']"
        >{{ card.one }}</span
      >
      <span
        v-if="stage === 'three'"
        class="animate-pop absolute top-2 right-3 rotate-12 rounded-xl border-3 border-mint-deep bg-white px-2 py-0.5 font-display text-mint-deep"
        >GOT IT!</span
      >
    </div>
    <!-- 3-point half -->
    <div
      class="flex items-center gap-3 bg-lilac transition-all"
      :class="[small ? 'p-3' : 'p-5', stage === 'three' ? 'bg-pink' : '']"
    >
      <span
        class="sticker-sm grid size-10 shrink-0 place-items-center rounded-full bg-white font-display text-xl"
        :class="stage === 'three' ? 'animate-throb' : ''"
        >3</span
      >
      <span class="font-display leading-tight break-words" :class="small ? 'text-xl' : 'text-3xl sm:text-4xl'">{{ card.three }}</span>
    </div>
  </div>
</template>
