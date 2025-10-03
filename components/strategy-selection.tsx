"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useGame } from "@/lib/game-context"
import { STRATEGY_INFO } from "@/lib/game-types"
import { ArrowLeft, Wallet } from "lucide-react"
import Image from "next/image"
import { cn } from "@/lib/utils"

export function StrategySelection() {
  const { gameState, selectStrategy, depositTokens, updateStage } = useGame()
  const [selectedStrategy, setSelectedStrategy] = useState<"alpha" | "basis" | null>(null)
  const [depositAmount, setDepositAmount] = useState("")
  const [showDeposit, setShowDeposit] = useState(false)

  const handleConfirm = () => {
    if (selectedStrategy && depositAmount) {
      const amount = Number.parseFloat(depositAmount)
      depositTokens(amount, "USDC")
      selectStrategy(selectedStrategy)
    }
  }

  useEffect(() => {
    if (selectedStrategy) {
      setShowDeposit(false)
      const timer = setTimeout(() => setShowDeposit(true), 200)
      return () => clearTimeout(timer)
    } else {
      setShowDeposit(false)
    }
  }, [selectedStrategy])

  const maxDeposit = gameState.wallet.USDC
  const isValidAmount =
    depositAmount && Number.parseFloat(depositAmount) > 0 && Number.parseFloat(depositAmount) <= maxDeposit

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-6 animate-in fade-in duration-500">
        <Button
          variant="ghost"
          onClick={() => updateStage("city-hub")}
          className="mb-4 hover:scale-105 transition-transform duration-200 hover:bg-primary/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to City Hub
        </Button>

        <Card className="p-8 space-y-6 hover:shadow-xl transition-shadow duration-300 bg-card/80 backdrop-blur-xl border-primary/20">
          {selectedStrategy && (
            <div className="flex justify-center animate-in zoom-in duration-500">
              <div className="relative w-24 h-24 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center animate-bounce border-2 border-primary/30">
                <Image
                  src={`/characters/${selectedStrategy}-advisor.jpg`}
                  alt={`${selectedStrategy} Advisor`}
                  width={90}
                  height={90}
                  className="object-cover"
                />
              </div>
            </div>
          )}

          <div className="text-center space-y-2 animate-in slide-in-from-top duration-500">
            <Wallet className="w-12 h-12 mx-auto text-primary animate-pulse" />
            <h2 className="text-3xl font-bold">Choose Your Strategy</h2>
            <p className="text-muted-foreground">Select a path and deposit your tokens to begin</p>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-secondary/50 border border-primary/20 animate-in fade-in duration-500 delay-200">
              <h3 className="font-semibold mb-2">Your Wallet</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="animate-in slide-in-from-left duration-300">
                  USDC: {gameState.wallet.USDC.toFixed(2)}
                </div>
                <div className="animate-in slide-in-from-right duration-300 delay-75">
                  DAI: {gameState.wallet.DAI.toFixed(2)}
                </div>
                <div className="animate-in slide-in-from-left duration-300 delay-150">
                  USDe: {gameState.wallet.USDe.toFixed(2)}
                </div>
                <div className="animate-in slide-in-from-right duration-300 delay-200">
                  sUSDe: {gameState.wallet.sUSDe.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="space-y-3 animate-in fade-in duration-500 delay-300">
              <Label>Select Strategy</Label>
              <div className="grid gap-3">
                <button
                  onClick={() => setSelectedStrategy("alpha")}
                  className={cn(
                    "p-4 rounded-lg border-2 text-left transition-all duration-300 transform hover:scale-[1.02]",
                    selectedStrategy === "alpha"
                      ? "border-primary bg-primary/10 shadow-lg shadow-primary/20 scale-[1.02]"
                      : "border-border hover:border-primary/50 hover:shadow-md",
                  )}
                >
                  <div className="font-semibold text-primary">🚀 {STRATEGY_INFO.alpha.name}</div>
                  <div className="text-sm text-muted-foreground mt-1">{STRATEGY_INFO.alpha.description}</div>
                  <div className="text-sm font-medium mt-2 text-foreground">
                    Yield: {STRATEGY_INFO.alpha.yieldRange[0]}-{STRATEGY_INFO.alpha.yieldRange[1]}% APY
                  </div>
                </button>

                <button
                  onClick={() => setSelectedStrategy("basis")}
                  className={cn(
                    "p-4 rounded-lg border-2 text-left transition-all duration-300 transform hover:scale-[1.02]",
                    selectedStrategy === "basis"
                      ? "border-basis bg-basis/10 shadow-lg shadow-basis/20 scale-[1.02]"
                      : "border-border hover:border-basis/50 hover:shadow-md",
                  )}
                >
                  <div className="font-semibold text-basis">🛡️ {STRATEGY_INFO.basis.name}</div>
                  <div className="text-sm text-muted-foreground mt-1">{STRATEGY_INFO.basis.description}</div>
                  <div className="text-sm font-medium mt-2 text-foreground">
                    Yield: {STRATEGY_INFO.basis.yieldRange[0]}-{STRATEGY_INFO.basis.yieldRange[1]}% APY
                  </div>
                </button>
              </div>
            </div>

            {selectedStrategy && (
              <div
                className={cn(
                  "space-y-2 transition-all duration-500 transform",
                  showDeposit ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
                )}
              >
                <Label htmlFor="deposit">Deposit Amount (USDC)</Label>
                <Input
                  id="deposit"
                  type="number"
                  placeholder="Enter amount"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  max={maxDeposit}
                  min={0}
                  className="transition-all duration-300 focus:scale-[1.02]"
                />
                <p className="text-xs text-muted-foreground">Available: {maxDeposit.toFixed(2)} USDC</p>
              </div>
            )}
          </div>

          <Button
            className={cn(
              "w-full transition-all duration-300 transform bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20",
              isValidAmount && selectedStrategy && "hover:scale-105",
            )}
            size="lg"
            onClick={handleConfirm}
            disabled={!selectedStrategy || !isValidAmount}
          >
            Confirm & Start Journey
          </Button>
        </Card>
      </div>
    </div>
  )
}
