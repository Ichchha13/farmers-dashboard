"use client"

import React, { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sprout, Globe, Users, Shield } from "lucide-react"
import { LanguageSelector } from "@/components/language-selector"
import { OnboardingFlow } from "@/components/onboarding-flow"
import { getTranslation, type Language } from "@/lib/translations"

export default function HomePage() {
  const [selectedLanguage, setSelectedLanguage] = useState<string>("")
  const [showOnboarding, setShowOnboarding] = useState(false)

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language)
    setShowOnboarding(true)
  }

  const currentLanguage = (selectedLanguage || "en") as Language

  if (showOnboarding) {
    return <OnboardingFlow language={selectedLanguage} />
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-green-400/30 to-emerald-400/30 rounded-full blur-3xl float" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-1/4 left-1/2 w-80 h-80 bg-gradient-to-br from-green-400/25 to-emerald-400/25 rounded-full blur-3xl float" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <header className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="relative">
              <Sprout className="h-16 w-16 text-white drop-shadow-2xl glow" />
              <div className="absolute inset-0 animate-ping">
                <Sprout className="h-16 w-16 text-white/50" />
              </div>
            </div>
            <h1 className="text-6xl font-bold gradient-text-vivid drop-shadow-2xl">
              Cropsense
            </h1>
          </div>
          <div className="glass-card rounded-3xl p-8 max-w-4xl mx-auto">
            <p className="text-2xl text-white/90 font-medium leading-relaxed drop-shadow-lg">
              {getTranslation(currentLanguage, "appDescription")}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <div className="glass rounded-full px-6 py-2">
                <span className="text-white/80 font-medium">🌱 {getTranslation(currentLanguage, "smartAgriculture")}</span>
              </div>
              <div className="glass rounded-full px-6 py-2">
                <span className="text-white/80 font-medium">🤖 {getTranslation(currentLanguage, "aiPowered")}</span>
              </div>
              <div className="glass rounded-full px-6 py-2">
                <span className="text-white/80 font-medium">📱 {getTranslation(currentLanguage, "mobileFirst")}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Language Selection */}
        {!selectedLanguage && (
          <div className="max-w-4xl mx-auto mb-16">
            <div className="glass-card rounded-3xl p-8">
              <LanguageSelector onLanguageSelect={handleLanguageSelect} currentLanguage={currentLanguage} />
            </div>
          </div>
        )}

        {/* Features Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          <div className="glass-card rounded-3xl p-8 text-center group hover:scale-105 transition-all duration-300">
            <div className="relative mb-6">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-emerald-400 to-green-500 rounded-full flex items-center justify-center glow group-hover:scale-110 transition-transform duration-300">
                <Sprout className="h-10 w-10 text-white" />
              </div>
              <div className="absolute inset-0 mx-auto w-20 h-20 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full opacity-20 animate-ping"></div>
            </div>
            <h3 className="text-xl font-bold text-white mb-4 gradient-text">
              {getTranslation(currentLanguage, "cropRecommendations")}
            </h3>
            <p className="text-white/80 leading-relaxed">
              {getTranslation(currentLanguage, "cropRecommendationsDesc")}
            </p>
          </div>

          <div className="glass-card rounded-3xl p-8 text-center group hover:scale-105 transition-all duration-300">
            <div className="relative mb-6">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center glow group-hover:scale-110 transition-transform duration-300">
                <Globe className="h-10 w-10 text-white" />
              </div>
              <div className="absolute inset-0 mx-auto w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full opacity-20 animate-ping"></div>
            </div>
            <h3 className="text-xl font-bold text-white mb-4 gradient-text">
              {getTranslation(currentLanguage, "offlineAccess")}
            </h3>
            <p className="text-white/80 leading-relaxed">
              {getTranslation(currentLanguage, "offlineAccessDesc")}
            </p>
          </div>

          <div className="glass-card rounded-3xl p-8 text-center group hover:scale-105 transition-all duration-300">
            <div className="relative mb-6">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center glow group-hover:scale-110 transition-transform duration-300">
                <Users className="h-10 w-10 text-white" />
              </div>
              <div className="absolute inset-0 mx-auto w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full opacity-20 animate-ping"></div>
            </div>
            <h3 className="text-xl font-bold text-white mb-4 gradient-text">
              {getTranslation(currentLanguage, "governmentServices")}
            </h3>
            <p className="text-white/80 leading-relaxed">
              {getTranslation(currentLanguage, "governmentServicesDesc")}
            </p>
          </div>

          <div className="glass-card rounded-3xl p-8 text-center group hover:scale-105 transition-all duration-300">
            <div className="relative mb-6">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center glow group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-10 w-10 text-white" />
              </div>
              <div className="absolute inset-0 mx-auto w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full opacity-20 animate-ping"></div>
            </div>
            <h3 className="text-xl font-bold text-white mb-4 gradient-text">
              {getTranslation(currentLanguage, "expertSupport")}
            </h3>
            <p className="text-white/80 leading-relaxed">
              {getTranslation(currentLanguage, "expertSupportDesc")}
            </p>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <div className="glass-card rounded-3xl p-12 max-w-2xl mx-auto">
            <h3 className="text-4xl font-bold gradient-text-vivid mb-6">
              {getTranslation(currentLanguage, "transformYourFarm")}
            </h3>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              {getTranslation(currentLanguage, "joinFarmers")}
            </p>
            <button className="btn-impressive px-12 py-4 rounded-full text-xl font-bold text-white shadow-2xl">
              {getTranslation(currentLanguage, "getStartedToday")}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
