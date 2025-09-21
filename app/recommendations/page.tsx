"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sprout, TrendingUp, DollarSign, Leaf, ArrowLeft, RefreshCw } from "lucide-react"
import { useRouter } from "next/navigation"
import { CropRecommendations } from "@/components/crop-recommendations"
import { FertilizerRecommendations } from "@/components/fertilizer-recommendations"
import { YieldPrediction } from "@/components/yield-prediction"
import { ProfitAnalysis } from "@/components/profit-analysis"
import { getTranslation, type Language } from "@/lib/translations"

interface UserData {
  language: string
  location: string
  lastCrop: string
  yieldResult: string
  additionalData: string
  timestamp: string
}

export default function RecommendationsPage() {
  const router = useRouter()
  const [userData, setUserData] = useState<UserData | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [recommendations, setRecommendations] = useState<any>(null)

  const t = (key: string) => getTranslation((userData?.language as Language) || "en", key as any)

  useEffect(() => {
    const savedData = localStorage.getItem("cropsense-user-data")
    if (savedData) {
      setUserData(JSON.parse(savedData))
      generateRecommendations(JSON.parse(savedData))
    }
  }, [])

  const generateRecommendations = async (data: UserData) => {
    setIsGenerating(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    const mockRecommendations = {
      crops: [
        {
          name: "Wheat",
          suitability: 95,
          season: "Rabi",
          projectedYield: "45 quintals/hectare",
          averageYield: "40 quintals/hectare",
          profitMargin: 18,
          reasons: ["Excellent soil conditions", "Favorable weather patterns", "Good market demand"],
          sowingTime: "November - December",
          harvestTime: "April - May",
        },
      ],
      fertilizers: [
        {
          name: "NPK 12:32:16",
          application: "Basal dose",
          quantity: "150 kg/hectare",
          timing: "At sowing time",
          expectedBenefit: "Balanced nutrition for early growth",
        },
      ],
    }
    setRecommendations(mockRecommendations)
    setIsGenerating(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-blue-50">
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/dashboard")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              {t("backToDashboard")}
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">
              {t("recommendations")}
            </h1>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        {isGenerating ? (
          <Card>
            <CardHeader>
              <CardTitle>{t("generatingRecommendations")}</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={75} />
            </CardContent>
          </Card>
        ) : recommendations ? (
          <Tabs defaultValue="crops" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="crops">{t("crops")}</TabsTrigger>
              <TabsTrigger value="fertilizers">{t("fertilizers")}</TabsTrigger>
              <TabsTrigger value="yield">{t("yieldTab")}</TabsTrigger>
              <TabsTrigger value="profit">{t("profit")}</TabsTrigger>
            </TabsList>
            <TabsContent value="crops">
              <CropRecommendations crops={recommendations.crops} language={userData?.language || "en"} />
            </TabsContent>
            <TabsContent value="fertilizers">
              <FertilizerRecommendations fertilizers={{ synthetic: recommendations.fertilizers, organic: [], integrated: [] }} language={userData?.language || "en"} />
            </TabsContent>
            <TabsContent value="yield">
              <YieldPrediction crops={recommendations.crops} language={userData?.language || "en"} />
            </TabsContent>
            <TabsContent value="profit">
              <ProfitAnalysis crops={recommendations.crops} language={userData?.language || "en"} />
            </TabsContent>
          </Tabs>
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-semibold mb-2">{t("noRecommendationsYet")}</h3>
              <Button onClick={() => userData && generateRecommendations(userData)}>{t("generateRecommendations")}</Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
