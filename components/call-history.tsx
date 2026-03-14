"use client"

import { Phone, PhoneIncoming, PhoneMissed, PhoneOutgoing, Trash2, Search, Star, StarOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CallRecord, COUNTRIES } from "@/lib/types"
import { formatDistanceToNow } from "date-fns"
import { fr } from "date-fns/locale"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface CallHistoryProps {
  calls: CallRecord[]
  onCall: (phoneNumber: string, countryCode: string) => void
  onClear: () => void
  onToggleFavorite?: (id: string) => void
  onDelete?: (id: string) => void
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  if (mins === 0) return `${secs}s`
  return `${mins}m ${secs}s`
}

function getStatusIcon(status: CallRecord["status"]) {
  switch (status) {
    case "completed":
      return <PhoneOutgoing className="w-3.5 h-3.5 text-foreground" />
    case "missed":
      return <PhoneMissed className="w-3.5 h-3.5 text-destructive" />
    case "outgoing":
      return <PhoneIncoming className="w-3.5 h-3.5 text-foreground" />
    default:
      return <Phone className="w-3.5 h-3.5 text-muted-foreground" />
  }
}

export function CallHistory({ calls, onCall, onClear, onToggleFavorite, onDelete }: CallHistoryProps) {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<"all" | "favorites" | "missed">("all")

  const getCountryFlag = (code: string) => {
    return COUNTRIES.find((c) => c.code === code)?.flag || ""
  }

  const filteredCalls = calls.filter((call) => {
    const matchesSearch = call.phoneNumber.includes(search) || call.countryName.toLowerCase().includes(search.toLowerCase())
    if (filter === "favorites") return matchesSearch && call.favorite
    if (filter === "missed") return matchesSearch && call.status === "missed"
    return matchesSearch
  })

  if (calls.length === 0) {
    return (
      <div className="h-full flex flex-col">
        <div className="flex items-center gap-2 mb-6">
          <h2 className="text-sm font-medium text-foreground uppercase tracking-wider">Historique</h2>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
          <div className="w-12 h-12 rounded border border-border flex items-center justify-center mb-4">
            <Phone className="w-5 h-5 opacity-40" />
          </div>
          <p className="text-sm">Aucun appel</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-medium text-foreground uppercase tracking-wider">Historique</h2>
          <span className="text-xs text-muted-foreground">
            {calls.length}
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-destructive"
          onClick={onClear}
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Rechercher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 h-9 bg-secondary border-border text-sm"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        {(["all", "favorites", "missed"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-3 py-1.5 text-xs transition-colors rounded",
              filter === f 
                ? "bg-foreground text-background" 
                : "bg-secondary text-muted-foreground hover:text-foreground"
            )}
          >
            {f === "all" && "Tous"}
            {f === "favorites" && "Favoris"}
            {f === "missed" && "Manques"}
          </button>
        ))}
      </div>

      {/* Call list */}
      <ScrollArea className="flex-1 -mx-2">
        <div className="space-y-1 px-2">
          {filteredCalls.length === 0 ? (
            <p className="text-center text-muted-foreground py-8 text-sm">
              Aucun resultat
            </p>
          ) : (
            filteredCalls.map((call) => (
              <div
                key={call.id}
                className="group relative p-3 rounded bg-secondary/50 border border-border hover:border-foreground/20 transition-all"
              >
                <button
                  onClick={() => onCall(call.phoneNumber, call.countryCode)}
                  className="w-full text-left"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-9 h-9 rounded bg-card border border-border">
                      <span className="text-base">{getCountryFlag(call.countryCode)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(call.status)}
                        <span className="font-mono text-sm text-foreground truncate">
                          {call.phoneNumber}
                        </span>
                        {call.favorite && (
                          <Star className="w-3 h-3 text-foreground fill-foreground" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span>{call.countryName}</span>
                        <span className="opacity-30">|</span>
                        <span>{formatDuration(call.duration)}</span>
                      </div>
                      <p className="text-xs text-muted-foreground/60 mt-1">
                        {formatDistanceToNow(new Date(call.timestamp), {
                          addSuffix: true,
                          locale: fr,
                        })}
                      </p>
                    </div>
                  </div>
                </button>

                {/* Actions */}
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {onToggleFavorite && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-foreground"
                      onClick={(e) => {
                        e.stopPropagation()
                        onToggleFavorite(call.id)
                      }}
                    >
                      {call.favorite ? (
                        <Star className="w-3.5 h-3.5 fill-foreground text-foreground" />
                      ) : (
                        <StarOff className="w-3.5 h-3.5" />
                      )}
                    </Button>
                  )}
                  {onDelete && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                      onClick={(e) => {
                        e.stopPropagation()
                        onDelete(call.id)
                      }}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
