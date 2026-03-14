"use client"

import { useCallback, useRef } from "react"

// DTMF frequencies for each key
const DTMF_FREQUENCIES: Record<string, [number, number]> = {
  "1": [697, 1209],
  "2": [697, 1336],
  "3": [697, 1477],
  "4": [770, 1209],
  "5": [770, 1336],
  "6": [770, 1477],
  "7": [852, 1209],
  "8": [852, 1336],
  "9": [852, 1477],
  "*": [941, 1209],
  "0": [941, 1336],
  "#": [941, 1477],
}

export function useDTMFSounds() {
  const audioContextRef = useRef<AudioContext | null>(null)

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    }
    return audioContextRef.current
  }, [])

  const playDTMF = useCallback((key: string) => {
    const frequencies = DTMF_FREQUENCIES[key]
    if (!frequencies) return

    const audioContext = getAudioContext()
    const [lowFreq, highFreq] = frequencies

    // Create oscillators for dual-tone
    const lowOsc = audioContext.createOscillator()
    const highOsc = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    lowOsc.frequency.value = lowFreq
    highOsc.frequency.value = highFreq
    lowOsc.type = "sine"
    highOsc.type = "sine"

    gainNode.gain.value = 0.1

    lowOsc.connect(gainNode)
    highOsc.connect(gainNode)
    gainNode.connect(audioContext.destination)

    lowOsc.start()
    highOsc.start()

    // Stop after 150ms
    setTimeout(() => {
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.05)
      setTimeout(() => {
        lowOsc.stop()
        highOsc.stop()
      }, 50)
    }, 100)
  }, [getAudioContext])

  const playRingback = useCallback(() => {
    const audioContext = getAudioContext()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.frequency.value = 440
    oscillator.type = "sine"
    gainNode.gain.value = 0.1

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.start()

    // Ring pattern: 2 seconds on, 4 seconds off
    const ringPattern = () => {
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime + 2)
      gainNode.gain.setValueAtTime(0, audioContext.currentTime + 2.01)
    }

    ringPattern()

    return () => {
      oscillator.stop()
    }
  }, [getAudioContext])

  const playBusyTone = useCallback(() => {
    const audioContext = getAudioContext()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.frequency.value = 480
    oscillator.type = "sine"
    gainNode.gain.value = 0.1

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.start()

    let isOn = true
    const interval = setInterval(() => {
      gainNode.gain.value = isOn ? 0 : 0.1
      isOn = !isOn
    }, 500)

    return () => {
      clearInterval(interval)
      oscillator.stop()
    }
  }, [getAudioContext])

  const playEndCall = useCallback(() => {
    const audioContext = getAudioContext()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.frequency.value = 350
    oscillator.type = "sine"
    gainNode.gain.value = 0.15

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.start()

    setTimeout(() => {
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.3)
      setTimeout(() => {
        oscillator.stop()
      }, 300)
    }, 200)
  }, [getAudioContext])

  return { playDTMF, playRingback, playBusyTone, playEndCall }
}
