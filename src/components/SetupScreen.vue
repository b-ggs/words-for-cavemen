<script setup lang="ts">
import { ref } from 'vue'
import { state, newGame, TEAM_EMOJIS } from '../game/store'

const tints = ['bg-pink', 'bg-mint']
const drafts = ref(['', ''])
const pickingEmoji = ref<number | null>(null)

function addPlayer(i: number) {
  const name = drafts.value[i].trim()
  if (!name) return
  state.teams[i].players.push(name)
  drafts.value[i] = ''
}

function removePlayer(i: number, j: number) {
  state.teams[i].players.splice(j, 1)
}

function pickEmoji(i: number, e: string) {
  state.teams[i].emoji = e
  pickingEmoji.value = null
}

const timeOptions = [60, 90, 120]
</script>

<template>
  <section class="flex flex-col gap-5 pb-6">
    <h2 class="font-display text-center text-4xl">Teams</h2>

    <div
      v-for="(team, i) in state.teams"
      :key="i"
      class="sticker flex flex-col gap-3 rounded-3xl p-4"
      :class="[tints[i], i ? 'rotate-[0.5deg]' : '-rotate-[0.5deg]']"
    >
      <div class="flex items-center gap-2">
        <button
          class="btn size-14 shrink-0 bg-white text-3xl"
          aria-label="Change team icon"
          @click="pickingEmoji = pickingEmoji === i ? null : i"
        >
          {{ team.emoji }}
        </button>
        <input
          v-model="team.name"
          maxlength="20"
          class="sticker-sm w-full min-w-0 rounded-2xl bg-white px-3 py-2.5 font-display text-2xl outline-none focus:bg-cream"
          :aria-label="`Team ${i + 1} name`"
        />
      </div>

      <div v-if="pickingEmoji === i" class="animate-pop flex flex-wrap gap-2">
        <button
          v-for="e in TEAM_EMOJIS"
          :key="e"
          class="btn size-11 bg-white text-2xl"
          :class="team.emoji === e ? 'bg-butter' : ''"
          @click="pickEmoji(i, e)"
        >
          {{ e }}
        </button>
      </div>

      <div>
        <p class="text-sm font-semibold">
          Players <span class="font-normal opacity-70">(optional, used to rotate the Poet)</span>
        </p>
        <ul v-if="team.players.length" class="mt-2 flex flex-wrap gap-2">
          <li
            v-for="(p, j) in team.players"
            :key="j"
            class="sticker-sm flex items-center gap-1 rounded-full bg-white py-1 pr-1 pl-3 text-sm font-semibold"
          >
            {{ p }}
            <button
              class="grid size-6 place-items-center rounded-full hover:bg-coral/50"
              :aria-label="`Remove ${p}`"
              @click="removePlayer(i, j)"
            >
              ✕
            </button>
          </li>
        </ul>
        <form class="mt-2 flex gap-2" @submit.prevent="addPlayer(i)">
          <input
            v-model="drafts[i]"
            maxlength="16"
            placeholder="Add a name"
            class="sticker-sm min-w-0 flex-1 rounded-2xl bg-white px-3 py-2 outline-none focus:bg-cream"
          />
          <button class="btn bg-white px-4" type="submit">Add</button>
        </form>
      </div>
    </div>

    <div class="sticker flex flex-col gap-4 rounded-3xl bg-white p-4">
      <h3 class="font-display text-2xl">Settings</h3>

      <div>
        <p class="font-semibold">Seconds per turn</p>
        <div class="mt-2 grid grid-cols-3 gap-2">
          <button
            v-for="t in timeOptions"
            :key="t"
            class="btn py-2 text-lg"
            :class="state.settings.turnSeconds === t ? 'bg-butter' : 'bg-cream'"
            @click="state.settings.turnSeconds = t"
          >
            {{ t }}s
          </button>
        </div>
      </div>

      <div>
        <p class="font-semibold">Rounds <span class="font-normal opacity-70">(one turn per team each round)</span></p>
        <div class="mt-2 flex items-center gap-3">
          <button
            class="btn size-11 bg-cream text-2xl"
            :disabled="state.settings.rounds <= 1"
            @click="state.settings.rounds--"
          >
            −
          </button>
          <span class="w-10 text-center text-3xl font-bold tabular-nums">{{ state.settings.rounds }}</span>
          <button
            class="btn size-11 bg-cream text-2xl"
            :disabled="state.settings.rounds >= 10"
            @click="state.settings.rounds++"
          >
            +
          </button>
        </div>
      </div>
    </div>

    <button class="btn bg-pink py-4 text-2xl" @click="newGame">Start game</button>
  </section>
</template>
