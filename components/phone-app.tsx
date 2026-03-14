"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { Phone, PhoneOff, Settings, Volume2, VolumeX, Mic, MicOff, ArrowLeft, Users, Webhook } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CountrySelector } from "./country-selector"
import { Dialpad } from "./dialpad"
import { PhoneDisplay } from "./phone-display"
import { CallHistory } from "./call-history"
import { ContactsPanel } from "./contacts-panel"
import { Country, CallRecord, COUNTRIES, Contact } from "@/lib/types"
import { useDTMFSounds } from "@/hooks/use-dtmf-sounds"
import { cn } from "@/lib/utils"

interface PhoneAppProps {
  onBack?: () => void
}

async function sendWebhook(data: {
  phoneNumber: string
  countryName: string
  countryCode: string
  callId: string
  status: "started" | "ended" | "missed"
  duration?: number
}) {
  try {
    await fetch("/api/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        timestamp: Date.now(),
      }),
    })
  } catch (error) {
    console.error("Webhook error:", error)
  }
}

export function PhoneApp({ onBack }: PhoneAppProps) {
  const [phoneNumber, setPhoneNumber] = useState("")
  const [selectedCountry, setSelectedCountry] = useState<Country>(COUNTRIES[0])
  const [callStatus, setCallStatus] = useState<"idle" | "calling" | "connected" | "ended">("idle")
  const [callDuration, setCallDuration] = useState(0)
  const [callHistory, setCallHistory] = useState<CallRecord[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [isMuted, setIsMuted] = useState(false)
  const [isSpeaker, setIsSpeaker] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [activeTab, setActiveTab] = useState<"history" | "contacts">("history")
  const [webhookStatus, setWebhookStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  
  const { playRingback, playEndCall, playBusyTone } = useDTMFSounds()
  const ringbackRef = useRef<(() => void) | null>(null)
  const callTimerRef = useRef<NodeJS.Timeout | null>(null)
  const durationTimerRef = useRef<NodeJS.Timeout | null>(null)
  const currentCallIdRef = useRef<string>("")

  useEffect(() => {
    const savedHistory = localStorage.getItem("voip-call-history")
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory)
        setCallHistory(parsed.map((call: CallRecord) => ({
          ...call,
          timestamp: new Date(call.timestamp)
        })))
      } catch {
        // Invalid data
      }
    }

    const savedContacts = localStorage.getItem("voip-contacts")
    if (savedContacts) {
      try {
        setContacts(JSON.parse(savedContacts))
      } catch {
        // Invalid data
      }
    }

    const savedSound = localStorage.getItem("voip-sound-enabled")
    if (savedSound !== null) {
      setSoundEnabled(JSON.parse(savedSound))
    }
  }, [])

  useEffect(() => {
    if (callHistory.length > 0) {
      localStorage.setItem("voip-call-history", JSON.stringify(callHistory))
    }
  }, [callHistory])

  useEffect(() => {
    localStorage.setItem("voip-contacts", JSON.stringify(contacts))
  }, [contacts])

  useEffect(() => {
    localStorage.setItem("voip-sound-enabled", JSON.stringify(soundEnabled))
  }, [soundEnabled])

  const handleKeyPress = useCallback((key: string) => {
    if (phoneNumber.length < 15 && callStatus === "idle") {
      setPhoneNumber((prev) => prev + key)
    }
  }, [phoneNumber.length, callStatus])

  const handleDelete = useCallback(() => {
    setPhoneNumber((prev) => prev.slice(0, -1))
  }, [])

  const handleCall = useCallback(async () => {
    if (phoneNumber.length < 6) return

    const callId = `CALL-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    currentCallIdRef.current = callId

    setCallStatus("calling")
    setCallDuration(0)
    setIsMuted(false)
    setIsSpeaker(false)
    setWebhookStatus("sending")
    
    // Send webhook for call start
    await sendWebhook({
      phoneNumber,
      countryName: selectedCountry.name,
      countryCode: selectedCountry.dialCode,
      callId,
      status: "started",
    })
    setWebhookStatus("sent")
    setTimeout(() => setWebhookStatus("idle"), 2000)
    
    if (soundEnabled) {
      ringbackRef.current = playRingback()
    }

    const connectTime = 2000 + Math.random() * 2000
    callTimerRef.current = setTimeout(() => {
      if (ringbackRef.current) {
        ringbackRef.current()
        ringbackRef.current = null
      }

      if (Math.random() > 0.15) {
        setCallStatus("connected")
        
        durationTimerRef.current = setInterval(() => {
          setCallDuration((prev) => prev + 1)
        }, 1000)

        const callLength = 8000 + Math.random() * 20000
        callTimerRef.current = setTimeout(() => {
          handleEndCall()
        }, callLength)
      } else {
        if (soundEnabled) {
          const stopBusy = playBusyTone()
          setTimeout(() => {
            stopBusy()
            setCallStatus("idle")
          }, 2000)
        } else {
          setCallStatus("idle")
        }
      }
    }, connectTime)
  }, [phoneNumber, selectedCountry, playRingback, playBusyTone, soundEnabled])

  const handleEndCall = useCallback(async () => {
    if (ringbackRef.current) {
      ringbackRef.current()
      ringbackRef.current = null
    }
    
    if (callTimerRef.current) {
      clearTimeout(callTimerRef.current)
      callTimerRef.current = null
    }
    if (durationTimerRef.current) {
      clearInterval(durationTimerRef.current)
      durationTimerRef.current = null
    }

    if (soundEnabled) {
      playEndCall()
    }

    const finalDuration = callDuration
    
    if (callStatus !== "idle") {
      // Send webhook for call end
      setWebhookStatus("sending")
      await sendWebhook({
        phoneNumber,
        countryName: selectedCountry.name,
        countryCode: selectedCountry.dialCode,
        callId: currentCallIdRef.current,
        status: finalDuration > 0 ? "ended" : "missed",
        duration: finalDuration,
      })
      setWebhookStatus("sent")
      setTimeout(() => setWebhookStatus("idle"), 2000)

      const newCall: CallRecord = {
        id: currentCallIdRef.current,
        phoneNumber: `${selectedCountry.dialCode} ${phoneNumber}`,
        countryCode: selectedCountry.code,
        countryName: selectedCountry.name,
        duration: finalDuration,
        timestamp: new Date(),
        status: finalDuration > 0 ? "completed" : "missed",
        favorite: false,
      }
      setCallHistory((prev) => [newCall, ...prev.slice(0, 99)])
    }

    setCallStatus("ended")
    
    setTimeout(() => {
      setCallStatus("idle")
      setCallDuration(0)
    }, 1500)
  }, [callStatus, callDuration, phoneNumber, selectedCountry, playEndCall, soundEnabled])

  const handleHistoryCall = useCallback((number: string, countryCode: string) => {
    const country = COUNTRIES.find((c) => c.code === countryCode)
    if (country) {
      setSelectedCountry(country)
      const numberOnly = number.replace(country.dialCode, "").trim()
      setPhoneNumber(numberOnly)
    }
  }, [])

  const handleContactCall = useCallback((contact: Contact) => {
    const country = COUNTRIES.find((c) => c.code === contact.countryCode)
    if (country) {
      setSelectedCountry(country)
      setPhoneNumber(contact.phoneNumber)
    }
  }, [])

  const clearHistory = useCallback(() => {
    setCallHistory([])
    localStorage.removeItem("voip-call-history")
  }, [])

  const toggleFavorite = useCallback((id: string) => {
    setCallHistory((prev) =>
      prev.map((call) =>
        call.id === id ? { ...call, favorite: !call.favorite } : call
      )
    )
  }, [])

  const deleteCall = useCallback((id: string) => {
    setCallHistory((prev) => prev.filter((call) => call.id !== id))
  }, [])

  const addContact = useCallback((contact: Omit<Contact, "id">) => {
    const newContact: Contact = {
      ...contact,
      id: Date.now().toString(),
    }
    setContacts((prev) => [...prev, newContact])
  }, [])

  const deleteContact = useCallback((id: string) => {
    setContacts((prev) => prev.filter((c) => c.id !== id))
  }, [])

  const isInCall = callStatus === "calling" || callStatus === "connected"

  return (
    <div className="min-h-screen bg-background">
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-6 pb-4 border-b border-border">
          <div className="flex items-center gap-4">
            {onBack && (
              <Button
                variant="ghost"
                size="icon"
                onClick={onBack}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            )}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-foreground rounded flex items-center justify-center">
                <Phone className="w-4 h-4 text-background" />
              </div>
              <span className="font-semibold text-foreground tracking-tight">VOIP</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Webhook status */}
            <div className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded text-xs border transition-colors",
              webhookStatus === "sending" && "border-foreground/20 text-muted-foreground",
              webhookStatus === "sent" && "border-foreground/20 text-foreground",
              webhookStatus === "error" && "border-destructive/30 text-destructive",
              webhookStatus === "idle" && "border-border text-muted-foreground"
            )}>
              <Webhook className="w-3.5 h-3.5" />
              <span>
                {webhookStatus === "sending" ? "Envoi..." : 
                 webhookStatus === "sent" ? "Webhook OK" : 
                 webhookStatus === "error" ? "Erreur" : "Webhook"}
              </span>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={cn(
                "text-muted-foreground hover:text-foreground",
                !soundEnabled && "text-muted-foreground/50"
              )}
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </header>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Phone section */}
          <div className="lg:col-span-3 order-1">
            <div className="bg-card border border-border rounded-lg p-6">
              {/* Country selector */}
              <div className="mb-6">
                <label className="text-xs text-muted-foreground mb-2 block uppercase tracking-wider">
                  Destination
                </label>
                <CountrySelector
                  selectedCountry={selectedCountry}
                  onSelect={setSelectedCountry}
                />
              </div>

              {/* Phone display */}
              <PhoneDisplay
                phoneNumber={phoneNumber}
                country={selectedCountry}
                onDelete={handleDelete}
                callStatus={callStatus}
                callDuration={callDuration}
              />

              {/* In-call controls */}
              {isInCall && (
                <div className="flex justify-center gap-3 mb-6">
                  <Button
                    variant="outline"
                    size="icon"
                    className={cn(
                      "w-12 h-12 rounded-lg border-border",
                      isMuted && "bg-foreground/10 border-foreground/20"
                    )}
                    onClick={() => setIsMuted(!isMuted)}
                  >
                    {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className={cn(
                      "w-12 h-12 rounded-lg border-border",
                      isSpeaker && "bg-foreground/10 border-foreground/20"
                    )}
                    onClick={() => setIsSpeaker(!isSpeaker)}
                  >
                    <Volume2 className="w-5 h-5" />
                  </Button>
                </div>
              )}

              {/* Dialpad */}
              <div className="flex justify-center mb-8">
                <Dialpad 
                  onKeyPress={handleKeyPress} 
                  disabled={isInCall}
                />
              </div>

              {/* Call buttons */}
              <div className="flex justify-center gap-4">
                {!isInCall ? (
                  <Button
                    size="lg"
                    className={cn(
                      "w-16 h-16 rounded-full transition-all",
                      "bg-foreground hover:bg-foreground/90 text-background",
                      "disabled:opacity-30"
                    )}
                    onClick={handleCall}
                    disabled={phoneNumber.length < 6 || callStatus === "ended"}
                  >
                    <Phone className="w-6 h-6" />
                  </Button>
                ) : (
                  <Button
                    size="lg"
                    className={cn(
                      "w-16 h-16 rounded-full transition-all",
                      "bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                    )}
                    onClick={handleEndCall}
                  >
                    <PhoneOff className="w-6 h-6" />
                  </Button>
                )}
              </div>

              {!isInCall && phoneNumber.length === 0 && (
                <p className="text-center text-xs text-muted-foreground mt-6">
                  Entrez un numero de telephone
                </p>
              )}
            </div>
          </div>

          {/* Side panel */}
          <div className="lg:col-span-2 order-2">
            <div className="bg-card border border-border rounded-lg p-6 h-full min-h-[600px]">
              {/* Tabs */}
              <div className="flex gap-1 mb-6 p-1 bg-secondary rounded">
                <button
                  onClick={() => setActiveTab("history")}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded text-sm transition-all",
                    activeTab === "history"
                      ? "bg-card text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Phone className="w-4 h-4" />
                  Historique
                </button>
                <button
                  onClick={() => setActiveTab("contacts")}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded text-sm transition-all",
                    activeTab === "contacts"
                      ? "bg-card text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Users className="w-4 h-4" />
                  Contacts
                </button>
              </div>

              {activeTab === "history" ? (
                <CallHistory
                  calls={callHistory}
                  onCall={handleHistoryCall}
                  onClear={clearHistory}
                  onToggleFavorite={toggleFavorite}
                  onDelete={deleteCall}
                />
              ) : (
                <ContactsPanel
                  contacts={contacts}
                  onCall={handleContactCall}
                  onAdd={addContact}
                  onDelete={deleteContact}
                  countries={COUNTRIES}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
