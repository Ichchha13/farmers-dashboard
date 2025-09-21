"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, TrendingUp, AlertTriangle, Leaf, Cloud } from "lucide-react"
import { DashboardNav } from "@/components/dashboard-nav"
import { WeatherWidget } from "@/components/weather-widget"
import { QuickActions } from "@/components/quick-actions"
import { SoilTestingLabs } from "@/components/soil-testing-labs"
import { GovernmentSchemes } from "@/components/government-schemes"
import { CropInsurance } from "@/components/crop-insurance"
import { ExpertConsultation } from "@/components/expert-consultation"
import { EmergencySupport } from "@/components/emergency-support"
import { MandiPrices } from "@/components/mandi-prices"
import { getTranslation, type Language, TranslationKey } from "@/lib/translations"
import Image from "next/image"
import { WeatherAlert } from "@/components/weather-alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface UserData {
  language: string
  location: string
  landSize: string
  irrigationSource: string
  lastCrop: string
  yieldResult: string
  additionalData: string
  timestamp: string
}

export default function DashboardPage() {

  const [userData, setUserData] = useState<UserData | null>(null)
  const [activeTab, setActiveTab] = useState<string>("home")
  const [weatherAlert, setWeatherAlert] = useState<{ day: string; condition: string } | null>(null)

  useEffect(() => {
    const savedData = localStorage.getItem("cropsense-user-data")
    if (savedData) {
      setUserData(JSON.parse(savedData))
    } else {
      // Create sample user data for testing
      const sampleData = {
        language: "en",
        location: "Ludhiana, Punjab",
        landSize: "2to5",
        irrigationSource: "groundwater", 
        lastCrop: "Wheat",
        yieldResult: "good",
        additionalData: "",
        timestamp: new Date().toISOString(),
      }
      localStorage.setItem("cropsense-user-data", JSON.stringify(sampleData))
      setUserData(sampleData)
    }
  }, [])

  const t = (key: TranslationKey) => {
    // Use saved user language or default to English
    const language = userData?.language || "en"
    return getTranslation(language as Language, key)
  }

  const handleLanguageChange = (newLanguage: string) => {
    const updatedUserData = { ...userData!, language: newLanguage }
    setUserData(updatedUserData)
    localStorage.setItem("cropsense-user-data", JSON.stringify(updatedUserData))
  }

  // Show loading screen only briefly during initial load
  if (!userData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-green-600 font-semibold">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
  <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header - Ultra Premium */}
  <header className="glass-card sticky top-0 z-50 border-0 shadow-green-lg rounded-none backdrop-blur-xl">
  <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl blur-md group-hover:blur-lg transition-all duration-300"></div>
                <Image 
                  src="/cropsense-logo.png" 
                  alt="Cropsense Logo" 
                  width={48} 
                  height={48} 
                  className="relative rounded-2xl shadow-xl transform group-hover:scale-110 transition-all duration-300" 
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-900 animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-3xl font-black gradient-text-vivid">
                  Cropsense
                </h1>
                <p className="text-sm font-bold text-gray-700 dark:text-gray-300">Smart Agriculture Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              {/* Language Selector */}
              <Select value={userData.language} onValueChange={handleLanguageChange}>
                <SelectTrigger className="w-20 bg-white/90 border-green-200 text-gray-900 font-bold">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">🇺🇸 EN</SelectItem>
                  <SelectItem value="hi">🇮🇳 हि</SelectItem>
                  <SelectItem value="pa">🇮🇳 ਪੰ</SelectItem>
                  <SelectItem value="mr">🇮🇳 मर</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="text-right hidden sm:block">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-green"></div>
                  <p className="text-lg font-black text-gray-900 dark:text-white">{userData.location}</p>
                </div>
                <p className="text-sm font-bold text-gray-700 dark:text-gray-300">
                  {t("lastCrop")}: <span className="font-black text-green-600">{userData.lastCrop}</span>
                </p>
              </div>
              <Badge
                className={`px-4 py-2 font-black text-sm shadow-lg ${
                  userData.yieldResult === "good"
                    ? "bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-2 border-green-200 shadow-green"
                    : userData.yieldResult === "average"
                      ? "bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-800 border-2 border-amber-200"
                      : "bg-gradient-to-r from-red-100 to-pink-100 text-red-800 border-2 border-red-200"
                }`}
              >
                {t(`yield${userData.yieldResult.charAt(0).toUpperCase() + userData.yieldResult.slice(1)}` as TranslationKey).split(" - ")[0]}{" "}
                {t("yield")}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <DashboardNav activeTab={activeTab} onTabChange={setActiveTab} language={userData.language} />

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        {/* Hero Section - Ultra Premium */}
        {activeTab === "home" && (
          <section className="mb-20">
            <div className="relative flex flex-col items-center justify-center text-center py-12">
              {/* Animated background elements */}
              <div className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute top-0 left-1/4 w-72 h-72 bg-gradient-to-br from-green-400/30 to-emerald-500/30 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-emerald-300/20 to-teal-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
              
              <div className="relative professional-card p-12 max-w-4xl mx-auto backdrop-blur-xl">
                <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 rounded-3xl shadow-green-lg mb-8 animate-float">
                  <Leaf className="h-16 w-16 text-white drop-shadow-lg" />
                </div>
                <h2 className="text-6xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tight mb-6">
                  <span className="gradient-text-vivid">{t("welcomeBack").split(" ")[0]}</span>
                  <span className="text-gray-900 dark:text-white"> {t("welcomeBack").split(" ").slice(1).join(" ")}</span>
                </h2>
                <p className="text-2xl md:text-3xl font-bold text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
                  {t("personalizedDashboard")}
                </p>
                
                {/* Premium action buttons */}
                <div className="flex flex-wrap gap-6 justify-center">
                  <button className="btn-impressive px-8 py-4 text-white font-black text-lg rounded-2xl">
                    {t("recommendations")}
                  </button>
                  <button className="professional-card px-8 py-4 font-black text-gray-900 border-2 border-green-200 hover:border-green-400 transition-all duration-300">
                    View Analytics
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
        {activeTab === "home" && (
          <div className="space-y-12">
            {/* Quick Stats - Ultra Premium */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="professional-card relative overflow-hidden border-0 shadow-green-lg hover:shadow-green transform hover:scale-105 transition-all duration-500 animate-slide-up">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-indigo-50/50"></div>
                <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-3">
                  <CardTitle className="text-lg font-black text-gray-800 dark:text-gray-200">{t("currentSeason")}</CardTitle>
                  <div className="p-3 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl shadow-lg">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                </CardHeader>
                <CardContent className="relative space-y-3">
                  <div className="text-4xl font-black text-gray-900 dark:text-white">Rabi</div>
                  <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{t("winterSeason")}</p>
                </CardContent>
              </Card>

              <Card className="professional-card relative overflow-hidden border-0 shadow-green-lg hover:shadow-green transform hover:scale-105 transition-all duration-500 animate-slide-up" style={{animationDelay: '0.1s'}}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-400/20 to-green-400/20 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-green-50/50"></div>
                <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-3">
                  <CardTitle className="text-lg font-black text-gray-800 dark:text-gray-200">{t("soilHealth")}</CardTitle>
                  <div className="p-3 bg-gradient-to-br from-emerald-400 to-green-500 rounded-2xl shadow-lg">
                    <Leaf className="h-6 w-6 text-white" />
                  </div>
                </CardHeader>
                <CardContent className="relative space-y-3">
                  <div className="text-4xl font-black text-emerald-600 dark:text-emerald-400">{t("yieldGood").split(" - ")[0]}</div>
                  <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{t("basedOnYield")}</p>
                </CardContent>
              </Card>

              <Card className="professional-card relative overflow-hidden border-0 shadow-green-lg hover:shadow-green transform hover:scale-105 transition-all duration-500 animate-slide-up" style={{animationDelay: '0.2s'}}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-green-400/20 to-lime-400/20 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-lime-50/50"></div>
                <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-3">
                  <CardTitle className="text-lg font-black text-gray-800 dark:text-gray-200">{t("profitPotential")}</CardTitle>
                  <div className="p-3 bg-gradient-to-br from-green-400 to-lime-500 rounded-2xl shadow-lg">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                </CardHeader>
                <CardContent className="relative space-y-3">
                  <div className="text-4xl font-black text-green-600 dark:text-green-400">+15%</div>
                  <p className="text-lg font-bold text-green-600 dark:text-green-400">{t("estimatedIncrease")}</p>
                </CardContent>
              </Card>

              <Card className="professional-card relative overflow-hidden border-0 shadow-green-lg hover:shadow-green transform hover:scale-105 transition-all duration-500 animate-slide-up" style={{animationDelay: '0.3s'}}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cyan-400/20 to-teal-400/20 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/50 to-teal-50/50"></div>
                <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-3">
                  <CardTitle className="text-lg font-black text-gray-800 dark:text-gray-200">{t("weatherConditions")}</CardTitle>
                  <div className="p-3 bg-gradient-to-br from-cyan-400 to-teal-500 rounded-2xl shadow-lg">
                    <Cloud className="h-6 w-6 text-white" />
                  </div>
                </CardHeader>
                <CardContent className="relative space-y-3">
                  <div className="text-4xl font-black text-cyan-600 dark:text-cyan-400">28°C</div>
                  <p className="text-lg font-bold text-cyan-600 dark:text-cyan-400">{t("sunnyConditions")}</p>
                </CardContent>
              </Card>
            </div>

            {/* Weather Alert */}
            <WeatherAlert language={userData.language as Language} alert={weatherAlert} />

            {/* Main Crop Prediction CTA - Hero Feature */}
            <div className="my-16">
              <div className="glass-card rounded-3xl p-12 text-center relative overflow-hidden">
                {/* Floating background decorations */}
                <div className="absolute top-0 left-1/4 w-32 h-32 bg-gradient-to-br from-amber-400/20 to-stone-400/20 rounded-full blur-2xl float" style={{animationDelay: '0s'}}></div>
                <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-gradient-to-br from-stone-400/15 to-amber-400/15 rounded-full blur-2xl float" style={{animationDelay: '1s'}}></div>
                
                <div className="relative z-10">
                  <div className="mb-8">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-amber-600 to-stone-600 rounded-full glow mb-6">
                      <Leaf className="h-12 w-12 text-white" />
                    </div>
                    <h2 className="text-5xl font-bold gradient-text-vivid mb-4">
                      🌱 {t("getSmartCropRecommendations")}
                    </h2>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-2">
                      {t("aiAnalyzesData")}
                    </p>
                    <div className="flex justify-center gap-4 text-sm text-white/70 mb-8">
                      <span>✨ {t("aiPowered")}</span>
                      <span>📊 {t("dataDriven")}</span>
                      <span>💰 {t("profitOptimized")}</span>
                      <span>🎯 {t("locationSpecific")}</span>
                    </div>
                  </div>
                  
                  <button 
                    className="btn-impressive px-16 py-6 rounded-full text-2xl font-bold text-white shadow-2xl hover:scale-105 transition-all duration-300"
                    onClick={() => window.location.href = '/recommendations'}
                  >
                    🚀 {t("getMyCropRecommendations")}
                  </button>
                  
                  <div className="mt-8 flex justify-center gap-8 text-white/60">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">1000+</div>
                      <div className="text-sm">{t("farmersHelped")}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">15%</div>
                      <div className="text-sm">{t("avgProfitIncrease")}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">50+</div>
                      <div className="text-sm">{t("cropVarieties")}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <QuickActions language={userData.language} location={userData.location} />

            {/* Mandi Prices */}
            <MandiPrices language={userData.language as Language} />

            {/* Recent Activity */}
            <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border-0 shadow-2xl rounded-3xl">
              <CardHeader className="pb-6">
                <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                  <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  {t("recentActivity")}
                </CardTitle>
                <CardDescription className="text-lg text-gray-600 dark:text-gray-300">
                  {t("latestInteractions")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center gap-6 p-6 bg-gradient-to-r from-amber-100 to-stone-100 dark:from-amber-900/30 dark:to-stone-900/30 rounded-2xl border border-amber-200/50 dark:border-amber-700/50 shadow-lg">
                    <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-xl">
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-lg text-gray-900 dark:text-white">{t("profileCompleted")}</p>
                      <p className="text-emerald-600 dark:text-emerald-400 font-medium">
                        {new Date(userData.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700">
                      {t("complete")}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-6 p-6 bg-gradient-to-r from-stone-100 to-amber-100 dark:from-stone-900/30 dark:to-amber-900/30 rounded-2xl border border-stone-200/50 dark:border-stone-700/50 shadow-lg">
                    <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center shadow-xl">
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-lg text-gray-900 dark:text-white">
                        {t("locationSet")}: {userData.location}
                      </p>
                      <p className="text-blue-600 dark:text-blue-400 font-medium">{t("readyForRecommendations")}</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-700">
                      {t("readyForRecommendations")}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "soil-labs" && (
          <div className="space-y-10">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-600 to-orange-600 rounded-3xl shadow-lg mb-6">
                <Leaf className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">{t("nearbySoilLabs")}</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">{t("findCertifiedLabs")}</p>
            </div>
            <SoilTestingLabs location={userData.location} language={userData.language as Language} />
          </div>
        )}

        {activeTab === "schemes" && (
          <div className="space-y-10">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-600 to-lime-600 rounded-3xl shadow-lg mb-6">
                <TrendingUp className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">{t("governmentSchemesLoans")}</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">{t("accessGovernmentSupport")}</p>
            </div>
            <GovernmentSchemes language={userData.language as Language} />
          </div>
        )}

        {activeTab === "insurance" && (
          <div className="space-y-10">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-stone-600 to-amber-600 rounded-3xl shadow-lg mb-6">
                <AlertTriangle className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">{t("cropInsurance")}</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">{t("protectCrops")}</p>
            </div>
            <CropInsurance language={userData.language as Language} />
          </div>
        )}

        {activeTab === "experts" && (
          <div className="space-y-10">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-600 to-lime-600 rounded-3xl shadow-lg mb-6">
                <Calendar className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">{t("agriExperts")}</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">{t("connectExperts")}</p>
            </div>
            <ExpertConsultation language={userData.language as Language} />
          </div>
        )}

        {activeTab === "emergency" && (
          <div className="space-y-10">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-600 to-orange-600 rounded-3xl shadow-lg mb-6 animate-pulse">
                <AlertTriangle className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-red-600 dark:text-red-400 tracking-tight">{t("emergencySupport")}</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">{t("quickEmergencyAccess")}</p>
            </div>
            <EmergencySupport language={userData.language as Language} />
          </div>
        )}
      </main>
    </div>
  )
}
