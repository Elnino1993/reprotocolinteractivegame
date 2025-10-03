"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import {
  type GameState,
  type GameStage,
  type Strategy,
  type Wallet,
  type GameEvent,
  type CharacterType,
  INITIAL_WALLET,
} from "./game-types"

interface GameContextType {
  gameState: GameState
  updateStage: (stage: GameStage) => void
  completeKYC: (name: string, character: CharacterType) => void
  selectStrategy: (strategy: Strategy) => void
  depositTokens: (amount: number, token: string) => void
  nextDay: () => void
  resetGame: () => void
}

const GameContext = createContext<GameContextType | undefined>(undefined)

const TOTAL_DAYS = 7

const ALPHA_EVENTS = [
  // Catastrophic events (30% chance)
  {
    title: "Hurricane Damages Coastal Properties",
    description:
      "A Category 4 hurricane hit the Gulf Coast. The insurance guild must pay out $50M in claims, significantly impacting yields.",
    impact: -15,
  },
  {
    title: "Wildfire Season Devastation",
    description:
      "Unprecedented wildfires across California trigger massive insurance payouts. Guild reserves are being depleted.",
    impact: -12,
  },
  {
    title: "Earthquake Strikes Major City",
    description: "A 7.2 magnitude earthquake caused widespread damage. Emergency claims processing has begun.",
    impact: -18,
  },
  {
    title: "Flood Insurance Claims Surge",
    description: "Record rainfall and flooding in multiple regions. The guild faces its largest payout week this year.",
    impact: -10,
  },
  {
    title: "Cyber Attack on Insured Companies",
    description: "Major ransomware attack affects dozens of insured businesses. Claims are piling up rapidly.",
    impact: -8,
  },
  // Profitable events (70% chance)
  {
    title: "Premium Collection Day",
    description:
      "Quarterly premiums collected from all policyholders. No major claims filed. Excellent returns for the guild!",
    impact: 22,
  },
  {
    title: "Risk Assessment Pays Off",
    description: "The guild's improved risk models prevented bad policies. Clean week with strong premium income.",
    impact: 18,
  },
  {
    title: "Reinsurance Deal Secured",
    description: "New reinsurance partnership reduces guild's exposure. Confidence in the protocol drives yields up.",
    impact: 20,
  },
  {
    title: "Claims Lower Than Expected",
    description:
      "Actuarial models predicted higher losses, but actual claims came in 40% below forecast. Surplus profits!",
    impact: 25,
  },
  {
    title: "New Corporate Policies Sold",
    description: "Three Fortune 500 companies purchased large insurance policies. Premium pool expanded significantly.",
    impact: 19,
  },
  {
    title: "Investment Income Boost",
    description: "The guild's treasury investments in DeFi protocols generated exceptional returns this week.",
    impact: 16,
  },
  {
    title: "Weather Stays Calm",
    description: "Perfect weather conditions across all insured regions. Zero catastrophic claims filed.",
    impact: 21,
  },
]

const BASIS_EVENTS = [
  // Rare negative events (10% chance)
  {
    title: "Minor Depeg Event",
    description:
      "Stablecoin briefly depegged to $0.98 due to market volatility. Arbitrage bots quickly restored peg. Minimal impact.",
    impact: 4,
  },
  {
    title: "Smart Contract Audit Delay",
    description:
      "Routine security audit took longer than expected. Some users withdrew funds temporarily, slightly reducing yields.",
    impact: 5,
  },
  {
    title: "Competitor Launches Similar Product",
    description:
      "New stability vault launched with aggressive marketing. Some capital outflow, but core users remain loyal.",
    impact: 6,
  },
  // Normal stable events (90% chance)
  {
    title: "Steady Stablecoin Yields",
    description:
      "Another day of consistent returns from USDC and DAI lending markets. Stability vaults performing as expected.",
    impact: 8,
  },
  {
    title: "Arbitrage Profits Distributed",
    description: "Automated market makers captured price inefficiencies. Profits distributed to vault depositors.",
    impact: 7,
  },
  {
    title: "Lending Demand Increases",
    description:
      "More borrowers entered the market, driving up interest rates. Your stablecoin deposits earn higher yields.",
    impact: 9,
  },
  {
    title: "Treasury Bill Integration",
    description: "Protocol integrated tokenized US Treasury bills. Real-world assets boost stability and returns.",
    impact: 8,
  },
  {
    title: "Institutional Deposits Grow",
    description:
      "Major institutions deposited $100M into stability vaults. Increased liquidity improves everyone's yields.",
    impact: 7,
  },
  {
    title: "Protocol Upgrade Successful",
    description: "Smart contract upgrade deployed smoothly. Gas optimizations reduce costs and improve net yields.",
    impact: 8,
  },
  {
    title: "Stablecoin Demand Surges",
    description:
      "Market volatility drives investors to stablecoins. Your deposits benefit from increased borrowing demand.",
    impact: 9,
  },
  {
    title: "Yield Optimization Active",
    description: "Automated strategies rebalanced funds to highest-yielding pools. Consistent returns maintained.",
    impact: 7,
  },
  {
    title: "Risk-Free Rate Holds",
    description: "Federal Reserve maintains interest rates. DeFi stablecoin yields remain attractive and stable.",
    impact: 8,
  },
]

const generateDailyEvent = (strategy: Strategy, day: number): GameEvent => {
  const random = Math.random()

  if (strategy === "alpha") {
    // Alpha: 30% catastrophic, 70% profitable
    if (random < 0.3) {
      const event = ALPHA_EVENTS[Math.floor(Math.random() * 5)] // First 5 are catastrophic
      return {
        type: "insurance-payout",
        title: event.title,
        description: event.description,
        impact: event.impact + (Math.random() * 4 - 2), // Add some randomness
        strategy: "alpha",
      }
    } else {
      const event = ALPHA_EVENTS[5 + Math.floor(Math.random() * 7)] // Next 7 are profitable
      return {
        type: "market-growth",
        title: event.title,
        description: event.description,
        impact: event.impact + (Math.random() * 4 - 2), // Add some randomness
        strategy: "alpha",
      }
    }
  } else {
    // Basis: 10% minor negative, 90% stable positive
    if (random < 0.1) {
      const event = BASIS_EVENTS[Math.floor(Math.random() * 3)] // First 3 are minor negative
      return {
        type: "stable-yield",
        title: event.title,
        description: event.description,
        impact: event.impact + (Math.random() * 2 - 1), // Small randomness
        strategy: "basis",
      }
    } else {
      const event = BASIS_EVENTS[3 + Math.floor(Math.random() * 9)] // Next 9 are stable positive
      return {
        type: "stable-yield",
        title: event.title,
        description: event.description,
        impact: event.impact + (Math.random() * 2 - 1), // Small randomness
        strategy: "basis",
      }
    }
  }
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>({
    stage: "welcome",
    currentDay: 0,
    totalDays: TOTAL_DAYS,
    wallet: { ...INITIAL_WALLET },
    selectedStrategy: null,
    hasCompletedKYC: false,
    selectedCharacter: null,
    playerName: "",
    dailyYield: 0,
    totalYield: 0,
    events: [],
    originalInvestment: 0,
  })

  const updateStage = useCallback((stage: GameStage) => {
    setGameState((prev) => ({ ...prev, stage }))
  }, [])

  const completeKYC = useCallback((name: string, character: CharacterType) => {
    setGameState((prev) => ({
      ...prev,
      hasCompletedKYC: true,
      playerName: name,
      selectedCharacter: character,
      stage: "city-hub",
    }))
  }, [])

  const selectStrategy = useCallback((strategy: Strategy) => {
    setGameState((prev) => ({
      ...prev,
      selectedStrategy: strategy,
      stage: "daily-round",
      currentDay: 1,
    }))
  }, [])

  const depositTokens = useCallback((amount: number, token: string) => {
    setGameState((prev) => {
      const newWallet = { ...prev.wallet }
      const depositToken = token as keyof Wallet

      if (newWallet[depositToken] >= amount) {
        newWallet[depositToken] -= amount

        if (prev.selectedStrategy === "alpha") {
          newWallet.reUSDe += amount
        } else if (prev.selectedStrategy === "basis") {
          newWallet.reUSD += amount
        }
      }

      return { ...prev, wallet: newWallet, originalInvestment: amount }
    })
  }, [])

  const nextDay = useCallback(() => {
    setGameState((prev) => {
      if (prev.currentDay >= prev.totalDays) {
        return { ...prev, stage: "complete" }
      }

      const newDay = prev.currentDay + 1
      const event = generateDailyEvent(prev.selectedStrategy!, newDay)

      const dailyYield = (prev.originalInvestment * event.impact) / 100
      const newTotalYield = prev.totalYield + dailyYield

      // Update wallet
      const newWallet = { ...prev.wallet }
      if (prev.selectedStrategy === "alpha") {
        newWallet.reUSDe += dailyYield
      } else {
        newWallet.reUSD += dailyYield
      }

      return {
        ...prev,
        currentDay: newDay,
        dailyYield,
        totalYield: newTotalYield,
        wallet: newWallet,
        events: [...prev.events, event],
        stage: newDay >= prev.totalDays ? "complete" : "daily-round",
      }
    })
  }, [])

  const resetGame = useCallback(() => {
    setGameState({
      stage: "welcome",
      currentDay: 0,
      totalDays: TOTAL_DAYS,
      wallet: { ...INITIAL_WALLET },
      selectedStrategy: null,
      hasCompletedKYC: false,
      selectedCharacter: null,
      playerName: "",
      dailyYield: 0,
      totalYield: 0,
      events: [],
      originalInvestment: 0,
    })
  }, [])

  return (
    <GameContext.Provider
      value={{
        gameState,
        updateStage,
        completeKYC,
        selectStrategy,
        depositTokens,
        nextDay,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error("useGame must be used within GameProvider")
  }
  return context
}
