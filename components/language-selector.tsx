"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Languages } from "lucide-react"
import { getTranslation, type Language } from "@/lib/translations"

interface LanguageSelectorProps {
  onLanguageSelect: (language: string) => void
  currentLanguage?: Language
}

const languages = [
  { code: "en", name: "English", native: "English" },
  { code: "hi", name: "Hindi", native: "हिन्दी" },
  { code: "pa", name: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { code: "mr", name: "Marathi", native: "मराठी" },
  { code: "ta", name: "Tamil", native: "தமிழ்" },
  { code: "te", name: "Telugu", native: "తెలుగు" },
  { code: "bn", name: "Bengali", native: "বাংলা" },
  { code: "gu", name: "Gujarati", native: "ગુજરાતી" },
  { code: "kn", name: "Kannada", native: "ಕನ್ನಡ" },
  { code: "ml", name: "Malayalam", native: "മലയാളം" },
  { code: "or", name: "Odia", native: "ଓଡ଼ିଆ" },
  { code: "as", name: "Assamese", native: "অসমীয়া" },
  { code: "ur", name: "Urdu", native: "اردو" },
]

export function LanguageSelector({ onLanguageSelect, currentLanguage = "en" }: LanguageSelectorProps) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-3 glass rounded-full">
            <Languages className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold gradient-text">{getTranslation(currentLanguage, "chooseLanguage")}</h2>
        </div>
        <p className="text-white/80 text-lg">{getTranslation(currentLanguage, "selectLanguage")}</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {languages.map((language, index) => (
          <button
            key={language.code}
            className="glass-card rounded-2xl p-6 text-center group hover:scale-105 transition-all duration-300"
            onClick={() => onLanguageSelect(language.code)}
            style={{animationDelay: `${index * 0.1}s`}}
          >
            <div className="space-y-2">
              <div className="text-lg font-semibold text-white group-hover:gradient-text transition-all duration-300">
                {language.name}
              </div>
              <div className="text-2xl font-bold text-white/90 group-hover:text-white transition-colors">
                {language.native}
              </div>
            </div>
            <div className="mt-4 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:via-white/60 transition-all duration-300"></div>
          </button>
        ))}
      </div>
    </div>
  )
}
