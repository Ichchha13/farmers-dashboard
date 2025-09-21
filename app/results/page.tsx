"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Download, Share2, FileText, Calendar } from "lucide-react"
import { useRouter } from "next/navigation"
import { ResultsHistory } from "@/components/results-history"
import { ExportOptions } from "@/components/export-options"
import { ShareResults } from "@/components/share-results"
import { getTranslation, type Language } from "@/lib/translations"

interface SavedResult {
  id: string
  type: string
  title: string
  data: any
  createdAt: string
  location: string
}

interface UserData {
  language: string
}

export default function ResultsPage() {
  const router = useRouter()
  const [savedResults, setSavedResults] = useState<SavedResult[]>([])
  const [selectedResult, setSelectedResult] = useState<SavedResult | null>(null)
  const [userData, setUserData] = useState<UserData | null>(null)

  useEffect(() => {
    // Load user data
    const savedUserData = localStorage.getItem("cropsense-user-data")
    if (savedUserData) {
      setUserData(JSON.parse(savedUserData))
    }

    // Load saved results from localStorage
    const loadSavedResults = () => {
      const results: SavedResult[] = []

      // Load recommendations
      const recommendations = localStorage.getItem("cropsense-recommendations")
      if (recommendations) {
        const recData = JSON.parse(recommendations)
        results.push({
          id: "recommendations-1",
          type: "recommendations",
          title: "Crop & Fertilizer Recommendations",
          data: recData,
          createdAt: recData.generatedAt || new Date().toISOString(),
          location: JSON.parse(localStorage.getItem("cropsense-user-data") || "{}").location || "Unknown",
        })
      }

      // Load user profile data
      const userData = localStorage.getItem("cropsense-user-data")
      if (userData) {
        const userInfo = JSON.parse(userData)
        results.push({
          id: "profile-1",
          type: "profile",
          title: "Farmer Profile & Assessment",
          data: userInfo,
          createdAt: userInfo.timestamp,
          location: userInfo.location,
        })
      }

      setSavedResults(results)
    }

    loadSavedResults()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => router.push("/dashboard")}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-primary">Results & Reports</h1>
                <p className="text-sm text-muted-foreground">View, export, and share your agricultural data</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export All
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="history" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="history" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Results History
            </TabsTrigger>
            <TabsTrigger value="export" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Export Options
            </TabsTrigger>
            <TabsTrigger value="share" className="flex items-center gap-2">
              <Share2 className="h-4 w-4" />
              Share Results
            </TabsTrigger>
          </TabsList>

          <TabsContent value="history">
            <ResultsHistory results={savedResults} onSelectResult={setSelectedResult} selectedResult={selectedResult} />
          </TabsContent>

          <TabsContent value="export">
            <ExportOptions results={savedResults} language={userData?.language as Language || 'english'} />
          </TabsContent>

          <TabsContent value="share">
            <ShareResults results={savedResults} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
