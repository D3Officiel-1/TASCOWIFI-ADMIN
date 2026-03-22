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
  Sparkles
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

export function CreateVoucherForm() {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <Card className="border-none shadow-[0_20px_60px_rgba(14,165,233,0.08)] bg-white/60 backdrop-blur-xl rounded-[40px] overflow-hidden border border-white/40 relative">
      {/* Effet d'épaisseur cristalline */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/80 to-transparent z-10" />
      
      <CardHeader className="p-8 pb-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-sky-500/10 rounded-2xl relative overflow-hidden group">
            <Plus className="h-6 w-6 text-sky-500 relative z-10" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-tr from-sky-200/20 to-transparent"
            />
          </div>
          <div>
            <CardTitle className="text-xl md:text-2xl font-black text-slate-900">Nouveau Voucher</CardTitle>
            <CardDescription className="font-bold text-[10px] uppercase tracking-[0.2em] text-sky-400">Configuration du ticket d'accès</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Forfait / Durée</Label>
            <Select defaultValue="1h">
              <SelectTrigger className="h-14 rounded-2xl bg-white/40 border-white/60 backdrop-blur-sm font-bold focus:ring-sky-500/20 shadow-sm transition-all hover:bg-white/60">
                <SelectValue placeholder="Sélectionner un plan" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl border-slate-100 shadow-2xl backdrop-blur-xl bg-white/95">
                <SelectItem value="1h" className="rounded-xl font-bold py-3">1 Heure (Standard)</SelectItem>
                <SelectItem value="3h" className="rounded-xl font-bold py-3">3 Heures (Premium)</SelectItem>
                <SelectItem value="24h" className="rounded-xl font-bold py-3">24 Heures (Full Access)</SelectItem>
                <SelectItem value="7d" className="rounded-xl font-bold py-3">Hebdomadaire</SelectItem>
                <SelectItem value="free" className="rounded-xl font-bold py-3">Libre / Public</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Nombre de Tickets</Label>
            <Input 
              type="number" 
              placeholder="Ex: 5" 
              defaultValue="1"
              className="h-14 rounded-2xl bg-white/40 border-white/60 backdrop-blur-sm font-bold focus:ring-sky-500/20 shadow-sm transition-all hover:bg-white/60"
            />
          </div>
        </div>

        <div className="space-y-2.5">
          <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Nom du Client / Note (Optionnel)</Label>
          <div className="relative group">
            <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300 group-focus-within:text-sky-500 transition-colors" />
            <Input 
              placeholder="Ex: Jean Dupont - Bureau 402" 
              className="h-14 pl-12 rounded-2xl bg-white/40 border-white/60 backdrop-blur-sm font-bold focus:ring-sky-500/20 shadow-sm transition-all hover:bg-white/60"
            />
          </div>
        </div>

        <div className="pt-4">
          <Button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full h-16 rounded-[28px] text-lg font-black shadow-[0_15px_40px_rgba(14,165,233,0.3)] bg-sky-500/80 backdrop-blur-md hover:bg-sky-600 border border-white/30 transition-all active:scale-[0.98] group relative overflow-hidden"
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
                  <span>Génération en cours...</span>
                </motion.div>
              ) : (
                <motion.div 
                  key="idle"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-3"
                >
                  <Sparkles className="h-6 w-6 group-hover:rotate-12 transition-transform text-white/90" />
                  <span>Générer les Vouchers</span>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Effet de brillance liquide sur le bouton */}
            <motion.div
              animate={{
                left: ['-100%', '200%']
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
            />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
