'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Wifi, 
  Ticket, 
  Activity, 
  Plus, 
  Zap,
  CheckCircle2,
  RefreshCcw,
  Clock,
  ArrowRight,
  Signal
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { BarreNavMobile } from '@/components/barre-nav-mobile';
import { BarreNavTablette } from '@/components/barre-nav-tablette';
import { BarreNavOrdinateur } from '@/components/barre-nav-ordinateur';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Dialog, 
  DialogContent, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { CreateVoucherForm } from '@/components/create-voucher-form';

const data = [
  { name: '00:00', value: 400, baseline: 300 },
  { name: '04:00', value: 300, baseline: 250 },
  { name: '08:00', value: 900, baseline: 600 },
  { name: '12:00', value: 1200, baseline: 800 },
  { name: '16:00', value: 1500, baseline: 1100 },
  { name: '20:00', value: 1100, baseline: 900 },
  { name: '23:59', value: 800, baseline: 500 },
];

const recentVouchers = [
  { id: 'TW-8291', user: 'Jean Dupont', plan: '1 Heure', status: 'Actif', time: 'Il y a 2 min' },
  { id: 'TW-4432', user: 'Marie Curie', plan: 'Libre', status: 'Expiré', time: 'Il y a 15 min' },
  { id: 'TW-9021', user: 'Paul Valéry', plan: '24 Heures', status: 'Actif', time: 'Il y a 45 min' },
  { id: 'TW-1102', user: 'Sarah B.', plan: 'Hebdomadaire', status: 'En attente', time: 'Il y a 1h' },
];

const accessPoints = [
  { name: 'Hall Principal', status: 'online', clients: 45, load: '24%' },
  { name: 'Cafétéria', status: 'online', clients: 12, load: '8%' },
  { name: 'Zone B - Bureau', status: 'warning', clients: 0, load: '0%' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100, damping: 12 }
  }
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-sky-100/50">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.5)]" />
          <p className="text-sm font-black text-slate-900">{payload[0].value} <span className="text-[10px] text-slate-400 font-bold uppercase">Utilisateurs</span></p>
        </div>
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [greeting, setGreeting] = useState({ text: 'Bonjour', emoji: '☀️' });

  useEffect(() => {
    setIsLoaded(true);
    const hours = new Date().getHours();
    if (hours >= 5 && hours < 19) {
      setGreeting({ text: 'Bonjour', emoji: '☀️' });
    } else {
      setGreeting({ text: 'Bonsoir', emoji: '🌙' });
    }
  }, []);

  const stats = [
    {
      title: 'Clients',
      value: '1,284',
      change: '+12%',
      icon: Users,
      color: 'bg-sky-500',
      lightColor: 'bg-sky-50'
    },
    {
      title: 'Vouchers',
      value: '452',
      change: '+5.4%',
      icon: Ticket,
      color: 'bg-primary',
      lightColor: 'bg-sky-50'
    },
    {
      title: 'Bornes',
      value: '24/25',
      change: 'Stable',
      icon: Wifi,
      color: 'bg-sky-400',
      lightColor: 'bg-sky-50'
    },
    {
      title: 'Débit',
      value: '1.2 TB',
      change: '+22%',
      icon: Zap,
      color: 'bg-sky-600',
      lightColor: 'bg-sky-50'
    },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <BarreNavTablette />

      <main className="flex-1 flex flex-col min-w-0 relative h-full">
        <div className="hidden lg:block bg-slate-50/30 px-8 pt-8 shrink-0 z-50">
          <BarreNavOrdinateur />
        </div>

        <div className="flex-1 overflow-y-auto bg-slate-50/30 p-4 md:p-8 pb-24 md:pb-8 scroll-smooth h-full">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
            className="max-w-7xl mx-auto space-y-6 md:space-y-8"
          >
            {/* Header Section */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">
                  {greeting.text} {greeting.emoji}, <span className="text-sky-500">Admin</span>
                </h1>
                <p className="text-sm md:text-base text-slate-500 font-medium mt-1">
                  Infrastructure <span className="text-sky-500 font-bold">TASCOWIFI</span> opérationnelle.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full md:w-auto rounded-2xl h-12 px-6 shadow-lg shadow-sky-500/20 hover:scale-[1.02] active:scale-95 transition-all bg-sky-500/80 backdrop-blur-md hover:bg-sky-600 border border-white/20 font-bold text-white">
                      <Plus className="mr-2 h-5 w-5" /> Nouveau Voucher
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px] p-0 bg-transparent border-none shadow-none">
                    <CreateVoucherForm />
                  </DialogContent>
                </Dialog>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {stats.map((stat, idx) => (
                <motion.div key={idx} variants={itemVariants} whileHover={{ y: -5 }}>
                  <Card className="border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white rounded-3xl overflow-hidden group">
                    <CardContent className="p-4 md:p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 md:mb-4 gap-2">
                        <div className={`p-2.5 md:p-3 rounded-2xl ${stat.lightColor} group-hover:scale-110 transition-transform duration-300 w-fit`}>
                          <stat.icon className={`h-5 w-5 md:h-6 md:w-6 text-sky-500`} />
                        </div>
                        <div className="flex items-center gap-1 px-2 py-0.5 md:py-1 rounded-full bg-emerald-50 text-emerald-600 text-[8px] md:text-[10px] font-black uppercase tracking-wider w-fit">
                          {stat.change}
                        </div>
                      </div>
                      <div className="space-y-0.5 md:space-y-1">
                        <h3 className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.title}</h3>
                        <div className="text-xl md:text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Charts & Status Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
              <motion.div variants={itemVariants} className="lg:col-span-2">
                <Card className="border-none shadow-[0_20px_60px_rgba(14,165,233,0.05)] bg-white rounded-[40px] h-full overflow-hidden">
                  <CardHeader className="p-8 pb-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl md:text-2xl font-black flex items-center gap-3">
                          <div className="p-2 bg-sky-50 rounded-xl">
                            <Activity className="h-6 w-6 text-sky-500" />
                          </div>
                          Fréquentation Réseau
                        </CardTitle>
                        <CardDescription className="mt-2 text-slate-400 font-bold text-xs uppercase tracking-widest">Activité utilisateur sur 24h</CardDescription>
                      </div>
                      <div className="flex items-center gap-3 px-4 py-2 bg-emerald-50 rounded-2xl border border-emerald-100">
                        <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                        <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Synchronisé</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-8">
                    <div className="h-[250px] md:h-[350px] w-full mt-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                          <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.4}/>
                              <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorBaseline" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#cbd5e1" stopOpacity={0.1}/>
                              <stop offset="100%" stopColor="#cbd5e1" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="10 10" vertical={false} stroke="#f8fafc" />
                          <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 800 }}
                            dy={20}
                          />
                          <YAxis hide domain={[0, 1800]} />
                          <Tooltip content={<CustomTooltip />} />
                          <Area 
                            type="monotone" 
                            dataKey="baseline" 
                            stroke="none" 
                            fill="url(#colorBaseline)" 
                            activeDot={false}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="value" 
                            stroke="#0ea5e9" 
                            strokeWidth={4}
                            fillOpacity={1} 
                            fill="url(#colorValue)" 
                            dot={{ fill: '#0ea5e9', strokeWidth: 2, r: 4, stroke: '#fff' }}
                            activeDot={{ r: 8, strokeWidth: 0, fill: '#0ea5e9', shadow: '0 0 10px rgba(14,165,233,0.5)' }}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card className="border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white rounded-3xl h-full overflow-hidden flex flex-col">
                  <CardHeader className="p-6">
                    <CardTitle className="text-lg font-black flex items-center gap-2">
                      <Signal className="h-5 w-5 text-sky-500" />
                      Bornes Actives
                    </CardTitle>
                    <CardDescription className="text-xs font-medium">Statut des points d'accès</CardDescription>
                  </CardHeader>
                  <CardContent className="p-6 pt-0 flex-1 space-y-4">
                    {accessPoints.map((ap, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50/50 border border-slate-100/50 group hover:bg-white hover:shadow-md transition-all">
                        <div className="flex items-center gap-3">
                          <div className={`h-2.5 w-2.5 rounded-full ${ap.status === 'online' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`} />
                          <div>
                            <p className="text-sm font-bold text-slate-900">{ap.name}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{ap.clients} clients</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-black text-sky-500">{ap.load}</p>
                          <div className="w-12 h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                            <div className="h-full bg-sky-500" style={{ width: ap.load }} />
                          </div>
                        </div>
                      </div>
                    ))}
                    <Button variant="ghost" className="w-full mt-2 rounded-xl text-xs font-bold text-slate-400 hover:text-sky-500 hover:bg-sky-50 group">
                      Voir toutes les bornes <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Recent Vouchers Table */}
            <motion.div variants={itemVariants}>
              <Card className="border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white rounded-3xl overflow-hidden">
                <CardHeader className="p-6 md:p-8 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-lg md:text-xl font-black flex items-center gap-2">
                      <Ticket className="h-5 w-5 text-sky-500" />
                      Vouchers Récents
                    </CardTitle>
                    <CardDescription className="text-xs font-medium mt-1">Dernières émissions de tickets réseau</CardDescription>
                  </div>
                  <Button variant="outline" className="rounded-xl border-slate-100 text-xs font-bold hover:bg-sky-50 hover:text-sky-500 hover:border-sky-100">
                    <RefreshCcw className="mr-2 h-3 w-3" /> Actualiser
                  </Button>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader className="bg-slate-50/50 border-none">
                        <TableRow className="hover:bg-transparent border-none">
                          <TableHead className="px-8 h-12 text-[10px] font-black uppercase tracking-widest text-slate-400">ID Voucher</TableHead>
                          <TableHead className="h-12 text-[10px] font-black uppercase tracking-widest text-slate-400">Utilisateur</TableHead>
                          <TableHead className="h-12 text-[10px] font-black uppercase tracking-widest text-slate-400">Forfait</TableHead>
                          <TableHead className="h-12 text-[10px] font-black uppercase tracking-widest text-slate-400">Statut</TableHead>
                          <TableHead className="h-12 text-[10px] font-black uppercase tracking-widest text-slate-400">Date/Heure</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recentVouchers.map((v, i) => (
                          <TableRow key={i} className="group hover:bg-slate-50/50 border-none transition-colors">
                            <TableCell className="px-8 py-4 font-black text-slate-900 font-mono text-sm">{v.id}</TableCell>
                            <TableCell className="py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-sky-50 flex items-center justify-center text-sky-500 text-[10px] font-black">
                                  {v.user.split(' ').map(n => n[0]).join('')}
                                </div>
                                <span className="text-sm font-bold text-slate-700">{v.user}</span>
                              </div>
                            </TableCell>
                            <TableCell className="py-4 text-sm font-medium text-slate-500">{v.plan}</TableCell>
                            <TableCell className="py-4">
                              <Badge className={`rounded-full px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider ${
                                v.status === 'Actif' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                v.status === 'Expiré' ? 'bg-slate-100 text-slate-500 border-slate-200' :
                                'bg-sky-50 text-sky-600 border-sky-100'
                              } border shadow-none`}>
                                {v.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="py-4">
                              <div className="flex items-center gap-2 text-slate-400">
                                <Clock className="h-3 w-3" />
                                <span className="text-xs font-bold">{v.time}</span>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </main>

      <BarreNavMobile />
    </div>
  );
}
