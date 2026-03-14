"use client"

import { Delete, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Country } from "@/lib/types"
import { cn } from "@/lib/utils"

interface PhoneDisplayProps {
  phoneNumber: string
  country: Country
  onDelete: () => void
  callStatus?: "idle" | "calling" | "connected" | "ended"
  callDuration?: number
}

function formatPhoneNumber(number: string): string {
  if (number.length <= 3) return number
  if (number.length <= 6) return `${number.slice(0, 3)} ${number.slice(3)}`
  if (number.length <= 9) return `${number.slice(0, 3)} ${number.slice(3, 6)} ${number.slice(6)}`
  return `${number.slice(0, 3)} ${number.slice(3, 6)} ${number.slice(6, 9)} ${number.slice(9)}`
}

function formatCallDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
}

export function PhoneDisplay({
  phoneNumber,
  country,
  onDelete,
  callStatus = "idle",
  callDuration = 0,
}: PhoneDisplayProps) {
  const getStatusText = () => {
    switch (callStatus) {
      case "calling":
        return "Connexion..."
      case "connected":
        return formatCallDuration(callDuration)
      case "ended":
        return "Termine"
      default:
        return null
    }
  }

  const isInCall = callStatus === "calling" || callStatus === "connected"

  return (
    <div className="mb-8">
      {/* Phone number display */}
      <div className="relative">
        <div className={cn(
          "flex items-center justify-center min-h-[72px] rounded border",
          "bg-secondary/50 border-border",
          isInCall && "border-foreground/20"
        )}>
          {isInCall ? (
            <div className="flex items-center gap-4">
              <div className={cn(
                "w-10 h-10 rounded flex items-center justify-center border",
                callStatus === "calling" ? "border-foreground/20 animate-pulse" : "border-foreground/30"
              )}>
                <Phone className="w-5 h-5 text-foreground" />
              </div>
              <div className="text-center">
                <p className="text-xl font-mono text-foreground tracking-wider">
                  {country.dialCode} {formatPhoneNumber(phoneNumber)}
                </p>
                <p className={cn(
                  "text-sm mt-1 font-mono",
                  callStatus === "calling" && "text-muted-foreground animate-pulse",
                  callStatus === "connected" && "text-foreground",
                  callStatus === "ended" && "text-muted-foreground"
                )}>
                  {getStatusText()}
                </p>
              </div>
            </div>
          ) : (
            <>
              <span className={cn(
                "text-2xl md:text-3xl font-light tracking-wider font-mono",
                phoneNumber ? "text-foreground" : "text-muted-foreground"
              )}>
                {phoneNumber ? (
                  <>
                    <span className="text-muted-foreground">{country.dialCode}</span>
                    {" "}{formatPhoneNumber(phoneNumber)}
                  </>
                ) : (
                  "..."
                )}
              </span>
              {phoneNumber && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-3 text-muted-foreground hover:text-foreground"
                  onClick={onDelete}
                >
                  <Delete className="w-5 h-5" />
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
