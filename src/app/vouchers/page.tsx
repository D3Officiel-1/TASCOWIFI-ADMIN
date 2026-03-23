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
  Printer,
  Check
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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

// Ordre de tri pour les forfaits
const PLAN_ORDER: Record<string, number> = {
  '1 Heure': 1,
  '3 Heures': 2,
  '24 Heures': 3,
  '7 Jours': 4,
};

// Mock data updated with 6-character alphanumeric codes (0-9, A-Z)
const VOUCHERS_DATA = [
  { id: 'XJ792P', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'LK81MW', plan: '3 Heures', type: 'PREMIUM', status: 'ACTIF', user: 'Jean Marc' },
  { id: 'PQ29ZM', plan: '24 Heures', type: 'FULL ACCESS', status: 'ACTIF', user: 'Sophie L.' },
  { id: 'TR55QX', plan: '1 Heure', type: 'STANDARD', status: 'EXPIRÉ', user: 'Chambre 105' },
  { id: 'BK12YY', plan: '7 Jours', type: 'EXECUTIVE', status: 'ACTIF', user: 'Direction' },
  { id: 'NS90KK', plan: '3 Heures', type: 'PREMIUM', status: 'EN ATTENTE', user: 'Restaurant' },
  { id: 'AZ09WP', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'MK82LP', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'PL93HJ', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'BV11XC', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'ER44RT', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'YU77IO', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'OP99KL', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'QW22AS', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'DF55GH', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'CV88BN', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'ZX33SD', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'WE11XC', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'TY99BN', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'UI44OP', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'JK55LM', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'NB12VX', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'QZ00PA', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'WS88ED', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'RF33TG', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'YH77UJ', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'IK99OL', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'PL11KM', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'MN33BV', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'CX55ZA', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'QW11AS', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'DE99FR', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'GT55HY', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'JU33KI', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
  { id: 'LO11PP', plan: '1 Heure', type: 'STANDARD', status: 'ACTIF', user: 'Anani' },
];

export default function VouchersPage() {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('TOUS');

  useEffect(() => {
    setMounted(true);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const logoImage = PlaceHolderImages.find((img) => img.id === 'app-logo');

  // Filtrage dynamique en fonction de la recherche et du statut
  const filteredVouchers = VOUCHERS_DATA.filter(v => {
    const matchesSearch = v.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.plan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.type.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'TOUS' || v.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Filtrage des vouchers non utilisés (pour l'impression) - Basé sur les résultats filtrés
  const unusedVouchers = filteredVouchers.filter(v => v.status === 'ACTIF' || v.status === 'EN ATTENTE');

  // Groupement par forfait pour gérer les sauts de page à l'impression
  const vouchersByPlan = unusedVouchers.reduce((acc, v) => {
    if (!acc[v.plan]) acc[v.plan] = [];
    acc[v.plan].push(v);
    return acc;
  }, {} as Record<string, typeof unusedVouchers>);

  // Tri des types de forfaits pour l'impression
  const sortedPlanTypes = Object.keys(vouchersByPlan).sort((a, b) => (PLAN_ORDER[a] || 99) - (PLAN_ORDER[b] || 99));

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
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11 w-[200px] md:w-[250px] bg-white border-slate-100 rounded-2xl focus-visible:ring-sky-500/20"
              />
            </div>
            <Button 
              onClick={handlePrint}
              disabled={unusedVouchers.length === 0}
              className="rounded-2xl h-11 bg-sky-500 hover:bg-sky-600 text-white font-bold shadow-lg shadow-sky-500/20 active:scale-95 transition-all disabled:opacity-50"
            >
              <Printer className="mr-2 h-4 w-4" /> Imprimer ({unusedVouchers.length})
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="rounded-2xl h-11 border-slate-100 font-bold hover:bg-sky-50 hover:text-sky-500 transition-all">
                  <Filter className="mr-2 h-4 w-4" /> 
                  {statusFilter === 'TOUS' ? 'Filtres' : statusFilter}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-2xl w-48 p-2 border-slate-100 shadow-xl bg-white/95 backdrop-blur-md">
                <DropdownMenuLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-3 py-2">Statut du Voucher</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-slate-50" />
                {['TOUS', 'ACTIF', 'EN ATTENTE', 'EXPIRÉ'].map((status) => (
                  <DropdownMenuItem 
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className="rounded-xl px-3 py-2.5 font-bold text-slate-700 focus:bg-sky-50 focus:text-sky-500 cursor-pointer flex items-center justify-between"
                  >
                    {status}
                    {statusFilter === status && <Check className="h-4 w-4 text-sky-500" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </motion.div>

        {/* Liste de Vouchers */}
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <QrCode className="h-5 w-5 text-sky-500" />
              Vouchers {searchQuery || statusFilter !== 'TOUS' ? 'Filtrés' : 'Émis'}
            </h2>
            <Badge variant="secondary" className="bg-sky-50 text-sky-600 border-sky-100 font-black px-3 py-1 rounded-full">
              {filteredVouchers.length} {searchQuery || statusFilter !== 'TOUS' ? 'RÉSULTATS' : 'TOTAL'}
            </Badge>
          </div>

          {filteredVouchers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVouchers.map((v, i) => (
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
                          {v.id}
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
          ) : (
            <div className="text-center py-20 bg-white rounded-[32px] shadow-sm border border-dashed border-slate-200">
              <p className="text-slate-400 font-bold tracking-widest uppercase">Aucun voucher ne correspond à vos critères.</p>
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* Zone d'impression multi-pages ultra-optimisée avec guides de coupe */}
      <div className="hidden print:block p-0 bg-white">
        {sortedPlanTypes.map((plan, pIdx) => (
          <div key={plan} className={cn("w-full mb-0", pIdx < sortedPlanTypes.length - 1 ? "break-after-page" : "")}>
            <div className="text-center py-6 border-b border-dashed border-slate-300">
              <h1 className="text-xl font-black text-slate-900 tracking-tighter uppercase">TASCOWIFI - TICKETS {plan.toUpperCase()}</h1>
              <p className="text-[8px] font-bold text-slate-500 mt-1 uppercase tracking-[0.2em]">
                Généré le : {mounted ? new Date().toLocaleDateString() : ''} • Page {pIdx + 1}
              </p>
            </div>
            
            <div className="grid grid-cols-5 gap-0 border-l border-t border-dashed border-slate-400">
              {vouchersByPlan[plan].map((v, i) => (
                <div key={i} className="border-r border-b border-dashed border-slate-400 p-3 flex flex-col items-center gap-1 break-inside-avoid bg-white h-32 justify-center relative overflow-hidden">
                  {/* Utilisation d'une balise img standard pour une compatibilité d'impression maximale */}
                  {logoImage && (
                    <div className="mb-1 shrink-0">
                      <img
                        src={logoImage.imageUrl}
                        alt="Logo"
                        width="24"
                        height="24"
                        className="object-contain"
                        crossOrigin="anonymous"
                      />
                    </div>
                  )}

                  <div className="w-full flex justify-between items-start mb-1">
                    <p className="text-[6px] font-black text-slate-400 uppercase leading-none">{v.plan}</p>
                    <p className="text-[6px] font-bold text-sky-500 uppercase leading-none">{v.user}</p>
                  </div>

                  <div className="text-center w-full py-1">
                    <p className="text-[5px] font-black text-slate-400 uppercase tracking-widest mb-1">ACCÈS WIFI</p>
                    <div className="text-sm font-mono font-black text-sky-600 tracking-tight bg-slate-50 py-1.5 rounded-sm border border-slate-100 shadow-sm">
                      {v.id}
                    </div>
                  </div>

                  <div className="text-center mt-1">
                    <p className="text-[5px] font-medium text-slate-400 leading-tight italic">
                      Saisissez ce code sur <br/> la page de connexion.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {unusedVouchers.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl font-black text-slate-300 uppercase tracking-widest">Aucun voucher actif à imprimer.</p>
          </div>
        )}
      </div>
    </div>
  );
}