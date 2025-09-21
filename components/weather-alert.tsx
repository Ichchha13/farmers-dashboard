"use client"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertTriangle } from "lucide-react"
import { getTranslation, type Language } from "@/lib/translations"

interface WeatherAlertProps {
  language: Language
  alert: {
    day: string
    condition: string
  } | null
}

export function WeatherAlert({ language, alert }: WeatherAlertProps) {
  const t = (key: string) => getTranslation(language, key as any)

  if (!alert) {
    return null
  }

  return (
    <Alert className="bg-yellow-100/80 dark:bg-yellow-900/80 border-yellow-400/50 text-yellow-800 dark:text-yellow-200 backdrop-blur-sm">
      <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
      <AlertTitle className="font-bold text-yellow-900 dark:text-yellow-100">
        {t("rainForecast")}
      </AlertTitle>
      <AlertDescription className="text-yellow-800 dark:text-yellow-200">
        {t("expectRainOn")} <strong>{alert.day}</strong> {t("with")} {alert.condition}. {t("planAccordingly")}
      </AlertDescription>
    </Alert>
  )
}
