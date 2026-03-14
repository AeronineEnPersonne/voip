"use client"

import { useState } from "react"
import { ChevronDown, Search, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Country, COUNTRIES } from "@/lib/types"
import { cn } from "@/lib/utils"

interface CountrySelectorProps {
  selectedCountry: Country
  onSelect: (country: Country) => void
}

export function CountrySelector({ selectedCountry, onSelect }: CountrySelectorProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")

  const filteredCountries = COUNTRIES.filter(
    (country) =>
      country.name.toLowerCase().includes(search.toLowerCase()) ||
      country.dialCode.includes(search)
  )

  const groupedCountries = filteredCountries.reduce((acc, country) => {
    const letter = country.name[0].toUpperCase()
    if (!acc[letter]) acc[letter] = []
    acc[letter].push(country)
    return acc
  }, {} as Record<string, Country[]>)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full h-12 justify-between px-4",
            "bg-secondary border-border text-foreground",
            "hover:bg-muted hover:border-foreground/20"
          )}
        >
          <span className="flex items-center gap-3">
            <span className="text-xl">{selectedCountry.flag}</span>
            <span className="font-medium">{selectedCountry.name}</span>
            <span className="text-muted-foreground font-mono text-sm">{selectedCountry.dialCode}</span>
          </span>
          <ChevronDown className={cn(
            "h-4 w-4 text-muted-foreground transition-transform",
            open && "rotate-180"
          )} />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0 bg-card border-border" align="start">
        {/* Search */}
        <div className="p-3 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher..."
              className="pl-9 h-9 bg-secondary border-border text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
          </div>
        </div>

        {/* Country list */}
        <ScrollArea className="h-72">
          <div className="p-2">
            {Object.entries(groupedCountries).map(([letter, countries]) => (
              <div key={letter}>
                <p className="px-3 py-1.5 text-xs text-muted-foreground sticky top-0 bg-card">
                  {letter}
                </p>
                {countries.map((country) => {
                  const isSelected = country.code === selectedCountry.code
                  return (
                    <button
                      key={country.code}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2 rounded",
                        "text-foreground transition-all",
                        isSelected 
                          ? "bg-foreground/10" 
                          : "hover:bg-secondary"
                      )}
                      onClick={() => {
                        onSelect(country)
                        setOpen(false)
                        setSearch("")
                      }}
                    >
                      <span className="text-lg">{country.flag}</span>
                      <span className="flex-1 text-left text-sm">{country.name}</span>
                      <span className="text-xs text-muted-foreground font-mono">{country.dialCode}</span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-foreground" />
                      )}
                    </button>
                  )
                })}
              </div>
            ))}
            {filteredCountries.length === 0 && (
              <p className="text-center text-muted-foreground py-8 text-sm">
                Aucun pays
              </p>
            )}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  )
}
