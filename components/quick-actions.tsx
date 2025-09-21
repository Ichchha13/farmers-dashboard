"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sprout, TestTube, Beaker, FlaskConical } from "lucide-react"
import { useRouter } from "next/navigation"
import { getTranslation, type Language } from "@/lib/translations"

interface QuickActionsProps {
  language: string
  location?: string
}

// Soil profile data
const soilData = {
  'Andhra Pradesh': {'Soil Type': 'Red', 'pH': 6.68, 'N': 242, 'P': 32, 'K': 0, 'S': 314},
  'Arunachal Pradesh': {'Soil Type': 'Forest', 'pH': 6.2, 'N': 180, 'P': 14, 'K': 120, 'S': 11},
  'Assam': {'Soil Type': 'Saline-Alkaline', 'pH': 7.29, 'N': 215, 'P': 16, 'K': 169, 'S': 15},
  'Bihar': {'Soil Type': 'Alluvial', 'pH': 7.2, 'N': 217, 'P': 17, 'K': 168, 'S': 15},
  'Chhattisgarh': {'Soil Type': 'Red', 'pH': 6.62, 'N': 220, 'P': 13, 'K': 150, 'S': 13},
  'Goa': {'Soil Type': 'Laterite', 'pH': 5.8, 'N': 160, 'P': 8, 'K': 80, 'S': 9},
  'Gujarat': {'Soil Type': 'Peat', 'pH': 7.23, 'N': 218, 'P': 16, 'K': 167, 'S': 14},
  'Haryana': {'Soil Type': 'Alluvial', 'pH': 7.54, 'N': 272, 'P': 22, 'K': 222, 'S': 17},
  'Himachal Pradesh': {'Soil Type': 'Mountain', 'pH': 6.0, 'N': 175, 'P': 10, 'K': 100, 'S': 9},
  'Jharkhand': {'Soil Type': 'Red', 'pH': 6.5, 'N': 190, 'P': 11, 'K': 110, 'S': 12},
  'Karnataka': {'Soil Type': 'Black Cotton', 'pH': 7.27, 'N': 285, 'P': 19, 'K': 265, 'S': 17},
  'Kerala': {'Soil Type': 'Red', 'pH': 6.73, 'N': 244, 'P': 14, 'K': 200, 'S': 14},
  'Madhya Pradesh': {'Soil Type': 'Black Cotton', 'pH': 7.31, 'N': 283, 'P': 19, 'K': 271, 'S': 17},
  'Maharashtra': {'Soil Type': 'Black Cotton', 'pH': 7.29, 'N': 283, 'P': 18, 'K': 282, 'S': 17},
  'Manipur': {'Soil Type': 'Forest', 'pH': 6.3, 'N': 185, 'P': 13, 'K': 124, 'S': 12},
  'Meghalaya': {'Soil Type': 'Forest', 'pH': 5.5, 'N': 175, 'P': 12, 'K': 98, 'S': 9},
  'Mizoram': {'Soil Type': 'Forest', 'pH': 5.8, 'N': 172, 'P': 13, 'K': 95, 'S': 10},
  'Nagaland': {'Soil Type': 'Forest', 'pH': 5.7, 'N': 168, 'P': 10, 'K': 92, 'S': 8},
  'Odisha': {'Soil Type': 'Forest', 'pH': 7.25, 'N': 221, 'P': 16, 'K': 170, 'S': 15},
  'Punjab': {'Soil Type': 'Alluvial', 'pH': 7.54, 'N': 266, 'P': 22, 'K': 222, 'S': 17},
  'Rajasthan': {'Soil Type': 'Desert', 'pH': 8.2, 'N': 213, 'P': 11, 'K': 108, 'S': 10},
  'Sikkim': {'Soil Type': 'Mountain', 'pH': 5.9, 'N': 150, 'P': 8, 'K': 95, 'S': 7},
  'Tamil Nadu': {'Soil Type': 'Red', 'pH': 6.7, 'N': 244, 'P': 15, 'K': 205, 'S': 14},
  'Telangana': {'Soil Type': 'Black Cotton', 'pH': 7.1, 'N': 260, 'P': 16, 'K': 210, 'S': 14},
  'Tripura': {'Soil Type': 'Red', 'pH': 6.2, 'N': 165, 'P': 9, 'K': 125, 'S': 10},
  'Uttar Pradesh': {'Soil Type': 'Alluvial', 'pH': 7.55, 'N': 272, 'P': 23, 'K': 227, 'S': 17},
  'Uttarakhand': {'Soil Type': 'Mountain', 'pH': 6.1, 'N': 170, 'P': 10, 'K': 108, 'S': 8},
  'West Bengal': {'Soil Type': 'Alluvial', 'pH': 7.57, 'N': 274, 'P': 22, 'K': 226, 'S': 17},
  'Delhi': {'Soil Type': 'Alluvial', 'pH': 7.5, 'N': 250, 'P': 20, 'K': 200, 'S': 15},
  'Jammu And Kashmir': {'Soil Type': 'Mountain', 'pH': 6.0, 'N': 145, 'P': 9, 'K': 90, 'S': 7},
  'Ladakh': {'Soil Type': 'Mountain', 'pH': 8.1, 'N': 80, 'P': 4, 'K': 60, 'S': 5},
  'Chandigarh': {'Soil Type': 'Alluvial', 'pH': 7.5, 'N': 238, 'P': 18, 'K': 180, 'S': 14},
  'Andaman & Nicobar Islands': {'Soil Type': 'Coastal', 'pH': 7.0, 'N': 140, 'P': 7, 'K': 116, 'S': 8},
  'Puducherry': {'Soil Type': 'Coastal', 'pH': 7.3, 'N': 148, 'P': 9, 'K': 130, 'S': 10},
  'Dadra & Nagar Haveli And Daman & Diu': {'Soil Type': 'Coastal', 'pH': 7.2, 'N': 144, 'P': 8, 'K': 120, 'S': 8},
  'Lakshadweep': {'Soil Type': 'Coastal', 'pH': 7.8, 'N': 110, 'P': 4, 'K': 94, 'S': 6}
} as const

// Soil replenishing crop data
const cropData = {
  'Andaman & Nicobar Islands': {'Kharif': 'Green gram', 'Rabi': 'Lentil', 'Zaid': 'Green gram'},
  'Andhra Pradesh': {'Kharif': 'Groundnut', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Arunachal Pradesh': {'Kharif': 'Soybean', 'Rabi': 'Peas', 'Zaid': 'N/A'},
  'Assam': {'Kharif': 'Green gram', 'Rabi': 'Lentil', 'Zaid': 'N/A'},
  'Bihar': {'Kharif': 'Pigeon pea', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Chandigarh': {'Kharif': 'Green gram', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Chhattisgarh': {'Kharif': 'Black gram', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Dadra & Nagar Haveli and Daman & Diu': {'Kharif': 'Green gram', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Delhi': {'Kharif': 'Pigeon pea', 'Rabi': 'Lentil', 'Zaid': 'Green gram'},
  'Goa': {'Kharif': 'Black gram', 'Rabi': 'Cowpea', 'Zaid': 'Green gram'},
  'Gujarat': {'Kharif': 'Groundnut', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Haryana': {'Kharif': 'Pigeon pea', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Himachal Pradesh': {'Kharif': 'Soybeans', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Jammu & Kashmir': {'Kharif': 'Green gram', 'Rabi': 'Lentil', 'Zaid': 'N/A'},
  'Jharkhand': {'Kharif': 'Pigeon pea', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Karnataka': {'Kharif': 'Groundnut', 'Rabi': 'Horse gram', 'Zaid': 'Green gram'},
  'Kerala': {'Kharif': 'Cowpea', 'Rabi': 'Black gram', 'Zaid': 'Green gram'},
  'Ladakh': {'Kharif': 'N/A', 'Rabi': 'Lentil', 'Zaid': 'N/A'},
  'Lakshadweep': {'Kharif': 'Cowpea', 'Rabi': 'N/A', 'Zaid': 'N/A'},
  'Madhya Pradesh': {'Kharif': 'Soybean', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Maharashtra': {'Kharif': 'Soybean', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Manipur': {'Kharif': 'Soybeans', 'Rabi': 'Lentil', 'Zaid': 'N/A'},
  'Meghalaya': {'Kharif': 'Soybeans', 'Rabi': 'Lentil', 'Zaid': 'N/A'},
  'Mizoram': {'Kharif': 'Soybeans', 'Rabi': 'Lentil', 'Zaid': 'N/A'},
  'Nagaland': {'Kharif': 'Soybeans', 'Rabi': 'Lentil', 'Zaid': 'N/A'},
  'Odisha': {'Kharif': 'Green gram', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Puducherry': {'Kharif': 'Groundnut', 'Rabi': 'Black gram', 'Zaid': 'Green gram'},
  'Punjab': {'Kharif': 'Pigeon pea', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Rajasthan': {'Kharif': 'Green gram', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Sikkim': {'Kharif': 'Soybeans', 'Rabi': 'Lentil', 'Zaid': 'N/A'},
  'Tamil Nadu': {'Kharif': 'Groundnut', 'Rabi': 'Green gram', 'Zaid': 'Cowpea'},
  'Telangana': {'Kharif': 'Pigeon pea', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Tripura': {'Kharif': 'Green gram', 'Rabi': 'Lentil', 'Zaid': 'N/A'},
  'Uttar Pradesh': {'Kharif': 'Pigeon pea', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'Uttarakhand': {'Kharif': 'Soybeans', 'Rabi': 'Chickpea', 'Zaid': 'Green gram'},
  'West Bengal': {'Kharif': 'Green gram', 'Rabi': 'Lentil', 'Zaid': 'Green gram'}
} as const

function getCurrentSeason(): string {
  const month = new Date().getMonth() + 1
  if (month >= 6 && month <= 10) return 'Kharif'
  if (month >= 11 || month <= 3) return 'Rabi'
  return 'Zaid'
}

function getReplenishingCrops(state: string): { kharif: string, rabi: string, zaid: string } {
  const stateData = cropData[state as keyof typeof cropData]
  if (!stateData) {
    return { kharif: 'Green gram', rabi: 'Chickpea', zaid: 'Green gram' }
  }
  
  return {
    kharif: stateData.Kharif === 'N/A' ? 'Not available' : stateData.Kharif,
    rabi: stateData.Rabi === 'N/A' ? 'Not available' : stateData.Rabi,
    zaid: stateData.Zaid === 'N/A' ? 'Not available' : stateData.Zaid
  }
}

function getSoilProfile(state: string) {
  return soilData[state as keyof typeof soilData] || {
    'Soil Type': 'Mixed',
    'pH': 7.0,
    'N': 200,
    'P': 15,
    'K': 150,
    'S': 12
  }
}

function getpHLevel(pH: number): { level: string, color: string, description: string } {
  if (pH < 6.0) return { level: 'Acidic', color: 'red', description: 'May need lime treatment' }
  if (pH <= 7.5) return { level: 'Optimal', color: 'green', description: 'Perfect for most crops' }
  return { level: 'Alkaline', color: 'orange', description: 'May need acidification' }
}

function getNutrientLevel(nutrient: string, value: number): { level: string, color: string } {
  const ranges = {
    N: { low: 200, high: 250 },
    P: { low: 15, high: 20 },
    K: { low: 150, high: 200 },
    S: { low: 12, high: 16 }
  }
  
  const range = ranges[nutrient as keyof typeof ranges]
  if (value < range.low) return { level: 'Low', color: 'red' }
  if (value <= range.high) return { level: 'Optimal', color: 'green' }
  return { level: 'High', color: 'blue' }
}

export function QuickActions({ language, location = 'Punjab' }: QuickActionsProps) {
  const [activeTab, setActiveTab] = useState<'crops' | 'soil'>('crops')
  const router = useRouter()
  const t = (key: string) => getTranslation(language as Language, key as any)
  
  const currentSeason = getCurrentSeason()
  const crops = getReplenishingCrops(location)
  const soilProfile = getSoilProfile(location)
  const pHInfo = getpHLevel(soilProfile.pH)

  return (
    <div className="space-y-8">
      {/* Quick Actions Heading */}
      <div className="text-center">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">{t("quickActions")}</h2>
        <p className="text-xl text-gray-600 dark:text-gray-300">{t("quickActionsDesc")}</p>
      </div>

      {/* Tab Selector */}
      <div className="glass-card rounded-3xl p-2 bg-neutral-800">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('crops')}
            className={`flex-1 py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 ${
              activeTab === 'crops'
                ? 'bg-gradient-to-r from-green-700 to-green-500 text-white shadow-lg'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <Sprout className="inline-block w-5 h-5 mr-2" />
            {t("refreshYourSoil")}
          </button>
          <button
            onClick={() => setActiveTab('soil')}
            className={`flex-1 py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 ${
              activeTab === 'soil'
                ? 'bg-gradient-to-r from-green-700 to-green-500 text-white shadow-lg'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <TestTube className="inline-block w-5 h-5 mr-2" />
            {t("yourSoilProfile")}
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="glass-card rounded-3xl p-8 bg-neutral-900">

        {/* Active Tab Content */}
        {activeTab === 'crops' && (
          <div>
            <div className="text-center mb-8">
              <p className="text-white/80 text-xl">Replenish soil nutrients with these crops in {location}</p>
            </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Kharif Season */}
            <div className={`glass-card rounded-2xl p-6 text-center transition-all duration-300 bg-green-800`}>
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
                <Sprout className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-bold text-white mb-2 text-lg">
                Kharif {currentSeason === 'Kharif' && '(Current)'}
              </h4>
              <p className="text-green-300 font-semibold text-xl mb-2">{crops.kharif}</p>
              <p className="text-white/70 text-sm">June - October</p>
              {currentSeason === 'Kharif' && (
                <div className="mt-3 px-3 py-1 bg-green-500/20 rounded-full">
                  <span className="text-green-300 text-xs font-medium">🌱 Plant Now!</span>
                </div>
              )}
            </div>

            {/* Rabi Season */}
            <div className={`glass-card rounded-2xl p-6 text-center transition-all duration-300 bg-blue-800`}>
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                <Sprout className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-bold text-white mb-2 text-lg">
                Rabi {currentSeason === 'Rabi' && '(Current)'}
              </h4>
              <p className="text-blue-300 font-semibold text-xl mb-2">{crops.rabi}</p>
              <p className="text-white/70 text-sm">November - March</p>
              {currentSeason === 'Rabi' && (
                <div className="mt-3 px-3 py-1 bg-blue-500/20 rounded-full">
                  <span className="text-blue-300 text-xs font-medium">❄️ Plant Now!</span>
                </div>
              )}
            </div>

            {/* Zaid Season */}
            <div className={`glass-card rounded-2xl p-6 text-center transition-all duration-300 bg-orange-800`}>
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-orange-400 to-red-600 rounded-full flex items-center justify-center">
                <Sprout className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-bold text-white mb-2 text-lg">
                Zaid {currentSeason === 'Zaid' && '(Current)'}
              </h4>
              <p className="text-orange-300 font-semibold text-xl mb-2">{crops.zaid}</p>
              <p className="text-white/70 text-sm">April - May</p>
              {currentSeason === 'Zaid' && (
                <div className="mt-3 px-3 py-1 bg-orange-500/20 rounded-full">
                  <span className="text-orange-300 text-xs font-medium">☀️ Plant Now!</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-white/60 text-sm mb-4">
              💡 {t("nitrogenFixingCrops")}
            </p>
            <button className="btn-impressive px-8 py-3 rounded-full text-lg font-bold text-white">
              {t("learnMoreAboutSoilHealth")}
            </button>
          </div>
          </div>
        )}

        {/* Soil Profile Tab */}
        {activeTab === 'soil' && (
          <div>
            <div className="text-center mb-8">
              <p className="text-white/80 text-xl">{t("wannaKnowSoil")} {location}</p>
            </div>

            {/* Soil Type & pH */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="glass-card rounded-2xl p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                  <Beaker className="h-8 w-8 text-white" />
                </div>
                <h4 className="font-bold text-white mb-2 text-lg">{t("soilType")}</h4>
                <p className="text-amber-300 font-semibold text-2xl mb-2">{soilProfile['Soil Type']}</p>
                <p className="text-white/70 text-sm">{t("primarySoilClassification")}</p>
              </div>

              <div className="glass-card rounded-2xl p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                  <FlaskConical className="h-8 w-8 text-white" />
                </div>
                <h4 className="font-bold text-white mb-2 text-lg">{t("phLevel")}</h4>
                <p className={`font-semibold text-2xl mb-2 ${
                  pHInfo.color === 'green' ? 'text-green-300' : 
                  pHInfo.color === 'red' ? 'text-red-300' : 'text-orange-300'
                }`}>
                  {soilProfile.pH} ({pHInfo.level})
                </p>
                <p className="text-white/70 text-sm">{pHInfo.description}</p>
              </div>
            </div>

            {/* Nutrient Analysis */}
            <div className="grid md:grid-cols-4 gap-6">
              {/* Nitrogen */}
              <div className="glass-card rounded-2xl p-6 text-center">
                <div className="w-14 h-14 mx-auto mb-3 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">N</span>
                </div>
                <h5 className="font-bold text-white mb-1">{t("nitrogen")}</h5>
                <p className={`font-semibold text-xl mb-1 ${
                  getNutrientLevel('N', soilProfile.N).color === 'green' ? 'text-green-300' :
                  getNutrientLevel('N', soilProfile.N).color === 'red' ? 'text-red-300' : 'text-blue-300'
                }`}>
                  {soilProfile.N} {t("kgPerHa")}
                </p>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  getNutrientLevel('N', soilProfile.N).color === 'green' ? 'bg-green-500/20 text-green-300' :
                  getNutrientLevel('N', soilProfile.N).color === 'red' ? 'bg-red-500/20 text-red-300' : 'bg-blue-500/20 text-blue-300'
                }`}>
                  {getNutrientLevel('N', soilProfile.N).level}
                </span>
              </div>

              {/* Phosphorus */}
              <div className="glass-card rounded-2xl p-6 text-center">
                <div className="w-14 h-14 mx-auto mb-3 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">P</span>
                </div>
                <h5 className="font-bold text-white mb-1">{t("phosphorus")}</h5>
                <p className={`font-semibold text-xl mb-1 ${
                  getNutrientLevel('P', soilProfile.P).color === 'green' ? 'text-green-300' :
                  getNutrientLevel('P', soilProfile.P).color === 'red' ? 'text-red-300' : 'text-blue-300'
                }`}>
                  {soilProfile.P} {t("kgPerHa")}
                </p>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  getNutrientLevel('P', soilProfile.P).color === 'green' ? 'bg-green-500/20 text-green-300' :
                  getNutrientLevel('P', soilProfile.P).color === 'red' ? 'bg-red-500/20 text-red-300' : 'bg-blue-500/20 text-blue-300'
                }`}>
                  {getNutrientLevel('P', soilProfile.P).level}
                </span>
              </div>

              {/* Potassium */}
              <div className="glass-card rounded-2xl p-6 text-center">
                <div className="w-14 h-14 mx-auto mb-3 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">K</span>
                </div>
                <h5 className="font-bold text-white mb-1">{t("potassium")}</h5>
                <p className={`font-semibold text-xl mb-1 ${
                  getNutrientLevel('K', soilProfile.K).color === 'green' ? 'text-green-300' :
                  getNutrientLevel('K', soilProfile.K).color === 'red' ? 'text-red-300' : 'text-blue-300'
                }`}>
                  {soilProfile.K} {t("kgPerHa")}
                </p>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  getNutrientLevel('K', soilProfile.K).color === 'green' ? 'bg-green-500/20 text-green-300' :
                  getNutrientLevel('K', soilProfile.K).color === 'red' ? 'bg-red-500/20 text-red-300' : 'bg-blue-500/20 text-blue-300'
                }`}>
                  {getNutrientLevel('K', soilProfile.K).level}
                </span>
              </div>

              {/* Sulfur */}
              <div className="glass-card rounded-2xl p-6 text-center">
                <div className="w-14 h-14 mx-auto mb-3 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <h5 className="font-bold text-white mb-1">{t("sulfur")}</h5>
                <p className={`font-semibold text-xl mb-1 ${
                  getNutrientLevel('S', soilProfile.S).color === 'green' ? 'text-green-300' :
                  getNutrientLevel('S', soilProfile.S).color === 'red' ? 'text-red-300' : 'text-blue-300'
                }`}>
                  {soilProfile.S} {t("kgPerHa")}
                </p>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  getNutrientLevel('S', soilProfile.S).color === 'green' ? 'bg-green-500/20 text-green-300' :
                  getNutrientLevel('S', soilProfile.S).color === 'red' ? 'bg-red-500/20 text-red-300' : 'bg-blue-500/20 text-blue-300'
                }`}>
                  {getNutrientLevel('S', soilProfile.S).level}
                </span>
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-white/60 text-sm mb-4">
                🧪 {t("basedOnScientificAnalysis")} {location}
              </p>
              <button className="btn-impressive px-8 py-3 rounded-full text-lg font-bold text-white">
                {t("getPersonalizedSoilTest")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
