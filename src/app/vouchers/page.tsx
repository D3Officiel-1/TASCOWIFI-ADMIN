
'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  QrCode,
  Download,
  Trash2,
  Clock,
  Search,
  Filter,
  Printer
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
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

const VOUCHERS_DATA = [
  { id: '8290', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Chambre 204' },
  { id: '8291', plan: '3 Heures', type: 'PREMIUM', status: 'ACTIF', user: 'Jean Marc' },
  { id: '8292', plan: '24 Heures', type: 'FULL ACCESS', status: 'ACTIF', user: 'Sophie L.' },
  { id: '8293', plan: '1 Heure', type: 'STANDARD', status: 'EXPIRÉ', user: 'Chambre 105' },
  { id: '8294', plan: '7 Jours', type: 'EXECUTIVE', status: 'ACTIF', user: 'Direction' },
  { id: '8295', plan: '3 Heures', type: 'PREMIUM', status: 'EN ATTENTE', user: 'Restaurant' },
];

export default function VouchersPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const unusedVouchers = VOUCHERS_DATA.filter(v => v.status === 'ACTIF' || v.status === 'EN ATTENTE');

  return (
    <div className="max-w-7xl mx-auto">
      {/* Contenu visible à l'écran */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8 print:hidden"
      >
        {/* Header Section */}
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">
              Liste des <span className="text-sky-500">Vouchers</span>
            </h1>
            <p className="text-sm md:text-base text-slate-500 font-medium mt-1">
              Visualisez et gérez l'ensemble des accès réseau émis.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-sky-500 transition-colors" />
              <Input 
                placeholder="Rechercher..." 
                className="pl-10 h-11 w-[200px] md:w-[250px] bg-white border-slate-100 rounded-2xl focus-visible:ring-sky-500/20"
              />
            </div>
            <Button 
              onClick={handlePrint}
              className="rounded-2xl h-11 bg-sky-500 hover:bg-sky-600 text-white font-bold shadow-lg shadow-sky-500/20 active:scale-95 transition-all"
            >
              <Printer className="mr-2 h-4 w-4" /> Imprimer ({unusedVouchers.length})
            </Button>
            <Button variant="outline" className="rounded-2xl h-11 border-slate-100 font-bold hover:bg-sky-50 hover:text-sky-500">
              <Filter className="mr-2 h-4 w-4" /> Filtres
            </Button>
          </div>
        </motion.div>

        {/* Liste de Vouchers */}
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <QrCode className="h-5 w-5 text-sky-500" />
              Vouchers Émis
            </h2>
            <Badge variant="secondary" className="bg-sky-50 text-sky-600 border-sky-100 font-black px-3 py-1 rounded-full">
              {VOUCHERS_DATA.length} TOTAL
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VOUCHERS_DATA.map((v, i) => (
              <Card key={i} className="border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white rounded-[32px] overflow-hidden group hover:scale-[1.02] transition-all duration-300">
                <CardContent className="p-0">
                  <div className="p-6 border-b border-dashed border-slate-100 flex justify-between items-center bg-slate-50/40">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-sky-500 shadow-sm group-hover:bg-sky-500 group-hover:text-white transition-colors">
                        <Zap className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{v.plan}</p>
                        <p className="text-sm font-black text-slate-900">{v.type}</p>
                      </div>
                    </div>
                    <Badge className={`shadow-none rounded-lg text-[10px] font-black px-2.5 py-1 ${
                      v.status === 'ACTIF' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      v.status === 'EXPIRÉ' ? 'bg-slate-100 text-slate-400 border-slate-200' :
                      'bg-amber-50 text-amber-600 border-amber-100'
                    } border`}>
                      {v.status}
                    </Badge>
                  </div>

                  <div className="p-8 flex flex-col items-center gap-6">
                    <div className="text-center">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Code d'accès</p>
                      <div className="text-2xl font-mono font-black text-sky-500 tracking-[0.2em] bg-sky-50/50 px-6 py-3 rounded-2xl border border-sky-100/50 shadow-inner">
                        TASCO-{v.id}
                      </div>
                    </div>

                    <div className="w-full space-y-4">
                      <div className="flex items-center justify-between text-xs px-2">
                        <span className="text-slate-400 font-bold uppercase tracking-wider">Attribué à :</span>
                        <span className="text-slate-900 font-black">{v.user}</span>
                      </div>
                      
                      <div className="flex items-center gap-3 pt-2">
                        <Button variant="ghost" size="sm" onClick={handlePrint} className="flex-1 h-11 rounded-xl text-[10px] font-black uppercase text-slate-400 hover:text-sky-500 hover:bg-sky-50 border border-transparent hover:border-sky-100 transition-all">
                          <Download className="mr-2 h-3.5 w-3.5" /> Imprimer
                        </Button>
                        <Button variant="ghost" size="sm" className="flex-1 h-11 rounded-xl text-[10px] font-black uppercase text-slate-400 hover:text-destructive hover:bg-destructive/5 border border-transparent hover:border-destructive/10 transition-all">
                          <Trash2 className="mr-2 h-3.5 w-3.5" /> Supprimer
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50/40 p-3 flex justify-center border-t border-slate-100/50">
                     <div className="flex items-center gap-2 text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                       <Clock className="h-3 w-3" /> Émis il y a 2 heures
                     </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Zone d'impression dédiée (Masquée à l'écran, Visible uniquement sur papier) */}
      <div className="hidden print:block">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter">TASCOWIFI - ACCÈS RÉSEAU</h1>
          <p className="text-xs font-bold text-slate-500 mt-2 uppercase tracking-[0.3em]">
            Émis le : {mounted ? new Date().toLocaleDateString() : ''}
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-10">
          {unusedVouchers.map((v, i) => (
            <div key={i} className="border-[3px] border-slate-300 rounded-[30px] p-8 flex flex-col items-center gap-6 break-inside-avoid bg-white mb-6">
              <div className="flex justify-between items-center w-full border-b border-dashed border-slate-200 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-sky-50 rounded-xl">
                    <Zap className="h-6 w-6 text-sky-500" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{v.plan}</p>
                    <p className="text-lg font-black text-slate-900">{v.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Utilisateur</p>
                  <p className="text-xs font-black text-slate-900">{v.user}</p>
                </div>
              </div>

              <div className="text-center py-4 w-full">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4">CODE D'ACCÈS WIFI</p>
                <div className="text-4xl font-mono font-black text-sky-500 tracking-[0.1em] bg-slate-50 px-6 py-8 rounded-[24px] border border-slate-100">
                  TASCO-{v.id}
                </div>
              </div>

              <div className="text-center">
                <p className="text-[10px] font-medium text-slate-500 leading-relaxed italic">
                  1. Connectez-vous au réseau <strong className="text-sky-500">TASCOWIFI</strong><br/>
                  2. Saisissez ce code unique sur la page de connexion.
                </p>
              </div>
            </div>
          ))}
        </div>

        {unusedVouchers.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl font-black text-slate-300 uppercase tracking-widest">Aucun voucher actif à imprimer.</p>
          </div>
        )}
      </div>
    </div>
  );
}
