"use client"

import { Card } from "@/components/ui/card"
import { useGame } from "@/lib/game-context"
import { Wallet, ChevronDown } from "lucide-react"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export function WalletDisplay() {
  const { gameState } = useGame()
  const [isExpanded, setIsExpanded] = useState(false)
  const [prevTotalValue, setPrevTotalValue] = useState(0)
  const [animateValue, setAnimateValue] = useState(false)

  const totalValue =
    gameState.wallet.USDC +
    gameState.wallet.DAI +
    gameState.wallet.USDe +
    gameState.wallet.sUSDe +
    gameState.wallet.reUSDe +
    gameState.wallet.reUSD

  useEffect(() => {
    if (totalValue !== prevTotalValue && prevTotalValue !== 0) {
      setAnimateValue(true)
      const timer = setTimeout(() => setAnimateValue(false), 600)
      return () => clearTimeout(timer)
    }
    setPrevTotalValue(totalValue)
  }, [totalValue, prevTotalValue])

  // Don't show wallet on welcome screen
  if (gameState.stage === "welcome") {
    return null
  }

  return (
    <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top duration-500">
      <Card
        className={cn(
          "p-4 bg-card/95 backdrop-blur-sm border-2 shadow-lg transition-all duration-300",
          animateValue && "scale-105 shadow-xl border-primary",
        )}
      >
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between gap-3 w-full text-left"
        >
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-300",
                animateValue && "bg-primary/20 scale-110",
              )}
            >
              <Wallet className={cn("w-5 h-5 text-primary transition-all duration-300", animateValue && "scale-125")} />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Total Portfolio</div>
              <div
                className={cn(
                  "text-lg font-bold transition-all duration-300",
                  animateValue && "text-primary scale-110",
                )}
              >
                ${totalValue.toFixed(2)}
              </div>
            </div>
          </div>
          <div className={cn("transition-transform duration-300", isExpanded && "rotate-180")}>
            <ChevronDown className="w-4 h-4" />
          </div>
        </button>

        <div
          className={cn(
            "overflow-hidden transition-all duration-300",
            isExpanded ? "max-h-96 opacity-100 mt-4 pt-4 border-t" : "max-h-0 opacity-0",
          )}
        >
          <div className="space-y-2">
            <div className="text-xs font-semibold text-muted-foreground mb-2">WALLET BALANCES</div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex justify-between animate-in slide-in-from-left duration-300">
                <span className="text-muted-foreground">USDC:</span>
                <span className="font-semibold">{gameState.wallet.USDC.toFixed(2)}</span>
              </div>
              <div className="flex justify-between animate-in slide-in-from-right duration-300 delay-75">
                <span className="text-muted-foreground">DAI:</span>
                <span className="font-semibold">{gameState.wallet.DAI.toFixed(2)}</span>
              </div>
              <div className="flex justify-between animate-in slide-in-from-left duration-300 delay-150">
                <span className="text-muted-foreground">USDe:</span>
                <span className="font-semibold">{gameState.wallet.USDe.toFixed(2)}</span>
              </div>
              <div className="flex justify-between animate-in slide-in-from-right duration-300 delay-200">
                <span className="text-muted-foreground">sUSDe:</span>
                <span className="font-semibold">{gameState.wallet.sUSDe.toFixed(2)}</span>
              </div>
            </div>

            {(gameState.wallet.reUSDe > 0 || gameState.wallet.reUSD > 0) && (
              <>
                <div className="text-xs font-semibold text-muted-foreground mt-3 mb-2 animate-in fade-in duration-300 delay-300">
                  INVESTED
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {gameState.wallet.reUSDe > 0 && (
                    <div className="flex justify-between col-span-2 animate-in zoom-in duration-300 delay-300">
                      <span className="text-alpha font-medium">reUSDe:</span>
                      <span className="font-bold text-alpha">{gameState.wallet.reUSDe.toFixed(2)}</span>
                    </div>
                  )}
                  {gameState.wallet.reUSD > 0 && (
                    <div className="flex justify-between col-span-2 animate-in zoom-in duration-300 delay-300">
                      <span className="text-basis font-medium">reUSD:</span>
                      <span className="font-bold text-basis">{gameState.wallet.reUSD.toFixed(2)}</span>
                    </div>
                  )}
                </div>
              </>
            )}

            {gameState.totalYield !== 0 && (
              <div className="pt-3 border-t animate-in fade-in duration-300 delay-500">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Yield:</span>
                  <span
                    className={cn(
                      "font-bold transition-all duration-300",
                      gameState.totalYield >= 0 ? "text-green-600 dark:text-green-400" : "text-destructive",
                      animateValue && "scale-110",
                    )}
                  >
                    {gameState.totalYield >= 0 ? "+" : ""}
                    {gameState.totalYield.toFixed(2)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
