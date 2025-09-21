"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { FileText, Download, ImageIcon, FileSpreadsheet, Printer } from "lucide-react"
import { getTranslation, Language } from "@/lib/translations"

interface SavedResult {
  id: string
  type: string
  title: string
  data: any
  createdAt: string
  location: string
}

interface ExportOptionsProps {
  results: SavedResult[]
  language: Language
}

export function ExportOptions({ results, language }: ExportOptionsProps) {
  const t = (key: string) => getTranslation(language, key as any)
  
  const [selectedResults, setSelectedResults] = useState<string[]>([])
  const [exportFormat, setExportFormat] = useState("pdf")
  const [includeCharts, setIncludeCharts] = useState(true)
  const [includeRecommendations, setIncludeRecommendations] = useState(true)
  const [includeProfile, setIncludeProfile] = useState(true)
  const [isExporting, setIsExporting] = useState(false)

  const handleResultSelection = (resultId: string, checked: boolean) => {
    if (checked) {
      setSelectedResults((prev) => [...prev, resultId])
    } else {
      setSelectedResults((prev) => prev.filter((id) => id !== resultId))
    }
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedResults(results.map((r) => r.id))
    } else {
      setSelectedResults([])
    }
  }

  const generateReport = async () => {
    setIsExporting(true)

    // Simulate export process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Create mock report content
    const reportData = {
      title: "Cropsense Agricultural Report",
      generatedAt: new Date().toISOString(),
      farmer: JSON.parse(localStorage.getItem("cropsense-user-data") || "{}"),
      selectedData: results.filter((r) => selectedResults.includes(r.id)),
      format: exportFormat,
      options: {
        includeCharts,
        includeRecommendations,
        includeProfile,
      },
    }

    // Create and download file
    const content = JSON.stringify(reportData, null, 2)
    const blob = new Blob([content], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `cropsense-report-${new Date().toISOString().split("T")[0]}.${exportFormat}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    setIsExporting(false)
  }

  const exportFormats = [
    { value: "pdf", label: t("pdfDocument"), icon: FileText, description: t("professionalReportFormat") },
    { value: "xlsx", label: t("excelSpreadsheet"), icon: FileSpreadsheet, description: t("dataAnalysisFormat") },
    { value: "png", label: t("imageReport"), icon: ImageIcon, description: t("visualSummaryFormat") },
    { value: "json", label: t("jsonData"), icon: FileText, description: t("rawDataFormat") },
  ]

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">{t("exportYourResults")}</h2>
        <p className="text-muted-foreground">{t("exportResultsDescription")}</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Export Format Selection */}
        <Card>
          <CardHeader>
            <CardTitle>{t("exportFormat")}</CardTitle>
            <CardDescription>{t("chooseExportFormat")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3">
              {exportFormats.map((format) => {
                const Icon = format.icon
                return (
                  <div
                    key={format.value}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      exportFormat === format.value ? "border-primary bg-primary/5" : "border-border hover:bg-muted/50"
                    }`}
                    onClick={() => setExportFormat(format.value)}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-primary" />
                      <div className="flex-1">
                        <div className="font-semibold">{format.label}</div>
                        <div className="text-sm text-muted-foreground">{format.description}</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Content Selection */}
        <Card>
          <CardHeader>
            <CardTitle>{t("contentOptions")}</CardTitle>
            <CardDescription>{t("customizeWhatToInclude")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-recommendations"
                  checked={includeRecommendations}
                  onCheckedChange={(checked) => setIncludeRecommendations(checked as boolean)}
                />
                <Label htmlFor="include-recommendations">{t("cropAndFertilizerRecommendations")}</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="include-profile" checked={includeProfile} onCheckedChange={(checked) => setIncludeProfile(checked as boolean)} />
                <Label htmlFor="include-profile">{t("farmerProfileAndAssessment")}</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="include-charts" checked={includeCharts} onCheckedChange={(checked) => setIncludeCharts(checked as boolean)} />
                <Label htmlFor="include-charts">{t("chartsAndVisualAnalysis")}</Label>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Results Selection */}
      <Card>
        <CardHeader>
          <CardTitle>{t("selectResultsToExport")}</CardTitle>
          <CardDescription>{t("chooseWhichSavedResults")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2 pb-2 border-b">
            <Checkbox
              id="select-all"
              checked={selectedResults.length === results.length}
              onCheckedChange={(checked) => handleSelectAll(checked as boolean)}
            />
            <Label htmlFor="select-all" className="font-semibold">
              {t("selectAllResults")}
            </Label>
          </div>

          <div className="space-y-2">
            {results.map((result) => (
              <div key={result.id} className="flex items-center space-x-2">
                <Checkbox
                  id={result.id}
                  checked={selectedResults.includes(result.id)}
                  onCheckedChange={(checked) => handleResultSelection(result.id, checked as boolean)}
                />
                <Label htmlFor={result.id} className="flex-1">
                  <div className="flex items-center justify-between">
                    <span>{result.title}</span>
                    <span className="text-sm text-muted-foreground">
                      {new Date(result.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export Actions */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold">{t("readyToExport")}</h4>
              <p className="text-sm text-muted-foreground">
                {selectedResults.length} {t("resultsSelected")} • {exportFormat.toUpperCase()} format
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Printer className="h-4 w-4 mr-2" />
                {t("printPreview")}
              </Button>
              <Button onClick={generateReport} disabled={selectedResults.length === 0 || isExporting}>
                <Download className="h-4 w-4 mr-2" />
                {isExporting ? t("generating") : t("exportReport")}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
