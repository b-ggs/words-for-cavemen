<script setup lang="ts">
const colors = ['#ffb8d9', '#fff1a8', '#b5f0d3', '#b8e0ff', '#d9c8ff', '#ffd3b0', '#ff8a80']
const pieces = Array.from({ length: 70 }, (_, i) => ({
  left: Math.random() * 100,
  delay: Math.random() * 3,
  dur: 2.8 + Math.random() * 2.5,
  size: 8 + Math.random() * 10,
  color: colors[i % colors.length],
  round: Math.random() > 0.5,
  spin: Math.random() > 0.5 ? 1 : -1,
}))
</script>

<template>
  <div class="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
    <span
      v-for="(p, i) in pieces"
      :key="i"
      class="confetti absolute -top-6 border-2 border-ink"
      :style="{
        left: p.left + '%',
        width: p.size + 'px',
        height: p.size * (p.round ? 1 : 0.5) + 'px',
        background: p.color,
        borderRadius: p.round ? '999px' : '3px',
        animationDelay: p.delay + 's',
        animationDuration: p.dur + 's',
        '--spin': p.spin,
      }"
    />
  </div>
</template>

<style scoped>
.confetti {
  animation-name: fall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
@keyframes fall {
  to {
    transform: translateY(110vh) rotate(calc(var(--spin) * 720deg));
  }
}
</style>
