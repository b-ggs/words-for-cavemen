<script setup lang="ts">
import { computed } from 'vue'
import { state, go } from './game/store'
import HomeScreen from './components/HomeScreen.vue'
import RulesScreen from './components/RulesScreen.vue'
import SetupScreen from './components/SetupScreen.vue'
import ReadyScreen from './components/ReadyScreen.vue'
import TurnScreen from './components/TurnScreen.vue'
import ReviewScreen from './components/ReviewScreen.vue'
import GameOverScreen from './components/GameOverScreen.vue'
import Doodles from './components/Doodles.vue'

const screens = {
  home: HomeScreen,
  rules: RulesScreen,
  setup: SetupScreen,
  ready: ReadyScreen,
  turn: TurnScreen,
  review: ReviewScreen,
  over: GameOverScreen,
}
const current = computed(() => screens[state.phase])
const showHome = computed(() => !['home', 'turn'].includes(state.phase))
</script>

<template>
  <Doodles />
  <div class="relative mx-auto flex min-h-dvh max-w-xl flex-col lg:max-w-2xl px-4 pt-[max(env(safe-area-inset-top),0.75rem)] pb-[max(env(safe-area-inset-bottom),1rem)]">
    <header class="flex items-center justify-between py-2">
      <button
        v-if="showHome"
        class="btn bg-white px-3 py-1.5 text-sm"
        @click="go('home')"
      >
        Home
      </button>
      <span v-else />
      <button
        class="btn bg-white px-3 py-1.5 text-sm"
        :aria-label="state.sound ? 'Mute sounds' : 'Unmute sounds'"
        @click="state.sound = !state.sound"
      >
        {{ state.sound ? '🔊' : '🔇' }}
      </button>
    </header>
    <main class="flex flex-1 flex-col">
      <Transition name="screen" mode="out-in">
        <component :is="current" :key="state.phase" />
      </Transition>
    </main>
  </div>
</template>
