"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { FileText, Sprout, User, ChevronDown, ChevronRight, Download, Eye } from "lucide-react"

interface SavedResult {
  id: string
  type: string
  title: string
  data: any
  createdAt: string
  location: string
}

interface ResultsHistoryProps {
  results: SavedResult[]
  onSelectResult: (result: SavedResult) => void
  selectedResult: SavedResult | null
}

export function ResultsHistory({ results, onSelectResult, selectedResult }: ResultsHistoryProps) {
  const [expandedResults, setExpandedResults] = useState<string[]>([])

  const toggleExpanded = (resultId: string) => {
    setExpandedResults((prev) => (prev.includes(resultId) ? prev.filter((id) => id !== resultId) : [...prev, resultId]))
  }

  const getResultIcon = (type: string) => {
    switch (type) {
      case "recommendations":
        return <Sprout className="h-5 w-5 text-primary" />
      case "profile":
        return <User className="h-5 w-5 text-secondary" />
      default:
        return <FileText className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getResultTypeLabel = (type: string) => {
    switch (type) {
      case "recommendations":
        return "AI Recommendations"
      case "profile":
        return "Farmer Profile"
      default:
        return "Report"
    }
  }

  const renderResultPreview = (result: SavedResult) => {
    if (result.type === "recommendations") {
      return (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">Top Crop Recommendations:</h4>
            <div className="space-y-2">
              {result.data.crops?.slice(0, 3).map((crop: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                  <span className="font-medium">{crop.name}</span>
                  <Badge variant="outline">{crop.suitability}% suitable</Badge>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Fertilizer Recommendations:</h4>
            <div className="grid md:grid-cols-3 gap-2">
              <Badge variant="secondary">Synthetic Options</Badge>
              <Badge variant="secondary">Organic Options</Badge>
              <Badge variant="secondary">Integrated Approach</Badge>
            </div>
          </div>
        </div>
      )
    } else if (result.type === "profile") {
      return (
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Location:</h4>
              <p className="text-sm text-muted-foreground">{result.data.location}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Last Crop:</h4>
              <p className="text-sm text-muted-foreground">{result.data.lastCrop}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Yield Result:</h4>
              <Badge variant={result.data.yieldResult === "good" ? "default" : "secondary"}>
                {result.data.yieldResult}
              </Badge>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Language:</h4>
              <p className="text-sm text-muted-foreground">{result.data.language}</p>
            </div>
          </div>
          {result.data.additionalData && (
            <div>
              <h4 className="font-semibold mb-2">Additional Data:</h4>
              <p className="text-sm text-muted-foreground">{result.data.additionalData}</p>
            </div>
          )}
        </div>
      )
    }
    return null
  }

  if (results.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Results Yet</h3>
          <p className="text-muted-foreground mb-4">
            {"Generate some recommendations or complete your profile to see results here"}
          </p>
          <Button onClick={() => (window.location.href = "/recommendations")}>Get Recommendations</Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Your Results History</h2>
        <p className="text-muted-foreground">View and manage all your saved agricultural data</p>
      </div>

      <div className="grid gap-4">
        {results.map((result) => {
          const isExpanded = expandedResults.includes(result.id)

          return (
            <Card key={result.id} className={selectedResult?.id === result.id ? "ring-2 ring-primary" : ""}>
              <Collapsible>
                <CollapsibleTrigger asChild>
                  <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {getResultIcon(result.type)}
                        <div className="text-left">
                          <CardTitle className="text-lg">{result.title}</CardTitle>
                          <CardDescription>
                            {result.location} • {new Date(result.createdAt).toLocaleDateString()}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{getResultTypeLabel(result.type)}</Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleExpanded(result.id)
                          }}
                        >
                          {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent className="pt-0">
                    {renderResultPreview(result)}
                    <div className="flex gap-2 mt-4 pt-4 border-t">
                      <Button
                        size="sm"
                        onClick={() => onSelectResult(result)}
                        variant={selectedResult?.id === result.id ? "default" : "outline"}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        {selectedResult?.id === result.id ? "Selected" : "View Details"}
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
