'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Ticket, 
  Plus, 
  Zap, 
  Clock, 
  Users, 
  CheckCircle2, 
  AlertCircle,
  QrCode,
  Download,
  Trash2,
  Search
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { BarreNavMobile } from '@/components/barre-nav-mobile';
import { BarreNavTablette } from '@/components/barre-nav-tablette';
import { BarreNavOrdinateur } from '@/components/barre-nav-ordinateur';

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

export default function VouchersPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCount, setGeneratedCount] = useState(0);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedCount(prev => prev + 1);
    }, 2000);
  };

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
            animate="visible"
            className="max-w-5xl mx-auto space-y-8"
          >
            {/* Header Section */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">
                  Gestion des <span className="text-sky-500">Vouchers</span>
                </h1>
                <p className="text-sm md:text-base text-slate-500 font-medium mt-1">
                  Générez et gérez les accès réseau de vos clients.
                </p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Carte de Création de Voucher */}
              <motion.div variants={itemVariants} className="lg:col-span-2">
                <Card className="border-none shadow-[0_20px_60px_rgba(14,165,233,0.08)] bg-white/60 backdrop-blur-xl rounded-[40px] overflow-hidden border border-white/40">
                  <CardHeader className="p-8 pb-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-sky-500/10 rounded-2xl">
                        <Plus className="h-6 w-6 text-sky-500" />
                      </div>
                      <div>
                        <CardTitle className="text-xl md:text-2xl font-black">Nouveau Voucher</CardTitle>
                        <CardDescription className="font-bold text-xs uppercase tracking-widest text-slate-400">Configuration du ticket d'accès</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Forfait / Durée</Label>
                        <Select defaultValue="1h">
                          <SelectTrigger className="h-14 rounded-2xl bg-white/50 border-slate-100 font-bold focus:ring-sky-500/20">
                            <SelectValue placeholder="Sélectionner un plan" />
                          </SelectTrigger>
                          <SelectContent className="rounded-2xl border-slate-100 shadow-xl">
                            <SelectItem value="1h" className="rounded-xl font-bold">1 Heure (Standard)</SelectItem>
                            <SelectItem value="3h" className="rounded-xl font-bold">3 Heures (Premium)</SelectItem>
                            <SelectItem value="24h" className="rounded-xl font-bold">24 Heures (Full Access)</SelectItem>
                            <SelectItem value="7d" className="rounded-xl font-bold">Hebdomadaire</SelectItem>
                            <SelectItem value="free" className="rounded-xl font-bold">Libre / Public</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Nombre de Tickets</Label>
                        <Input 
                          type="number" 
                          placeholder="Ex: 5" 
                          defaultValue="1"
                          className="h-14 rounded-2xl bg-white/50 border-slate-100 font-bold focus:ring-sky-500/20"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Nom du Client / Note (Optionnel)</Label>
                      <Input 
                        placeholder="Ex: Jean Dupont - Bureau 402" 
                        className="h-14 rounded-2xl bg-white/50 border-slate-100 font-bold focus:ring-sky-500/20"
                      />
                    </div>

                    <div className="pt-4">
                      <Button 
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className="w-full h-16 rounded-[28px] text-lg font-black shadow-lg shadow-sky-500/30 bg-sky-500/80 backdrop-blur-md hover:bg-sky-600 transition-all active:scale-95 group relative overflow-hidden"
                      >
                        <AnimatePresence mode="wait">
                          {isGenerating ? (
                            <motion.div 
                              key="loading"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="flex items-center gap-3"
                            >
                              <Zap className="h-6 w-6 animate-pulse text-white" />
                              Génération en cours...
                            </motion.div>
                          ) : (
                            <motion.div 
                              key="idle"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="flex items-center gap-3"
                            >
                              <Ticket className="h-6 w-6 group-hover:rotate-12 transition-transform" />
                              Générer les Vouchers
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Sidebar Info */}
              <div className="space-y-6">
                <motion.div variants={itemVariants}>
                  <Card className="border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-sky-500 rounded-3xl text-white overflow-hidden">
                    <CardContent className="p-6 relative">
                      <div className="relative z-10 space-y-4">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-5 w-5" />
                          <span className="text-[10px] font-black uppercase tracking-widest">Conseil Admin</span>
                        </div>
                        <p className="text-sm font-bold leading-relaxed">
                          Les vouchers générés sont valides dès la première connexion de l'utilisateur.
                        </p>
                      </div>
                      <Zap className="absolute -bottom-4 -right-4 h-24 w-24 text-white/10 rotate-12" />
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Card className="border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white rounded-3xl overflow-hidden">
                    <CardHeader className="p-6">
                      <CardTitle className="text-sm font-black flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-sky-500" />
                        AIDE RAPIDE
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 pt-0 space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="h-1.5 w-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                        <p className="text-xs font-medium text-slate-500">Un voucher peut être utilisé sur un seul appareil à la fois.</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="h-1.5 w-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                        <p className="text-xs font-medium text-slate-500">Les vouchers expirés sont archivés après 30 jours.</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>

            {/* Liste de Prévisualisation (Mock) */}
            <motion.div variants={itemVariants}>
              <h2 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2 px-2">
                <QrCode className="h-5 w-5 text-sky-500" />
                Vouchers Prêts à l'Emploi
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((_, i) => (
                  <Card key={i} className="border-none shadow-[0_8px_20px_rgba(0,0,0,0.03)] bg-white rounded-3xl overflow-hidden group hover:scale-[1.02] transition-all">
                    <CardContent className="p-0">
                      <div className="p-6 border-b border-dashed border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-sky-500 shadow-sm">
                            <Zap className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">1 Heure</p>
                            <p className="text-sm font-black text-slate-900">Standard Plan</p>
                          </div>
                        </div>
                        <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 shadow-none rounded-lg text-[10px] font-black">ACTIF</Badge>
                      </div>
                      <div className="p-6 flex flex-col items-center gap-4">
                        <div className="text-2xl font-mono font-black text-sky-500 tracking-[0.2em] bg-sky-50/50 px-4 py-2 rounded-xl border border-sky-100/50">
                          TASCO-{8290 + i}
                        </div>
                        <div className="flex items-center gap-6 w-full pt-2">
                          <Button variant="ghost" size="sm" className="flex-1 rounded-xl text-[10px] font-black uppercase text-slate-400 hover:text-sky-500 hover:bg-sky-50">
                            <Download className="mr-2 h-3 w-3" /> Imprimer
                          </Button>
                          <Button variant="ghost" size="sm" className="flex-1 rounded-xl text-[10px] font-black uppercase text-slate-400 hover:text-destructive hover:bg-destructive/5">
                            <Trash2 className="mr-2 h-3 w-3" /> Supprimer
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>

      <BarreNavMobile />
    </div>
  );
}
