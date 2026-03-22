"use client"

import * as React from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Trash2, Edit2, Settings2 } from "lucide-react"
import { getPolicies, savePolicies } from "@/lib/store"
import { Policy } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

export default function PoliciesPage() {
  const [policies, setPolicies] = React.useState<Policy[]>([])
  const [isEditing, setIsEditing] = React.useState(false)
  const [currentPolicy, setCurrentPolicy] = React.useState<Partial<Policy>>({
    name: '',
    durationMinutes: 60,
    bandwidthDownKbps: 5120,
    bandwidthUpKbps: 2048,
    maxDevices: 1
  })
  const { toast } = useToast()

  React.useEffect(() => {
    setPolicies(getPolicies())
  }, [])

  const handleSave = () => {
    if (!currentPolicy.name) return;

    let updatedPolicies: Policy[];
    if (currentPolicy.id) {
      updatedPolicies = policies.map(p => p.id === currentPolicy.id ? currentPolicy as Policy : p)
    } else {
      updatedPolicies = [...policies, { ...currentPolicy, id: Date.now().toString() } as Policy]
    }

    setPolicies(updatedPolicies)
    savePolicies(updatedPolicies)
    setIsEditing(false)
    setCurrentPolicy({ name: '', durationMinutes: 60, bandwidthDownKbps: 5120, bandwidthUpKbps: 2048, maxDevices: 1 })
    toast({ title: "Succès", description: "Politique enregistrée avec succès." })
  }

  const handleDelete = (id: string) => {
    const updated = policies.filter(p => p.id !== id)
    setPolicies(updated)
    savePolicies(updated)
    toast({ title: "Supprimé", description: "La politique a été supprimée." })
  }

  return (
    <DashboardSidebar>
      <div className="grid gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-headline font-bold">Politiques d'Accès</h2>
            <p className="text-muted-foreground">Définissez les règles de navigation pour vos vouchers.</p>
          </div>
          {!isEditing && (
            <Button onClick={() => setIsEditing(true)} className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Nouvelle Politique
            </Button>
          )}
        </div>

        {isEditing && (
          <Card className="bg-card border-accent/20">
            <CardHeader>
              <CardTitle>{currentPolicy.id ? 'Modifier' : 'Créer'} une Politique</CardTitle>
              <CardDescription>Paramétrez les limites de temps et de débit.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Nom de la Politique</Label>
                  <Input 
                    value={currentPolicy.name} 
                    onChange={e => setCurrentPolicy({...currentPolicy, name: e.target.value})}
                    placeholder="ex: Forfait Premium 2H" 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Durée (Minutes)</Label>
                  <Input 
                    type="number"
                    value={currentPolicy.durationMinutes} 
                    onChange={e => setCurrentPolicy({...currentPolicy, durationMinutes: parseInt(e.target.value)})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Download (Kbps)</Label>
                  <Input 
                    type="number"
                    value={currentPolicy.bandwidthDownKbps} 
                    onChange={e => setCurrentPolicy({...currentPolicy, bandwidthDownKbps: parseInt(e.target.value)})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Upload (Kbps)</Label>
                  <Input 
                    type="number"
                    value={currentPolicy.bandwidthUpKbps} 
                    onChange={e => setCurrentPolicy({...currentPolicy, bandwidthUpKbps: parseInt(e.target.value)})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Appareils Max</Label>
                  <Input 
                    type="number"
                    value={currentPolicy.maxDevices} 
                    onChange={e => setCurrentPolicy({...currentPolicy, maxDevices: parseInt(e.target.value)})}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsEditing(false)}>Annuler</Button>
                <Button onClick={handleSave}>Enregistrer</Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="bg-card border-border overflow-hidden">
          <Table>
            <TableHeader className="bg-secondary/50">
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>Durée</TableHead>
                <TableHead>Débit (D/U)</TableHead>
                <TableHead>Appareils</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {policies.map((policy) => (
                <TableRow key={policy.id} className="hover:bg-accent/5">
                  <TableCell className="font-medium">{policy.name}</TableCell>
                  <TableCell>{policy.durationMinutes} min</TableCell>
                  <TableCell>{policy.bandwidthDownKbps} / {policy.bandwidthUpKbps} Kbps</TableCell>
                  <TableCell>{policy.maxDevices}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-muted-foreground hover:text-accent"
                      onClick={() => {
                        setCurrentPolicy(policy)
                        setIsEditing(true)
                      }}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-muted-foreground hover:text-destructive"
                      onClick={() => handleDelete(policy.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {policies.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    Aucune politique définie.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Card>
      </div>
    </DashboardSidebar>
  )
}
