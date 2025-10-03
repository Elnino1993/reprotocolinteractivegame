export type GameStage = "welcome" | "kyc" | "city-hub" | "strategy-selection" | "daily-round" | "complete"

export type Strategy = "alpha" | "basis" | null

export type Token = "USDC" | "DAI" | "USDe" | "sUSDe"

export interface Wallet {
  USDC: number
  DAI: number
  USDe: number
  sUSDe: number
  reUSDe: number
  reUSD: number
}

export interface GameEvent {
  type: "insurance-payout" | "market-growth" | "stable-yield" | "liquidity-window"
  title: string
  description: string
  impact: number // percentage change
  strategy?: Strategy
}

export type CharacterType = "investor" | "trader" | "analyst" | "entrepreneur"

export interface Character {
  id: CharacterType
  name: string
  description: string
  image: string
}

export const CHARACTERS: Character[] = [
  {
    id: "investor",
    name: "The Investor",
    description: "Experienced in traditional markets, seeking DeFi opportunities",
    image: "/characters/player-investor.jpg",
  },
  {
    id: "trader",
    name: "The Trader",
    description: "Active trader looking for yield optimization strategies",
    image: "/characters/player-trader.jpg",
  },
  {
    id: "analyst",
    name: "The Analyst",
    description: "Data-driven decision maker exploring protocol mechanics",
    image: "/characters/player-analyst.jpg",
  },
  {
    id: "entrepreneur",
    name: "The Entrepreneur",
    description: "Business owner diversifying into crypto investments",
    image: "/characters/player-entrepreneur.jpg",
  },
]

export interface GameState {
  stage: GameStage
  currentDay: number
  totalDays: number
  wallet: Wallet
  selectedStrategy: Strategy
  hasCompletedKYC: boolean
  selectedCharacter: CharacterType | null
  playerName: string
  dailyYield: number
  totalYield: number
  events: GameEvent[]
  originalInvestment: number // Added originalInvestment to track the initial deposit amount for accurate ROI calculation
}

export const INITIAL_WALLET: Wallet = {
  USDC: 1000,
  DAI: 500,
  USDe: 300,
  sUSDe: 200,
  reUSDe: 0,
  reUSD: 0,
}

export const STRATEGY_INFO = {
  alpha: {
    name: "Alpha Road",
    token: "reUSDe",
    yieldRange: [15, 23],
    risk: "high",
    description:
      "Join the Insurance Guild and earn high yields by underwriting insurance contracts. Higher rewards, but catastrophic events can reduce returns.",
    color: "alpha",
  },
  basis: {
    name: "Basis Road",
    token: "reUSD",
    yieldRange: [6, 10],
    risk: "low",
    description:
      "Invest in the Stability Vaults for consistent, predictable returns. Lower yields, but much safer and more stable.",
    color: "basis",
  },
} as const
