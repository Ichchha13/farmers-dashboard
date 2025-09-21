"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sprout, Calendar, MapPin, TrendingUp, Leaf, Share2 } from "lucide-react"
import { useParams } from "next/navigation"

interface SharedData {
  title: string
  location: string
  generatedAt: string
  crops: any[]
  fertilizers: any
}

export default function SharedResultsPage() {
  const params = useParams()
  const [sharedData, setSharedData] = useState<SharedData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading shared data
    const loadSharedData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock shared data - in a real app, this would come from an API
      const mockData: SharedData = {
        title: "Agricultural Recommendations Report",
        location: "Ludhiana, Punjab",
        generatedAt: new Date().toISOString(),
        crops: [
          {
            name: "Wheat",
            suitability: 95,
            projectedYield: "45 quintals/hectare",
            profitMargin: 18,
          },
          {
            name: "Mustard",
            suitability: 88,
            projectedYield: "18 quintals/hectare",
            profitMargin: 22,
          },
        ],
        fertilizers: {
          synthetic: [
            { name: "Urea", quantity: "120 kg/hectare", cost: "₹2,400" },
            { name: "DAP", quantity: "100 kg/hectare", cost: "₹2,800" },
          ],
          organic: [
            { name: "Farmyard Manure", quantity: "10 tons/hectare", cost: "₹5,000" },
            { name: "Vermicompost", quantity: "2 tons/hectare", cost: "₹4,000" },
          ],
        },
      }

      setSharedData(mockData)
      setLoading(false)
    }

    loadSharedData()
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <Sprout className="h-16 w-16 text-primary mx-auto mb-4 animate-pulse" />
            <h3 className="text-xl font-semibold mb-2">Loading Shared Results...</h3>
            <p className="text-muted-foreground">Please wait while we fetch the agricultural data</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!sharedData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <Share2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Results Not Found</h3>
            <p className="text-muted-foreground">The shared results may have expired or been removed</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Sprout className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold text-primary">Cropsense</h1>
            </div>
            <p className="text-muted-foreground">Shared Agricultural Recommendations</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Report Header */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">{sharedData.title}</CardTitle>
            <CardDescription className="flex items-center gap-4 text-base">
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {sharedData.location}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(sharedData.generatedAt).toLocaleDateString()}
              </span>
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Crop Recommendations */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sprout className="h-5 w-5 text-primary" />
              Recommended Crops
            </CardTitle>
            <CardDescription>AI-powered crop recommendations based on location and conditions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {sharedData.crops.map((crop, index) => (
                <div key={index} className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-lg font-semibold">{crop.name}</h4>
                    <Badge variant="default">{crop.suitability}% Suitable</Badge>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span>Projected Yield: {crop.projectedYield}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-green-600 font-semibold">+{crop.profitMargin}% Profit Margin</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Fertilizer Recommendations */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-green-600" />
              Fertilizer Recommendations
            </CardTitle>
            <CardDescription>Optimal fertilization strategies for maximum yield</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Synthetic Fertilizers</h4>
                <div className="space-y-2">
                  {sharedData.fertilizers.synthetic.map((fert: any, index: number) => (
                    <div key={index} className="flex justify-between items-center p-2 bg-blue-50 rounded">
                      <div>
                        <span className="font-medium">{fert.name}</span>
                        <div className="text-sm text-muted-foreground">{fert.quantity}</div>
                      </div>
                      <span className="font-semibold text-blue-600">{fert.cost}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Organic Fertilizers</h4>
                <div className="space-y-2">
                  {sharedData.fertilizers.organic.map((fert: any, index: number) => (
                    <div key={index} className="flex justify-between items-center p-2 bg-green-50 rounded">
                      <div>
                        <span className="font-medium">{fert.name}</span>
                        <div className="text-sm text-muted-foreground">{fert.quantity}</div>
                      </div>
                      <span className="font-semibold text-green-600">{fert.cost}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <Card>
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sprout className="h-5 w-5 text-primary" />
              <span className="font-semibold">Generated by Cropsense</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              AI-powered agricultural recommendations for Indian farmers
            </p>
            <Button>Get Your Own Recommendations</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
