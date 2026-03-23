
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Zap, 
  Sparkles,
  ShieldCheck,
  Cpu,
  ArrowRight,
  RefreshCw,
  Banknote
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
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useFirestore, useDoc } from '@/firebase';
import { generateVoucherCode } from '@/lib/voucher-utils';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useToast } from '@/hooks/use-toast';

export function CreateVoucherForm() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const db = useFirestore();
  const { toast } = useToast();

  // Récupération de la configuration pour la structure des codes et les forfaits
  const configRef = useMemo(() => doc(db, 'settings', 'admin'), [db]);
  const { data: config } = useDoc(configRef);

  // Forfaits par défaut si aucun n'est configuré
  const plans = useMemo(() => {
    if (config?.plans && config.plans.length > 0) {
      return config.plans;
    }
    return [
      { id: '1h', label: '1 Heure', price: '100 FCFA' },
      { id: '3h', label: '3 Heures', price: '200 FCFA' },
      { id: '24h', label: '24 Heures', price: '500 FCFA' },
      { id: '7d', label: '7 Jours', price: '2000 FCFA' }
    ];
  }, [config]);

  // Sélectionner le premier plan par défaut au chargement
  useEffect(() => {
    if (plans.length > 0 && !selectedPlanId) {
      setSelectedPlanId(plans[0].id);
    }
  }, [plans, selectedPlanId]);

  const handleGenerate = async () => {
    if (!selectedPlanId) return;
    
    setIsGenerating(true);
    
    try {
      const qty = Math.max(1, Math.min(quantity, 50)); 
      const length = config?.codeLength || 6;
      const prefix = config?.codePrefix || '';
      const chars = config?.allowedChars || '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      
      const selectedPlan = plans.find(p => p.id === selectedPlanId);
      const planLabel = selectedPlan ? selectedPlan.label : 'Forfait Inconnu';
      const planPrice = selectedPlan ? (selectedPlan.price || '0 FCFA') : '0 FCFA';

      for (let i = 0; i < qty; i++) {
        const code = generateVoucherCode(length, prefix, chars);
        const voucherRef = doc(db, 'vouchers', code);
        
        const voucherData = {
          id: code,
          plan: planLabel,
          price: planPrice,
          status: 'ACTIF',
          user: 'CLIENT', 
          createdAt: new Date().toISOString(),
          timestamp: serverTimestamp(),
        };

        setDoc(voucherRef, voucherData).catch(async (error) => {
          const permissionError = new FirestorePermissionError({
            path: voucherRef.path,
            operation: 'create',
            requestResourceData: voucherData,
          });
          errorEmitter.emit('permission-error', permissionError);
        });
      }

      toast({
        title: "Succès !",
        description: `${qty} voucher(s) généré(s) avec succès pour le forfait : ${planLabel}.`,
      });
      
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(() => {
        setIsGenerating(false);
      }, 1000);
    }
  };

  const currentPlan = plans.find(p => p.id === selectedPlanId);

  return (
    <Card className="border-none shadow-[0_30px_90px_rgba(14,165,233,0.15)] bg-white/40 backdrop-blur-[40px] rounded-[48px] overflow-hidden border border-white/60 relative group">
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-sky-400/20 rounded-full blur-[80px] pointer-events-none group-hover:bg-sky-400/30 transition-colors duration-700" />
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-indigo-400/10 rounded-full blur-[80px] pointer-events-none" />
      
      <CardHeader className="p-10 pb-6 relative z-10">
        <div className="flex items-center gap-6">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="p-4 bg-gradient-to-br from-sky-500 to-sky-600 rounded-[24px] shadow-lg shadow-sky-500/30 relative overflow-hidden"
          >
            <Plus className="h-7 w-7 text-white relative z-10" />
            <motion.div 
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 bg-white/20"
            />
          </motion.div>
          <div>
            <CardTitle className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Nouveau Voucher</CardTitle>
            <div className="flex items-center gap-2 mt-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <CardDescription className="font-black text-[10px] uppercase tracking-[0.3em] text-sky-500/80">Système de génération sécurisé</CardDescription>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-10 pt-4 space-y-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2 ml-1">
              <Cpu className="h-3 w-3" /> Type de Forfait
            </Label>
            <Select onValueChange={setSelectedPlanId} value={selectedPlanId}>
              <SelectTrigger className="h-16 rounded-[22px] bg-white/50 border-white/80 backdrop-blur-md font-bold text-slate-700 focus:ring-sky-500/20 shadow-sm transition-all hover:bg-white/80 border-[1.5px]">
                <SelectValue placeholder="Sélectionner un plan" />
              </SelectTrigger>
              <SelectContent className="rounded-[28px] border-white/60 shadow-2xl backdrop-blur-3xl bg-white/90 p-2 border-[1.5px]">
                {plans.map((plan) => (
                  <SelectItem key={plan.id} value={plan.id} className="rounded-[18px] font-bold py-4 focus:bg-sky-50 transition-colors">
                    <div className="flex flex-col">
                      <span>{plan.label}</span>
                      <span className="text-[10px] text-slate-400 font-bold">{plan.price}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2 ml-1">
              <Zap className="h-3 w-3" /> Quantité
            </Label>
            <Input 
              type="number" 
              placeholder="Ex: 5" 
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              min="1"
              max="50"
              className="h-16 rounded-[22px] bg-white/50 border-white/80 backdrop-blur-md font-bold text-slate-700 focus:ring-sky-500/20 shadow-sm transition-all hover:bg-white/80 border-[1.5px]"
            />
          </div>
        </div>

        {currentPlan && (
          <div className="flex items-center justify-between p-4 bg-sky-50/50 rounded-2xl border border-sky-100/50">
            <div className="flex items-center gap-3">
              <Banknote className="h-5 w-5 text-sky-500" />
              <span className="text-sm font-bold text-slate-600">Prix unitaire</span>
            </div>
            <span className="text-lg font-black text-sky-600">{currentPlan.price || 'Gratuit'}</span>
          </div>
        )}

        <div className="pt-6">
          <Button 
            onClick={handleGenerate}
            disabled={isGenerating || !selectedPlanId}
            className="w-full h-20 rounded-[32px] text-xl font-black shadow-[0_20px_50px_rgba(14,165,233,0.4)] bg-sky-500/90 backdrop-blur-xl hover:bg-sky-600 border border-white/40 transition-all active:scale-[0.97] group relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <AnimatePresence mode="wait">
              {isGenerating ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  className="flex items-center gap-4"
                >
                  <RefreshCw className="h-7 w-7 animate-spin text-white" />
                  <span>DÉPLOIEMENT...</span>
                </motion.div>
              ) : (
                <motion.div 
                  key="idle"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-4"
                >
                  <Sparkles className="h-7 w-7 group-hover:rotate-[30deg] transition-transform duration-500 text-white" />
                  <span>DÉPLOYER LE VOUCHER</span>
                  <ArrowRight className="h-6 w-6 ml-2 group-hover:translate-x-2 transition-transform duration-500" />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </div>

        <div className="flex items-center justify-center gap-2 pt-2">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Encrypté & Sécurisé par TASCOWIFI CORE</span>
        </div>
      </CardContent>
    </Card>
  );
}
