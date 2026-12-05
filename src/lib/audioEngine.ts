export type ChannelId = 'rain' | 'wind' | 'fire' | 'stream' | 'birds' | 'insects'

export type BinauralType = 'delta' | 'theta' | 'alpha' | 'beta' | 'gamma'

/**
 * Per-channel volume multipliers (0..1) for meditation mode.
 * Only specify channels you want to adjust; unspecified channels keep current volume.
 */
export interface MeditationAudioPreset {
  channels?: Partial<Record<ChannelId, number>>
  masterVolume?: number  // 0..1, applied on top of existing master volume
}

export const BINAURAL_FREQUENCIES: Record<BinauralType, { label: string; baseFreq: number; beatFreq: number; description: string }> = {
  delta:  { label: 'Delta',  baseFreq: 200, beatFreq: 3,   description: 'Deep sleep, restoration' },
  theta:  { label: 'Theta',  baseFreq: 200, beatFreq: 6,   description: 'Meditation, creativity' },
  alpha:  { label: 'Alpha',  baseFreq: 200, beatFreq: 10,  description: 'Relaxation, focus' },
  beta:   { label: 'Beta',   baseFreq: 200, beatFreq: 18,  description: 'Alertness, concentration' },
  gamma:  { label: 'Gamma',  baseFreq: 200, beatFreq: 40,  description: 'Peak cognition, insight' },
}

export interface AudioExtension {
  name: string
  generateTrack?: (channelId: ChannelId) => Promise<AudioBuffer | null>
}

export class AudioEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private channelGains = new Map<ChannelId, GainNode>()
  private activeChannels = new Set<ChannelId>()
  private crackleTimer: ReturnType<typeof setTimeout> | null = null
  private birdTimer: ReturnType<typeof setTimeout> | null = null
  private insectTimer: ReturnType<typeof setTimeout> | null = null
  private extension: AudioExtension | null = null
  private _volume = 0.12
  private binauralOscillators: { left: OscillatorNode; right: OscillatorNode; panner: StereoPannerNode } | null = null
  private activeBinaural: BinauralType | null = null
  private requestedChannels = new Set<ChannelId>()
  private loads = new Map<ChannelId, Promise<void>>()
  private listeners = new Set<() => void>()
  private channelBuffers = new Map<ChannelId, AudioBuffer>()
  private bufferSources = new Map<ChannelId, AudioBufferSourceNode>()

  /** Breathing bridge — set by BreathingGuide, read by BackgroundVideo */
  breathingPhase: 'inhale' | 'hold' | 'exhale' | 'done' | null = null
  breathingProgress = 0

  /** Meditation mode flag — set by MeditationController */
  meditationActive = false

  get volume() { return this._volume }

  init() {
    if (!this.ctx) {
      this.ctx = new AudioContext()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = this._volume
      this.masterGain.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') this.ctx.resume()
  }

  setExtension(ext: AudioExtension) { this.extension = ext }

  isActive(channel: ChannelId): boolean { return this.activeChannels.has(channel) }

  isRequested(channel: ChannelId): boolean { return this.requestedChannels.has(channel) }

  subscribe(listener: () => void) {
    this.listeners.add(listener)
    return () => { this.listeners.delete(listener) }
  }

  private notify() { this.listeners.forEach(listener => listener()) }

  toggleChannel(channel: ChannelId, active: boolean) {
    if (!this.ctx || !this.masterGain) return
    if (!active) {
      this.requestedChannels.delete(channel)
      if (this.activeChannels.has(channel)) this.stopChannel(channel)
      this.notify()
      return
    }
    if (this.requestedChannels.has(channel)) return
    this.requestedChannels.add(channel)
    this.notify()
    // Recheck intent after loading: a stop click or a new theme may have won.
    void this.ensureBuffer(channel).then(() => {
      if (this.requestedChannels.has(channel) && !this.activeChannels.has(channel) && !this.activeBinaural) {
        this.startChannel(channel)
      }
      this.notify()
    })
  }

  private ensureBuffer(channel: ChannelId): Promise<void> {
    if (this.channelBuffers.has(channel)) return Promise.resolve()
    const pending = this.loads.get(channel)
    if (pending) return pending
    const load = (async () => {
      try {
        const ctx = this.ctx
        if (!ctx) return
        const res = await fetch(`/audio/${channel}-nature.mp3`)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        this.channelBuffers.set(channel, await ctx.decodeAudioData(await res.arrayBuffer()))
      } catch (e) {
        // The existing synthesizer can still play if the recorded sound is unavailable.
        console.warn(`[AudioEngine] Could not load the ${channel} sound; using fallback.`, e)
      }
    })().finally(() => this.loads.delete(channel))
    this.loads.set(channel, load)
    return load
  }

  private startChannel(channel: ChannelId) {
    if (!this.ctx || !this.masterGain) return
    const gainNode = this.ctx.createGain()
    gainNode.gain.value = 0
    gainNode.connect(this.masterGain)
    this.channelGains.set(channel, gainNode)

    this.createSoundSources(channel, gainNode)
    this.activeChannels.add(channel)

    const now = this.ctx.currentTime
    gainNode.gain.linearRampToValueAtTime(1, now + 2)
  }

  private stopChannel(channel: ChannelId) {
    if (!this.ctx) return
    const gainNode = this.channelGains.get(channel)
    if (gainNode) {
      const now = this.ctx.currentTime
      gainNode.gain.linearRampToValueAtTime(0, now + 2)
      setTimeout(() => {
        gainNode.disconnect()
        if (this.channelGains.get(channel) === gainNode) this.channelGains.delete(channel)
      }, 2100)
    }
    this.stopBufferSource(channel)
    if (channel === 'fire') this.stopCrackles()
    if (channel === 'birds') this.stopBirdChirps()
    if (channel === 'insects') this.stopInsectChirps()
    this.activeChannels.delete(channel)
  }

  private stopBufferSource(channel: ChannelId) {
    const src = this.bufferSources.get(channel)
    if (src) {
      try { src.stop() } catch {}
      src.disconnect()
      this.bufferSources.delete(channel)
    }
  }

  private createSoundSources(channel: ChannelId, output: GainNode) {
    if (!this.ctx) return
    switch (channel) {
      case 'rain': this.createRain(output); break
      case 'wind': this.createWind(output); break
      case 'fire': this.createFire(output); break
      case 'stream': this.createStream(output); break
      case 'birds': this.createBirds(output); break
      case 'insects': this.createInsects(output); break
    }
  }

  private createRain(output: AudioNode) {
    if (!this.ctx) return
    const buf = this.channelBuffers.get('rain')
    if (buf) {
      const src = this.ctx.createBufferSource()
      src.buffer = buf; src.loop = true
      const gain = this.ctx.createGain(); gain.gain.value = 0.5
      src.connect(gain); gain.connect(output); src.start()
      this.bufferSources.set('rain', src); return
    }
    this.createNoiseLayer(output, { type: 'bandpass', freq: 200, Q: 0.3, gain: 0.18 })
    this.createNoiseLayer(output, { type: 'bandpass', freq: 1200, Q: 0.4, gain: 0.4 })
    this.createNoiseLayer(output, { type: 'bandpass', freq: 3500, Q: 0.7, gain: 0.3 })
    this.createNoiseLayer(output, { type: 'highpass', freq: 7000, Q: 1, gain: 0.2 })
    const glide = this.ctx.createOscillator()
    glide.frequency.value = 0.12
    const glideGain = this.ctx.createGain()
    glideGain.gain.value = 0.06
    const glideFilter = this.ctx.createBiquadFilter()
    glideFilter.type = 'bandpass'
    glideFilter.frequency.value = 1200
    glideFilter.Q.value = 2
    glide.connect(glideGain)
    glideGain.connect(glideFilter.frequency)
    glideFilter.connect(output)
    glide.start()
  }

  private createWind(output: AudioNode) {
    if (!this.ctx) return
    const buf = this.channelBuffers.get('wind')
    if (buf) {
      const src = this.ctx.createBufferSource()
      src.buffer = buf; src.loop = true
      const gain = this.ctx.createGain(); gain.gain.value = 0.5
      src.connect(gain); gain.connect(output); src.start()
      this.bufferSources.set('wind', src); return
    }
    const src = this.createNoiseSource()
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 350

    const gain = this.ctx.createGain()
    gain.gain.value = 0.35

    const lfo = this.ctx.createOscillator()
    lfo.frequency.value = 0.08
    const lfoGain = this.ctx.createGain()
    lfoGain.gain.value = 0.15

    lfo.connect(lfoGain)
    lfoGain.connect(gain.gain)
    lfo.start()

    src.connect(filter)
    filter.connect(gain)
    gain.connect(output)
  }

  private createFire(output: AudioNode) {
    if (!this.ctx) return
    const buf = this.channelBuffers.get('fire')
    if (buf) {
      const src = this.ctx.createBufferSource()
      src.buffer = buf; src.loop = true
      const gain = this.ctx.createGain(); gain.gain.value = 0.5
      src.connect(gain); gain.connect(output); src.start()
      this.bufferSources.set('fire', src); return
    }
    const src = this.createNoiseSource()
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 120
    const gain = this.ctx.createGain()
    gain.gain.value = 0.5
    const lfo = this.ctx.createOscillator()
    lfo.frequency.value = 0.25
    const lfoGain = this.ctx.createGain()
    lfoGain.gain.value = 0.15
    lfo.connect(lfoGain)
    lfoGain.connect(gain.gain)
    lfo.start()

    this.createNoiseLayer(output, { type: 'bandpass', freq: 700, Q: 0.5, gain: 0.2 })

    src.connect(filter)
    filter.connect(gain)
    gain.connect(output)
    this.startCrackles(output)
  }

  private createStream(output: AudioNode) {
    if (!this.ctx) return
    const buf = this.channelBuffers.get('stream')
    if (buf) {
      const src = this.ctx.createBufferSource()
      src.buffer = buf; src.loop = true
      const gain = this.ctx.createGain(); gain.gain.value = 0.5
      src.connect(gain); gain.connect(output); src.start()
      this.bufferSources.set('stream', src); return
    }
    const src = this.createNoiseSource()
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 800
    filter.Q.value = 0.5

    const gain = this.ctx.createGain()
    gain.gain.value = 0.3

    const lfo = this.ctx.createOscillator()
    lfo.frequency.value = 0.05
    const lfoGain = this.ctx.createGain()
    lfoGain.gain.value = 0.12

    lfo.connect(lfoGain)
    lfoGain.connect(gain.gain)
    lfo.start()

    src.connect(filter)
    filter.connect(gain)
    gain.connect(output)
  }

  private createBirds(output: AudioNode) {
    if (!this.ctx) return

    const buf = this.channelBuffers.get('birds')
    if (buf) {
      const src = this.ctx.createBufferSource()
      src.buffer = buf
      src.loop = true
      const gain = this.ctx.createGain()
      gain.gain.value = 0.5
      src.connect(gain)
      gain.connect(output)
      src.start()
      this.bufferSources.set('birds', src)
      return
    }

    this.startBirdChirps(output)
  }

  private createInsects(output: AudioNode) {
    if (!this.ctx) return
    const buf = this.channelBuffers.get('insects')
    if (buf) {
      const src = this.ctx.createBufferSource()
      src.buffer = buf; src.loop = true
      const gain = this.ctx.createGain(); gain.gain.value = 0.5
      src.connect(gain); gain.connect(output); src.start()
      this.bufferSources.set('insects', src); return
    }
    const src = this.createNoiseSource()
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 4800
    filter.Q.value = 1.5

    const gain = this.ctx.createGain()
    gain.gain.value = 0.04

    const lfo = this.ctx.createOscillator()
    lfo.frequency.value = 0.3
    const lfoGain = this.ctx.createGain()
    lfoGain.gain.value = 0.02
    lfo.connect(lfoGain)
    lfoGain.connect(gain.gain)
    lfo.start()

    src.connect(filter)
    filter.connect(gain)
    gain.connect(output)

    this.startInsectChirps(output)
  }

  private createNoiseSource() {
    if (!this.ctx) throw new Error('AudioContext not initialized')
    const sr = this.ctx.sampleRate
    const len = sr * 4
    const buf = this.ctx.createBuffer(1, len, sr)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
    const src = this.ctx.createBufferSource()
    src.buffer = buf
    src.loop = true
    src.start()
    return src
  }

  private createNoiseLayer(output: AudioNode, cfg: { type: BiquadFilterType; freq: number; Q: number; gain: number }) {
    if (!this.ctx) return
    const src = this.createNoiseSource()
    const filter = this.ctx.createBiquadFilter()
    filter.type = cfg.type
    filter.frequency.value = cfg.freq
    filter.Q.value = cfg.Q
    const gain = this.ctx.createGain()
    gain.gain.value = cfg.gain
    src.connect(filter)
    filter.connect(gain)
    gain.connect(output)
  }

  private startCrackles(output: AudioNode) {
    const tick = () => {
      if (!this.ctx || !this.activeChannels.has('fire')) return
      this.playCrackle(output)
      this.crackleTimer = setTimeout(tick, 150 + Math.random() * 600)
    }
    tick()
  }

  private playCrackle(output: AudioNode) {
    if (!this.ctx) return
    const dur = 0.04 + Math.random() * 0.08
    const sr = this.ctx.sampleRate
    const len = Math.floor(sr * dur)
    const buf = this.ctx.createBuffer(1, len, sr)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25))
    }
    const src = this.ctx.createBufferSource()
    src.buffer = buf
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'highpass'
    filter.frequency.value = 2500
    const gain = this.ctx.createGain()
    gain.gain.value = 0.2 + Math.random() * 0.25
    src.connect(filter)
    filter.connect(gain)
    gain.connect(output)
    src.start()
  }

  private stopCrackles() {
    if (this.crackleTimer) {
      clearTimeout(this.crackleTimer)
      this.crackleTimer = null
    }
  }

  private startBirdChirps(output: AudioNode) {
    const chirp = () => {
      if (!this.ctx || !this.activeChannels.has('birds')) return
      this.playBirdChirp(output)
      this.birdTimer = setTimeout(chirp, 1500 + Math.random() * 1500)
    }
    chirp()
  }

  private playBirdChirp(output: AudioNode) {
    if (!this.ctx) return
    const chirpType = Math.floor(Math.random() * 3)
    const dur = chirpType === 0 ? 0.06 + Math.random() * 0.04 :
                chirpType === 1 ? 0.12 + Math.random() * 0.08 :
                0.2 + Math.random() * 0.12
    const sr = this.ctx.sampleRate
    const len = Math.floor(sr * dur)
    const buf = this.ctx.createBuffer(1, len, sr)
    const d = buf.getChannelData(0)
    const baseFreq = 1800 + Math.random() * 2200
    const modFreq = 20 + Math.random() * 40
    const modDepth = 0.05 + Math.random() * 0.1
    for (let i = 0; i < len; i++) {
      const t = i / sr
      const progress = t / dur
      const fm = 1 + modDepth * Math.sin(2 * Math.PI * modFreq * t)
      const glide = 1 + 0.15 * Math.exp(-t * 30)
      const freq = baseFreq * fm * glide
      const s1 = Math.sin(2 * Math.PI * freq * t)
      const s2 = Math.sin(2 * Math.PI * freq * 1.5 * t + 0.5) * 0.3
      const s3 = Math.sin(2 * Math.PI * freq * 2.1 * t + 1.2) * 0.15
      const s4 = Math.sin(2 * Math.PI * freq * 0.5 * t + 0.8) * 0.2
      const am = 1 + 0.3 * Math.sin(2 * Math.PI * 60 * t)
      const attack = Math.min(1, t / 0.01)
      const decay = Math.exp(-t * 6)
      const envelope = attack * decay
      d[i] = (s1 + s2 + s3 + s4) * envelope * am * 0.4
    }
    const src = this.ctx.createBufferSource()
    src.buffer = buf
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = baseFreq * 1.2
    filter.Q.value = 0.8
    const gain = this.ctx.createGain()
    gain.gain.value = 0.35 + Math.random() * 0.25
    src.connect(filter)
    filter.connect(gain)
    gain.connect(output)
    src.start()
  }

  private stopBirdChirps() {
    if (this.birdTimer) {
      clearTimeout(this.birdTimer)
      this.birdTimer = null
    }
  }

  private startInsectChirps(output: AudioNode) {
    const chirp = () => {
      if (!this.ctx || !this.activeChannels.has('insects')) return
      this.playInsectChirp(output)
      this.insectTimer = setTimeout(chirp, 600 + Math.random() * 900)
    }
    chirp()
  }

  private playInsectChirp(output: AudioNode) {
    if (!this.ctx) return
    const dur = 0.08 + Math.random() * 0.12
    const sr = this.ctx.sampleRate
    const len = Math.floor(sr * dur)
    const buf = this.ctx.createBuffer(1, len, sr)
    const d = buf.getChannelData(0)
    const cf = 4000 + Math.random() * 2000
    const pr = 25 + Math.random() * 15
    for (let i = 0; i < len; i++) {
      const t = i / sr
      const pulse = Math.max(0, Math.sin(2 * Math.PI * pr * t))
      const envelope = Math.exp(-t * 8) * (1 - t / dur)
      d[i] = Math.sin(2 * Math.PI * cf * t) * pulse * envelope * 0.6
    }
    const src = this.ctx.createBufferSource()
    src.buffer = buf
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = cf
    filter.Q.value = 2
    const gain = this.ctx.createGain()
    gain.gain.value = 0.08 + Math.random() * 0.06
    src.connect(filter)
    filter.connect(gain)
    gain.connect(output)
    src.start()
  }

  private stopInsectChirps() {
    if (this.insectTimer) {
      clearTimeout(this.insectTimer)
      this.insectTimer = null
    }
  }

  setMasterVolume(value: number) {
    this._volume = value
    if (this.masterGain) {
      const t = this.ctx?.currentTime ?? 0
      this.masterGain.gain.linearRampToValueAtTime(value, t + 0.1)
    }
  }

  setChannelVolume(channel: ChannelId, volume: number) {
    const gain = this.channelGains.get(channel)
    if (gain && this.ctx) {
      const t = this.ctx.currentTime
      gain.gain.linearRampToValueAtTime(volume, t + 0.3)
    }
  }

  private readonly themeAudioMap: Record<string, { on: ChannelId[]; off: ChannelId[] }> = {
    forest: { on: ['birds', 'insects'], off: ['rain', 'wind', 'fire', 'stream'] },
    twilight: { on: ['stream', 'wind'], off: ['rain', 'fire', 'birds', 'insects'] },
    deepsea: { on: ['stream'], off: ['rain', 'fire', 'wind', 'birds', 'insects'] },
    starry: { on: ['wind'], off: ['rain', 'fire', 'stream', 'birds', 'insects'] },
    winter_night: { on: ['wind'], off: ['rain', 'fire', 'stream', 'birds', 'insects'] },
    earth: { on: [], off: ['rain', 'wind', 'fire', 'stream', 'birds', 'insects'] },
    deepcalm: { on: [], off: [] },
  }

  applyThemeAudio(theme: string) {
    if (!this.ctx || this.activeBinaural) return
    const cfg = this.themeAudioMap[theme] || this.themeAudioMap.deepcalm
    cfg.on.forEach(id => {
      if (!this.requestedChannels.has(id)) this.toggleChannel(id, true)
    })
    cfg.off.forEach(id => {
      if (this.requestedChannels.has(id)) this.toggleChannel(id, false)
    })
  }

  private _savedMasterVolume = 0.12
  private _savedChannelVolumes = new Map<ChannelId, number>()

  /** Switch to meditation audio preset — reduces channel volumes for immersive calm */
  setMeditationPreset(preset: MeditationAudioPreset) {
    this.meditationActive = true
    if (!this.ctx) return

    // Save current master volume
    this._savedMasterVolume = this._volume

    // Save current channel volumes and apply preset
    this.channelGains.forEach((gain, ch) => {
      this._savedChannelVolumes.set(ch, gain.gain.value)
      const targetVol = preset.channels?.[ch]
      if (targetVol !== undefined) {
        const t = this.ctx!.currentTime
        gain.gain.linearRampToValueAtTime(Math.max(0, Math.min(1, targetVol)), t + 1.5)
      }
    })

    // Apply master volume override if specified
    if (preset.masterVolume !== undefined) {
      this.setMasterVolume(Math.max(0, Math.min(1, preset.masterVolume)))
    }
  }

  /** Exit meditation mode — restore saved channel volumes */
  clearMeditationPreset() {
    this.meditationActive = false
    if (!this.ctx) return

    this.channelGains.forEach((gain, ch) => {
      const saved = this._savedChannelVolumes.get(ch)
      if (saved !== undefined) {
        const t = this.ctx!.currentTime
        gain.gain.linearRampToValueAtTime(saved, t + 1.5)
      }
    })
    this._savedChannelVolumes.clear()

    // Restore master volume
    this.setMasterVolume(this._savedMasterVolume)
  }

  get activeBinauralType(): BinauralType | null { return this.activeBinaural }

  isBinauralActive(): boolean { return this.activeBinaural !== null }

  startBinaural(type: BinauralType) {
    this.init()
    if (!this.ctx || !this.masterGain) return

    // Stop existing binaural
    this.stopBinaural()

    const cfg = BINAURAL_FREQUENCIES[type]
    if (!cfg) return

    // Mute all ambient channels when entering binaural mode
    for (const ch of [...this.requestedChannels]) this.toggleChannel(ch, false)

    try {
      const leftOsc = this.ctx.createOscillator()
      const rightOsc = this.ctx.createOscillator()
      const leftPanner = this.ctx.createStereoPanner()
      const rightPanner = this.ctx.createStereoPanner()

      leftOsc.type = 'sine'
      leftOsc.frequency.value = cfg.baseFreq

      rightOsc.type = 'sine'
      rightOsc.frequency.value = cfg.baseFreq + cfg.beatFreq

      leftPanner.pan.value = -1 // full left
      rightPanner.pan.value = 1  // full right

      const leftGain = this.ctx.createGain()
      leftGain.gain.value = 0.3
      const rightGain = this.ctx.createGain()
      rightGain.gain.value = 0.3

      leftOsc.connect(leftGain)
      leftGain.connect(leftPanner)
      leftPanner.connect(this.masterGain)

      rightOsc.connect(rightGain)
      rightGain.connect(rightPanner)
      rightPanner.connect(this.masterGain)

      leftOsc.start()
      rightOsc.start()

      this.binauralOscillators = { left: leftOsc, right: rightOsc, panner: leftPanner }
      this.activeBinaural = type
    } catch {
      // Fallback: single tone mono if StereoPanner not supported
      if (!this.ctx) return
      try {
        const osc = this.ctx.createOscillator()
        osc.type = 'sine'
        osc.frequency.value = cfg.baseFreq + cfg.beatFreq / 2
        const gain = this.ctx.createGain()
        gain.gain.value = 0.2
        osc.connect(gain)
        gain.connect(this.masterGain)
        osc.start()
        this.binauralOscillators = null
        this.activeBinaural = type
      } catch {}
    }
  }

  stopBinaural() {
    if (this.binauralOscillators) {
      try { this.binauralOscillators.left.stop() } catch {}
      try { this.binauralOscillators.right.stop() } catch {}
      this.binauralOscillators.left.disconnect()
      this.binauralOscillators.right.disconnect()
      this.binauralOscillators.panner.disconnect()
      this.binauralOscillators = null
    }
    this.activeBinaural = null
  }

  startAmbient() {
    this.init()
    if (!this.activeChannels.has('rain')) {
      this.toggleChannel('rain', true)
    }
  }

  destroy() {
    this.stopCrackles()
    this.stopBirdChirps()
    this.stopInsectChirps()
    this.bufferSources.forEach((src) => {
      try { src.stop() } catch {}
      src.disconnect()
    })
    this.bufferSources.clear()
    this.stopBinaural()
    this.activeChannels.clear()
    this.channelGains.forEach(g => g.disconnect())
    this.channelGains.clear()
    if (this.masterGain) this.masterGain.disconnect()
    if (this.ctx) this.ctx.close()
    this.ctx = null
    this.masterGain = null
  }
}

export const audioEngine = new AudioEngine()
