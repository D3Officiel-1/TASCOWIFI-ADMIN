'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Wifi, 
  Ticket, 
  Activity, 
  Plus, 
  Zap,
  RefreshCcw,
  Clock,
  ArrowRight,
  Signal,
  Map,
  UserCheck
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
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Dialog, 
  DialogContent, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { CreateVoucherForm } from '@/components/create-voucher-form';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { EmojiOracle } from '@/components/emoji-oracle';
import Link from 'next/link';
import { cn } from '@/lib/utils';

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
          <p className="text-sm font-black text-slate-900">{payload[0].value} <span className="text-[10px] text-slate-400 font-bold uppercase">Émissions</span></p>
        </div>
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  const [greeting, setGreeting] = useState({ text: 'Bonjour', emoji: '☀️' });
  const db = useFirestore();

  useEffect(() => {
    const hours = new Date().getHours();
    if (hours >= 5 && hours < 19) {
      setGreeting({ text: 'Bonjour', emoji: '☀️' });
    } else {
      setGreeting({ text: 'Bonsoir', emoji: '🌙' });
    }
  }, []);

  // Requêtes Firestore
  const recentVouchersQuery = useMemoFirebase(() => {
    return query(collection(db, 'vouchers'), orderBy('timestamp', 'desc'), limit(5));
  }, [db]);
  const { data: recentVouchers, loading: loadingVouchers } = useCollection(recentVouchersQuery);

  const allVouchersQuery = useMemoFirebase(() => collection(db, 'vouchers'), [db]);
  const { data: allVouchers } = useCollection(allVouchersQuery);

  const zonesQuery = useMemoFirebase(() => collection(db, 'zones'), [db]);
  const { data: zones } = useCollection(zonesQuery);

  // Calcul des statistiques réelles
  const totalDistributors = useMemo(() => {
    if (!zones) return 0;
    return zones.reduce((acc, zone: any) => acc + (zone.distributorsCount || 0), 0);
  }, [zones]);

  const totalClients = useMemo(() => {
    if (!zones) return 0;
    return zones.reduce((acc, zone: any) => acc + (zone.clients || 0), 0);
  }, [zones]);

  const topZones = useMemo(() => {
    if (!zones) return [];
    return [...zones]
      .sort((a: any, b: any) => (b.clients || 0) - (a.clients || 0))
      .slice(0, 3);
  }, [zones]);

  // Génération des données réelles du graphique (Distribution des vouchers par heure)
  const chartData = useMemo(() => {
    if (!allVouchers) return [];
    
    const hours = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'];
    const distribution = hours.map((h, index) => {
      const targetHour = parseInt(h.split(':')[0]);
      const prevHour = index === 0 ? -1 : parseInt(hours[index-1].split(':')[0]);
      
      const count = allVouchers.filter((v: any) => {
        if (!v.timestamp) return false;
        const voucherHour = v.timestamp.toDate().getHours();
        return voucherHour > prevHour && voucherHour <= targetHour;
      }).length;

      return {
        name: h,
        value: count,
        baseline: Math.max(0, count - 1)
      };
    });

    return distribution;
  }, [allVouchers]);

  const stats = [
    {
      title: 'Utilisateurs',
      value: totalClients.toLocaleString(),
      change: 'Connectés',
      icon: Users,
      color: 'bg-sky-500',
      lightColor: 'bg-sky-50'
    },
    {
      title: 'Vouchers',
      value: allVouchers?.length.toString() || '0',
      change: 'Total émis',
      icon: Ticket,
      color: 'bg-primary',
      lightColor: 'bg-sky-50'
    },
    {
      title: 'Zones',
      value: zones?.length.toString() || '0',
      change: 'Actives',
      icon: Map,
      color: 'bg-sky-400',
      lightColor: 'bg-sky-50'
    },
    {
      title: 'Distributeurs',
      value: totalDistributors.toString(),
      change: 'Agréés',
      icon: UserCheck,
      color: 'bg-sky-600',
      lightColor: 'bg-sky-50'
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto space-y-6 md:space-y-8"
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <EmojiOracle text={`${greeting.text} ${greeting.emoji}`} />
            <span>, <span className="text-sky-500">Admin</span></span>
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
                    Activité d'Émission
                  </CardTitle>
                  <CardDescription className="mt-2 text-slate-400 font-bold text-xs uppercase tracking-widest">Vouchers générés sur 24h</CardDescription>
                </div>
                <div className="flex items-center gap-3 px-4 py-2 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">En Direct</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="h-[250px] md:h-[350px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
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
                    <YAxis hide />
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
                      activeDot={{ r: 8, strokeWidth: 0, fill: '#0ea5e9' }}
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
                Zones les plus actives
              </CardTitle>
              <CardDescription className="text-xs font-medium">Répartition par secteur de distribution</CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-0 flex-1 space-y-4">
              {topZones.map((zone: any, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50/50 border border-slate-100/50 group hover:bg-white hover:shadow-md transition-all">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "h-2.5 w-2.5 rounded-full",
                      (zone.status === 'online' || !zone.status) ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'
                    )} />
                    <div>
                      <p className="text-sm font-bold text-slate-900">{zone.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{zone.clients || 0} clients actifs</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-sky-500">{zone.load || '0%'}</p>
                    <div className="w-12 h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                      <div className="h-full bg-sky-500" style={{ width: zone.load || '0%' }} />
                    </div>
                  </div>
                </div>
              ))}
              {topZones.length === 0 && (
                <div className="text-center py-10 text-slate-400 text-xs font-bold uppercase tracking-widest">
                  Aucune zone active
                </div>
              )}
              <Link href="/zones" className="block w-full">
                <Button variant="ghost" className="w-full mt-2 rounded-xl text-xs font-bold text-slate-400 hover:text-sky-500 hover:bg-sky-50 group">
                  Voir toutes les zones <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>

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
                  {loadingVouchers ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-10">
                        <Zap className="h-6 w-6 text-sky-500 animate-pulse mx-auto" />
                      </TableCell>
                    </TableRow>
                  ) : recentVouchers?.map((v: any) => (
                    <TableRow key={v.id} className="group hover:bg-slate-50/50 border-none transition-colors">
                      <TableCell className="px-8 py-4 font-black text-slate-900 font-mono text-sm">{v.id}</TableCell>
                      <TableCell className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-sky-50 flex items-center justify-center text-sky-500 text-[10px] font-black">
                            {(v.user || 'CL').substring(0, 2).toUpperCase()}
                          </div>
                          <span className="text-sm font-bold text-slate-700">{v.user || 'CLIENT'}</span>
                        </div>
                      </TableCell>
                      <TableCell className="py-4 text-sm font-medium text-slate-500">{v.plan}</TableCell>
                      <TableCell className="py-4">
                        <Badge className={`rounded-full px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider ${
                          v.status === 'ACTIF' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                          v.status === 'EXPIRÉ' ? 'bg-slate-100 text-slate-500 border-slate-200' :
                          'bg-sky-50 text-sky-600 border-sky-100'
                        } border shadow-none`}>
                          {v.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-4">
                        <div className="flex items-center gap-2 text-slate-400">
                          <Clock className="h-3 w-3" />
                          <span className="text-xs font-bold">{v.timestamp ? formatDistanceToNow(v.timestamp.toDate(), { addSuffix: true, locale: fr }) : 'À l\'instant'}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {!loadingVouchers && recentVouchers?.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-10 text-slate-400 font-bold uppercase tracking-widest">
                        Aucun voucher émis.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
