"use client"

import * as React from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getPolicies, saveVouchersBatch } from "@/lib/store"
import { Policy, Voucher, Batch } from "@/lib/types"
import { generateVoucherCode } from "@/lib/voucher-utils"
import { useToast } from "@/hooks/use-toast"
import { Loader2, Zap, ShieldCheck } from "lucide-react"

export default function GenerateVouchersPage() {
  const [policies, setPolicies] = React.useState<Policy[]>([])
  const [selectedPolicyId, setSelectedPolicyId] = React.useState<string>("")
  const [batchCount, setBatchCount] = React.useState<number>(10)
  const [batchName, setBatchName] = React.useState<string>("")
  const [isGenerating, setIsGenerating] = React.useState(false)
  const { toast } = useToast()

  React.useEffect(() => {
    const loaded = getPolicies()
    setPolicies(loaded)
    if (loaded.length > 0) setSelectedPolicyId(loaded[0].id)
  }, [])

  const handleGenerate = async () => {
    if (!selectedPolicyId || batchCount <= 0 || !batchName) {
      toast({ variant: "destructive", title: "Erreur", description: "Veuillez remplir tous les champs." })
      return
    }

    setIsGenerating(true)
    
    // Simulate generation time for UX
    await new Promise(resolve => setTimeout(resolve, 1500))

    const selectedPolicy = policies.find(p => p.id === selectedPolicyId)!
    const batchId = Date.now().toString()
    
    const newVouchers: Voucher[] = Array.from({ length: batchCount }).map(() => ({
      id: Math.random().toString(36).substr(2, 9),
      code: generateVoucherCode(10),
      policyId: selectedPolicyId,
      batchId: batchId,
      status: 'active',
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + selectedPolicy.durationMinutes * 60000).toISOString()
    }))

    const newBatch: Batch = {
      id: batchId,
      name: batchName,
      policyId: selectedPolicyId,
      count: batchCount,
      createdAt: new Date().toISOString()
    }

    saveVouchersBatch(newVouchers, newBatch)
    setIsGenerating(false)
    setBatchName("")
    setBatchCount(10)
    
    toast({ 
      title: "Génération réussie", 
      description: `${batchCount} vouchers ont été créés pour "${batchName}".` 
    })
  }

  return (
    <DashboardSidebar>
      <div className="max-w-2xl mx-auto py-8">
        <Card className="bg-card border-accent/20 shadow-2xl overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-primary via-accent to-primary animate-pulse" />
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <Zap className="h-6 w-6 text-accent fill-accent/20" />
              <CardTitle className="text-2xl font-headline">Générateur de Vouchers</CardTitle>
            </div>
            <CardDescription>
              Créez des codes d'accès sécurisés en masse basés sur vos politiques réseau.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="batchName">Nom du Lot</Label>
                <Input 
                  id="batchName"
                  placeholder="ex: Event-Summer-2024" 
                  value={batchName}
                  onChange={e => setBatchName(e.target.value)}
                  className="bg-secondary/30"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Politique Appliquée</Label>
                  <Select value={selectedPolicyId} onValueChange={setSelectedPolicyId}>
                    <SelectTrigger className="bg-secondary/30">
                      <SelectValue placeholder="Choisir une politique" />
                    </SelectTrigger>
                    <SelectContent>
                      {policies.map(policy => (
                        <SelectItem key={policy.id} value={policy.id}>
                          {policy.name} ({policy.durationMinutes}m)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="count">Nombre de Codes</Label>
                  <Input 
                    id="count"
                    type="number"
                    min="1"
                    max="1000"
                    value={batchCount}
                    onChange={e => setBatchCount(parseInt(e.target.value))}
                    className="bg-secondary/30"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 bg-accent/5 rounded-lg border border-accent/10 flex items-start gap-4">
               <ShieldCheck className="h-6 w-6 text-accent shrink-0 mt-0.5" />
               <div className="space-y-1">
                 <p className="text-sm font-medium text-accent">Sécurité Cryptographique</p>
                 <p className="text-xs text-muted-foreground leading-relaxed">
                   Tous les codes sont générés à l'aide de l'API Web Crypto pour garantir une entropie maximale et prévenir les collisions ou prédictions de codes.
                 </p>
               </div>
            </div>

            <Button 
              className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary/90 transition-all active:scale-95"
              onClick={handleGenerate}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Génération en cours...
                </>
              ) : (
                "Lancer la Génération"
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardSidebar>
  )
}
