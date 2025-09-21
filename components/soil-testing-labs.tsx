"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { MapPin, Phone, Clock, Star, Search, Navigation } from "lucide-react"
import { getTranslation, Language, TranslationKey } from "@/lib/translations"

interface SoilTestingLabsProps {
  location: string
  language: Language
}

const mockLabs = [
  {
    id: 1,
    name: "Punjab Agricultural University Soil Testing Lab",
    address: "PAU Campus, Ludhiana, Punjab",
    distance: "2.5 km",
    phone: "+91-161-2401960",
    rating: 4.8,
    timings: "9:00 AM - 5:00 PM",
    services: ["NPK Testing", "pH Analysis", "Micronutrient Testing", "Organic Carbon"],
    price: "₹150 - ₹500",
    certified: true,
    availability: "Available",
  },
  {
    id: 2,
    name: "Krishi Vigyan Kendra Soil Lab",
    address: "KVK Complex, Ludhiana, Punjab",
    distance: "4.2 km",
    phone: "+91-161-2302085",
    rating: 4.5,
    timings: "10:00 AM - 4:00 PM",
    services: ["Basic Soil Test", "Fertility Assessment", "Salinity Testing"],
    price: "₹100 - ₹300",
    certified: true,
    availability: "Busy",
  },
  {
    id: 3,
    name: "District Agriculture Office Lab",
    address: "Civil Lines, Ludhiana, Punjab",
    distance: "6.8 km",
    phone: "+91-161-2444567",
    rating: 4.2,
    timings: "9:30 AM - 4:30 PM",
    services: ["Soil Health Card", "NPK Testing", "pH Testing"],
    price: "₹50 - ₹200",
    certified: true,
    availability: "Available",
  },
]

export function SoilTestingLabs({ location, language }: SoilTestingLabsProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLab, setSelectedLab] = useState<number | null>(null)

  const t = (key: TranslationKey) => getTranslation(language, key)

  const filteredLabs = mockLabs.filter(
    (lab) =>
      lab.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lab.services.some((service) => service.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  return (
    <div className="space-y-6">
      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            {t("findSoilLabs")}
          </CardTitle>
          <CardDescription>{t("findCertifiedLabs")} {location}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Input
              placeholder="Search by lab name or service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Button>
              <Navigation className="h-4 w-4 mr-2" />
              Near Me
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Labs List */}
      <div className="grid gap-6">
        {filteredLabs.map((lab) => (
          <Card key={lab.id} className={selectedLab === lab.id ? "ring-2 ring-primary" : ""}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="flex items-center gap-2">
                    {lab.name}
                    {lab.certified && <Badge variant="secondary">Certified</Badge>}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2 mt-1">
                    <MapPin className="h-4 w-4" />
                    {lab.address} • {lab.distance}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{lab.rating}</span>
                  </div>
                  <Badge variant={lab.availability === "Available" ? "default" : "secondary"} className="mt-1">
                    {lab.availability}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Contact Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{lab.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{lab.timings}</span>
                </div>
              </div>

              {/* Services */}
              <div>
                <h4 className="font-semibold mb-2">Services Offered:</h4>
                <div className="flex flex-wrap gap-2">
                  {lab.services.map((service, index) => (
                    <Badge key={index} variant="outline">
                      {service}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-muted-foreground">{t("price")}: </span>
                  <span className="font-semibold">{lab.price}</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Phone className="h-4 w-4 mr-2" />
                    {t("voiceCall")}
                  </Button>
                  <Button size="sm" onClick={() => setSelectedLab(lab.id)}>
                    {t("bookTest")}
                  </Button>
                </div>
              </div>

              {/* Booking Form */}
              {selectedLab === lab.id && (
                <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-semibold mb-3">{t("bookTest")}</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input placeholder="Your Name" />
                    <Input placeholder="Phone Number" />
                    <Input placeholder={t("yourLocation")} />
                    <Input placeholder="Preferred Date" type="date" />
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button className="flex-1">{t("submit")}</Button>
                    <Button variant="outline" onClick={() => setSelectedLab(null)}>
                      {t("cancel")}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
