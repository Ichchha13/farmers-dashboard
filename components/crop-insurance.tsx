"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Shield, Calculator, FileText, AlertTriangle, CheckCircle } from "lucide-react"
import { getTranslation, Language, TranslationKey } from "@/lib/translations"

interface CropInsuranceProps {
  language: Language
}

const insuranceSchemes = [
  {
    id: 1,
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    coverage: "Comprehensive",
    premium: "2% for Kharif, 1.5% for Rabi",
    maxCoverage: "100% of sum insured",
    risks: ["Natural calamities", "Pest attacks", "Diseases", "Post-harvest losses"],
    crops: ["Wheat", "Rice", "Cotton", "Sugarcane", "Pulses", "Oilseeds"],
    features: ["Technology-based settlement", "Quick claim processing", "Weather-based insurance"],
  },
  {
    id: 2,
    name: "Weather Based Crop Insurance (WBCIS)",
    coverage: "Weather-based",
    premium: "3-5% of sum insured",
    maxCoverage: "90% of sum insured",
    risks: ["Rainfall deficit", "Temperature variations", "Humidity", "Wind speed"],
    crops: ["Wheat", "Rice", "Cotton", "Maize", "Soybean"],
    features: ["Satellite data usage", "Automatic triggers", "Quick payouts"],
  },
]

export function CropInsurance({ language }: CropInsuranceProps) {
  const [selectedScheme, setSelectedScheme] = useState<number | null>(null)
  const [calculatorData, setCalculatorData] = useState({
    crop: "",
    area: "",
    sumInsured: "",
    scheme: "",
  })
  const [premium, setPremium] = useState<number | null>(null)
  const t = (key: TranslationKey) => getTranslation(language, key)

  const calculatePremium = () => {
    if (calculatorData.sumInsured && calculatorData.scheme) {
      const sumInsured = Number.parseFloat(calculatorData.sumInsured)
      let rate = 0.02 // Default 2%

      if (calculatorData.scheme === "pmfby") {
        rate = calculatorData.crop === "wheat" ? 0.015 : 0.02
      } else if (calculatorData.scheme === "wbcis") {
        rate = 0.04
      }

      setPremium(sumInsured * rate)
    }
  }

  return (
    <div className="space-y-6">
      {/* Premium Calculator */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-primary" />
            {t("insurancePremiumCalculator")}
          </CardTitle>
          <CardDescription>{t("calculateYourCropInsurancePremium")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="crop">{t("cropType")}</Label>
              <Select
                value={calculatorData.crop}
                onValueChange={(value) => setCalculatorData((prev) => ({ ...prev, crop: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t("selectCrop")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="wheat">{t("wheat")}</SelectItem>
                  <SelectItem value="rice">{t("rice")}</SelectItem>
                  <SelectItem value="cotton">{t("cotton")}</SelectItem>
                  <SelectItem value="sugarcane">{t("sugarcane")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="area">{t("areaHectares")}</Label>
              <Input
                id="area"
                placeholder={t("enterArea")}
                value={calculatorData.area}
                onChange={(e) => setCalculatorData((prev) => ({ ...prev, area: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="sumInsured">{t("sumInsured")}</Label>
              <Input
                id="sumInsured"
                placeholder={t("enterSumInsured")}
                value={calculatorData.sumInsured}
                onChange={(e) => setCalculatorData((prev) => ({ ...prev, sumInsured: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="scheme">{t("insuranceScheme")}</Label>
              <Select
                value={calculatorData.scheme}
                onValueChange={(value) => setCalculatorData((prev) => ({ ...prev, scheme: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t("selectScheme")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pmfby">PMFBY</SelectItem>
                  <SelectItem value="wbcis">WBCIS</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={calculatePremium} className="flex-1">
              {t("calculatePremium")}
            </Button>
            {premium && (
              <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg">
                <span className="text-sm">{t("premium")}:</span>
                <span className="font-bold text-primary">₹{premium.toLocaleString()}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Insurance Schemes */}
      <div className="grid gap-6">
        {insuranceSchemes.map((scheme) => (
          <Card key={scheme.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    {scheme.name}
                  </CardTitle>
                  <CardDescription className="mt-1">{scheme.coverage} crop insurance coverage</CardDescription>
                </div>
                <Badge variant="secondary">{scheme.premium}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Coverage Details */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">{t("coverage")}:</h4>
                  <p className="text-sm text-muted-foreground">{scheme.maxCoverage}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{t("premiumRate")}:</h4>
                  <p className="text-sm text-muted-foreground">{scheme.premium}</p>
                </div>
              </div>

              {/* Covered Risks */}
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  {t("coveredRisks")}:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {scheme.risks.map((risk, index) => (
                    <Badge key={index} variant="outline">
                      {risk}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Eligible Crops */}
              <div>
                <h4 className="font-semibold mb-2">{t("eligibleCrops")}:</h4>
                <div className="flex flex-wrap gap-2">
                  {scheme.crops.map((crop, index) => (
                    <Badge key={index} variant="secondary">
                      {crop}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="font-semibold mb-2">{t("keyFeatures")}:</h4>
                <ul className="space-y-1">
                  {scheme.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-3 w-3 text-green-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button className="flex-1">{t("applyForInsurance")}</Button>
                <Button variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  {t("downloadBrochure")}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
