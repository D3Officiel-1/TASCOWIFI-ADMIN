
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Save,
  RefreshCw,
  Type,
  Zap,
  Monitor,
  Trash2,
  Lock,
  Plus,
  Layers,
  Banknote
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useFirestore, useDoc } from '@/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useToast } from '@/hooks/use-toast';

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

interface Plan {
  id: string;
  label: string;
  price: string;
}

export default function ConfigAssistantPage() {
  const [isSaving, setIsSaving] = useState(false);
  const db = useFirestore();
  const { toast } = useToast();
  
  const configRef = useMemo(() => doc(db, 'settings', 'admin'), [db]);
  const { data: config, loading } = useDoc(configRef);
  
  // States pour les champs de configuration
  const [adminPassword, setAdminPassword] = useState('');
  const [codePrefix, setCodePrefix] = useState('');
  const [codeLength, setCodeLength] = useState('6');
  const [allowedChars, setAllowedChars] = useState('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  const [macAuthEnabled, setMacAuthEnabled] = useState(true);
  const [maxDevices, setMaxDevices] = useState('1');
  const [plans, setPlans] = useState<Plan[]>([
    { id: '1h', label: '1 Heure', price: '100 FCFA' },
    { id: '3h', label: '3 Heures', price: '200 FCFA' },
    { id: '24h', label: '24 Heures', price: '500 FCFA' },
    { id: '7d', label: '7 Jours', price: '2000 FCFA' }
  ]);

  // Mise à jour des states locaux quand les données Firestore arrivent
  useEffect(() => {
    if (config) {
      setAdminPassword(config.adminPassword || '');
      setCodePrefix(config.codePrefix || '');
      setCodeLength(config.codeLength?.toString() || '6');
      setAllowedChars(config.allowedChars || '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ');
      setMacAuthEnabled(config.macAuthEnabled !== undefined ? config.macAuthEnabled : true);
      setMaxDevices(config.maxDevices?.toString() || '1');
      if (config.plans && config.plans.length > 0) {
        setPlans(config.plans);
      }
    }
  }, [config]);

  const handleAllowedCharsChange = (value: string) => {
    const uniqueChars = Array.from(new Set(value)).join('');
    setAllowedChars(uniqueChars);
  };

  const addPlan = () => {
    const newId = `plan-${Date.now()}`;
    setPlans([...plans, { id: newId, label: 'Nouveau Forfait', price: '0 FCFA' }]);
  };

  const removePlan = (id: string) => {
    setPlans(plans.filter(p => p.id !== id));
  };

  const updatePlan = (id: string, field: keyof Plan, value: string) => {
    setPlans(plans.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const handleSave = () => {
    setIsSaving(true);
    
    const updateData = {
      adminPassword: adminPassword,
      codePrefix: codePrefix,
      codeLength: parseInt(codeLength) || 6,
      allowedChars: allowedChars,
      macAuthEnabled: macAuthEnabled,
      maxDevices: parseInt(maxDevices) || 1,
      plans: plans,
      lastUpdated: serverTimestamp(),
    };

    setDoc(configRef, updateData, { merge: true })
      .then(() => {
        toast({
          title: "Configuration enregistrée",
          description: "Les paramètres système ont été mis à jour avec succès.",
        });
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: configRef.path,
          operation: 'update',
          requestResourceData: updateData,
        });
        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => {
        setIsSaving(false);
      });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <RefreshCw className="h-10 w-10 text-sky-500 animate-spin" />
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-5xl mx-auto space-y-8"
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">
            Configuration <span className="text-sky-500">Système</span>
          </h1>
          <p className="text-sm md:text-base text-slate-500 font-medium mt-1">
            Gérez les paramètres globaux, les forfaits et les prix de TASCOWIFI.
          </p>
        </div>
        
        <Button 
          onClick={handleSave}
          disabled={isSaving}
          className="rounded-2xl h-12 px-6 shadow-lg shadow-sky-500/20 bg-sky-500 hover:bg-sky-600 font-bold text-white transition-all active:scale-95"
        >
          {isSaving ? (
            <RefreshCw className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <Save className="mr-2 h-5 w-5" />
          )}
          Enregistrer
        </Button>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
          <CardHeader className="p-8 border-b border-slate-50">
            <CardTitle className="text-xl font-black flex items-center gap-2">
              <Monitor className="h-5 w-5 text-sky-500" />
              Paramètres Globaux
            </CardTitle>
            <CardDescription>Définissez les règles de sécurité, de génération et de prix.</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-8">
            
            <div className="space-y-6">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Lock className="h-4 w-4 text-sky-500" /> Sécurité Console
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">Mot de passe Admin</Label>
                  <Input 
                    type="password"
                    placeholder="Laisser vide pour désactiver" 
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="rounded-xl h-12 border-slate-100 font-bold" 
                  />
                </div>
              </div>
            </div>

            <Separator className="bg-slate-50" />

            <div className="space-y-6">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Layers className="h-4 w-4 text-sky-500" /> Gestion des Forfaits & Prix
              </h3>
              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {plans.map((plan) => (
                    <motion.div 
                      key={plan.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="grid grid-cols-1 md:grid-cols-3 items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100"
                    >
                      <div className="space-y-1.5">
                        <Label className="text-[10px] font-black uppercase text-slate-400">Libellé</Label>
                        <Input 
                          value={plan.label}
                          onChange={(e) => updatePlan(plan.id, 'label', e.target.value)}
                          className="rounded-xl h-10 border-white bg-white font-bold text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-[10px] font-black uppercase text-slate-400 flex items-center gap-1">
                          <Banknote className="h-3 w-3" /> Prix
                        </Label>
                        <Input 
                          value={plan.price}
                          onChange={(e) => updatePlan(plan.id, 'price', e.target.value)}
                          className="rounded-xl h-10 border-white bg-white font-bold text-sm"
                          placeholder="Ex: 500 FCFA"
                        />
                      </div>
                      <div className="flex justify-end pt-5 md:pt-0">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => removePlan(plan.id)}
                          className="text-slate-400 hover:text-destructive hover:bg-destructive/5 rounded-xl"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <Button 
                  variant="outline" 
                  onClick={addPlan}
                  className="w-full rounded-2xl h-16 border-dashed border-slate-200 text-slate-400 hover:text-sky-500 hover:border-sky-500 hover:bg-sky-50 transition-all font-bold"
                >
                  <Plus className="mr-2 h-5 w-5" /> Ajouter un forfait
                </Button>
              </div>
            </div>

            <Separator className="bg-slate-50" />

            <div className="space-y-6">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Type className="h-4 w-4 text-sky-500" /> Structure des Codes
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">Préfixe</Label>
                  <Input 
                    placeholder="Ex: TW-" 
                    value={codePrefix}
                    onChange={(e) => setCodePrefix(e.target.value)}
                    className="rounded-xl h-12 border-slate-100 font-bold" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">Longueur</Label>
                  <Input 
                    type="number" 
                    value={codeLength}
                    onChange={(e) => setCodeLength(e.target.value)}
                    min="4" 
                    max="12"
                    className="rounded-xl h-12 border-slate-100 font-bold" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">Caractères autorisés</Label>
                <Input 
                  value={allowedChars}
                  onChange={(e) => handleAllowedCharsChange(e.target.value)}
                  className="rounded-xl h-12 border-slate-100 font-bold" 
                />
              </div>
            </div>

            <Separator className="bg-slate-50" />

            <div className="space-y-6">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Zap className="h-4 w-4 text-sky-500" /> Reconnexion Automatique
              </h3>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Shield className="h-4 w-4 text-slate-400" /> Activer l'Authentification MAC
                  </p>
                  <p className="text-xs text-slate-500 font-medium">Mémorise l'appareil pour éviter de resaisir le code.</p>
                </div>
                <Switch 
                  checked={macAuthEnabled} 
                  onCheckedChange={setMacAuthEnabled} 
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
