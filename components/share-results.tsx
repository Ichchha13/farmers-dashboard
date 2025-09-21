"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Mail, Link, Copy, Check } from "lucide-react"

interface SavedResult {
  id: string
  type: string
  title: string
  data: any
  createdAt: string
  location: string
}

interface ShareResultsProps {
  results: SavedResult[]
}

export function ShareResults({ results }: ShareResultsProps) {
  const [shareMethod, setShareMethod] = useState("whatsapp")
  const [recipientEmail, setRecipientEmail] = useState("")
  const [shareMessage, setShareMessage] = useState("")
  const [shareLink, setShareLink] = useState("")
  const [copied, setCopied] = useState(false)
  const [isSharing, setIsSharing] = useState(false)

  const generateShareLink = () => {
    // Generate a mock share link
    const linkId = Math.random().toString(36).substring(7)
    const link = `https://cropsense.app/shared/${linkId}`
    setShareLink(link)
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy: ", err)
    }
  }

  const shareViaWhatsApp = () => {
    const message = encodeURIComponent(
      `Check out my Cropsense agricultural recommendations!\n\n${shareMessage}\n\nView details: ${shareLink}`,
    )
    window.open(`https://wa.me/?text=${message}`, "_blank")
  }

  const shareViaEmail = async () => {
    setIsSharing(true)

    // Simulate email sending
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const subject = encodeURIComponent("Cropsense Agricultural Report")
    const body = encodeURIComponent(
      `Hi,\n\nI wanted to share my agricultural recommendations from Cropsense with you.\n\n${shareMessage}\n\nYou can view the full report here: ${shareLink}\n\nBest regards`,
    )

    window.open(`mailto:${recipientEmail}?subject=${subject}&body=${body}`)
    setIsSharing(false)
  }

  const defaultMessage = `I've generated personalized crop recommendations using Cropsense AI platform. The analysis includes:

• Top 3 suitable crops for my location
• Fertilizer recommendations (organic & synthetic)
• Yield predictions and profit analysis
• Weather-based insights

Generated on ${new Date().toLocaleDateString()} for ${results[0]?.location || "my farm"}.`

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Share Your Results</h2>
        <p className="text-muted-foreground">Share your agricultural insights with family, friends, or advisors</p>
      </div>

      {/* Generate Share Link */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link className="h-5 w-5 text-primary" />
            Generate Share Link
          </CardTitle>
          <CardDescription>Create a secure link to share your results</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!shareLink ? (
            <Button onClick={generateShareLink} className="w-full">
              Generate Shareable Link
            </Button>
          ) : (
            <div className="space-y-3">
              <div className="flex gap-2">
                <Input value={shareLink} readOnly className="flex-1" />
                <Button variant="outline" onClick={copyToClipboard}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <div className="flex gap-2 text-sm text-muted-foreground">
                <Badge variant="secondary">Expires in 30 days</Badge>
                <Badge variant="secondary">View-only access</Badge>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Share Message */}
      <Card>
        <CardHeader>
          <CardTitle>Customize Share Message</CardTitle>
          <CardDescription>Add a personal message to accompany your shared results</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label htmlFor="share-message">Message</Label>
              <Textarea
                id="share-message"
                placeholder="Add a personal message..."
                value={shareMessage || defaultMessage}
                onChange={(e) => setShareMessage(e.target.value)}
                className="min-h-[120px] mt-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sharing Options */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* WhatsApp Share */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-green-600" />
              Share via WhatsApp
            </CardTitle>
            <CardDescription>Share with contacts on WhatsApp</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={shareViaWhatsApp} disabled={!shareLink} className="w-full bg-green-600 hover:bg-green-700">
              <MessageCircle className="h-4 w-4 mr-2" />
              Share on WhatsApp
            </Button>
          </CardContent>
        </Card>

        {/* Email Share */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-blue-600" />
              Share via Email
            </CardTitle>
            <CardDescription>Send results via email</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="recipient-email">Recipient Email</Label>
              <Input
                id="recipient-email"
                type="email"
                placeholder="Enter email address"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                className="mt-1"
              />
            </div>
            <Button
              onClick={shareViaEmail}
              disabled={!shareLink || !recipientEmail || isSharing}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              <Mail className="h-4 w-4 mr-2" />
              {isSharing ? "Sending..." : "Send Email"}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Share Summary */}
      {shareLink && (
        <Card>
          <CardHeader>
            <CardTitle>Share Summary</CardTitle>
            <CardDescription>What others will see when they access your shared results</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <h4 className="font-semibold mb-2">Shared Content Includes:</h4>
                <ul className="space-y-1 text-sm">
                  <li>• Crop recommendations and suitability scores</li>
                  <li>• Fertilizer suggestions (organic, synthetic, integrated)</li>
                  <li>• Yield predictions and profit analysis</li>
                  <li>• Location and weather considerations</li>
                  <li>• Generated date and farmer location</li>
                </ul>
              </div>
              <div className="text-sm text-muted-foreground">
                <strong>Privacy Note:</strong> Personal information like phone numbers and detailed farm data are not
                included in shared results.
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
