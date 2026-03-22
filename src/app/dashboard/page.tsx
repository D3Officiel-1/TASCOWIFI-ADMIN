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
      color: 'text-blue-500',
    },
    {
      title: 'Vouchers Générés',
      value: '452',
      description: 'Dernières 24 heures',
      icon: Ticket,
      color: 'text-accent',
    },
    {
      title: 'Points d\'Accès',
      value: '24/25',
      description: '1 point hors ligne',
      icon: Wifi,
      color: 'text-emerald-500',
    },
    {
      title: 'Consommation',
      value: '1.2 TB',
      description: 'Mois en cours',
      icon: Activity,
      color: 'text-orange-500',
    },
  ];

  return (
    <div className="flex-1 space-y-8 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Tableau de Bord</h2>
          <p className="text-muted-foreground">
            Bienvenue sur votre interface de gestion TASCOWIFI.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button asChild className="rounded-full">
            <Link href="/vouchers">
              <Plus className="mr-2 h-4 w-4" /> Nouveau Voucher
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-white/5 bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-white/5 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Activité Réseau</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center border-t border-white/5 mt-2 text-muted-foreground italic">
            Graphique de trafic en cours de chargement...
          </CardContent>
        </Card>
        
        <Card className="col-span-3 border-white/5 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Actions Rapides</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <Button variant="outline" className="w-full justify-start text-left font-normal border-white/10 hover:bg-white/5" asChild>
              <Link href="/vouchers">
                <Ticket className="mr-2 h-4 w-4 text-accent" />
                Gérer les Vouchers
                <ArrowUpRight className="ml-auto h-4 w-4 opacity-50" />
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start text-left font-normal border-white/10 hover:bg-white/5" asChild>
              <Link href="/policies">
                <ShieldCheck className="mr-2 h-4 w-4 text-blue-500" />
                Politiques d'Accès
                <ArrowUpRight className="ml-auto h-4 w-4 opacity-50" />
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start text-left font-normal border-white/10 hover:bg-white/5" asChild>
              <Link href="/config-assistant">
                <Settings className="mr-2 h-4 w-4 text-purple-500" />
                Assistant IA Config
                <ArrowUpRight className="ml-auto h-4 w-4 opacity-50" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
