"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Sprout, Calendar, TrendingUp, CheckCircle } from "lucide-react"
import { getTranslation, type Language } from "@/lib/translations"

interface Crop {
  name: string
  suitability: number
  season: string
  projectedYield: string
  averageYield: string
  profitMargin: number
  reasons: string[]
  sowingTime: string
  harvestTime: string
}

interface CropRecommendationsProps {
  crops: Crop[]
  language?: string
}

export function CropRecommendations({ crops, language = "en" }: CropRecommendationsProps) {
  const t = (key: string) => getTranslation(language as Language, key as any)
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Top 3 Crop Recommendations</h2>
        <p className="text-muted-foreground">{"Based on your location, soil conditions, and weather patterns"}</p>
      </div>

      <div className="grid gap-6">
        {crops.map((crop, index) => (
          <Card key={crop.name} className={`relative ${index === 0 ? "ring-2 ring-primary" : ""}`}>
            {index === 0 && <Badge className="absolute -top-2 left-4 bg-primary">{t("recommended")}</Badge>}
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Sprout className="h-8 w-8 text-primary" />
                  <div>
                    <CardTitle className="text-2xl">{crop.name}</CardTitle>
                    <CardDescription>{crop.season} {t("season")}</CardDescription>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">{crop.suitability}%</div>
                  <div className="text-sm text-muted-foreground">{t("suitability")}</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Suitability Progress */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>{t("cropSuitability")}</span>
                  <span>{crop.suitability}%</span>
                </div>
                <Progress value={crop.suitability} className="h-3" />
              </div>

              {/* Key Metrics */}
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-primary mx-auto mb-2" />
                  <div className="font-semibold">{crop.projectedYield}</div>
                  <div className="text-sm text-muted-foreground">Projected Yield</div>
                  <div className="text-xs text-green-600 mt-1">vs {crop.averageYield} average</div>
                </div>

                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <Calendar className="h-6 w-6 text-secondary mx-auto mb-2" />
                  <div className="font-semibold">{crop.sowingTime}</div>
                  <div className="text-sm text-muted-foreground">{t("sowingTime")}</div>
                </div>

                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 mb-1">+{crop.profitMargin}%</div>
                  <div className="text-sm text-muted-foreground">Expected Profit</div>
                </div>
              </div>

              {/* Reasons */}
              <div>
                <h4 className="font-semibold mb-3">Why this crop is recommended:</h4>
                <div className="space-y-2">
                  {crop.reasons.map((reason, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm">{reason}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-muted/30 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">{t("cropTimeline")}</h4>
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <div className="font-medium">{t("sowing")}</div>
                    <div className="text-muted-foreground">{crop.sowingTime}</div>
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="h-0.5 bg-primary"></div>
                  </div>
                  <div>
                    <div className="font-medium">{t("harvest")}</div>
                    <div className="text-muted-foreground">{crop.harvestTime}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
