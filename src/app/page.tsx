"use client"

import * as React from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Ticket, 
  Users, 
  Activity, 
  Clock, 
  Download,
  AlertCircle
} from "lucide-react"
import { getVouchers, getPolicies } from "@/lib/store"
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts"

const chartData = [
  { name: 'Lun', usage: 400 },
  { name: 'Mar', usage: 300 },
  { name: 'Mer', usage: 600 },
  { name: 'Jeu', usage: 800 },
  { name: 'Ven', usage: 500 },
  { name: 'Sam', usage: 900 },
  { name: 'Dim', usage: 700 },
]

export default function DashboardPage() {
  const [vouchers, setVouchers] = React.useState<any[]>([])
  const [policies, setPolicies] = React.useState<any[]>([])

  React.useEffect(() => {
    setVouchers(getVouchers())
    setPolicies(getPolicies())
  }, [])

  const stats = [
    { title: "Total Vouchers", value: vouchers.length, icon: Ticket, color: "text-blue-500" },
    { title: "Vouchers Actifs", value: vouchers.filter(v => v.status === 'active').length, icon: Activity, color: "text-green-500" },
    { title: "Sessions Actives", value: Math.floor(vouchers.filter(v => v.status === 'used').length * 1.2), icon: Users, color: "text-accent" },
    { title: "Bande Passante (Moy)", value: "4.2 Gbps", icon: Download, color: "text-indigo-400" },
  ]

  return (
    <DashboardSidebar>
      <div className="grid gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.title} className="bg-card border-border shadow-md">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  {stat.title}
                </CardTitle>
                <stat.icon className={cn("h-4 w-4", stat.color)} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-green-500 font-medium">+12%</span> depuis hier
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 bg-card border-border shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="h-5 w-5 text-accent" />
                Activité Réseau
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4DBBE6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#4DBBE6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#666" />
                    <YAxis stroke="#666" />
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#222226', border: '1px solid #333' }}
                      itemStyle={{ color: '#4DBBE6' }}
                    />
                    <Area type="monotone" dataKey="usage" stroke="#4DBBE6" fillOpacity={1} fill="url(#colorUsage)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="h-5 w-5 text-accent" />
                Statut du Système
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium">Connectivité pfSense</p>
                  <p className="text-xs text-muted-foreground">Local network (192.168.1.1)</p>
                </div>
                <div className="h-2.5 w-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium">Base de Données</p>
                  <p className="text-xs text-muted-foreground">Sync stable</p>
                </div>
                <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium">Générateur Crypto</p>
                  <p className="text-xs text-muted-foreground">Sécurité FIPS-140-2</p>
                </div>
                <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
              </div>

              <div className="pt-4 mt-4 border-t border-border">
                <div className="flex items-start gap-3 p-3 bg-indigo-950/20 rounded-md border border-indigo-500/20">
                  <AlertCircle className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-indigo-300">Rappel Sécurité</p>
                    <p className="text-[11px] text-indigo-400/80 leading-relaxed">
                      N'oubliez pas d'exporter vos vouchers actifs avant chaque maintenance système pour garantir la continuité de service.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardSidebar>
  )
}

import { cn } from "@/lib/utils"
