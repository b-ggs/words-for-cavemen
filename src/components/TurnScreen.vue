<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  state,
  activeCard,
  gotOne,
  gotThree,
  bankOne,
  bonk,
  skip,
  endTurn,
  scoreOf,
} from '../game/store'
import { sfx } from '../game/sound'
import CardView from './CardView.vue'

// ---------- timer ----------
const paused = ref(false)
let deadline = 0
let interval: number | undefined
let lastWholeSecond = Math.ceil(state.timeLeft)

function tick() {
  state.timeLeft = Math.max(0, (deadline - Date.now()) / 1000)
  const whole = Math.ceil(state.timeLeft)
  if (whole !== lastWholeSecond) {
    lastWholeSecond = whole
    if (whole <= 10 && whole > 0) sfx.tick()
  }
  if (state.timeLeft <= 0) timeUp()
}

function run() {
  deadline = Date.now() + state.timeLeft * 1000
  clearInterval(interval)
  interval = window.setInterval(tick, 100)
  paused.value = false
}

function pause() {
  clearInterval(interval)
  paused.value = true
}

function timeUp() {
  clearInterval(interval)
  sfx.buzzer()
  endTurn()
}

function quitTurn() {
  clearInterval(interval)
  endTurn()
}

const total = state.settings.turnSeconds
const progress = computed(() => state.timeLeft / total)
const hurry = computed(() => state.timeLeft <= 10)
const R = 26 // outer ring radius
const C = 2 * Math.PI * (R - 5) // circumference of the progress arc

// ---------- keep the screen awake, auto-pause when hidden ----------
let wakeLock: WakeLockSentinel | null = null
async function lockScreen() {
  try {
    wakeLock = (await navigator.wakeLock?.request('screen')) ?? null
  } catch {
    /* not supported or denied */
  }
}
function onVisibility() {
  if (document.hidden) pause()
  else void lockScreen()
}

// ---------- actions with feedback ----------
const flash = ref<{ text: string; cls: string; id: number } | null>(null)
const shaking = ref(false)
const bonked = ref(false)
let flashTimer: number | undefined

function showFlash(text: string, cls: string) {
  flash.value = { text, cls, id: Date.now() }
  clearTimeout(flashTimer)
  flashTimer = window.setTimeout(() => (flash.value = null), 900)
}

function onGotOne() {
  sfx.one()
  gotOne()
  showFlash('+1', 'bg-mint')
}
function onGotThree() {
  sfx.three()
  gotThree()
  showFlash('+3', 'bg-lilac')
}
function onBank() {
  sfx.one()
  bankOne()
  showFlash('+1', 'bg-butter')
}
function onSkip() {
  if (state.activeStage === 'three') return onBank()
  sfx.skip()
  skip()
  showFlash('Skip −1', 'bg-sky')
}
function onBonk() {
  if (paused.value) return
  sfx.bonk()
  bonk()
  shaking.value = false
  bonked.value = false
  requestAnimationFrame(() => {
    shaking.value = true
    bonked.value = true
  })
  window.setTimeout(() => {
    shaking.value = false
    bonked.value = false
  }, 750)
  showFlash('Bonk −1', 'bg-coral')
}

function onKey(e: KeyboardEvent) {
  if (e.repeat) return
  const k = e.key.toLowerCase()
  if (k === 'p' || k === 'escape') return paused.value ? run() : pause()
  if (paused.value) return
  if (k === 'b') onBonk()
  else if (k === 's' || (k === 'n' && state.activeStage === 'three')) onSkip()
  else if (k === '1' && state.activeStage === 'one') onGotOne()
  else if (k === '3') onGotThree()
}

const turnPoints = computed(() => scoreOf(state.turnPlays, state.currentTeam))

onMounted(() => {
  run()
  void lockScreen()
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  clearInterval(interval)
  clearTimeout(flashTimer)
  void wakeLock?.release()
  document.removeEventListener('visibilitychange', onVisibility)
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <section class="relative flex flex-1 flex-col">
    <div class="flex flex-1 flex-col gap-4" :class="shaking ? 'animate-shake' : ''">
    <!-- top bar: timer + team -->
    <div class="flex items-center gap-3">
      <div class="relative size-16 shrink-0" :class="hurry ? 'animate-throb' : ''">
        <svg viewBox="0 0 64 64" class="size-full -rotate-90">
          <circle cx="32" cy="32" :r="R" fill="white" stroke="var(--color-ink)" stroke-width="3" />
          <circle
            cx="32"
            cy="32"
            :r="R - 5"
            fill="none"
            :stroke="hurry ? 'var(--color-coral)' : 'var(--color-mint-deep)'"
            stroke-width="8"
            stroke-linecap="round"
            :stroke-dasharray="C"
            :stroke-dashoffset="C * (1 - progress)"
          />
        </svg>
        <span class="absolute inset-0 grid place-items-center text-xl font-bold tabular-nums">
          {{ Math.ceil(state.timeLeft) }}
        </span>
      </div>
      <div class="min-w-0 flex-1">
        <p class="truncate font-display text-xl leading-tight">
          {{ state.teams[state.currentTeam].emoji }} {{ state.teams[state.currentTeam].name }}
        </p>
        <p class="text-sm font-semibold opacity-70">
          This turn: {{ turnPoints }} pt{{ turnPoints === 1 ? '' : 's' }} · {{ state.turnPlays.length }} card{{ state.turnPlays.length === 1 ? '' : 's' }}
        </p>
      </div>
      <button class="btn size-12 shrink-0 bg-white text-xl" aria-label="Pause" @click="pause">⏸</button>
    </div>

    <!-- the card -->
    <div class="relative">
      <Transition name="card" mode="out-in">
        <CardView v-if="activeCard" :key="activeCard.id" :card="activeCard" :stage="state.activeStage" />
      </Transition>
      <Transition name="flash">
        <div
          v-if="flash"
          :key="flash.id"
          class="sticker-sm pointer-events-none absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full px-4 py-1 font-display text-xl whitespace-nowrap"
          :class="flash.cls"
        >
          {{ flash.text }}
        </div>
      </Transition>
    </div>

    <!-- scoring buttons: tapped when the team guesses or the Poet says "Skip!" -->
    <div v-if="state.activeStage === 'one'" class="grid grid-cols-[1fr_1fr_auto] gap-3">
      <button class="btn bg-butter py-4 font-display text-xl" @click="onGotOne">Got 1 <span class="text-base">+1</span></button>
      <button class="btn bg-lilac py-4 font-display text-xl" @click="onGotThree">Got 3 <span class="text-base">+3</span></button>
      <button class="btn bg-sky px-4 text-base" @click="onSkip">Skip <span class="text-sm">−1</span></button>
    </div>
    <div v-else class="grid grid-cols-[1fr_auto] gap-3">
      <button class="btn bg-lilac py-4 font-display text-xl" @click="onGotThree">Got 3 <span class="text-base">+3</span></button>
      <button class="btn bg-butter px-4 text-base leading-tight" @click="onBank">Keep 1,<br />next card</button>
    </div>

    <p class="hidden text-center text-xs font-semibold opacity-60 pointer-fine:block">
      <kbd>1</kbd> got 1 · <kbd>3</kbd> got 3 · <kbd>S</kbd> skip / keep 1 · <kbd>B</kbd> bonk · <kbd>P</kbd> pause
    </p>

    <!-- the other team's button -->
    <div class="mt-auto flex flex-col items-center gap-2 pt-2">
      <button
        class="btn group h-28 w-full rounded-[2rem] bg-coral font-display text-5xl tracking-wide"
        @click="onBonk"
      >
        <svg viewBox="0 0 64 64" class="size-16 rotate-[-30deg] transition-transform group-active:rotate-[20deg]" aria-hidden="true">
          <path
            d="M27 61 L25 38 C15 35 11 24 14 14 C17 4 30 0 40 3 C50 6 54 16 50 27 C47 34 42 37 37 39 L35 61 Q31 64 27 61Z"
            fill="#e8c39e"
            stroke="var(--color-ink)"
            stroke-width="3.5"
            stroke-linejoin="round"
          />
          <path d="M20 16 l4 2 M38 10 l3 -3 M44 24 l4 1 M28 28 l-1 4" stroke="var(--color-ink)" stroke-width="3" stroke-linecap="round" />
          <path d="M27 50 h8 M27 55 h8" stroke="var(--color-ink)" stroke-width="2" stroke-linecap="round" opacity="0.5" />
        </svg>
        BONK!
      </button>
      <p class="text-center text-sm font-semibold opacity-70">
        Judge: press if the Poet breaks a rule
      </p>
    </div>

    </div>

    <!-- BONK overlay -->
    <Transition name="fade">
      <div v-if="bonked" class="pointer-events-none fixed inset-0 z-30 grid place-items-center bg-coral/30">
        <div class="animate-pop relative">
          <svg viewBox="0 0 200 200" class="absolute -inset-16 size-[calc(100%+8rem)] text-butter" aria-hidden="true">
            <polygon
              fill="currentColor"
              stroke="var(--color-ink)"
              stroke-width="4"
              stroke-linejoin="round"
              points="100,5 118,60 175,30 140,80 195,100 140,118 175,170 118,140 100,195 82,140 25,170 60,118 5,100 60,80 25,30 82,60"
            />
          </svg>
          <span class="relative block -rotate-6 font-display text-7xl text-pink-deep [-webkit-text-stroke:3px_var(--color-ink)]">BONK!</span>
        </div>
      </div>
    </Transition>

    <!-- pause overlay (hides the card from peeking teammates) -->
    <div v-if="paused" class="fixed inset-0 z-40 grid place-items-center bg-lilac/80 p-6 backdrop-blur-md">
      <div class="sticker animate-pop flex w-full max-w-sm flex-col gap-4 rounded-[2rem] bg-white p-6 text-center">
        <h2 class="font-display text-4xl">Paused</h2>
        <p class="font-semibold">{{ Math.ceil(state.timeLeft) }} seconds left</p>
        <button class="btn bg-mint py-4 font-display text-2xl" @click="run">Resume</button>
        <button class="btn bg-cream py-3" @click="quitTurn">End turn</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.card-enter-active {
  animation: card-in 0.35s cubic-bezier(0.18, 1.4, 0.4, 1) both;
}
.card-leave-active {
  animation: card-out 0.18s ease-in both;
}
@keyframes card-in {
  from { transform: translateX(60px) rotate(6deg); opacity: 0; }
  to { transform: none; opacity: 1; }
}
@keyframes card-out {
  to { transform: translateX(-80px) rotate(-8deg); opacity: 0; }
}
.flash-enter-active, .flash-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.flash-enter-from, .flash-leave-to { opacity: 0; transform: translateY(8px) scale(0.9); }
kbd {
  border: 1.5px solid var(--color-ink);
  border-radius: 0.35rem;
  padding: 0 0.3rem;
  background: white;
  font-family: inherit;
}
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
