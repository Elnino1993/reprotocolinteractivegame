"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useGame } from "@/lib/game-context"
import { CHARACTERS, type CharacterType } from "@/lib/game-types"
import { Shield, CheckCircle2, AlertCircle, ChevronRight, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

export function KYCPortal() {
  const { completeKYC } = useGame()
  const [step, setStep] = useState<"character" | "form" | "verifying">("character")
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterType | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
  })
  const [isVerifying, setIsVerifying] = useState(false)
  const [isVerified, setIsVerified] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleAutoFill = () => {
    const demoData = {
      name: "Alex Morgan",
      email: "alex.morgan@example.com",
      country: "United States",
    }
    setFormData(demoData)
  }

  const handleCharacterSelect = (characterId: CharacterType) => {
    setSelectedCharacter(characterId)
  }

  const handleContinueToForm = () => {
    if (selectedCharacter) {
      setStep("form")
    }
  }

  const handleVerify = () => {
    setIsVerifying(true)
    setStep("verifying")
    setTimeout(() => {
      setIsVerifying(false)
      setIsVerified(true)
      setTimeout(() => {
        completeKYC(formData.name, selectedCharacter!)
      }, 1500)
    }, 2000)
  }

  const isFormValid = formData.name && formData.email && formData.country

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#0a0a0f]">
      {/* Starfield background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
              opacity: Math.random() * 0.7 + 0.3,
            }}
          />
        ))}
      </div>

      {/* Purple gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-8 items-center relative z-10">
        <div className="hidden lg:block relative h-[600px] animate-in slide-in-from-left duration-700">
          <div className="relative w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900/80 via-purple-950/50 to-slate-900/80 backdrop-blur-xl border border-purple-500/20 p-8 shadow-2xl">
            {/* Cosmic background effect */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />

            {/* Floating particles */}
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-purple-400/60 rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${3 + Math.random() * 2}s`,
                }}
              />
            ))}

            {/* Modern minimalist office scene */}
            <div className="relative w-full h-full flex flex-col items-center justify-center">
              {/* Desk - sleek modern design */}
              <div className="absolute bottom-32 left-1/2 -translate-x-1/2 w-80 h-2 bg-gradient-to-r from-transparent via-purple-500/40 to-transparent rounded-full blur-sm" />
              <div className="absolute bottom-32 left-1/2 -translate-x-1/2 w-96 h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent" />

              {/* Character - minimalist style */}
              <div className="absolute bottom-48 left-1/2 -translate-x-1/2 w-32 h-56 animate-in slide-in-from-bottom duration-1000 delay-300">
                {/* Head */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-purple-300 to-purple-400 rounded-full shadow-lg border-2 border-purple-200/50">
                  {/* Eyes */}
                  <div className="absolute top-5 left-1/2 -translate-x-1/2 flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-slate-900" />
                    <div className="w-2 h-2 rounded-full bg-slate-900" />
                  </div>
                  {/* Smile */}
                  <div className="absolute top-9 left-1/2 -translate-x-1/2 w-6 h-3 border-b-2 border-slate-900 rounded-full" />
                </div>

                {/* Neck */}
                <div className="absolute top-16 left-1/2 -translate-x-1/2 w-6 h-4 bg-purple-300" />

                {/* Body - modern suit */}
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-24 h-28 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 rounded-t-3xl shadow-xl border border-purple-500/20">
                  {/* Tie */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-16 bg-gradient-to-b from-purple-600 to-purple-800 clip-path-polygon" />
                  {/* Buttons */}
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-purple-400/60" />
                  <div className="absolute top-10 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-purple-400/60" />
                </div>

                {/* Arms reaching to documents */}
                <div className="absolute top-28 left-2 w-14 h-4 bg-gradient-to-r from-slate-800 to-purple-300 rounded-full transform rotate-45" />
                <div className="absolute top-28 right-2 w-14 h-4 bg-gradient-to-l from-slate-800 to-purple-300 rounded-full transform -rotate-45" />
              </div>

              {/* Holographic document display */}
              <div className="absolute bottom-52 left-1/2 -translate-x-1/2 animate-in zoom-in duration-1000 delay-600">
                <div className="relative w-48 h-56 bg-gradient-to-br from-slate-900/90 to-purple-950/90 rounded-xl shadow-2xl border border-purple-500/40 backdrop-blur-sm p-6">
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-purple-500/10 rounded-xl blur-xl" />

                  {/* Header */}
                  <div className="relative flex items-center gap-3 pb-3 border-b border-purple-500/30">
                    <div className="w-8 h-8 bg-purple-600/30 rounded-full flex items-center justify-center">
                      <Shield className="w-4 h-4 text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <div className="h-2 bg-purple-400/60 rounded w-3/4 mb-1" />
                      <div className="h-1.5 bg-purple-400/30 rounded w-1/2" />
                    </div>
                  </div>

                  {/* Content lines */}
                  <div className="relative space-y-2 pt-4">
                    <div className="h-1.5 bg-purple-400/40 rounded w-full" />
                    <div className="h-1.5 bg-purple-400/40 rounded w-5/6" />
                    <div className="h-1.5 bg-purple-400/40 rounded w-4/5" />
                    <div className="h-1.5 bg-purple-400/40 rounded w-full" />
                    <div className="h-1.5 bg-purple-400/40 rounded w-3/4" />
                  </div>

                  {/* Fields */}
                  <div className="relative pt-4 space-y-2">
                    <div className="flex gap-2">
                      <div className="h-1.5 bg-purple-500/60 rounded w-16" />
                      <div className="h-1.5 bg-purple-400/30 rounded flex-1" />
                    </div>
                    <div className="flex gap-2">
                      <div className="h-1.5 bg-purple-500/60 rounded w-16" />
                      <div className="h-1.5 bg-purple-400/30 rounded flex-1" />
                    </div>
                  </div>

                  {/* Signature area */}
                  <div className="relative pt-6 mt-4 border-t border-purple-500/30">
                    <div className="text-xs text-purple-400/60 mb-2">Digital Signature:</div>
                    <div className="h-1 bg-purple-500/30 rounded w-full mb-2" />
                    <svg className="w-full h-8" viewBox="0 0 120 30">
                      <path
                        d="M 10 20 Q 20 10, 30 20 T 50 20 Q 60 15, 70 20 T 90 20 Q 95 18, 100 20"
                        stroke="#a855f7"
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                        className="animate-pulse"
                        style={{ animationDuration: "2s" }}
                      />
                    </svg>
                  </div>
                </div>

                {/* Holographic layers */}
                <div className="absolute top-1 -left-1 w-48 h-56 bg-purple-900/20 rounded-xl -z-10 border border-purple-500/20" />
                <div className="absolute top-2 -left-2 w-48 h-56 bg-purple-900/10 rounded-xl -z-20 border border-purple-500/10" />
              </div>

              {/* KYC Approval Badge - modern style */}
              <div className="absolute bottom-48 right-16 animate-in zoom-in duration-1000 delay-900">
                <div
                  className="relative w-24 h-24 rounded-full flex items-center justify-center transform -rotate-12 animate-bounce"
                  style={{ animationDuration: "3s" }}
                >
                  <div className="absolute inset-0 rounded-full bg-purple-600/40 blur-xl" />
                  <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center text-white border-4 border-purple-400/50 shadow-2xl">
                    <div className="text-center">
                      <div className="text-lg font-black">KYC</div>
                      <div className="text-xs font-semibold">VERIFIED</div>
                    </div>
                  </div>
                  <div className="absolute inset-3 rounded-full border-2 border-purple-300/30" />
                </div>
              </div>

              {/* Floating data particles */}
              <div className="absolute bottom-56 left-20 flex gap-2 animate-in fade-in duration-1000 delay-1100">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full bg-purple-400/60 animate-bounce"
                    style={{ animationDelay: `${i * 0.2}s`, animationDuration: "1.5s" }}
                  />
                ))}
              </div>
            </div>

            {/* Bottom text */}
            <div className="absolute bottom-8 left-8 right-8 text-center animate-in fade-in duration-1000 delay-1200">
              <h3 className="text-2xl font-bold text-white mb-2">Identity Verification</h3>
              <p className="text-purple-300 text-sm">Secure on-chain KYC processing</p>
            </div>
          </div>
        </div>

        <Card className="w-full p-8 space-y-6 animate-in fade-in duration-500 bg-slate-900/80 backdrop-blur-xl border-purple-500/30 shadow-2xl">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className={cn("relative transition-all duration-500", isVerified && "scale-110")}>
                <div
                  className={cn(
                    "absolute inset-0 rounded-full blur-xl transition-all duration-500",
                    isVerifying && "bg-purple-600/40 animate-pulse",
                    isVerified && "bg-green-500/40",
                  )}
                />
                <div
                  className={cn(
                    "relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 border-2",
                    !isVerified && "bg-purple-600 text-white border-purple-400/50",
                    isVerified && "bg-green-500 text-white border-green-400/50",
                  )}
                >
                  {isVerified ? (
                    <CheckCircle2 className="w-10 h-10 animate-in zoom-in duration-300" />
                  ) : (
                    <Shield className="w-10 h-10" />
                  )}
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-balance text-white">KYC Portal</h2>
              <p className="text-purple-300 text-pretty mt-2">
                {step === "character"
                  ? "Choose your character to begin your Re Protocol journey"
                  : "Complete identity verification to access Re Protocol"}
              </p>
            </div>
          </div>

          {step === "character" && (
            <div className="space-y-6 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {CHARACTERS.map((character) => (
                  <button
                    key={character.id}
                    onClick={() => handleCharacterSelect(character.id)}
                    className={cn(
                      "group relative p-6 rounded-xl border-2 transition-all duration-300 text-left",
                      "hover:scale-105 hover:shadow-xl",
                      selectedCharacter === character.id
                        ? "border-purple-500 bg-purple-600/10 shadow-lg shadow-purple-500/20"
                        : "border-purple-500/20 bg-slate-800/50 hover:border-purple-500/50",
                    )}
                  >
                    <div className="flex gap-4 items-start">
                      <div className="relative w-20 h-20 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-purple-500/30 group-hover:ring-purple-500 transition-all">
                        <Image
                          src={character.image || "/placeholder.svg"}
                          alt={character.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-lg mb-1 text-white">{character.name}</h3>
                        <p className="text-sm text-purple-300 text-pretty">{character.description}</p>
                      </div>
                      {selectedCharacter === character.id && (
                        <CheckCircle2 className="w-6 h-6 text-purple-400 flex-shrink-0 animate-in zoom-in duration-200" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <Button
                className="w-full bg-purple-600 hover:bg-purple-700 text-white border-purple-400/50"
                size="lg"
                onClick={handleContinueToForm}
                disabled={!selectedCharacter}
              >
                Continue to Verification
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          )}

          {step === "form" && !isVerified && (
            <div className="space-y-6 pt-4 animate-in slide-in-from-right duration-300">
              <div className="p-4 rounded-lg bg-purple-950/30 border border-purple-500/30">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium mb-1 text-white">Why KYC?</p>
                    <p className="text-purple-300 text-pretty">
                      Re Protocol requires identity verification to comply with regulations and protect all investors.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleAutoFill}
                  className="gap-2 bg-transparent border-purple-500/30 text-purple-300 hover:bg-purple-600/10 hover:text-purple-200"
                >
                  <Sparkles className="w-4 h-4" />
                  Quick Fill Demo
                </Button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-purple-300">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    disabled={isVerifying}
                    className="bg-slate-800/50 border-purple-500/30 text-white placeholder:text-purple-400/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-purple-300">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    disabled={isVerifying}
                    className="bg-slate-800/50 border-purple-500/30 text-white placeholder:text-purple-400/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country" className="text-purple-300">
                    Country
                  </Label>
                  <Input
                    id="country"
                    placeholder="Your country"
                    value={formData.country}
                    onChange={(e) => handleInputChange("country", e.target.value)}
                    disabled={isVerifying}
                    className="bg-slate-800/50 border-purple-500/30 text-white placeholder:text-purple-400/50"
                  />
                </div>
              </div>

              <Button
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                size="lg"
                onClick={handleVerify}
                disabled={!isFormValid || isVerifying}
              >
                {isVerifying ? (
                  <>
                    <span className="animate-pulse">Verifying...</span>
                  </>
                ) : (
                  "Complete Verification"
                )}
              </Button>

              <p className="text-xs text-center text-purple-400/60">This is a simulation. No real data is collected.</p>
            </div>
          )}

          {step === "verifying" && isVerified && (
            <div className="text-center space-y-4 py-8 animate-in fade-in duration-500">
              <div className="text-green-400">
                <CheckCircle2 className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white">Verification Complete!</h3>
                <p className="text-purple-300 mt-2">Welcome to Re Protocol, {formData.name}</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
