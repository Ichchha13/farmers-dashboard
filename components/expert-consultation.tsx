"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Video, Phone, MessageCircle, Star, Calendar, Users, Leaf } from "lucide-react"
import { getTranslation, Language, TranslationKey } from "@/lib/translations"

type Expert = {
  id: number;
  name: TranslationKey;
  specialization: TranslationKey;
  experience: string;
  rating: number;
  languages: TranslationKey[];
  availability: TranslationKey;
  consultationFee: string;
  expertise: TranslationKey[];
  avatar: string;
};

const experts: Expert[] = [
  {
    id: 1,
    name: "drRajeshKumar",
    specialization: "cropProtection",
    experience: "15",
    rating: 4.9,
    languages: ["hindi", "english", "punjabi"],
    availability: "available",
    consultationFee: "₹200/session",
    expertise: ["pestManagement", "diseaseControl", "organicFarming"],
    avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Rajesh&radius=50&backgroundColor=b6e3f4",
  },
  {
    id: 2,
    name: "drPriyaSharma",
    specialization: "soilScience",
    experience: "12",
    rating: 4.8,
    languages: ["hindi", "english"],
    availability: "busy",
    consultationFee: "₹250/session",
    expertise: ["soilHealth", "nutrientManagement", "fertilizerRecommendations"],
    avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Priya&radius=50&backgroundColor=f4b6e3",
  },
  {
    id: 3,
    name: "profAmarjeetSingh",
    specialization: "cropBreeding",
    experience: "20",
    rating: 4.7,
    languages: ["punjabi", "hindi", "english"],
    availability: "available",
    consultationFee: "₹300/session",
    expertise: ["seedTechnology", "varietySelection", "yieldOptimization"],
    avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Amarjeet&radius=50&backgroundColor=e3f4b6",
  },
  {
    id: 4,
    name: "drSunitaVerma",
    specialization: "horticulture",
    experience: "18",
    rating: 4.9,
    languages: ["hindi", "english"],
    availability: "available",
    consultationFee: "₹280/session",
    expertise: ["fruitCultivation", "vegetableFarming", "greenhouseManagement"],
    avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Sunita&radius=50&backgroundColor=f4d4b6",
  },
  {
    id: 5,
    name: "mrVikramPatel",
    specialization: "farmEconomics",
    experience: "10",
    rating: 4.6,
    languages: ["gujarati", "hindi", "english"],
    availability: "busy",
    consultationFee: "₹150/session",
    expertise: ["profitAnalysis", "marketLinkages", "governmentSchemesLoans"],
    avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Vikram&radius=50&backgroundColor=b6f4d4",
  },
]

type Consultation = {
    id: number;
    expert: string;
    date: string;
    topic: TranslationKey;
    duration: string;
    rating: number;
    status: TranslationKey;
};

const consultationHistory: Consultation[] = [
  {
    id: 1,
    expert: "Dr. Rajesh Kumar",
    date: "2024-01-15",
    topic: "wheatRustDiseaseManagement",
    duration: "30 minutes",
    rating: 5,
    status: "consultationCompleted",
  },
  {
    id: 2,
    expert: "Dr. Priya Sharma",
    date: "2024-01-10",
    topic: "soilPHCorrectionMethods",
    duration: "25 minutes",
    rating: 4,
    status: "consultationCompleted",
  },
]

interface ExpertConsultationProps {
  language: Language;
}

export function ExpertConsultation({ language }: ExpertConsultationProps) {
  const t = (key: TranslationKey) => getTranslation(language, key)
  const [selectedExpert, setSelectedExpert] = useState<number | null>(null)
  const [consultationType, setConsultationType] = useState<string>("")

  return (
    <div className="space-y-6">
      <Tabs defaultValue="experts" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="experts" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            {t('availableExperts')}
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {t('consultationHistory')}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="experts">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {experts.map((expert) => (
              <Card 
                key={expert.id} 
                className="flex flex-col bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <CardHeader className="p-6">
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <Avatar className="h-24 w-24 border-4 border-white dark:border-gray-800 shadow-lg">
                        <AvatarImage src={expert.avatar} alt={t(expert.name)} />
                        <AvatarFallback className="text-3xl">
                          {t(expert.name).split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div 
                        className={`absolute bottom-1 right-1 w-5 h-5 rounded-full border-4 border-white dark:border-gray-800 ${
                          t(expert.availability) === t('available') ? "bg-green-500" : "bg-gray-400"
                        }`}
                      ></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-1">
                          <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                          <span className="font-bold text-lg text-gray-900 dark:text-white">{expert.rating}</span>
                        </div>
                        <Badge 
                          className={`px-3 py-1 font-medium text-xs ${
                            t(expert.availability) === t('available')
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700"
                              : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600"
                          }`}
                        >
                          {t(expert.availability)}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">{t(expert.name)}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-2 text-sm text-gray-600 dark:text-gray-300">
                        <Leaf className="h-4 w-4" />
                        {t(expert.specialization)}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  {/* Expertise */}
                  <div>
                    <h4 className="font-semibold mb-3 text-gray-800 dark:text-gray-200">{t('areasOfExpertise')}</h4>
                    <div className="flex flex-wrap gap-2">
                      {expert.expertise.map((area, index) => (
                        <Badge key={index} variant="secondary" className="font-normal">
                          {t(area)}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Languages & Fee */}
                  <div className="grid grid-cols-2 gap-6 text-sm">
                    <div>
                      <h4 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">{t('languages')}</h4>
                      <p className="text-gray-600 dark:text-gray-300">{expert.languages.map(lang => t(lang)).join(", ")}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">{t('consultationFee')}</h4>
                      <p className="font-bold text-lg text-primary">{expert.consultationFee}</p>
                    </div>
                  </div>

                  {/* Consultation Options */}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1 h-12 text-base font-medium bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 border-blue-200 hover:border-blue-300 text-blue-700 dark:from-blue-900/20 dark:to-indigo-900/20 dark:text-blue-300 rounded-xl transition-all duration-200"
                      disabled={t(expert.availability) !== t('available')}
                    >
                      <Video className="h-5 w-5 mr-2" />
                      {t('video')}
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 h-12 text-base font-medium bg-gradient-to-r from-emerald-50 to-green-50 hover:from-emerald-100 hover:to-green-100 border-emerald-200 hover:border-emerald-300 text-emerald-700 dark:from-emerald-900/20 dark:to-green-900/20 dark:text-emerald-300 rounded-xl transition-all duration-200"
                      disabled={t(expert.availability) !== t('available')}
                    >
                      <Phone className="h-5 w-5 mr-2" />
                      {t('voice')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history">
          <div className="grid gap-4">
            {consultationHistory.map((consultation) => (
              <Card key={consultation.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold">{t(consultation.topic)}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t('with')} {consultation.expert} • {consultation.duration}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(consultation.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 mb-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{consultation.rating}</span>
                      </div>
                      <Badge variant="secondary">{t(consultation.status)}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
