"use client"

import React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Cloud, CloudRain, Droplets, Wind } from "lucide-react"
import { getTranslation, type Language } from "@/lib/translations"

interface WeatherWidgetProps {
  location: string
  language: string
  onWeatherAlert: (alert: { day: string; condition: string } | null) => void
}

export function WeatherWidget({ location, language, onWeatherAlert }: WeatherWidgetProps) {
  const t = React.useCallback(
    (key: string) => getTranslation(language as Language, key as any),
    [language]
  )

  const [weatherData, setWeatherData] = React.useState<any>(null)
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState("")

  React.useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true)
      setError("")
      let lat = ""
      let lon = ""

      const coordMatch = location.match(/(-?\d+\.\d+),\s*(-?\d+\.\d+)/)
      if (coordMatch) {
        lat = coordMatch[1]
        lon = coordMatch[2]
      } else {
        try {
          const geoRes = await fetch(
            `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
              location
            )}&limit=1&appid=c18ab582bdb4899ea6b17a4cb4df8fae`
          )
          if (!geoRes.ok) throw new Error("Location not found")
          const geoData = await geoRes.json()
          if (geoData.length === 0) throw new Error("Location not found")
          lat = geoData[0].lat
          lon = geoData[0].lon
        } catch (err) {
          setError(t("weatherError"))
          setLoading(false)
          return
        }
      }

      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=c18ab582bdb4899ea6b17a4cb4df8fae&units=metric`
        )
        if (!res.ok) throw new Error("Weather not found")
        const data = await res.json()

        const currentWeather = data.list[0]
        setWeatherData({
          temperature: Math.round(currentWeather.main.temp),
          condition: currentWeather.weather[0].description,
          humidity: currentWeather.main.humidity,
          windSpeed: currentWeather.wind.speed,
          rainfall: currentWeather.rain ? currentWeather.rain["3h"] || 0 : 0,
        })

        // Check for rain in the next 3 days
        const today = new Date()
        const nextThreeDays = new Date()
        nextThreeDays.setDate(today.getDate() + 3)

        let rainAlert = null
        for (const item of data.list) {
          const forecastDate = new Date(item.dt_txt)
          if (forecastDate > today && forecastDate <= nextThreeDays) {
            if (item.weather[0].main.toLowerCase().includes("rain")) {
              rainAlert = {
                day: forecastDate.toLocaleDateString(language, { weekday: 'long' }),
                condition: item.weather[0].description,
              }
              break
            }
          }
        }
        onWeatherAlert(rainAlert)
      } catch (err: any) {
        setError(t("weatherError"))
      } finally {
        setLoading(false)
      }
    }
    if (location) fetchWeather()
  }, [location, language, onWeatherAlert, t])

  return (
    <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Cloud className="h-5 w-5 text-primary" />
          {t("todayWeather")}
        </CardTitle>
        <CardDescription>{location}</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="text-center py-8">{t("loading")}</div>
        ) : error ? (
          <div className="text-center text-destructive py-8">{error}</div>
        ) : weatherData ? (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Current Weather */}
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{weatherData.temperature}°C</div>
                <p className="text-lg text-muted-foreground">{weatherData.condition}</p>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center gap-1">
                  <Droplets className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium">{weatherData.humidity}%</span>
                  <span className="text-xs text-muted-foreground">{t("humidity")}</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Wind className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-medium">{weatherData.windSpeed} km/h</span>
                  <span className="text-xs text-muted-foreground">{t("windSpeed")}</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <CloudRain className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium">{weatherData.rainfall} mm</span>
                  <span className="text-xs text-muted-foreground">{t("rainfall")}</span>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}
