import { computed, reactive, watch } from 'vue'
import { CARDS, type Card } from '../data/cards'

/**
 * Points for the Poet's team, per the official rules:
 * one   – team guessed the 1-point word: +1
 * three – team guessed the 3-point word: +3 (a card is never worth more than 3)
 * bonk  – Poet broke a rule, even after earning a point on the card: -1
 * skip  – Poet skipped before earning anything on the card: -1
 * none  – time ran out before anything was guessed: 0
 */
export type Outcome = 'one' | 'three' | 'bonk' | 'skip' | 'none'

export type Phase = 'home' | 'rules' | 'setup' | 'ready' | 'turn' | 'review' | 'over'

export interface Team {
  name: string
  emoji: string
  players: string[]
  /** How many turns this team has taken; used to rotate the poet. */
  turnsTaken: number
}

export interface Play {
  cardId: number
  team: number
  outcome: Outcome
}

export interface Settings {
  turnSeconds: number
  rounds: number
}

interface State {
  phase: Phase
  /** True from "start game" until the final scores are shown. */
  active: boolean
  settings: Settings
  teams: [Team, Team]
  currentTeam: number
  round: number
  deck: number[]
  deckPos: number
  /** Cards played in turns that have been confirmed. */
  history: Play[]
  /** Cards played in the turn currently in progress or under review. */
  turnPlays: Play[]
  /** The card on screen right now and whether the 1-point word is already guessed. */
  activeCardId: number | null
  activeStage: 'one' | 'three'
  timeLeft: number
  sound: boolean
}

const STORAGE_KEY = 'wfc:v2'

export const TEAM_EMOJIS = ['🪨', '🦴', '🔥', '🦣', '🦖', '🌋', '🍖', '🐚', '🌵', '🍄', '🐸', '🌈']

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function freshState(): State {
  return {
    phase: 'home',
    active: false,
    settings: { turnSeconds: 90, rounds: 3 },
    teams: [
      { name: 'The Rocks', emoji: '🪨', players: [], turnsTaken: 0 },
      { name: 'The Bones', emoji: '🦴', players: [], turnsTaken: 0 },
    ],
    currentTeam: 0,
    round: 1,
    deck: [],
    deckPos: 0,
    history: [],
    turnPlays: [],
    activeCardId: null,
    activeStage: 'one',
    timeLeft: 90,
    sound: true,
  }
}

function load(): State {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return freshState()
    const saved = JSON.parse(raw) as Partial<State>
    return { ...freshState(), ...saved }
  } catch {
    return freshState()
  }
}

export const state = reactive<State>(load())

watch(
  state,
  (s) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
    } catch {
      /* storage unavailable: game still works, just won't survive a reload */
    }
  },
  { deep: true },
)

const byId = new Map(CARDS.map((c) => [c.id, c]))
export const cardById = (id: number): Card | undefined => byId.get(id)

const POINTS: Record<Outcome, number> = { one: 1, three: 3, bonk: -1, skip: -1, none: 0 }

/** Points a play is worth to its own team. Plays never score for the other team. */
export const pointsFor = (play: Play) => POINTS[play.outcome]

export function scoreOf(plays: Play[], team: number) {
  return plays.filter((p) => p.team === team).reduce((sum, p) => sum + pointsFor(p), 0)
}

export const scores = computed(() => [scoreOf(state.history, 0), scoreOf(state.history, 1)])

export const activeCard = computed(() =>
  state.activeCardId == null ? null : cardById(state.activeCardId) ?? null,
)

export const currentPoet = computed(() => {
  const team = state.teams[state.currentTeam]
  if (!team.players.length) return null
  return team.players[team.turnsTaken % team.players.length]
})

export const otherTeam = computed(() => 1 - state.currentTeam)

export const leader = computed(() => {
  const [a, b] = scores.value
  if (a === b) return null
  return a > b ? 0 : 1
})

// ---------- actions ----------

export function go(phase: Phase) {
  state.phase = phase
}

export function newGame() {
  const keep = state
  const fresh = freshState()
  fresh.settings = { ...keep.settings }
  fresh.sound = keep.sound
  fresh.teams = keep.teams.map((t, i) => ({
    ...t,
    name: t.name.trim() || `Team ${i + 1}`,
    players: [...t.players],
    turnsTaken: 0,
  })) as [Team, Team]
  fresh.deck = shuffle(CARDS.map((c) => c.id))
  fresh.phase = 'ready'
  fresh.active = true
  Object.assign(state, fresh)
}

export function resetEverything() {
  Object.assign(state, freshState())
}

function drawCard() {
  if (state.deckPos >= state.deck.length) {
    // Ran out: reshuffle everything. Long games are allowed to repeat.
    state.deck = shuffle(CARDS.map((c) => c.id))
    state.deckPos = 0
  }
  state.activeCardId = state.deck[state.deckPos++]
  state.activeStage = 'one'
}

export function startTurn() {
  state.turnPlays = []
  state.timeLeft = state.settings.turnSeconds
  drawCard()
  state.phase = 'turn'
}

function finishCard(outcome: Outcome) {
  if (state.activeCardId == null) return
  state.turnPlays.push({ cardId: state.activeCardId, team: state.currentTeam, outcome })
  drawCard()
}

/** The team guessed the 1-point word. Poet may now try for 3 or bank it. */
export function gotOne() {
  state.activeStage = 'three'
}

export function gotThree() {
  finishCard('three')
}

export function bankOne() {
  finishCard('one')
}

export function bonk() {
  finishCard('bonk')
}

export function skip() {
  if (state.activeStage === 'three') return bankOne()
  finishCard('skip')
}

export function endTurn() {
  if (state.activeCardId != null) {
    state.turnPlays.push({
      cardId: state.activeCardId,
      team: state.currentTeam,
      outcome: state.activeStage === 'three' ? 'one' : 'none',
    })
    state.activeCardId = null
  }
  state.phase = 'review'
}

export const OUTCOME_CYCLE: Outcome[] = ['one', 'three', 'bonk', 'skip', 'none']

export function cycleOutcome(index: number) {
  const play = state.turnPlays[index]
  const i = OUTCOME_CYCLE.indexOf(play.outcome)
  play.outcome = OUTCOME_CYCLE[(i + 1) % OUTCOME_CYCLE.length]
}

export const isLastTurn = computed(
  () => state.currentTeam === 1 && state.round >= state.settings.rounds,
)

export function confirmTurn() {
  state.history.push(...state.turnPlays)
  state.turnPlays = []
  state.teams[state.currentTeam].turnsTaken++
  if (isLastTurn.value) {
    state.active = false
    state.phase = 'over'
    return
  }
  if (state.currentTeam === 1) state.round++
  state.currentTeam = 1 - state.currentTeam
  state.phase = 'ready'
}

// A turn can't be resumed mid-timer after a reload; jump to its review instead.
if (state.phase === 'turn') endTurn()
