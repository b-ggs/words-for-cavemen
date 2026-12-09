<script setup lang="ts">
defineProps<{ size?: 'lg' | 'sm' }>()
const word1 = 'Words'.split('')
const colors = ['bg-pink', 'bg-butter', 'bg-mint', 'bg-sky', 'bg-lilac', 'bg-peach']
</script>

<template>
  <h1 class="font-display text-center leading-none" :class="size === 'sm' ? 'text-4xl' : 'text-6xl sm:text-7xl'">
    <span class="inline-flex gap-1">
      <span
        v-for="(ch, i) in word1"
        :key="i"
        class="sticker-sm animate-wobble inline-block rounded-2xl px-2 pt-2 pb-1"
        :class="colors[i % colors.length]"
        :style="{ animationDelay: `${i * -0.3}s` }"
        >{{ ch }}</span
      >
    </span>
    <span class="mt-3 block text-[0.55em] tracking-wide">for</span>
    <span class="mt-1 block text-pink-deep [text-shadow:3px_3px_0_var(--color-ink)] [-webkit-text-stroke:2px_var(--color-ink)]">
      Cavemen
    </span>
  </h1>
</template>
