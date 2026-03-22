"use client"

import * as React from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { 
  Search, 
  Download, 
  Printer, 
  Filter,
  Ticket,
  ExternalLink
} from "lucide-react"
import { getVouchers, getPolicies } from "@/lib/store"
import { Voucher, Policy } from "@/lib/types"
import { exportToCSV } from "@/lib/voucher-utils"
import { format } from "date-fns"

export default function VouchersManagementPage() {
  const [vouchers, setVouchers] = React.useState<Voucher[]>([])
  const [policies, setPolicies] = React.useState<Policy[]>([])
  const [searchTerm, setSearchTerm] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState<string>("all")

  React.useEffect(() => {
    setVouchers(getVouchers())
    setPolicies(getPolicies())
  }, [])

  const filteredVouchers = vouchers.filter(v => {
    const matchesSearch = v.code.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || v.status === statusFilter
    return matchesSearch && matchesStatus
  }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  const getPolicyName = (id: string) => policies.find(p => p.id === id)?.name || "N/A"

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge variant="outline" className="border-green-500 text-green-500 bg-green-500/10">Disponible</Badge>
      case 'used': return <Badge variant="secondary">Utilisé</Badge>
      case 'expired': return <Badge variant="destructive">Expiré</Badge>
      default: return <Badge variant="outline">{status}</Badge>
    }
  }

  const handleExport = () => {
    const exportData = filteredVouchers.map(v => ({
      Code: v.code,
      Politique: getPolicyName(v.policyId),
      Statut: v.status,
      Creation: format(new Date(v.createdAt), 'yyyy-MM-dd HH:mm'),
      Expiration: format(new Date(v.expiresAt), 'yyyy-MM-dd HH:mm')
    }))
    exportToCSV(exportData, `vouchers_export_${format(new Date(), 'yyyyMMdd_HHmm')}.csv`)
  }

  return (
    <DashboardSidebar>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Rechercher un code..." 
              className="pl-10 bg-secondary/20 border-border" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2 border-border" onClick={handleExport}>
              <Download className="h-4 w-4" />
              Exporter CSV
            </Button>
            <Button variant="outline" className="gap-2 border-border">
              <Printer className="h-4 w-4" />
              Imprimer
            </Button>
          </div>
        </div>

        <Card className="bg-card border-border shadow-md overflow-hidden">
          <CardHeader className="bg-secondary/10 border-b border-border py-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Ticket className="h-4 w-4 text-accent" />
                Liste des Vouchers ({filteredVouchers.length})
              </CardTitle>
              <div className="flex items-center gap-2">
                 <Filter className="h-3.5 w-3.5 text-muted-foreground" />
                 <select 
                   className="bg-transparent text-xs font-medium focus:outline-none cursor-pointer"
                   value={statusFilter}
                   onChange={e => setStatusFilter(e.target.value)}
                 >
                   <option value="all">Tous les Statuts</option>
                   <option value="active">Actif</option>
                   <option value="used">Utilisé</option>
                   <option value="expired">Expiré</option>
                 </select>
              </div>
            </div>
          </CardHeader>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/30">
                  <TableHead className="font-code">Code Voucher</TableHead>
                  <TableHead>Politique</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Créé le</TableHead>
                  <TableHead>Expire le</TableHead>
                  <TableHead className="text-right">Détails</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVouchers.map((v) => (
                  <TableRow key={v.id} className="group hover:bg-accent/5">
                    <TableCell className="font-code font-bold text-accent group-hover:text-primary-foreground transition-colors">
                      {v.code}
                    </TableCell>
                    <TableCell className="text-sm">{getPolicyName(v.policyId)}</TableCell>
                    <TableCell>{getStatusBadge(v.status)}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {format(new Date(v.createdAt), 'dd MMM yyyy, HH:mm')}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                       {format(new Date(v.expiresAt), 'dd MMM yyyy, HH:mm')}
                    </TableCell>
                    <TableCell className="text-right">
                       <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                         <ExternalLink className="h-4 w-4" />
                       </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredVouchers.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-20">
                      <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <Ticket className="h-12 w-12 opacity-20" />
                        <p>Aucun voucher trouvé.</p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </DashboardSidebar>
  )
}
