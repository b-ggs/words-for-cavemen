<script setup lang="ts">
import { computed } from 'vue'
import { state, cardById, cycleOutcome, confirmTurn, scoreOf, isLastTurn, type Outcome } from '../game/store'
import ScoreBar from './ScoreBar.vue'

const LABELS: Record<Outcome, { text: string; cls: string }> = {
  one: { text: '+1', cls: 'bg-mint' },
  three: { text: '+3', cls: 'bg-lilac' },
  bonk: { text: 'Bonk −1', cls: 'bg-coral' },
  skip: { text: 'Skip −1', cls: 'bg-sky' },
  none: { text: 'No score', cls: 'bg-cream' },
}

const turnScore = computed(() => scoreOf(state.turnPlays, state.currentTeam))
const fmt = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0')
</script>

<template>
  <section class="flex flex-1 flex-col gap-4 pb-4">
    <div class="animate-pop text-center">
      <h2 class="font-display text-4xl">Time's up!</h2>
    </div>

    <div class="sticker rounded-3xl p-3 text-center" :class="state.currentTeam === 0 ? 'bg-pink' : 'bg-mint'">
      <p class="truncate text-sm font-bold">
        {{ state.teams[state.currentTeam].emoji }} {{ state.teams[state.currentTeam].name }} this turn
      </p>
      <p class="text-4xl font-bold">{{ fmt(turnScore) }}</p>
    </div>

    <div class="sticker flex flex-col rounded-3xl bg-white p-3">
      <p class="px-1 pb-2 text-sm font-semibold opacity-70">
        Tap a result to correct it.
      </p>
      <p v-if="!state.turnPlays.length" class="p-4 text-center opacity-70">No cards played.</p>
      <ul class="flex flex-col divide-y-2 divide-dashed divide-ink/20">
        <li v-for="(play, i) in state.turnPlays" :key="i" class="flex items-center gap-3 px-1 py-2">
          <div class="min-w-0 flex-1 leading-tight">
            <p class="font-bold" :class="play.outcome === 'three' ? 'opacity-50' : ''">{{ cardById(play.cardId)?.one }}</p>
            <p class="text-sm" :class="play.outcome === 'three' ? 'font-bold' : 'opacity-60'">{{ cardById(play.cardId)?.three }}</p>
          </div>
          <button
            class="btn min-w-24 px-3 py-1.5 text-sm"
            :class="LABELS[play.outcome].cls"
            @click="cycleOutcome(i)"
          >
            {{ LABELS[play.outcome].text }}
          </button>
        </li>
      </ul>
    </div>

    <ScoreBar class="mt-auto" />
    <p class="-mt-2 text-center text-xs opacity-60">Totals before this turn</p>

    <button class="btn bg-butter py-4 font-display text-2xl" @click="confirmTurn">
      {{ isLastTurn ? 'Final scores' : 'Next turn' }}
    </button>
  </section>
</template>
