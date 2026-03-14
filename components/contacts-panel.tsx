"use client"

import { useState } from "react"
import { Plus, Search, Trash2, Phone, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Contact, Country } from "@/lib/types"

interface ContactsPanelProps {
  contacts: Contact[]
  onCall: (contact: Contact) => void
  onAdd: (contact: Omit<Contact, "id">) => void
  onDelete: (id: string) => void
  countries: Country[]
}

export function ContactsPanel({ contacts, onCall, onAdd, onDelete, countries }: ContactsPanelProps) {
  const [search, setSearch] = useState("")
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [newName, setNewName] = useState("")
  const [newNumber, setNewNumber] = useState("")
  const [newCountry, setNewCountry] = useState(countries[0].code)

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(search.toLowerCase()) ||
    contact.phoneNumber.includes(search)
  )

  const handleAdd = () => {
    if (newName.trim() && newNumber.trim()) {
      onAdd({
        name: newName.trim(),
        phoneNumber: newNumber.trim(),
        countryCode: newCountry,
      })
      setNewName("")
      setNewNumber("")
      setNewCountry(countries[0].code)
      setIsAddOpen(false)
    }
  }

  const getCountry = (code: string) => countries.find((c) => c.code === code)

  if (contacts.length === 0 && !search) {
    return (
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-medium text-foreground uppercase tracking-wider">Contacts</h2>
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline" className="border-border">
                <Plus className="w-4 h-4 mr-1" />
                Ajouter
              </Button>
            </DialogTrigger>
            <AddContactDialog
              countries={countries}
              newName={newName}
              setNewName={setNewName}
              newNumber={newNumber}
              setNewNumber={setNewNumber}
              newCountry={newCountry}
              setNewCountry={setNewCountry}
              onAdd={handleAdd}
              onClose={() => setIsAddOpen(false)}
            />
          </Dialog>
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
          <div className="w-12 h-12 rounded border border-border flex items-center justify-center mb-4">
            <User className="w-5 h-5 opacity-40" />
          </div>
          <p className="text-sm">Aucun contact</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-medium text-foreground uppercase tracking-wider">Contacts</h2>
          <span className="text-xs text-muted-foreground">
            {contacts.length}
          </span>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button size="icon" variant="ghost" className="h-8 w-8">
              <Plus className="w-4 h-4" />
            </Button>
          </DialogTrigger>
          <AddContactDialog
            countries={countries}
            newName={newName}
            setNewName={setNewName}
            newNumber={newNumber}
            setNewNumber={setNewNumber}
            newCountry={newCountry}
            setNewCountry={setNewCountry}
            onAdd={handleAdd}
            onClose={() => setIsAddOpen(false)}
          />
        </Dialog>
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

      {/* Contact list */}
      <ScrollArea className="flex-1 -mx-2">
        <div className="space-y-1 px-2">
          {filteredContacts.length === 0 ? (
            <p className="text-center text-muted-foreground py-8 text-sm">
              Aucun contact
            </p>
          ) : (
            filteredContacts.map((contact) => {
              const country = getCountry(contact.countryCode)
              return (
                <div
                  key={contact.id}
                  className="group relative p-3 rounded bg-secondary/50 border border-border hover:border-foreground/20 transition-all"
                >
                  <button
                    onClick={() => onCall(contact)}
                    className="w-full text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded bg-card border border-border flex items-center justify-center">
                        <span className="text-xs font-medium text-foreground">
                          {contact.name.slice(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-foreground truncate">
                          {contact.name}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                          <span>{country?.flag}</span>
                          <span className="font-mono">{country?.dialCode} {contact.phoneNumber}</span>
                        </div>
                      </div>
                      <Phone className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation()
                      onDelete(contact.id)
                    }}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              )
            })
          )}
        </div>
      </ScrollArea>
    </div>
  )
}

interface AddContactDialogProps {
  countries: Country[]
  newName: string
  setNewName: (name: string) => void
  newNumber: string
  setNewNumber: (number: string) => void
  newCountry: string
  setNewCountry: (country: string) => void
  onAdd: () => void
  onClose: () => void
}

function AddContactDialog({
  countries,
  newName,
  setNewName,
  newNumber,
  setNewNumber,
  newCountry,
  setNewCountry,
  onAdd,
  onClose,
}: AddContactDialogProps) {
  const selectedCountry = countries.find((c) => c.code === newCountry)

  return (
    <DialogContent className="bg-card border-border sm:max-w-md">
      <DialogHeader>
        <DialogTitle className="text-foreground">Nouveau contact</DialogTitle>
      </DialogHeader>
      <div className="space-y-4 pt-4">
        <div>
          <label className="text-xs text-muted-foreground mb-2 block uppercase tracking-wider">Nom</label>
          <Input
            placeholder="Nom du contact"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="bg-secondary border-border"
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-2 block uppercase tracking-wider">Pays</label>
          <Select value={newCountry} onValueChange={setNewCountry}>
            <SelectTrigger className="bg-secondary border-border">
              <SelectValue>
                {selectedCountry && (
                  <span className="flex items-center gap-2">
                    <span>{selectedCountry.flag}</span>
                    <span>{selectedCountry.name}</span>
                    <span className="text-muted-foreground">{selectedCountry.dialCode}</span>
                  </span>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="bg-card border-border max-h-60">
              {countries.map((country) => (
                <SelectItem key={country.code} value={country.code}>
                  <span className="flex items-center gap-2">
                    <span>{country.flag}</span>
                    <span>{country.name}</span>
                    <span className="text-muted-foreground text-sm">{country.dialCode}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-2 block uppercase tracking-wider">Numero</label>
          <Input
            placeholder="612345678"
            value={newNumber}
            onChange={(e) => setNewNumber(e.target.value.replace(/\D/g, ""))}
            className="bg-secondary border-border font-mono"
          />
        </div>
        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            className="flex-1 border-border"
            onClick={onClose}
          >
            Annuler
          </Button>
          <Button
            className="flex-1"
            onClick={onAdd}
            disabled={!newName.trim() || !newNumber.trim()}
          >
            Ajouter
          </Button>
        </div>
      </div>
    </DialogContent>
  )
}
