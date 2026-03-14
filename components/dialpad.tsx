"use client"

import { useDTMFSounds } from "@/hooks/use-dtmf-sounds"
import { cn } from "@/lib/utils"

interface DialpadProps {
  onKeyPress: (key: string) => void
  disabled?: boolean
}

const KEYS = [
  { key: "1", sub: "" },
  { key: "2", sub: "ABC" },
  { key: "3", sub: "DEF" },
  { key: "4", sub: "GHI" },
  { key: "5", sub: "JKL" },
  { key: "6", sub: "MNO" },
  { key: "7", sub: "PQRS" },
  { key: "8", sub: "TUV" },
  { key: "9", sub: "WXYZ" },
  { key: "*", sub: "" },
  { key: "0", sub: "+" },
  { key: "#", sub: "" },
]

export function Dialpad({ onKeyPress, disabled }: DialpadProps) {
  const { playDTMF } = useDTMFSounds()

  const handleKeyPress = (key: string) => {
    if (disabled) return
    playDTMF(key)
    onKeyPress(key)
  }

  return (
    <div className="grid grid-cols-3 gap-3">
      {KEYS.map(({ key, sub }) => (
        <button
          key={key}
          onClick={() => handleKeyPress(key)}
          disabled={disabled}
          className={cn(
            "group relative flex flex-col items-center justify-center",
            "w-16 h-16 md:w-[72px] md:h-[72px]",
            "rounded bg-secondary border border-border",
            "text-foreground transition-all duration-100",
            "hover:bg-muted hover:border-foreground/20",
            "active:bg-foreground active:text-background active:border-foreground",
            "disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-secondary"
          )}
        >
          <span className="text-xl md:text-2xl font-medium">{key}</span>
          {sub && (
            <span className="text-[8px] tracking-[0.15em] text-muted-foreground group-active:text-background/70 mt-0.5">
              {sub}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
