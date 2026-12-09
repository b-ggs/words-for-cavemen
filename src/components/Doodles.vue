<script setup lang="ts">
// Floating background doodles. Purely decorative.
const items = [
  { e: '🦴', x: 6, y: 12, s: 2.2, d: 0 },
  { e: '🪨', x: 86, y: 8, s: 2.6, d: -2 },
  { e: '🔥', x: 92, y: 55, s: 2, d: -4 },
  { e: '🦣', x: 4, y: 70, s: 2.8, d: -1 },
  { e: '🌋', x: 78, y: 88, s: 2.4, d: -3 },
  { e: '🍖', x: 14, y: 40, s: 1.8, d: -5 },
  { e: '🦖', x: 50, y: 94, s: 2, d: -2.5 },
]
</script>

<template>
  <div class="pointer-events-none fixed inset-0 -z-0 overflow-hidden opacity-25" aria-hidden="true">
    <span
      v-for="(it, i) in items"
      :key="i"
      class="animate-float absolute select-none"
      :style="{ left: it.x + '%', top: it.y + '%', fontSize: it.s + 'rem', animationDelay: it.d + 's' }"
      >{{ it.e }}</span
    >
  </div>
</template>
