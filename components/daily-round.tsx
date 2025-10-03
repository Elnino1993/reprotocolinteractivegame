"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useGame } from "@/lib/game-context"
import { STRATEGY_INFO } from "@/lib/game-types"
import { TrendingUp, TrendingDown, Calendar, Coins, AlertTriangle, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { useState, useEffect } from "react"

export function DailyRound() {
  const { gameState, nextDay } = useGame()
  const [showEvent, setShowEvent] = useState(false)
  const [animateYield, setAnimateYield] = useState(false)
  const [animateBalance, setAnimateBalance] = useState(false)
  const [showImage, setShowImage] = useState(false)

  const currentEvent = gameState.events[gameState.events.length - 1]
  const strategyInfo = gameState.selectedStrategy ? STRATEGY_INFO[gameState.selectedStrategy] : null
  const currentBalance = gameState.selectedStrategy === "alpha" ? gameState.wallet.reUSDe : gameState.wallet.reUSD
  const originalInvestment = gameState.originalInvestment || currentBalance

  const progress = (gameState.currentDay / gameState.totalDays) * 100

  const getEventImage = () => {
    if (currentEvent.impact > 5) {
      return "/events/market-surge.jpg"
    } else if (currentEvent.impact > 0) {
      return "/events/positive-growth.jpg"
    } else if (currentEvent.impact < -10) {
      return "/events/market-crash.jpg"
    } else {
      return "/events/market-decline.jpg"
    }
  }

  useEffect(() => {
    setShowEvent(false)
    setAnimateYield(false)
    setAnimateBalance(false)
    setShowImage(false)

    const timer1 = setTimeout(() => setShowEvent(true), 300)
    const timer2 = setTimeout(() => setShowImage(true), 600)
    const timer3 = setTimeout(() => setAnimateYield(true), 1000)
    const timer4 = setTimeout(() => setAnimateBalance(true), 1400)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
      clearTimeout(timer4)
    }
  }, [gameState.currentDay])

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {gameState.selectedStrategy && (
              <div className="w-16 h-16 rounded-full overflow-hidden bg-muted/50 flex items-center justify-center flex-shrink-0 animate-in zoom-in duration-500">
                <Image
                  src={`/characters/${gameState.selectedStrategy}-advisor.jpg`}
                  alt={`${gameState.selectedStrategy} Advisor`}
                  width={60}
                  height={60}
                  className="object-cover"
                />
              </div>
            )}
            <div>
              <h1 className="text-3xl font-bold animate-in slide-in-from-left duration-500">
                Day {gameState.currentDay}
              </h1>
              <p className="text-muted-foreground animate-in slide-in-from-left duration-500 delay-100">
                {strategyInfo?.name} - {gameState.totalDays - gameState.currentDay} days remaining
              </p>
            </div>
          </div>
          <div className="text-right animate-in slide-in-from-right duration-500">
            <div className="text-sm text-muted-foreground">Progress</div>
            <div className="text-2xl font-bold">
              {gameState.currentDay}/{gameState.totalDays}
            </div>
          </div>
        </div>

        <Progress value={progress} className="h-2 transition-all duration-1000 ease-out" />

        {currentEvent && (
          <div
            className={cn(
              "relative transition-all duration-700",
              showEvent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
            )}
          >
            {/* Room background */}
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-slate-800 to-slate-900 p-8 shadow-2xl">
              {/* Room decorations */}
              <div className="absolute top-4 left-4 w-16 h-16 bg-green-500/20 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute bottom-4 right-4 w-20 h-20 bg-blue-500/20 rounded-full blur-xl animate-pulse delay-300"></div>

              {/* TV Screen */}
              <div className="relative mx-auto max-w-3xl">
                {/* TV Frame */}
                <div className="bg-slate-950 rounded-lg p-2 shadow-2xl border-4 border-slate-700 animate-in zoom-in duration-500">
                  {/* Screen glow effect */}
                  <div
                    className={cn(
                      "absolute inset-0 blur-2xl opacity-30 rounded-lg transition-all duration-1000 animate-pulse",
                      currentEvent.impact > 0 ? "bg-green-500" : "bg-red-500",
                    )}
                  ></div>

                  {/* TV Screen Content */}
                  <div
                    className={cn(
                      "relative bg-gradient-to-br rounded p-6 border-2 min-h-[400px] flex flex-col transition-all duration-700",
                      currentEvent.impact > 0
                        ? "from-green-950 to-green-900 border-green-500/50"
                        : "from-red-950 to-red-900 border-red-500/50",
                    )}
                  >
                    {/* TV News Header */}
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/20 animate-in slide-in-from-top duration-500">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="text-xs font-bold text-white/80 uppercase tracking-wider">
                          Live Market News
                        </span>
                      </div>
                      <div className="text-xs text-white/60">Day {gameState.currentDay}</div>
                    </div>

                    {/* Event Content with Image */}
                    <div className="flex flex-col gap-4 flex-1">
                      {/* Event image display */}
                      <div
                        className={cn(
                          "relative w-full h-48 rounded-lg overflow-hidden shadow-xl transition-all duration-700 transform",
                          showImage ? "opacity-100 scale-100" : "opacity-0 scale-95",
                        )}
                      >
                        <Image
                          src={getEventImage() || "/placeholder.svg"}
                          alt={currentEvent.title}
                          fill
                          className="object-cover"
                        />
                        {/* Image overlay for better text contrast */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                        {/* Breaking news banner on image */}
                        <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider animate-pulse">
                          Breaking News
                        </div>
                      </div>

                      {/* Event text content */}
                      <div className="flex items-start gap-4">
                        <div
                          className={cn(
                            "w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg transition-all duration-500 animate-in zoom-in delay-200",
                            currentEvent.impact > 0 ? "bg-green-500 animate-bounce" : "bg-red-500 animate-pulse",
                          )}
                        >
                          {currentEvent.impact > 0 ? (
                            <TrendingUp className="w-6 h-6 text-white" />
                          ) : (
                            <TrendingDown className="w-6 h-6 text-white" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold mb-2 text-white text-balance animate-in slide-in-from-right duration-500 delay-300">
                            {currentEvent.title}
                          </h3>
                          <p className="text-white/80 mb-3 leading-relaxed text-sm animate-in fade-in duration-500 delay-500">
                            {currentEvent.description}
                          </p>
                          <div className="flex items-center gap-3 flex-wrap">
                            <div
                              className={cn(
                                "px-4 py-2 rounded-lg font-bold text-base shadow-lg transition-all duration-700 transform",
                                currentEvent.impact > 0 ? "bg-green-500 text-white" : "bg-red-500 text-white",
                                animateYield ? "scale-100 opacity-100" : "scale-75 opacity-0",
                              )}
                            >
                              {currentEvent.impact > 0 ? "+" : ""}
                              {currentEvent.impact.toFixed(2)}% Yield
                            </div>
                            <div
                              className={cn(
                                "text-xs text-white/70 bg-white/10 px-3 py-1.5 rounded-lg transition-all duration-700 transform",
                                animateYield ? "scale-100 opacity-100 delay-200" : "scale-75 opacity-0",
                              )}
                            >
                              Daily Earnings: {currentEvent.impact > 0 ? "+" : ""}
                              {gameState.dailyYield.toFixed(2)} {strategyInfo?.token}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* TV Screen scanlines effect */}
                    <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-white/5 to-transparent opacity-20 animate-pulse"></div>
                  </div>
                </div>

                {/* TV Stand */}
                <div className="mx-auto w-32 h-3 bg-slate-700 rounded-b-lg mt-1"></div>
                <div className="mx-auto w-24 h-8 bg-slate-800 rounded-b-lg"></div>
              </div>

              {/* Room floor reflection */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950/50 to-transparent pointer-events-none"></div>
            </div>
          </div>
        )}

        {/* Portfolio Overview */}
        <div
          className={cn(
            "grid md:grid-cols-2 gap-4 transition-all duration-700 transform",
            animateBalance ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
          )}
        >
          <Card className="p-6 hover:shadow-lg transition-shadow duration-300 bg-card/80 backdrop-blur-xl border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <Coins className="w-6 h-6 text-primary animate-pulse" />
              <h3 className="font-semibold">Current Investment</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between animate-in slide-in-from-left duration-500">
                <span className="text-muted-foreground">Token:</span>
                <span className="font-semibold">{strategyInfo?.token}</span>
              </div>
              <div className="flex justify-between animate-in slide-in-from-left duration-500 delay-100">
                <span className="text-muted-foreground">Current Balance:</span>
                <span className="font-semibold text-lg">{currentBalance.toFixed(2)}</span>
              </div>
              <div className="flex justify-between animate-in slide-in-from-left duration-500 delay-150">
                <span className="text-muted-foreground">Initial Deposit:</span>
                <span className="font-semibold">{originalInvestment.toFixed(2)}</span>
              </div>
              <div className="flex justify-between animate-in slide-in-from-left duration-500 delay-200">
                <span className="text-muted-foreground">Strategy:</span>
                <span className={cn("font-semibold", `text-${strategyInfo?.color}`)}>{strategyInfo?.name}</span>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow duration-300 bg-card/80 backdrop-blur-xl border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6 text-green-500 animate-bounce" />
              <h3 className="font-semibold">Total Earnings</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between animate-in slide-in-from-right duration-500">
                <span className="text-muted-foreground">Today:</span>
                <span
                  className={cn(
                    "font-semibold text-lg transition-all duration-500 transform",
                    gameState.dailyYield >= 0 ? "text-green-600 dark:text-green-400" : "text-destructive",
                    animateYield && "scale-110",
                  )}
                >
                  {gameState.dailyYield >= 0 ? "+" : ""}
                  {gameState.dailyYield.toFixed(2)} {strategyInfo?.token}
                </span>
              </div>
              <div className="flex justify-between animate-in slide-in-from-right duration-500 delay-100">
                <span className="text-muted-foreground">Total Earned:</span>
                <span
                  className={cn(
                    "font-semibold text-lg",
                    gameState.totalYield >= 0 ? "text-green-600 dark:text-green-400" : "text-destructive",
                  )}
                >
                  {gameState.totalYield >= 0 ? "+" : ""}
                  {gameState.totalYield.toFixed(2)} {strategyInfo?.token}
                </span>
              </div>
              <div className="flex justify-between animate-in slide-in-from-right duration-500 delay-200">
                <span className="text-muted-foreground">ROI:</span>
                <span
                  className={cn(
                    "font-semibold text-lg",
                    gameState.totalYield >= 0 ? "text-green-600 dark:text-green-400" : "text-destructive",
                  )}
                >
                  {originalInvestment > 0 ? ((gameState.totalYield / originalInvestment) * 100).toFixed(2) : "0.00"}%
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Event History */}
        {gameState.events.length > 1 && (
          <Card className="p-6 animate-in fade-in duration-700 delay-300 bg-card/80 backdrop-blur-xl border-primary/20">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Event History
            </h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {gameState.events
                .slice(0, -1)
                .reverse()
                .map((event, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 text-sm hover:bg-muted transition-colors duration-200 animate-in slide-in-from-left"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-center gap-2">
                      {event.impact > 0 ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-destructive" />
                      )}
                      <span>{event.title}</span>
                    </div>
                    <span
                      className={cn(
                        "font-semibold",
                        event.impact > 0 ? "text-green-600 dark:text-green-400" : "text-destructive",
                      )}
                    >
                      {event.impact > 0 ? "+" : ""}
                      {event.impact.toFixed(1)}%
                    </span>
                  </div>
                ))}
            </div>
          </Card>
        )}

        {/* Action Button */}
        <Card className="p-6 bg-primary/10 border-primary/30 animate-in zoom-in duration-500 delay-500 hover:shadow-lg hover:shadow-primary/20 hover:scale-[1.02] transition-all backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold mb-1">Ready for the next day?</h3>
              <p className="text-sm text-muted-foreground">
                {gameState.currentDay < gameState.totalDays
                  ? "Continue your investment journey and see what tomorrow brings."
                  : "Complete your journey and claim your certificate!"}
              </p>
            </div>
            <Button
              size="lg"
              onClick={nextDay}
              className="flex-shrink-0 hover:scale-105 transition-transform duration-200"
            >
              {gameState.currentDay < gameState.totalDays ? "Next Day" : "Complete"}
            </Button>
          </div>
        </Card>

        {/* Educational Info */}
        <Card className="p-6 bg-secondary/50 animate-in fade-in duration-700 delay-700 backdrop-blur-xl border-primary/20">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-primary" />
            What You're Learning
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              <span>
                <strong>Yield isn't guaranteed:</strong> Returns fluctuate based on market conditions and strategy risk.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              <span>
                <strong>Risk vs Reward:</strong> Higher potential returns come with higher volatility and risk.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              <span>
                <strong>Time in market:</strong> Longer investment periods help smooth out daily volatility.
              </span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
