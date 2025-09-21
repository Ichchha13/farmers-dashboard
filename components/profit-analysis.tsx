"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DollarSign, TrendingUp, Calculator, PieChart } from "lucide-react"
import { getTranslation, type Language } from "@/lib/translations"

interface Crop {
  name: string
  projectedYield: string
  profitMargin: number
}

interface ProfitAnalysisProps {
  crops: Crop[]
  language?: string
}

export function ProfitAnalysis({ crops, language = "en" }: ProfitAnalysisProps) {
  const t = (key: string) => getTranslation(language as Language, key as any)
  const calculateProfitDetails = (crop: Crop) => {
    const yieldNum = Number.parseInt(crop.projectedYield.split(" ")[0])
    const marketPrice = crop.name === "Wheat" ? 2200 : crop.name === "Mustard" ? 5500 : 2000 // per quintal
    const grossRevenue = yieldNum * marketPrice
    const totalCosts = grossRevenue / (1 + crop.profitMargin / 100)
    const netProfit = grossRevenue - totalCosts

    return {
      grossRevenue,
      totalCosts: Math.round(totalCosts),
      netProfit: Math.round(netProfit),
      marketPrice,
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Profit Analysis</h2>
        <p className="text-muted-foreground">{"Expected financial returns for recommended crops"}</p>
      </div>

      <div className="grid gap-6">
        {crops.map((crop, index) => {
          const profitDetails = calculateProfitDetails(crop)

          return (
            <Card key={crop.name} className={index === 0 ? "ring-2 ring-primary" : ""}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-primary" />
                    {crop.name} Profit Breakdown
                  </CardTitle>
                  <Badge
                    variant={crop.profitMargin > 20 ? "default" : crop.profitMargin > 15 ? "secondary" : "outline"}
                  >
                    {crop.profitMargin}% Margin
                  </Badge>
                </div>
                <CardDescription>{"Per hectare financial analysis"}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Key Financial Metrics */}
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-green-600 mx-auto mb-2" />
                    <div className="text-xl font-bold text-green-600">
                      ₹{profitDetails.grossRevenue.toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">Gross Revenue</div>
                  </div>

                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <Calculator className="h-6 w-6 text-red-600 mx-auto mb-2" />
                    <div className="text-xl font-bold text-red-600">₹{profitDetails.totalCosts.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Total Costs</div>
                  </div>

                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <PieChart className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-xl font-bold text-blue-600">₹{profitDetails.netProfit.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Net Profit</div>
                  </div>

                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <DollarSign className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                    <div className="text-xl font-bold text-orange-600">₹{profitDetails.marketPrice}</div>
                    <div className="text-sm text-muted-foreground">Price/Quintal</div>
                  </div>
                </div>

                {/* Profit Breakdown */}
                <div className="space-y-4">
                  <h4 className="font-semibold">Revenue Calculation:</h4>
                  <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Projected Yield:</span>
                      <span className="font-medium">{crop.projectedYield}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Market Price:</span>
                      <span className="font-medium">₹{profitDetails.marketPrice}/quintal</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-semibold">
                      <span>Gross Revenue:</span>
                      <span className="text-green-600">₹{profitDetails.grossRevenue.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Cost Breakdown */}
                <div className="space-y-4">
                  <h4 className="font-semibold">Estimated Costs:</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Seeds & Planting:</span>
                        <span>₹{Math.round(profitDetails.totalCosts * 0.15).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Fertilizers:</span>
                        <span>₹{Math.round(profitDetails.totalCosts * 0.25).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Labor:</span>
                        <span>₹{Math.round(profitDetails.totalCosts * 0.3).toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Irrigation:</span>
                        <span>₹{Math.round(profitDetails.totalCosts * 0.1).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Equipment:</span>
                        <span>₹{Math.round(profitDetails.totalCosts * 0.12).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Other Expenses:</span>
                        <span>₹{Math.round(profitDetails.totalCosts * 0.08).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ROI Summary */}
                <div className="bg-primary/5 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-primary">Return on Investment</h4>
                      <p className="text-sm text-muted-foreground">{"Expected profit margin for this crop"}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{crop.profitMargin}%</div>
                      <div className="text-sm text-muted-foreground">ROI</div>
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
