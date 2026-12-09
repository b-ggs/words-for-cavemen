import { state } from './store'

// Tiny WebAudio synth so the game has no audio files to ship.
let ctx: AudioContext | null = null

function audio() {
  if (!state.sound) return null
  ctx ??= new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

function tone(
  freq: number,
  dur: number,
  { type = 'sine' as OscillatorType, vol = 0.25, slideTo = 0, delay = 0 } = {},
) {
  const ac = audio()
  if (!ac) return
  const t = ac.currentTime + delay
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur)
  gain.gain.setValueAtTime(vol, t)
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur)
  osc.connect(gain).connect(ac.destination)
  osc.start(t)
  osc.stop(t + dur + 0.02)
}

function noise(dur: number, vol = 0.4) {
  const ac = audio()
  if (!ac) return
  const buf = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3
  const src = ac.createBufferSource()
  const filter = ac.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 900
  const gain = ac.createGain()
  gain.gain.value = vol
  src.buffer = buf
  src.connect(filter).connect(gain).connect(ac.destination)
  src.start()
}

export const sfx = {
  unlock: () => audio(),
  bonk() {
    tone(220, 0.25, { type: 'square', vol: 0.18, slideTo: 60 })
    noise(0.18, 0.6)
    navigator.vibrate?.(120)
  },
  one() {
    tone(660, 0.12, { type: 'triangle' })
    tone(990, 0.18, { type: 'triangle', delay: 0.08 })
  },
  three() {
    ;[523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, { type: 'triangle', delay: i * 0.08 }))
  },
  skip() {
    tone(330, 0.18, { type: 'sine', slideTo: 200, vol: 0.15 })
  },
  tick() {
    tone(1200, 0.04, { type: 'square', vol: 0.05 })
  },
  buzzer() {
    tone(150, 0.7, { type: 'sawtooth', vol: 0.15 })
    tone(155, 0.7, { type: 'sawtooth', vol: 0.15 })
    navigator.vibrate?.([200, 80, 200])
  },
  fanfare() {
    ;[392, 523, 659, 784, 659, 784].forEach((f, i) =>
      tone(f, 0.3, { type: 'triangle', delay: i * 0.13 }),
    )
  },
}
