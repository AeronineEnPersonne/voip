"use client"

import { Phone, ArrowRight, Zap, Shield, Globe2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface WelcomeScreenProps {
  onStart: () => void
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-foreground rounded flex items-center justify-center">
              <Phone className="w-4 h-4 text-background" />
            </div>
            <span className="font-semibold text-foreground tracking-tight">VOIP</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <span className="hover:text-foreground cursor-pointer transition-colors">Fonctionnalites</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Tarifs</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Documentation</span>
          </nav>
          <Button onClick={onStart} variant="outline" size="sm" className="border-border">
            Ouvrir
          </Button>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-foreground animate-pulse" />
            Systeme operationnel
          </div>
          
          <h1 className="text-4xl md:text-6xl font-semibold text-foreground tracking-tight leading-tight text-balance">
            Telephonie VoIP professionnelle
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Passez des appels vers plus de 50 pays avec une qualite audio HD. 
            Integration webhook et suivi en temps reel.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button onClick={onStart} size="lg" className="gap-2 px-8">
              Lancer l'application
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </main>

      {/* Features */}
      <section className="border-t border-border">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded border border-border flex items-center justify-center">
                <Globe2 className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="font-medium text-foreground">50+ Pays</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Couverture internationale avec indicatifs automatiques.
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-10 h-10 rounded border border-border flex items-center justify-center">
                <Zap className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="font-medium text-foreground">Webhooks</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Notifications Discord en temps reel pour chaque appel.
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-10 h-10 rounded border border-border flex items-center justify-center">
                <Shield className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="font-medium text-foreground">Securise</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Chiffrement bout en bout et historique local.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-xs text-muted-foreground">
          <span>VOIP System v1.0</span>
          <span>Simulation - Demo uniquement</span>
        </div>
      </footer>
    </div>
  )
}
