<script setup lang="ts">
import { computed } from 'vue'
import { state, go, scores } from '../game/store'
import { sfx } from '../game/sound'
import Logo from './Logo.vue'

const inProgress = computed(() => state.active)

function resume() {
  sfx.unlock()
  go(state.turnPlays.length ? 'review' : 'ready')
}
</script>

<template>
  <section class="flex flex-1 flex-col items-center justify-center gap-8 py-6 text-center">
    <Logo />
    <p class="max-w-xs text-lg font-semibold">
      Get your team to guess the word.<br />
      <span class="rounded-lg bg-butter px-1.5">One-syllable words only.</span>
    </p>

    <div class="flex w-full max-w-xs flex-col gap-4">
      <button v-if="inProgress" class="btn bg-mint py-4 text-xl" @click="resume">
        Resume game
        <span class="text-sm font-semibold opacity-70">({{ scores[0] }}–{{ scores[1] }})</span>
      </button>
      <button class="btn bg-pink py-4 text-xl" @click="sfx.unlock(); go('setup')">New game</button>
      <button class="btn bg-sky py-4 text-xl" @click="go('rules')">How to play</button>
    </div>

    <p class="max-w-xs text-sm opacity-70">
      4+ players, two teams, one device.
    </p>
  </section>
</template>
