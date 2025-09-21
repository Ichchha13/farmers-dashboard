"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Building, DollarSign, FileText, CheckCircle, ExternalLink, Users } from "lucide-react"
import { getTranslation, Language, TranslationKey } from "@/lib/translations"

interface GovernmentSchemesProps {
  language: Language
}

const schemes = [
  {
    id: 1,
    name: "pmKisanSammanNidhi" as TranslationKey,
    category: "directBenefit" as TranslationKey,
    amount: "₹6,000/year",
    description: "pmKisanDescription" as TranslationKey,
    eligibility: ["smallAndMarginalFarmers", "landHoldingUpTo2Hectares", "validAadhaarCard"] as TranslationKey[],
    benefits: ["rs2000PerInstallment", "3InstallmentsPerYear", "directBankTransfer"] as TranslationKey[],
    documents: ["aadhaarCard", "bankAccountDetails", "landRecords", "passportSizePhoto"] as TranslationKey[],
    status: "active" as TranslationKey,
    applicationLink: "https://pmkisan.gov.in",
  },
  {
    id: 2,
    name: "pradhanMantriFasalBimaYojana" as TranslationKey,
    category: "insurance" as TranslationKey,
    amount: "Premium varies",
    description: "pmfbyDescription" as TranslationKey,
    eligibility: ["allFarmers", "sharecroppersAndTenantFarmers", "notifiedCropsOnly"] as TranslationKey[],
    benefits: ["coverageAgainstNaturalCalamities", "technologyBasedSettlement", "lowPremiumRates"] as TranslationKey[],
    documents: ["aadhaarCard", "bankAccount", "landRecords", "sowingCertificate"] as TranslationKey[],
    status: "active" as TranslationKey,
    applicationLink: "https://pmfby.gov.in",
  },
  {
    id: 3,
    name: "kisanCreditCard" as TranslationKey,
    category: "credit" as TranslationKey,
    amount: "Up to ₹3 lakh",
    description: "kccDescription" as TranslationKey,
    eligibility: ["allFarmers", "tenantFarmers", "oralLessees", "shgMembers"] as TranslationKey[],
    benefits: ["flexibleRepayment", "lowInterestRates", "noCollateralUpTo1_6Lakh"] as TranslationKey[],
    documents: ["applicationForm", "identityProof", "addressProof", "landDocuments"] as TranslationKey[],
    status: "active" as TranslationKey,
    applicationLink: "https://kcc.gov.in",
  },
]

const loans = [
  {
    id: 1,
    name: "agricultureTermLoan" as TranslationKey,
    bank: "stateBankOfIndia" as TranslationKey,
    interestRate: "7.5% - 9.5%",
    maxAmount: "₹2 crore",
    tenure: "Up to 7 years",
    purpose: "farmMechanizationLandDev" as TranslationKey,
    processing: "2-3 weeks",
  },
  {
    id: 2,
    name: "cropLoan" as TranslationKey,
    bank: "punjabNationalBank" as TranslationKey,
    interestRate: "7% - 8.5%",
    maxAmount: "₹10 lakh",
    tenure: "Up to 12 months",
    purpose: "seedsFertilizersPesticides" as TranslationKey,
    processing: "1-2 weeks",
  },
  {
    id: 3,
    name: "dairyDevelopmentLoan" as TranslationKey,
    bank: "nabard" as TranslationKey,
    interestRate: "8% - 10%",
    maxAmount: "₹50 lakh",
    tenure: "Up to 10 years",
    purpose: "dairyFarmingCattlePurchase" as TranslationKey,
    processing: "3-4 weeks",
  },
]

export function GovernmentSchemes({ language }: GovernmentSchemesProps) {
  const [selectedScheme, setSelectedScheme] = useState<number | null>(null)
  const t = (key: TranslationKey) => getTranslation(language, key)

  return (
    <div className="space-y-6">
      <Tabs defaultValue="schemes" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="schemes" className="flex items-center gap-2">
            <Building className="h-4 w-4" />
            {t("governmentSchemesLoans")}
          </TabsTrigger>
          <TabsTrigger value="loans" className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            {t("loanAmount")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="schemes">
          <div className="grid gap-6">
            {schemes.map((scheme) => (
              <Card key={scheme.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="flex items-center gap-2">
                        {t(scheme.name)}
                        <Badge variant="secondary">{t(scheme.category)}</Badge>
                      </CardTitle>
                      <CardDescription className="mt-1">{t(scheme.description)}</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary">{scheme.amount}</div>
                      <Badge variant="default" className="mt-1">
                        {t(scheme.status)}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Eligibility */}
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      {t("eligibilityCheck")}
                    </h4>
                    <ul className="space-y-1">
                      {scheme.eligibility.map((criteria, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-3 w-3 text-green-500 flex-shrink-0" />
                          {t(criteria)}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h4 className="font-semibold mb-2">{t("keyBenefits")}</h4>
                    <div className="flex flex-wrap gap-2">
                      {scheme.benefits.map((benefit, index) => (
                        <Badge key={index} variant="outline">
                          {t(benefit)}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Documents */}
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      {t("requiredDocuments")}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {scheme.documents.map((doc, index) => (
                        <Badge key={index} variant="secondary">
                          {t(doc)}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button className="flex-1">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      {t("applyNow")}
                    </Button>
                    <Button variant="outline">{t("learnMore")}</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="loans">
          <div className="grid gap-6">
            {loans.map((loan) => (
              <Card key={loan.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle>{t(loan.name)}</CardTitle>
                      <CardDescription>{t(loan.bank)}</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary">{loan.interestRate}</div>
                      <div className="text-sm text-muted-foreground">{t("interestRate")}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("maxAmount")}</span>
                        <span className="font-semibold">{loan.maxAmount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("tenure")}</span>
                        <span className="font-semibold">{loan.tenure}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("processing")}</span>
                        <span className="font-semibold">{loan.processing}</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">{t("purpose")}</h4>
                      <p className="text-sm text-muted-foreground">{t(loan.purpose)}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1">{t("applyNow")}</Button>
                    <Button variant="outline">{t("calculateEMI")}</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
