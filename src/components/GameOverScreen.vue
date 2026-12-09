<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { state, scores, leader, newGame, go, cardById } from '../game/store'
import { sfx } from '../game/sound'
import Confetti from './Confetti.vue'
import ScoreBar from './ScoreBar.vue'

const winner = computed(() => (leader.value == null ? null : state.teams[leader.value]))

const stats = computed(() =>
  state.teams.map((_, i) => {
    const plays = state.history.filter((p) => p.team === i)
    return {
      threes: plays.filter((p) => p.outcome === 'three').length,
      bonks: plays.filter((p) => p.outcome === 'bonk').length,
      cards: plays.length,
    }
  }),
)

const bonkedWords = computed(() =>
  state.history
    .filter((p) => p.outcome === 'bonk')
    .slice(-6)
    .map((p) => cardById(p.cardId)?.one)
    .filter(Boolean),
)

onMounted(() => sfx.fanfare())
</script>

<template>
  <section class="flex flex-1 flex-col gap-5 pb-4">
    <Confetti />
    <div class="animate-pop relative z-30 flex flex-col items-center gap-2 text-center">
      <template v-if="winner">
        <span class="animate-wobble text-8xl">{{ winner.emoji }}</span>
        <p class="font-semibold tracking-wide uppercase">Winner</p>
        <h2 class="font-display text-5xl leading-tight text-pink-deep [-webkit-text-stroke:2px_var(--color-ink)]">
          {{ winner.name }}
        </h2>
      </template>
      <template v-else>
        <h2 class="font-display text-5xl">Tie game</h2>
        <p class="text-lg">{{ scores[0] }} points each</p>
      </template>
    </div>

    <ScoreBar :highlight="leader ?? undefined" />

    <div class="sticker grid grid-cols-3 gap-2 rounded-3xl bg-white p-4 text-center">
      <div />
      <p class="truncate text-sm font-bold">{{ state.teams[0].emoji }} {{ state.teams[0].name }}</p>
      <p class="truncate text-sm font-bold">{{ state.teams[1].emoji }} {{ state.teams[1].name }}</p>
      <p class="text-left text-sm font-semibold">Cards</p>
      <p class="text-xl font-bold">{{ stats[0].cards }}</p>
      <p class="text-xl font-bold">{{ stats[1].cards }}</p>
      <p class="text-left text-sm font-semibold">3-pointers</p>
      <p class="text-xl font-bold">{{ stats[0].threes }}</p>
      <p class="text-xl font-bold">{{ stats[1].threes }}</p>
      <p class="text-left text-sm font-semibold">Got bonked</p>
      <p class="text-xl font-bold">{{ stats[0].bonks }}</p>
      <p class="text-xl font-bold">{{ stats[1].bonks }}</p>
    </div>

    <p v-if="bonkedWords.length" class="text-center text-sm">
      Bonked: <b>{{ bonkedWords.join(', ') }}</b>
    </p>

    <div class="relative z-30 mt-auto flex flex-col gap-3">
      <button class="btn bg-pink py-4 font-display text-2xl" @click="newGame">Play again</button>
      <button class="btn bg-white py-3" @click="go('setup')">Edit teams</button>
    </div>
  </section>
</template>
