"use client"

import { Button } from "@/components/ui/button"
import { Home, MapPin, Building, Shield, Users, AlertTriangle } from "lucide-react"
import { getTranslation, type Language } from "@/lib/translations"

interface DashboardNavProps {
  activeTab: string
  onTabChange: (tab: string) => void
  language: string
}

const navItems = [
  { id: "home", labelKey: "home", icon: Home },
  { id: "soil-labs", labelKey: "soilLabs", icon: MapPin },
  { id: "schemes", labelKey: "schemes", icon: Building },
  { id: "insurance", labelKey: "insurance", icon: Shield },
  { id: "experts", labelKey: "experts", icon: Users },
  { id: "emergency", labelKey: "emergency", icon: AlertTriangle },
]

export function DashboardNav({ activeTab, onTabChange, language }: DashboardNavProps) {
  const t = (key: string) => getTranslation(language as Language, key as any)

  return (
    <nav className="bg-white/80 backdrop-blur-sm border-b border-border sticky top-16 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 overflow-x-auto py-3">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            const isEmergency = item.id === "emergency"

            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                size="lg"
                onClick={() => onTabChange(item.id)}
                className={`flex items-center gap-3 whitespace-nowrap text-lg font-black px-6 py-3 ${
                  isEmergency
                    ? isActive
                      ? "bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                      : "text-destructive hover:text-destructive hover:bg-destructive/10"
                    : ""
                }`}
              >
                <Icon className="h-6 w-6" />
                <span className="font-black text-lg">{t(item.labelKey)}</span>
              </Button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
