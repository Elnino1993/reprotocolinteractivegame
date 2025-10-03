"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useGame } from "@/lib/game-context"
import { STRATEGY_INFO } from "@/lib/game-types"
import { Award, TrendingUp, Calendar, Target, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

export function CompletionCertificate() {
  const { gameState, resetGame } = useGame()

  const strategyInfo = gameState.selectedStrategy ? STRATEGY_INFO[gameState.selectedStrategy] : null
  const investedAmount = gameState.originalInvestment
  const roi = investedAmount > 0 ? ((gameState.totalYield / investedAmount) * 100).toFixed(2) : "0.00"

  const performanceRating =
    Number.parseFloat(roi) > 50 ? "Excellent" : Number.parseFloat(roi) > 20 ? "Good" : "Learning"

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
      <div className="max-w-4xl w-full space-y-6 animate-in fade-in zoom-in duration-700">
        {/* Certificate Card */}
        <Card className="p-8 md:p-12 border-4 border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 shadow-2xl">
          <div className="text-center space-y-6">
            {/* Award Icon */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl animate-pulse" />
                <div className="relative bg-primary text-primary-foreground w-24 h-24 rounded-full flex items-center justify-center">
                  <Award className="w-12 h-12" />
                </div>
              </div>
            </div>

            {/* Title */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-balance mb-2">Congratulations!</h1>
              <p className="text-xl text-muted-foreground">You've completed your Re Protocol journey</p>
            </div>

            {/* Certificate */}
            <div className="py-8 space-y-4">
              <div className="text-lg text-muted-foreground">This certifies that</div>
              <div className="text-3xl font-bold text-primary">Re Protocol Investor</div>
              <div className="text-lg text-muted-foreground">
                has successfully completed the interactive learning experience
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-2 gap-4 pt-6">
              <div className="p-6 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <Target className="w-6 h-6 text-primary" />
                  <h3 className="font-semibold">Strategy Chosen</h3>
                </div>
                <div className="text-2xl font-bold text-primary">{strategyInfo?.name}</div>
                <div className="text-sm text-muted-foreground mt-1">{strategyInfo?.token}</div>
              </div>

              <div className="p-6 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <Calendar className="w-6 h-6 text-primary" />
                  <h3 className="font-semibold">Days Completed</h3>
                </div>
                <div className="text-2xl font-bold text-primary">{gameState.totalDays} Days</div>
                <div className="text-sm text-muted-foreground mt-1">Full journey completed</div>
              </div>

              <div className="p-6 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  <h3 className="font-semibold">Total Return</h3>
                </div>
                <div
                  className={cn(
                    "text-2xl font-bold",
                    gameState.totalYield >= 0 ? "text-green-600 dark:text-green-400" : "text-destructive",
                  )}
                >
                  {gameState.totalYield >= 0 ? "+" : ""}
                  {gameState.totalYield.toFixed(2)}
                </div>
                <div className="text-sm text-muted-foreground mt-1">ROI: {roi}%</div>
              </div>

              <div className="p-6 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <Award className="w-6 h-6 text-primary" />
                  <h3 className="font-semibold">Performance</h3>
                </div>
                <div className="text-2xl font-bold text-primary">{performanceRating}</div>
                <div className="text-sm text-muted-foreground mt-1">Investment performance</div>
              </div>
            </div>

            {/* Key Learnings */}
            <Card className="p-6 bg-primary/5 border-primary/20 text-left">
              <h3 className="font-semibold mb-4 text-center">Key Learnings Achieved</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>
                    <strong>Strategy Comparison:</strong> Understood the difference between high-risk reUSDe and stable
                    reUSD strategies
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>
                    <strong>Risk Management:</strong> Experienced how yield fluctuates based on market events and
                    strategy choice
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>
                    <strong>Token Mechanics:</strong> Learned about minting, yield accrual, and liquidity constraints
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>
                    <strong>DeFi Principles:</strong> Gained hands-on understanding of decentralized finance protocols
                  </span>
                </li>
              </ul>
            </Card>

            {/* Actions */}
            <div className="pt-6">
              <Button size="lg" onClick={resetGame}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Play Again
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
