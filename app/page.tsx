"use client"

import { useState } from "react"
import { WelcomeScreen } from "@/components/welcome-screen"
import { PhoneApp } from "@/components/phone-app"

export default function Home() {
  const [showApp, setShowApp] = useState(false)

  if (!showApp) {
    return <WelcomeScreen onStart={() => setShowApp(true)} />
  }

  return <PhoneApp onBack={() => setShowApp(false)} />
}
