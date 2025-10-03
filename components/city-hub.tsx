"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useGame } from "@/lib/game-context"
import { Sparkles } from "lucide-react"
import Image from "next/image"

export function CityHub() {
  const { updateStage } = useGame()

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="max-w-6xl w-full space-y-8 animate-in fade-in duration-700">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Sparkles className="w-12 h-12 text-primary animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Welcome to Re City</h1>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            You stand at the city square. Two advisors await to guide you on different investment paths. Choose wisely!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 pt-8">
          {/* Alpha Advisor */}
          <Card className="p-8 space-y-6 hover:shadow-xl transition-all duration-300 border-2 hover:border-alpha/50 group">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-alpha/20 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative w-32 h-32 rounded-full overflow-hidden bg-alpha/10 flex items-center justify-center">
                  <Image
                    src="/characters/alpha-advisor.jpg"
                    alt="Alpha Advisor"
                    width={120}
                    height={120}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-alpha">Alpha</h2>
              <p className="text-sm text-muted-foreground italic">"Fortune favors the bold!"</p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-alpha/10 border border-alpha/20">
                <h3 className="font-semibold mb-2 text-alpha">Alpha Road (reUSDe)</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-alpha mt-0.5">•</span>
                    <span>High yield: 15-23% APY</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-alpha mt-0.5">•</span>
                    <span>Insurance underwriting strategy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-alpha mt-0.5">•</span>
                    <span>Risk: Catastrophic events can reduce returns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-alpha mt-0.5">•</span>
                    <span>Best for: Risk-tolerant investors</span>
                  </li>
                </ul>
              </div>

              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                <p className="text-xs text-destructive font-medium">
                  ⚠️ Warning: High volatility. Potential for significant losses during insurance payouts.
                </p>
              </div>
            </div>

            <Button
              className="w-full bg-alpha hover:bg-alpha/90 text-alpha-foreground"
              size="lg"
              onClick={() => updateStage("strategy-selection")}
            >
              Choose Alpha Road
            </Button>
          </Card>

          {/* Basis Advisor */}
          <Card className="p-8 space-y-6 hover:shadow-xl transition-all duration-300 border-2 hover:border-basis/50 group">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-basis/20 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative w-32 h-32 rounded-full overflow-hidden bg-basis/10 flex items-center justify-center">
                  <Image
                    src="/characters/basis-advisor.jpg"
                    alt="Basis Advisor"
                    width={120}
                    height={120}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-basis">Basis</h2>
              <p className="text-sm text-muted-foreground italic">"Steady wins the race."</p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-basis/10 border border-basis/20">
                <h3 className="font-semibold mb-2 text-basis">Basis Road (reUSD)</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-basis mt-0.5">•</span>
                    <span>Stable yield: 6-10% APY</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-basis mt-0.5">•</span>
                    <span>Stability vault strategy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-basis mt-0.5">•</span>
                    <span>Risk: Very low, predictable returns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-basis mt-0.5">•</span>
                    <span>Best for: Conservative investors</span>
                  </li>
                </ul>
              </div>

              <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                <p className="text-xs text-green-600 dark:text-green-400 font-medium">
                  ✓ Safe: Consistent returns with minimal volatility.
                </p>
              </div>
            </div>

            <Button
              className="w-full bg-basis hover:bg-basis/90 text-basis-foreground"
              size="lg"
              onClick={() => updateStage("strategy-selection")}
            >
              Choose Basis Road
            </Button>
          </Card>
        </div>

        <div className="text-center pt-4">
          <p className="text-sm text-muted-foreground">
            You can only choose one path. Choose based on your risk tolerance and investment goals.
          </p>
        </div>
      </div>
    </div>
  )
}
