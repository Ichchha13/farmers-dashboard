"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Phone, Clock, FileText, Send } from "lucide-react"
import { getTranslation, Language, TranslationKey } from "@/lib/translations"

interface EmergencySupportProps {
  language: Language
}

type EmergencyContact = {
  id: number
  name: TranslationKey
  phone: string
  description: TranslationKey
  availability: TranslationKey
}

const emergencyContacts: EmergencyContact[] = [
  {
    id: 1,
    name: "contactDistrictCollector",
    phone: "1077",
    description: "contactDistrictCollectorDesc",
    availability: "availability247",
  },
  {
    id: 2,
    name: "contactAgriDept",
    phone: "1551",
    description: "contactAgriDeptDesc",
    availability: "availability9to6",
  },
  {
    id: 3,
    name: "contactDisasterMgmt",
    phone: "108",
    description: "contactDisasterMgmtDesc",
    availability: "availability247",
  },
  {
    id: 4,
    name: "contactCropInsurance",
    phone: "14447",
    description: "contactCropInsuranceDesc",
    availability: "availability9to6",
  },
]

export function EmergencySupport({ language }: EmergencySupportProps) {
  const t = (key: TranslationKey) => getTranslation(language, key)
  const [emergencyType, setEmergencyType] = useState("")
  const [description, setDescription] = useState("")
  const [location, setLocation] = useState("")
  const [contactNumber, setContactNumber] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleEmergencyReport = async () => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    alert("Emergency report submitted successfully! Authorities have been notified.")
  }

  return (
    <div className="space-y-8">
      {/* Emergency Alert Banner */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white p-6 rounded-2xl shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white/20 rounded-full">
            <AlertTriangle className="h-8 w-8 animate-pulse" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">{t("emergencySupport")}</h2>
            <p className="text-white/90">{t("quickEmergencyAccess")}</p>
          </div>
        </div>
      </div>

      {/* Quick Emergency Actions */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="border-red-200 hover:border-red-400 transition-colors cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
              <Phone className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-red-900">{t("callEmergencyLine")}</h3>
            <p className="text-red-700 text-sm mb-4">{t("immediateAssistance")}</p>
            <div className="text-2xl font-bold text-red-600">1077</div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 hover:border-orange-400 transition-colors cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-orange-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="h-8 w-8 text-orange-600" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-orange-900">{t("reportEmergency")}</h3>
            <p className="text-orange-700 text-sm mb-4">{t("detailedReporting")}</p>
            <Button className="bg-orange-600 hover:bg-orange-700 w-full">
              {t("reportNow")}
            </Button>
          </CardContent>
        </Card>

        <Card className="border-amber-200 hover:border-amber-400 transition-colors cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center">
              <FileText className="h-8 w-8 text-amber-600" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-amber-900">{t("emergencyGuides")}</h3>
            <p className="text-amber-700 text-sm mb-4">{t("quickReferences")}</p>
            <Button variant="outline" className="border-amber-600 text-amber-600 hover:bg-amber-50 w-full">
              {t("viewGuides")}
            </Button>
          </CardContent>
        </Card>
      </div>
      {/* Emergency Report Form */}
      <Card className="border-destructive shadow-xl">
        <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50">
          <CardTitle className="flex items-center gap-3 text-destructive text-xl">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="h-6 w-6" />
            </div>
            {t("emergencyReportFormTitle")}
          </CardTitle>
          <CardDescription className="text-lg">{t("emergencyReportFormDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="emergencyType" className="text-base font-semibold">{t("emergencyTypeLabel")}</Label>
              <Select value={emergencyType} onValueChange={setEmergencyType}>
                <SelectTrigger className="mt-2 h-12">
                  <SelectValue placeholder={t("emergencyTypePlaceholder")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="flood">{t("emergencyTypeFlood")}</SelectItem>
                  <SelectItem value="drought">{t("emergencyTypeDrought")}</SelectItem>
                  <SelectItem value="pest-attack">{t("emergencyTypePest")}</SelectItem>
                  <SelectItem value="crop-disease">{t("emergencyTypeDisease")}</SelectItem>
                  <SelectItem value="hailstorm">{t("emergencyTypeHailstorm")}</SelectItem>
                  <SelectItem value="fire">{t("emergencyTypeFire")}</SelectItem>
                  <SelectItem value="other">{t("emergencyTypeOther")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="contactNumber" className="text-base font-semibold">{t("contactNumberLabel")}</Label>
              <Input
                id="contactNumber"
                placeholder={t("contactNumberPlaceholder")}
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                className="mt-2 h-12"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="location" className="text-base font-semibold">{t("affectedLocationLabel")}</Label>
            <Input
              id="location"
              placeholder={t("affectedLocationPlaceholder")}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="mt-2 h-12"
            />
          </div>

          <div>
            <Label htmlFor="description" className="text-base font-semibold">{t("emergencyDescriptionLabel")}</Label>
            <Textarea
              id="description"
              placeholder={t("emergencyDescriptionPlaceholder")}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[120px] mt-2"
            />
          </div>

          <Button
            onClick={handleEmergencyReport}
            disabled={!emergencyType || !description || !location || isSubmitting}
            className="w-full bg-destructive hover:bg-destructive/90 h-14 text-lg font-bold"
            size="lg"
          >
            {isSubmitting ? (
              <>
                <Clock className="h-5 w-5 mr-3 animate-spin" />
                {t("submittingEmergencyReport")}
              </>
            ) : (
              <>
                <Send className="h-5 w-5 mr-3" />
                {t("submitEmergencyReport")}
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Emergency Contacts */}
      <Card className="shadow-xl">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Phone className="h-6 w-6 text-primary" />
            </div>
            {t("emergencyContactsTitle")}
          </CardTitle>
          <CardDescription className="text-lg">{t("emergencyContactsDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid gap-6">
            {emergencyContacts.map((contact) => (
              <div key={contact.id} className="flex items-center justify-between p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200 hover:border-green-300 transition-colors">
                <div className="flex-1">
                  <h4 className="font-bold text-lg text-gray-900">{t(contact.name)}</h4>
                  <p className="text-gray-700 mt-1">{t(contact.description)}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Clock className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-green-700 font-medium">{t(contact.availability)}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-primary mb-2">{contact.phone}</div>
                  <Button size="lg" className="bg-green-600 hover:bg-green-700">
                    <Phone className="h-5 w-5 mr-2" />
                    {t("callNow")}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Emergency Guidelines */}
      <Card className="shadow-xl">
        <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-amber-100 rounded-lg">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            {t("emergencyGuidelinesTitle")}
          </CardTitle>
          <CardDescription className="text-lg">{t("emergencyGuidelinesDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-6">
            <div className="p-6 bg-gradient-to-r from-red-50 to-red-100 rounded-xl border-l-4 border-red-500">
              <h4 className="font-bold text-xl text-red-900 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">🌊</span>
                </div>
                {t("floodEmergencyTitle")}
              </h4>
              <ul className="text-red-800 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  {t("floodGuideline1")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  {t("floodGuideline2")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  {t("floodGuideline3")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  {t("floodGuideline4")}
                </li>
              </ul>
            </div>
            
            <div className="p-6 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl border-l-4 border-orange-500">
              <h4 className="font-bold text-xl text-orange-900 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">☀️</span>
                </div>
                {t("droughtConditionsTitle")}
              </h4>
              <ul className="text-orange-800 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  {t("droughtGuideline1")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  {t("droughtGuideline2")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  {t("droughtGuideline3")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  {t("droughtGuideline4")}
                </li>
              </ul>
            </div>
            
            <div className="p-6 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl border-l-4 border-yellow-500">
              <h4 className="font-bold text-xl text-yellow-900 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">🐛</span>
                </div>
                {t("pestOutbreakTitle")}
              </h4>
              <ul className="text-yellow-800 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-500 font-bold">•</span>
                  {t("pestGuideline1")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-500 font-bold">•</span>
                  {t("pestGuideline2")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-500 font-bold">•</span>
                  {t("pestGuideline3")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-500 font-bold">•</span>
                  {t("pestGuideline4")}
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
