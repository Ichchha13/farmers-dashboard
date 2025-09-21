"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, BarChart3, Target } from "lucide-react"
import { getTranslation, type Language } from "@/lib/translations"

interface Crop {
  name: string
  projectedYield: string
  averageYield: string
  profitMargin: number
}

interface YieldPredictionProps {
  crops: Crop[]
  language?: string
}

export function YieldPrediction({ crops, language = "en" }: YieldPredictionProps) {
  const t = (key: string) => getTranslation(language as Language, key as any)
  
  const getYieldComparison = (projected: string, average: string) => {
    const projectedNum = Number.parseInt(projected.split(" ")[0])
    const averageNum = Number.parseInt(average.split(" ")[0])
    const improvement = ((projectedNum - averageNum) / averageNum) * 100
    return Math.round(improvement)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">{t("yieldPredictions")}</h2>
        <p className="text-muted-foreground">{t("yieldPredictionsDesc")}</p>
      </div>

      <div className="grid gap-6">
        {crops.map((crop, index) => {
          const improvement = getYieldComparison(crop.projectedYield, crop.averageYield)
          const projectedNum = Number.parseInt(crop.projectedYield.split(" ")[0])
          const averageNum = Number.parseInt(crop.averageYield.split(" ")[0])

          return (
            <Card key={crop.name}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  {crop.name} Yield Analysis
                </CardTitle>
                <CardDescription>{t("comparisonWithRegionalAverages")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Yield Comparison Chart */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{t("projectedYield")}</span>
                      <span className="text-lg font-bold text-primary">{crop.projectedYield}</span>
                    </div>
                    <Progress value={(projectedNum / 50) * 100} className="h-3" />

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{t("averageYield")}</span>
                      <span className="text-lg font-bold text-muted-foreground">{crop.averageYield}</span>
                    </div>
                    <Progress value={(averageNum / 50) * 100} className="h-3 opacity-60" />
                  </div>

                  <div className="flex flex-col justify-center items-center p-6 bg-muted/50 rounded-lg">
                    <div className="text-3xl font-bold text-green-600 mb-2">+{improvement}%</div>
                    <div className="text-sm text-muted-foreground text-center">{t("improvementOverAverage")}</div>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <BarChart3 className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <div className="font-semibold">{projectedNum - averageNum}</div>
                    <div className="text-sm text-muted-foreground">{t("extraQuintals")}</div>
                  </div>

                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <Target className="h-6 w-6 text-green-600 mx-auto mb-2" />
                    <div className="font-semibold">{crop.profitMargin}%</div>
                    <div className="text-sm text-muted-foreground">{t("profitMargin")}</div>
                  </div>

                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                    <div className="font-semibold">{t("high")}</div>
                    <div className="text-sm text-muted-foreground">{t("confidence")}</div>
                  </div>
                </div>

                {/* Factors Affecting Yield */}
                <div className="bg-muted/30 p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">{t("factorsConsidered")}</h4>
                  <div className="grid md:grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>{t("soilQualityAndPH")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>{t("weatherPatternsAndRainfall")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>{t("historicalCropPerformance")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>{t("recommendedFertilization")}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
