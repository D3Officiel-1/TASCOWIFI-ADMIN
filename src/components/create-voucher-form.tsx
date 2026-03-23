'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Zap, 
  Users, 
  Sparkles,
  ShieldCheck,
  Cpu,
  ArrowRight,
  MapPin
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
import { useFirestore } from '@/firebase';
import { generateVoucherCode, PLAN_MAPPING, TYPE_MAPPING } from '@/lib/voucher-utils';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useToast } from '@/hooks/use-toast';

const ZONES = [
  { id: 'anani', name: 'Anani' },
  { id: 'riviera', name: 'Riviera' },
  { id: 'plateau', name: 'Plateau' },
  { id: 'cocody', name: 'Cocody' },
  { id: 'port-bouet', name: 'Port-Bouët' },
];

export function CreateVoucherForm() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedZone, setSelectedZone] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('1h');
  const [attribution, setAttribution] = useState('');
  const [quantity, setQuantity] = useState(1);
  const db = useFirestore();
  const { toast } = useToast();

  useEffect(() => {
    if (selectedZone) {
      const zoneName = ZONES.find(z => z.id === selectedZone)?.name || '';
      setAttribution(zoneName);
    }
  }, [selectedZone]);

  const handleGenerate = async () => {
    if (!selectedZone || !attribution) return;
    
    setIsGenerating(true);
    
    try {
      const qty = Math.max(1, Math.min(quantity, 50)); // Limite par lot
      
      for (let i = 0; i < qty; i++) {
        const code = generateVoucherCode(6);
        const voucherRef = doc(db, 'vouchers', code);
        
        const voucherData = {
          id: code,
          plan: PLAN_MAPPING[selectedPlan],
          type: TYPE_MAPPING[selectedPlan],
          status: 'ACTIF',
          user: attribution,
          zoneId: selectedZone,
          createdAt: new Date().toISOString(),
          timestamp: serverTimestamp(),
        };

        // Création sans await pour la réactivité, avec catch pour l'erreur de permission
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
        description: `${qty} voucher(s) généré(s) avec succès.`,
      });
      
    } catch (err) {
      console.error(err);
    } finally {
      // Simulation visuelle du délai de déploiement
      setTimeout(() => {
        setIsGenerating(false);
      }, 1000);
    }
  };

  return (
    <Card className="border-none shadow-[0_30px_90px_rgba(14,165,233,0.15)] bg-white/40 backdrop-blur-[40px] rounded-[48px] overflow-hidden border border-white/60 relative group">
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-sky-400/20 rounded-full blur-[80px] pointer-events-none group-hover:bg-sky-400/30 transition-colors duration-700" />
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-indigo-400/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/90 to-transparent z-20" />
      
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
              <MapPin className="h-3 w-3" /> Zone de Déploiement
            </Label>
            <Select onValueChange={setSelectedZone} value={selectedZone}>
              <SelectTrigger className="h-16 rounded-[22px] bg-white/50 border-white/80 backdrop-blur-md font-bold text-slate-700 focus:ring-sky-500/20 shadow-sm transition-all hover:bg-white/80 border-[1.5px]">
                <SelectValue placeholder="Choisir une zone" />
              </SelectTrigger>
              <SelectContent className="rounded-[28px] border-white/60 shadow-2xl backdrop-blur-3xl bg-white/90 p-2 border-[1.5px]">
                {ZONES.map((zone) => (
                  <SelectItem key={zone.id} value={zone.id} className="rounded-[18px] font-bold py-4 focus:bg-sky-50 transition-colors">
                    {zone.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2 ml-1">
              <Cpu className="h-3 w-3" /> Type de Forfait
            </Label>
            <Select defaultValue="1h" onValueChange={setSelectedPlan} value={selectedPlan}>
              <SelectTrigger className="h-16 rounded-[22px] bg-white/50 border-white/80 backdrop-blur-md font-bold text-slate-700 focus:ring-sky-500/20 shadow-sm transition-all hover:bg-white/80 border-[1.5px]">
                <SelectValue placeholder="Sélectionner un plan" />
              </SelectTrigger>
              <SelectContent className="rounded-[28px] border-white/60 shadow-2xl backdrop-blur-3xl bg-white/90 p-2 border-[1.5px]">
                <SelectItem value="1h" className="rounded-[18px] font-bold py-4 focus:bg-sky-50 transition-colors">1 Heure <span className="text-[10px] text-sky-400 ml-2">STANDARD</span></SelectItem>
                <SelectItem value="3h" className="rounded-[18px] font-bold py-4 focus:bg-sky-50 transition-colors">3 Heures <span className="text-[10px] text-sky-400 ml-2">PREMIUM</span></SelectItem>
                <SelectItem value="24h" className="rounded-[18px] font-bold py-4 focus:bg-sky-50 transition-colors">24 Heures <span className="text-[10px] text-sky-400 ml-2">FULL ACCESS</span></SelectItem>
                <SelectItem value="7d" className="rounded-[18px] font-bold py-4 focus:bg-sky-50 transition-colors">7 Jours <span className="text-[10px] text-sky-400 ml-2">EXECUTIVE</span></SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2 ml-1">
              <Users className="h-3 w-3" /> Attribution (Nom Utilisateur)
            </Label>
            <div className="relative group/input">
              <div className="absolute left-5 top-1/2 -translate-y-1/2 p-2 bg-sky-50 rounded-xl group-focus-within/input:bg-sky-100 transition-colors">
                <Users className="h-4 w-4 text-sky-500" />
              </div>
              <Input 
                value={attribution}
                onChange={(e) => setAttribution(e.target.value)}
                placeholder="Nom du client ou numéro de chambre..." 
                className="h-16 pl-16 rounded-[22px] bg-white/50 border-white/80 backdrop-blur-md font-bold text-slate-700 focus:ring-sky-500/20 shadow-sm transition-all hover:bg-white/80 border-[1.5px]"
              />
            </div>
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

        <div className="pt-6">
          <Button 
            onClick={handleGenerate}
            disabled={isGenerating || !selectedZone || !attribution}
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
                  <div className="relative">
                    <Zap className="h-7 w-7 animate-pulse text-white" />
                    <motion.div 
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="absolute inset-0 bg-white rounded-full blur-md"
                    />
                  </div>
                  <span>PROTOCOL GÉNÉRATION...</span>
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
            
            <motion.div
              animate={{
                left: ['-100%', '200%']
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[30deg] pointer-events-none"
            />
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
