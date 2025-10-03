"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useGame } from "@/lib/game-context"
import { TrendingUp, Shield } from "lucide-react"
import Image from "next/image"

export function WelcomeScreen() {
  const { updateStage } = useGame()

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-8 md:p-12 text-center space-y-6 animate-in fade-in duration-700 bg-card/80 backdrop-blur-xl border-primary/20">
        <div className="flex justify-center mb-4">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl animate-pulse" />
            <div className="relative bg-primary/10 text-primary-foreground w-32 h-32 rounded-full overflow-hidden flex items-center justify-center border-2 border-primary/30">
              <Image
                src="/characters/player-investor.jpg"
                alt="Investor Character"
                width={120}
                height={120}
                className="object-contain"
              />
            </div>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-balance text-foreground">
          Welcome to Re City created for Re Community by{" "}
          <a
            href="https://x.com/0xCryptoOracles"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 transition-colors underline decoration-primary/30 hover:decoration-primary/60"
          >
            x.com/0xCryptoOracles
          </a>
        </h1>

        <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
          An interactive journey to learn how Re Protocol works. Make investment decisions, manage risks, and discover
          the difference between high-yield and stable strategies.
        </p>

        <div className="grid md:grid-cols-2 gap-4 pt-4">
          <div className="p-4 rounded-lg bg-primary/5 border border-primary/30 hover:bg-primary/10 transition-all duration-300">
            <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold text-primary mb-1">Alpha Road</h3>
            <p className="text-sm text-muted-foreground">High risk, high reward strategy</p>
          </div>

          <div className="p-4 rounded-lg bg-basis/5 border border-basis/30 hover:bg-basis/10 transition-all duration-300">
            <Shield className="w-8 h-8 text-basis mx-auto mb-2" />
            <h3 className="font-semibold text-basis mb-1">Basis Road</h3>
            <p className="text-sm text-muted-foreground">Stable, predictable returns</p>
          </div>
        </div>

        <div className="pt-6">
          <Button
            size="lg"
            className="text-lg px-8 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
            onClick={() => updateStage("kyc")}
          >
            Start Your Journey
          </Button>
        </div>

        <p className="text-xs text-muted-foreground pt-4">
          Complete 7 days of investment rounds to earn your Re Investor Certificate
        </p>
      </Card>
    </div>
  )
}
