"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Leaf, Beaker, Recycle } from "lucide-react"
import { getTranslation, type Language } from "@/lib/translations"

interface Fertilizer {
  name: string
  quantity: string
  timing: string
  cost: string
}

interface FertilizerRecommendationsProps {
  fertilizers: {
    synthetic: Fertilizer[]
    organic: Fertilizer[]
    integrated: Fertilizer[]
  }
  language?: string
}

export function FertilizerRecommendations({ fertilizers, language = "en" }: FertilizerRecommendationsProps) {
  const t = (key: string) => getTranslation(language as Language, key as any)
  const calculateTotalCost = (fertilizerList: Fertilizer[]) => {
    return fertilizerList.reduce((total, fert) => {
      const cost = Number.parseInt(fert.cost.replace("₹", "").replace(",", ""))
      return total + cost
    }, 0)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Fertilizer Recommendations</h2>
        <p className="text-muted-foreground">{"Choose the best fertilization approach for your crops"}</p>
      </div>

      <Tabs defaultValue="synthetic" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="synthetic" className="flex items-center gap-2">
            <Beaker className="h-4 w-4" />
            {t("synthetic")}
          </TabsTrigger>
          <TabsTrigger value="organic" className="flex items-center gap-2">
            <Leaf className="h-4 w-4" />
            {t("organic")}
          </TabsTrigger>
          <TabsTrigger value="integrated" className="flex items-center gap-2">
            <Recycle className="h-4 w-4" />
            {t("integrated")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="synthetic">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Beaker className="h-5 w-5 text-primary" />
                    {t("syntheticFertilizers")}
                  </CardTitle>
                  <CardDescription>{"Quick-acting chemical fertilizers for immediate nutrient supply"}</CardDescription>
                </div>
                <Badge variant="secondary">{t("total")}: ₹{calculateTotalCost(fertilizers.synthetic).toLocaleString()}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {fertilizers.synthetic.map((fertilizer, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold">{fertilizer.name}</h4>
                      <p className="text-sm text-muted-foreground">{fertilizer.timing}</p>
                    </div>
                    <div className="text-center mx-4">
                      <div className="font-semibold">{fertilizer.quantity}</div>
                      <div className="text-xs text-muted-foreground">Quantity</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-primary">{fertilizer.cost}</div>
                      <div className="text-xs text-muted-foreground">Cost</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Benefits:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Quick nutrient availability</li>
                  <li>• Precise nutrient control</li>
                  <li>• Higher immediate yields</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="organic">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Leaf className="h-5 w-5 text-green-600" />
                    {t("organicFertilizers")}
                  </CardTitle>
                  <CardDescription>{"Natural fertilizers for sustainable soil health"}</CardDescription>
                </div>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  {t("total")}: ₹{calculateTotalCost(fertilizers.organic).toLocaleString()}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {fertilizers.organic.map((fertilizer, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold">{fertilizer.name}</h4>
                      <p className="text-sm text-muted-foreground">{fertilizer.timing}</p>
                    </div>
                    <div className="text-center mx-4">
                      <div className="font-semibold">{fertilizer.quantity}</div>
                      <div className="text-xs text-muted-foreground">Quantity</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-green-600">{fertilizer.cost}</div>
                      <div className="text-xs text-muted-foreground">Cost</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Benefits:</h4>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>• Improves soil structure</li>
                  <li>• Long-term soil health</li>
                  <li>• Environmentally friendly</li>
                  <li>• Reduces chemical dependency</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrated">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Recycle className="h-5 w-5 text-secondary" />
                    Integrated Approach
                  </CardTitle>
                  <CardDescription>{t("balancedCombination")}</CardDescription>
                </div>
                <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                  {t("total")}: ₹{calculateTotalCost(fertilizers.integrated).toLocaleString()}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {fertilizers.integrated.map((fertilizer, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold">{fertilizer.name}</h4>
                      <p className="text-sm text-muted-foreground">{fertilizer.timing}</p>
                    </div>
                    <div className="text-center mx-4">
                      <div className="font-semibold">{fertilizer.quantity}</div>
                      <div className="text-xs text-muted-foreground">Quantity</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-secondary">{fertilizer.cost}</div>
                      <div className="text-xs text-muted-foreground">Cost</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 bg-orange-50 rounded-lg">
                <h4 className="font-semibold text-orange-900 mb-2">Benefits:</h4>
                <ul className="text-sm text-orange-800 space-y-1">
                  <li>• Best of both approaches</li>
                  <li>• Cost-effective solution</li>
                  <li>• Balanced nutrient supply</li>
                  <li>• Sustainable productivity</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
