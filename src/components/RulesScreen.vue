<script setup lang="ts">
import { go } from '../game/store'
import CardView from './CardView.vue'

const example = { id: -1, one: 'Bee', three: 'Spelling bee' }

const steps = [
  {
    title: 'Teams',
    body: 'Split into two teams. Teams take turns. On each turn, one player is the Poet. Rotate the Poet every turn.',
    tint: 'bg-pink',
  },
  {
    title: 'The Poet and the Judge',
    body: "One player from the other team is the Judge. The Judge holds the device next to the Poet, so the Poet can read the card and the Poet's team can't.",
    tint: 'bg-sky',
  },
  {
    title: '1 or 3 points',
    body: 'Each card has an easy word worth 1 point and a harder phrase worth 3. The Poet can go for either. After the team gets the easy word, the Poet can keep the 1 point and move on, or keep going for the 3. A card is never worth more than 3.',
    tint: 'bg-lilac',
  },
  {
    title: 'Bonk',
    body: 'If the Poet breaks a rule, the Judge presses Bonk. The card is worth −1, even if the team already earned a point on it, and the Poet moves on to the next card.',
    tint: 'bg-coral',
  },
  {
    title: 'Skip',
    body: 'Before earning any points on a card, the Poet can say “Skip!” The card is worth −1.',
    tint: 'bg-mint',
  },
  {
    title: 'Timer',
    body: 'The Poet keeps drawing cards until time runs out. If the team already got the easy word on the last card, it counts for 1 point.',
    tint: 'bg-peach',
  },
]

const forbidden = [
  'Words with more than one syllable',
  'Any word on the card, or part or form of one, until a teammate has said it',
  'Gestures or acting',
  '“Sounds like” or “rhymes with”',
  'Initials or abbreviations',
  'Other languages',
]
</script>

<template>
  <section class="flex flex-col gap-5 pb-6">
    <h2 class="font-display text-center text-4xl">How to play</h2>

    <ol class="flex flex-col gap-4">
      <li
        v-for="(s, i) in steps"
        :key="i"
        class="sticker flex gap-3 rounded-3xl p-4"
        :class="[s.tint, i % 2 ? 'rotate-[0.6deg]' : '-rotate-[0.6deg]']"
      >
        <div>
          <h3 class="font-display text-xl">{{ i + 1 }}. {{ s.title }}</h3>
          <p class="mt-1 leading-snug">{{ s.body }}</p>
        </div>
      </li>
    </ol>

    <div class="sticker rounded-3xl bg-butter p-4">
      <h3 class="font-display text-xl">The Poet can't use</h3>
      <ul class="mt-2 list-disc space-y-1 pl-5">
        <li v-for="f in forbidden" :key="f">{{ f }}</li>
      </ul>
      <p class="mt-2 text-sm">If it feels like cheating, it's cheating.</p>
    </div>

    <div class="sticker flex flex-col gap-4 rounded-3xl bg-white p-4">
      <h3 class="font-display text-2xl">Example</h3>
      <CardView :card="example" small />
      <div class="flex flex-col gap-2 text-base">
        <p class="rounded-2xl bg-mint/60 p-3">
          <b>“Small bug. Goes buzz. Makes sweet gold goo.”</b><br />
          <span class="text-sm">Allowed. The team guesses “bee” for 1 point.</span>
        </p>
        <p class="rounded-2xl bg-mint/60 p-3">
          <b>“Kids on a stage. Each gets a hard word and must say it A, B, C style. Last kid up wins.”</b><br />
          <span class="text-sm">Allowed. The team guesses “spelling bee” for 3 points.</span>
        </p>
        <p class="rounded-2xl bg-coral/50 p-3">
          <b>“A flying insect…”</b><br />
          <span class="text-sm">“Flying” and “insect” have two syllables each. Bonk: −1.</span>
        </p>
      </div>
    </div>

    <div class="sticker rounded-3xl bg-sky p-4">
      <h3 class="font-display text-xl">Winning</h3>
      <p class="mt-1">
        Each team gets 3 turns by default (you can change this in setup). The team with the most points
        wins. After each turn you can correct any mistaken taps before they count.
      </p>
    </div>

    <button class="btn bg-pink py-4 text-xl" @click="go('setup')">Start a game</button>
  </section>
</template>
