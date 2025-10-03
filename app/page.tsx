"use client"

import { GameProvider, useGame } from "@/lib/game-context"
import { WelcomeScreen } from "@/components/welcome-screen"
import { KYCPortal } from "@/components/kyc-portal"
import { CityHub } from "@/components/city-hub"
import { StrategySelection } from "@/components/strategy-selection"
import { DailyRound } from "@/components/daily-round"
import { WalletDisplay } from "@/components/wallet-display"
import { CompletionCertificate } from "@/components/completion-certificate"

function GameContent() {
  const { gameState } = useGame()

  return (
    <>
      <WalletDisplay />

      {(() => {
        switch (gameState.stage) {
          case "welcome":
            return <WelcomeScreen />
          case "kyc":
            return <KYCPortal />
          case "city-hub":
            return <CityHub />
          case "strategy-selection":
            return <StrategySelection />
          case "daily-round":
            return <DailyRound />
          case "complete":
            return <CompletionCertificate />
          default:
            return <WelcomeScreen />
        }
      })()}
    </>
  )
}

export default function Page() {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  )
}
