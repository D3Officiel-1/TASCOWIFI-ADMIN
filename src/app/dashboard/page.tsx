'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Wifi, 
  Ticket, 
  Activity, 
  Plus, 
  ArrowUpRight, 
  Zap,
  TrendingUp,
  ShieldCheck,
  Globe,
  Monitor
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import Lottie from 'lottie-react';

// Animation de pulsation réseau
const pulseAnimation = {
  v: "5.5.7",
  fr: 60,
  ip: 0,
  op: 60,
  w: 100,
  h: 100,
  nm: "Pulse",
  ddd: 0,
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Ring",
      ks: {
        o: { a: 1, k: [{ t: 0, s: [100] }, { t: 60, s: [0] }] },
        s: { a: 1, k: [{ t: 0, s: [0, 0] }, { t: 60, s: [200, 200] }] }
      },
      shapes: [
        {
          ty: "gr",
          it: [
            { ty: "el", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [50, 50] } },
            { ty: "st", c: { a: 0, k: [0.47, 0.76, 0.94, 1] }, w: { a: 0, k: 2 } }
          ]
        }
      ]
    }
  ]
};

const data = [
  { name: '00:00', value: 400 },
  { name: '04:00', value: 300 },
  { name: '08:00', value: 900 },
  { name: '12:00', value: 1200 },
  { name: '16:00', value: 1500 },
  { name: '20:00', value: 1100 },
  { name: '23:59', value: 800 },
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

export default function DashboardPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [greeting, setGreeting] = useState({ text: 'Bonjour', emoji: '☀️' });

  useEffect(() => {
    setIsLoaded(true);
    
    // Déterminer le message d'accueil côté client pour éviter les erreurs d'hydratation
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
    <div className="flex min-h-screen bg-white">
      {/* Navigation Latérale (Tablette & Desktop) */}
      <BarreNavTablette />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Barre Supérieure (Desktop) */}
        <BarreNavOrdinateur />

        <div className="flex-1 overflow-y-auto bg-slate-50/30 p-4 md:p-8 pb-24 md:pb-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
            className="max-w-7xl mx-auto space-y-6 md:space-y-8"
          >
            {/* Header Cinématique */}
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
                <Button className="w-full md:w-auto rounded-2xl h-12 px-6 shadow-lg shadow-sky-200/50 hover:scale-[1.02] active:scale-95 transition-all bg-sky-500/80 backdrop-blur-md hover:bg-sky-600 border border-white/20 font-bold text-white">
                  <Plus className="mr-2 h-5 w-5" /> Nouveau Voucher
                </Button>
              </div>
            </motion.div>

            {/* Grille de Statistiques Réinventée */}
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

            {/* Graphique et Activité */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
              {/* Graphique d'activité Réseau */}
              <motion.div variants={itemVariants} className="lg:col-span-2">
                <Card className="border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white rounded-3xl h-full overflow-hidden">
                  <CardHeader className="p-6 md:p-8 pb-0">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg md:text-xl font-black flex items-center gap-2">
                        <Activity className="h-5 w-5 text-sky-500" />
                        Activité Directe
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-sky-500 animate-pulse" />
                        <span className="text-[9px] md:text-[10px] font-bold text-sky-500 uppercase tracking-widest">Live</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 md:p-8">
                    <div className="h-[200px] md:h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                          <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1}/>
                              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
                            dy={10}
                          />
                          <YAxis hide />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: '#fff', 
                              borderRadius: '16px', 
                              border: 'none', 
                              boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
                              fontWeight: 'bold'
                            }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="value" 
                            stroke="#0ea5e9" 
                            strokeWidth={3}
                            fillOpacity={1} 
                            fill="url(#colorValue)" 
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Actions Rapides / Statut */}
              <motion.div variants={itemVariants}>
                <Card className="border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white rounded-3xl h-full overflow-hidden">
                  <CardHeader className="p-6 md:p-8 bg-sky-50/50 border-b border-sky-100">
                    <CardTitle className="text-lg md:text-xl font-black">État Système</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 md:p-8 space-y-4 md:space-y-6">
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 group hover:border-sky-200 transition-colors">
                      <div className="relative h-10 w-10 md:h-12 md:w-12 flex items-center justify-center">
                        <Lottie animationData={pulseAnimation} className="absolute inset-0 scale-125" />
                        <Globe className="h-5 w-5 md:h-6 md:w-6 text-sky-500 relative z-10" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs md:text-sm font-black">Passerelle</span>
                        <span className="text-[9px] md:text-xs text-emerald-500 font-bold uppercase tracking-widest">Connecté</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 group hover:border-sky-200 transition-colors">
                      <div className="h-10 w-10 md:h-12 md:w-12 bg-sky-50 rounded-2xl flex items-center justify-center">
                        <ShieldCheck className="h-5 w-5 md:h-6 md:w-6 text-sky-500" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs md:text-sm font-black">Sécurité</span>
                        <span className="text-[9px] md:text-xs text-emerald-500 font-bold uppercase tracking-widest">Actif</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Button variant="outline" className="w-full rounded-2xl h-12 md:h-14 border-slate-100 font-bold text-slate-600 hover:bg-sky-50 hover:text-sky-500 hover:border-sky-200 group" asChild>
                        <a href="/policies" className="flex items-center justify-center text-xs md:text-sm">
                          Optimisation
                          <ArrowUpRight className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Navigation Mobile (Uniquement sur petits écrans) */}
      <BarreNavMobile />
    </div>
  );
}
