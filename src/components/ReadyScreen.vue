<script setup lang="ts">
import { state, startTurn, currentPoet, otherTeam } from '../game/store'
import { sfx } from '../game/sound'
import ScoreBar from './ScoreBar.vue'

const tints = ['bg-pink', 'bg-mint']

function start() {
  sfx.unlock()
  startTurn()
}
</script>

<template>
  <section class="flex flex-1 flex-col gap-5 py-2">
    <ScoreBar :highlight="state.currentTeam" />

    <p class="text-center font-semibold tracking-wide uppercase opacity-70">
      Round {{ state.round }} of {{ state.settings.rounds }}
    </p>

    <div
      class="sticker animate-pop flex flex-col items-center gap-2 rounded-[2rem] p-6 text-center"
      :class="tints[state.currentTeam]"
    >
      <span class="animate-wobble text-7xl">{{ state.teams[state.currentTeam].emoji }}</span>
      <h2 class="font-display text-4xl leading-tight">{{ state.teams[state.currentTeam].name }}</h2>
      <p class="text-xl font-semibold">Your turn</p>
      <p v-if="currentPoet" class="sticker-sm mt-2 rounded-2xl bg-white px-4 py-2 text-lg">
        Poet: <b class="font-display text-2xl">{{ currentPoet }}</b>
      </p>
      <p v-else class="sticker-sm mt-2 rounded-2xl bg-white px-4 py-2">
        Choose a Poet
      </p>
    </div>

    <ul class="sticker flex flex-col gap-2 rounded-3xl bg-white p-4 text-base leading-snug">
      <li>
        <b>Judge:</b> pick someone from {{ state.teams[otherTeam].name }}. The Judge holds the device next
        to the Poet, so the Poet can read the card and the Poet's team can't.
      </li>
      <li>
        <b>Poet:</b> say “Yes!” when your team gets it, or “Skip!” to pass. The Judge taps for you.
      </li>
      <li><b>Time:</b> {{ state.settings.turnSeconds }} seconds.</li>
    </ul>

    <button class="btn mt-auto bg-butter py-5 font-display text-3xl" @click="start">
      Start timer
    </button>
  </section>
</template>
