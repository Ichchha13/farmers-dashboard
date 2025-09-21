"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Loader2, TrendingUp, Search, Filter, MapPin } from "lucide-react"
import { getTranslation, type Language } from "@/lib/translations"

interface MandiPrice {
  state: string
  district: string
  market: string
  commodity: string
  variety: string
  arrival_date: string
  min_price: string
  max_price:string
  modal_price: string
}

interface MandiPricesProps {
  language: Language
}

const API_KEY = "579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b"
const API_URL = "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070"

async function getAddressFromCoords(latitude: number, longitude: number): Promise<any> {
  const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`);
  const data = await response.json();
  return data;
}

export function MandiPrices({ language }: MandiPricesProps) {
  const [prices, setPrices] = useState<MandiPrice[]>([])
  const [filteredPrices, setFilteredPrices] = useState<MandiPrice[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState({
    state: "",
    district: "",
    commodity: "",
  })
  const [searchTerm, setSearchTerm] = useState("")
  const [userState, setUserState] = useState<string | null>(null);

  const t = (key: string) => getTranslation(language, key as any)

  useEffect(() => {
    const fetchLocationAndPrices = async () => {
      setLoading(true);
      setError(null);

      // 1. Get user location
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const address = await getAddressFromCoords(latitude, longitude);
            const detectedState = address.principalSubdivision;
            if (detectedState) {
              setUserState(detectedState);
              setFilters(prev => ({ ...prev, state: detectedState }));
            }
          } catch (err) {
            console.error("Error fetching location:", err);
          } finally {
            await fetchPrices();
          }
        }, async (error) => {
          console.error("Geolocation error:", error);
          await fetchPrices();
        });
      } else {
        await fetchPrices();
      }
    };

    const fetchPrices = async () => {
      try {
        const response = await fetch(`${API_URL}?api-key=${API_KEY}&format=json&limit=1000`);
        if (!response.ok) {
          throw new Error("Failed to fetch Mandi prices. Please try again later.");
        }
        const data = await response.json();
        setPrices(data.records);
        setFilteredPrices(data.records);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An unknown error occurred.");
      } finally {
        setLoading(false);
      }
    };

    fetchLocationAndPrices();
  }, [])

  useEffect(() => {
    let result = prices
    if (filters.state) {
      result = result.filter(p => p.state === filters.state)
    }
    if (filters.district) {
      result = result.filter(p => p.district === filters.district)
    }
    if (filters.commodity) {
      result = result.filter(p => p.commodity === filters.commodity)
    }
    if (searchTerm) {
      result = result.filter(p => 
        p.market.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.commodity.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    setFilteredPrices(result)
  }, [filters, searchTerm, prices])

  const uniqueStates = Array.from(new Set(prices.map(p => p.state))).sort()
  const uniqueDistricts = Array.from(new Set(prices.filter(p => !filters.state || p.state === filters.state).map(p => p.district))).sort()
  const uniqueCommodities = Array.from(new Set(prices.map(p => p.commodity))).sort()

  const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
    const newFilters = { ...filters, [filterName]: value === "all" ? "" : value };
    if (filterName === 'state') {
      newFilters.district = ''; // Reset district when state changes
    }
    setFilters(newFilters);
  }

  return (
    <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
      <CardHeader className="pb-6">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              {t("liveMandiPrices")}
            </CardTitle>
            <CardDescription className="text-lg text-gray-600 dark:text-gray-300 mt-2">
              {t("mandiPricesDesc")}
            </CardDescription>
          </div>
          <Badge variant="secondary">{new Date().toLocaleDateString()}</Badge>
        </div>
        {userState && (
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 pt-2">
            <MapPin className="h-4 w-4" />
            <span>Showing prices for your detected state: <strong>{userState}</strong>. You can change this using the filter below.</span>
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Filters */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input 
                placeholder={t("searchCommodityMarket")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filters.state} onValueChange={(value) => handleFilterChange("state", value)}>
              <SelectTrigger><SelectValue placeholder={t("selectState")} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("allStates")}</SelectItem>
                {uniqueStates.map(state => <SelectItem key={state} value={state}>{state}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={filters.district} onValueChange={(value) => handleFilterChange("district", value)}>
              <SelectTrigger><SelectValue placeholder={t("selectDistrict")} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("allDistricts")}</SelectItem>
                {uniqueDistricts.map(district => <SelectItem key={district} value={district}>{district}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={filters.commodity} onValueChange={(value) => handleFilterChange("commodity", value)}>
              <SelectTrigger><SelectValue placeholder={t("selectCommodity")} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("allCommodities")}</SelectItem>
                {uniqueCommodities.map(commodity => <SelectItem key={commodity} value={commodity}>{commodity}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          {loading && (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
          )}
          {error && <p className="text-center text-red-500">{error}</p>}
          {!loading && !error && (
            <div className="overflow-auto max-h-[600px]">
              <Table>
                <TableHeader className="sticky top-0 bg-gray-50 dark:bg-gray-800">
                  <TableRow>
                    <TableHead>{t("commodity")}</TableHead>
                    <TableHead>{t("market")}</TableHead>
                    <TableHead className="text-right">{t("minPrice")}</TableHead>
                    <TableHead className="text-right">{t("maxPrice")}</TableHead>
                    <TableHead className="text-right font-bold text-primary">{t("modalPrice")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPrices.slice(0, 50).map((price, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{price.commodity}</TableCell>
                      <TableCell>
                        <div>{price.market}</div>
                        <div className="text-xs text-muted-foreground">{price.district}, {price.state}</div>
                      </TableCell>
                      <TableCell className="text-right">₹{price.min_price}</TableCell>
                      <TableCell className="text-right">₹{price.max_price}</TableCell>
                      <TableCell className="text-right font-bold text-primary">₹{price.modal_price}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {filteredPrices.length === 0 && <p className="text-center py-8">{t("noMandiData")}</p>}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}