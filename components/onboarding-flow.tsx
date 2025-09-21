"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { MapPin, Sprout, TrendingUp, Upload, ArrowRight, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { getTranslation, type Language } from "@/lib/translations"

interface OnboardingFlowProps {
  language: string
}

interface FormData {
  location: string
  landSize: string
  irrigationSource: string
  lastCrop: string
  yieldResult: string
  additionalData: string
}

export function OnboardingFlow({ language }: OnboardingFlowProps) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [locationLoading, setLocationLoading] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    location: "",
    landSize: "",
    irrigationSource: "",
    lastCrop: "",
    yieldResult: "",
    additionalData: "",
  })

  const currentLanguage = language as Language

  const handleNext = async () => {
    if (step < 6) {
      setStep(step + 1)
    } else {
      setIsLoading(true)
      // Simulate processing time for better UX
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      localStorage.setItem(
        "cropsense-user-data",
        JSON.stringify({
          language,
          ...formData,
          timestamp: new Date().toISOString(),
        }),
      )
      router.push("/dashboard")
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.location.trim() !== ""
      case 2:
        return formData.landSize !== ""
      case 3:
        return formData.irrigationSource !== ""
      case 4:
        return formData.lastCrop.trim() !== ""
      case 5:
        return formData.yieldResult !== ""
      case 6:
        return true
      default:
        return false
    }
  }

  // All user-facing text now uses getTranslation for full language support
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-6 shadow-lg">
            <Sprout className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
            {getTranslation(currentLanguage, "welcome")}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {getTranslation(currentLanguage, "onboardingDesc")}
          </p>
          <Badge variant="secondary" className="mt-4 px-4 py-2 text-sm font-medium">
            {getTranslation(currentLanguage, "step")} {step} {getTranslation(currentLanguage, "of")} 6
          </Badge>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-3 bg-white dark:bg-gray-800 rounded-full px-6 py-4 shadow-lg border border-gray-200 dark:border-gray-700">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex items-center">
                <div
                  className={`relative w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                    i < step 
                      ? "bg-emerald-500 text-white shadow-md" 
                      : i === step 
                        ? "bg-primary text-primary-foreground shadow-lg ring-4 ring-primary/20" 
                        : "bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500"
                  }`}
                >
                  {i < step ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    i
                  )}
                </div>
                {i < 6 && (
                  <div className={`w-12 h-1 rounded-full mx-2 transition-all duration-300 ${
                    i < step ? "bg-emerald-500" : "bg-gray-200 dark:bg-gray-700"
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <Card className="backdrop-blur-sm bg-white/90 dark:bg-gray-800/90 border-0 shadow-2xl shadow-gray-200/50 dark:shadow-gray-900/50">
          <CardHeader className="pb-8">
            <CardTitle className="flex items-center gap-3 text-2xl font-semibold text-gray-900 dark:text-white">
              {step === 1 && <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg"><MapPin className="h-6 w-6 text-emerald-600 dark:text-emerald-400" /></div>}
              {step === 2 && <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg"><Sprout className="h-6 w-6 text-blue-600 dark:text-blue-400" /></div>}
              {step === 3 && <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg"><Sprout className="h-6 w-6 text-indigo-600 dark:text-indigo-400" /></div>}
              {step === 4 && <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg"><TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" /></div>}
              {step === 5 && <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg"><Upload className="h-6 w-6 text-amber-600 dark:text-amber-400" /></div>}
              {step === 6 && <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg"><Upload className="h-6 w-6 text-green-600 dark:text-green-400" /></div>}

              <div>
                {step === 1 && getTranslation(currentLanguage, "yourLocation")}
                {step === 2 && getTranslation(currentLanguage, "landSize")}
                {step === 3 && getTranslation(currentLanguage, "irrigationSource")}
                {step === 4 && getTranslation(currentLanguage, "lastGrownCrop")}
                {step === 5 && getTranslation(currentLanguage, "yieldResult")}
                {step === 6 && getTranslation(currentLanguage, "additionalData")}
              </div>
            </CardTitle>
            <CardDescription className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {step === 1 && getTranslation(currentLanguage, "locationDesc")}
              {step === 2 && getTranslation(currentLanguage, "landSizeDesc")}
              {step === 3 && getTranslation(currentLanguage, "irrigationSourceDesc")}
              {step === 4 && getTranslation(currentLanguage, "lastCropDesc")}
              {step === 5 && getTranslation(currentLanguage, "yieldResultDesc")}
              {step === 6 && getTranslation(currentLanguage, "additionalDataDesc")}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-8 pb-8">
            {step === 1 && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="location" className="text-base font-medium text-gray-700 dark:text-gray-300">
                    {getTranslation(currentLanguage, "yourLocation")}
                  </Label>
                  <Input
                    id="location"
                    placeholder={getTranslation(currentLanguage, "locationPlaceholder")}
                    value={formData.location}
                    onChange={(e) => updateFormData("location", e.target.value)}
                    className="h-12 text-lg border-gray-300 dark:border-gray-600 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl transition-all duration-200"
                  />
                </div>
                <Button
                  variant="outline"
                  disabled={locationLoading}
                  className="w-full h-12 text-base font-medium bg-gradient-to-r from-emerald-50 to-blue-50 hover:from-emerald-100 hover:to-blue-100 border-emerald-200 hover:border-emerald-300 text-emerald-700 dark:from-emerald-900/20 dark:to-blue-900/20 dark:text-emerald-300 rounded-xl transition-all duration-200"
                  onClick={async () => {
                    if (navigator.geolocation) {
                      setLocationLoading(true)
                      navigator.geolocation.getCurrentPosition(async (position) => {
                        const lat = position.coords.latitude
                        const lon = position.coords.longitude
                        try {
                          const response = await fetch(
                            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
                          )
                          const data = await response.json()
                          const region = data.address.city || data.address.town || data.address.village || data.address.state || data.address.country || `${lat}, ${lon}`
                          updateFormData("location", region)
                        } catch (error) {
                          updateFormData("location", `${lat}, ${lon}`)
                        } finally {
                          setLocationLoading(false)
                        }
                      }, () => setLocationLoading(false))
                    }
                  }}
                >
                  {locationLoading ? (
                    <Loader2 className="h-5 w-5 mr-3 animate-spin" />
                  ) : (
                    <MapPin className="h-5 w-5 mr-3" />
                  )}
                  {getTranslation(currentLanguage, "autoDetectLocation")}
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3">
                <Label htmlFor="landSize" className="text-base font-medium text-gray-700 dark:text-gray-300">
                  {getTranslation(currentLanguage, "landSize")}
                </Label>
                <Select value={formData.landSize} onValueChange={(value) => updateFormData("landSize", value)}>
                  <SelectTrigger className="h-12 text-lg border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-500 rounded-xl transition-all duration-200">
                    <SelectValue placeholder={getTranslation(currentLanguage, "selectLandSize")} />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-gray-200 dark:border-gray-700">
                    <SelectItem value="<1" className="text-base py-3">{getTranslation(currentLanguage, "landSizeLessThan1")}</SelectItem>
                    <SelectItem value="1-2" className="text-base py-3">{getTranslation(currentLanguage, "landSize1to2")}</SelectItem>
                    <SelectItem value="2-5" className="text-base py-3">{getTranslation(currentLanguage, "landSize2to5")}</SelectItem>
                    <SelectItem value="5-10" className="text-base py-3">{getTranslation(currentLanguage, "landSize5to10")}</SelectItem>
                    <SelectItem value=">10" className="text-base py-3">{getTranslation(currentLanguage, "landSizeMoreThan10")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3">
                <Label htmlFor="irrigationSource" className="text-base font-medium text-gray-700 dark:text-gray-300">
                  {getTranslation(currentLanguage, "irrigationSource")}
                </Label>
                <Select value={formData.irrigationSource} onValueChange={(value) => updateFormData("irrigationSource", value)}>
                  <SelectTrigger className="h-12 text-lg border-gray-300 dark:border-gray-600 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl transition-all duration-200">
                    <SelectValue placeholder={getTranslation(currentLanguage, "selectIrrigationSource")} />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-gray-200 dark:border-gray-700">
                    <SelectItem value="canal" className="text-base py-3">{getTranslation(currentLanguage, "irrigationCanal")}</SelectItem>
                    <SelectItem value="groundwater" className="text-base py-3">{getTranslation(currentLanguage, "irrigationGroundwater")}</SelectItem>
                    <SelectItem value="rainfed" className="text-base py-3">{getTranslation(currentLanguage, "irrigationRainfed")}</SelectItem>
                    <SelectItem value="tank" className="text-base py-3">{getTranslation(currentLanguage, "irrigationTank")}</SelectItem>
                    <SelectItem value="other" className="text-base py-3">{getTranslation(currentLanguage, "irrigationOther")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-3">
                <Label htmlFor="lastCrop" className="text-base font-medium text-gray-700 dark:text-gray-300">
                  {getTranslation(currentLanguage, "lastGrownCrop")}
                </Label>
                <Input
                  id="lastCrop"
                  placeholder={getTranslation(currentLanguage, "lastCropPlaceholder")}
                  value={formData.lastCrop}
                  onChange={(e) => updateFormData("lastCrop", e.target.value)}
                  className="h-12 text-lg border-gray-300 dark:border-gray-600 focus:border-green-500 focus:ring-green-500 rounded-xl transition-all duration-200"
                />
              </div>
            )}

            {step === 5 && (
              <div className="space-y-4">
                <Label className="text-base font-medium text-gray-700 dark:text-gray-300">
                  {getTranslation(currentLanguage, "yieldResultDesc")}
                </Label>
                <RadioGroup
                  value={formData.yieldResult}
                  onValueChange={(value) => updateFormData("yieldResult", value)}
                  className="space-y-4"
                >
                  <div className="flex items-center space-x-3 p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-amber-300 dark:hover:border-amber-600 transition-all duration-200 cursor-pointer bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
                    <RadioGroupItem value="good" id="good" className="border-green-500 text-green-500" />
                    <Label htmlFor="good" className="flex-1 text-base font-medium text-green-700 dark:text-green-300 cursor-pointer">
                      {getTranslation(currentLanguage, "yieldGood")}
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-amber-300 dark:hover:border-amber-600 transition-all duration-200 cursor-pointer bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20">
                    <RadioGroupItem value="average" id="average" className="border-yellow-500 text-yellow-500" />
                    <Label htmlFor="average" className="flex-1 text-base font-medium text-yellow-700 dark:text-yellow-300 cursor-pointer">
                      {getTranslation(currentLanguage, "yieldAverage")}
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-amber-300 dark:hover:border-amber-600 transition-all duration-200 cursor-pointer bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20">
                    <RadioGroupItem value="poor" id="poor" className="border-red-500 text-red-500" />
                    <Label htmlFor="poor" className="flex-1 text-base font-medium text-red-700 dark:text-red-300 cursor-pointer">
                      {getTranslation(currentLanguage, "yieldPoor")}
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="additionalData" className="text-base font-medium text-gray-700 dark:text-gray-300">
                    {getTranslation(currentLanguage, "additionalData")}
                  </Label>
                  <Textarea
                    id="additionalData"
                    placeholder={getTranslation(currentLanguage, "additionalDataPlaceholder")}
                    value={formData.additionalData}
                    onChange={(e) => updateFormData("additionalData", e.target.value)}
                    className="min-h-[120px] text-base border-gray-300 dark:border-gray-600 focus:border-green-500 focus:ring-green-500 rounded-xl transition-all duration-200 resize-none"
                  />
                </div>
                <div className="border-2 border-dashed border-green-300 dark:border-green-600 rounded-2xl p-8 text-center bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 hover:from-green-100 hover:to-emerald-100 dark:hover:from-green-900/30 dark:hover:to-emerald-900/30 transition-all duration-200">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl mb-4">
                    <Upload className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </div>
                  <p className="text-base text-green-700 dark:text-green-300 font-medium">
                    {getTranslation(currentLanguage, "uploadFiles")}
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                    {getTranslation(currentLanguage, "uploadFilesSupported")}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-12">
          <Button 
            variant="outline" 
            onClick={handleBack} 
            disabled={step === 1}
            className="h-12 px-8 text-base font-medium bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-all duration-200 disabled:opacity-50"
          >
            <ArrowLeft className="h-5 w-5 mr-3" />
            {getTranslation(currentLanguage, "back")}
          </Button>
          
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span>{step}/6</span>
            <span>•</span>
            <span>{Math.round((step / 6) * 100)}% {getTranslation(currentLanguage, "complete")}</span>
          </div>
          
          <Button 
            onClick={handleNext} 
            disabled={!isStepValid() || isLoading}
            className="h-12 px-8 text-base font-medium bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 mr-3 animate-spin" />
            ) : step === 6 ? (
              <CheckCircle2 className="h-5 w-5 mr-3" />
            ) : (
              <ArrowRight className="h-5 w-5 mr-3" />
            )}
            {isLoading
              ? getTranslation(currentLanguage, "loading")
              : step === 6
                ? getTranslation(currentLanguage, "getRecommendations")
                : getTranslation(currentLanguage, "next")}
          </Button>
        </div>
      </div>
    </div>
  )
}
