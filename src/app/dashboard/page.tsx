'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Wifi, 
  Ticket, 
  Activity, 
  Plus, 
  ArrowUpRight, 
  Settings,
  ShieldCheck
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const stats = [
    {
      title: 'Utilisateurs Actifs',
      value: '1,284',
      description: '+12% depuis hier',
      icon: Users,
      color: 'text-sky-500',
    },
    {
      title: 'Vouchers Générés',
      value: '452',
      description: 'Dernières 24 heures',
      icon: Ticket,
      color: 'text-primary',
    },
    {
      title: 'Points d\'Accès',
      value: '24/25',
      description: '1 point hors ligne',
      icon: Wifi,
      color: 'text-sky-400',
    },
    {
      title: 'Consommation',
      value: '1.2 TB',
      description: 'Mois en cours',
      icon: Activity,
      color: 'text-sky-600',
    },
  ];

  return (
    <div className="flex-1 space-y-8 p-8 pt-6 bg-slate-50/50 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Tableau de Bord</h2>
          <p className="text-slate-500">
            Bienvenue sur votre interface de gestion <span className="text-primary font-bold">TASCOWIFI</span>.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button asChild className="rounded-full shadow-lg shadow-primary/20">
            <Link href="/vouchers">
              <Plus className="mr-2 h-4 w-4" /> Nouveau Voucher
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-bold text-slate-600 uppercase tracking-wider">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black text-slate-900">{stat.value}</div>
              <p className="text-xs text-slate-400 mt-1 font-medium">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-white border-b border-slate-100">
            <CardTitle className="text-lg font-bold">Activité Réseau</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center text-slate-400 italic">
            <div className="flex flex-col items-center gap-2">
              <Activity className="h-10 w-10 text-primary/20 animate-pulse" />
              <span>Chargement des données en temps réel...</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-3 border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-white border-b border-slate-100">
            <CardTitle className="text-lg font-bold">Actions Rapides</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 mt-6">
            <Button variant="outline" className="w-full justify-start text-left font-bold border-slate-200 hover:border-primary hover:bg-primary/5 group" asChild>
              <Link href="/vouchers">
                <Ticket className="mr-3 h-5 w-5 text-primary" />
                Gérer les Vouchers
                <ArrowUpRight className="ml-auto h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start text-left font-bold border-slate-200 hover:border-sky-500 hover:bg-sky-50 group" asChild>
              <Link href="/policies">
                <ShieldCheck className="mr-3 h-5 w-5 text-sky-500" />
                Politiques d'Accès
                <ArrowUpRight className="ml-auto h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start text-left font-bold border-slate-200 hover:border-slate-900 hover:bg-slate-50 group" asChild>
              <Link href="/config-assistant">
                <Settings className="mr-3 h-5 w-5 text-slate-700" />
                Paramètres Système
                <ArrowUpRight className="ml-auto h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}