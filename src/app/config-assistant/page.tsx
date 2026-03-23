'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Ticket, 
  Shield, 
  Save,
  RefreshCw,
  Type,
  Zap,
  Monitor,
  Clock,
  Trash2,
  Lock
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

export default function ConfigAssistantPage() {
  const [isSaving, setIsSaving] = useState(false);
  const db = useFirestore();
  const { toast } = useToast();
  
  const configRef = useMemo(() => doc(db, 'settings', 'admin'), [db]);
  const { data: config } = useDoc(configRef);
  
  const [adminPassword, setAdminPassword] = useState('');

  const handleSave = () => {
    setIsSaving(true);
    
    // Modification: If the input is empty, we save an empty string to disable the lock
    const updateData = {
      adminPassword: adminPassword,
      lastUpdated: serverTimestamp(),
    };

    setDoc(configRef, updateData, { merge: true })
      .then(() => {
        toast({
          title: "Configuration enregistrée",
          description: "Les paramètres système ont été mis à jour avec succès.",
        });
        setAdminPassword('');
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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-5xl mx-auto space-y-8"
    >
      {/* Header Section */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">
            Configuration <span className="text-sky-500">Vouchers</span>
          </h1>
          <p className="text-sm md:text-base text-slate-500 font-medium mt-1">
            Gérez les paramètres de génération et les limites réseau de TASCOWIFI.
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
          Enregistrer les paramètres
        </Button>
      </motion.div>

      {/* Main Configuration Content */}
      <motion.div variants={itemVariants}>
        <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
          <CardHeader className="p-8 border-b border-slate-50">
            <CardTitle className="text-xl font-black flex items-center gap-2">
              <Ticket className="h-5 w-5 text-sky-500" />
              Paramètres Globaux
            </CardTitle>
            <CardDescription>Définissez les règles de génération et les limites réseau par défaut.</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-8">
            
            {/* Sécurité Console */}
            <div className="space-y-6">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Lock className="h-4 w-4 text-sky-500" /> Sécurité Console
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">Nouveau Mot de passe Admin</Label>
                  <Input 
                    type="password"
                    placeholder="Laisser vide pour désactiver le verrouillage" 
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="rounded-xl h-12 border-slate-100 font-bold" 
                  />
                  <p className="text-[10px] text-slate-400 font-medium italic">Un mot de passe vide désactive l'écran de verrouillage au démarrage.</p>
                </div>
              </div>
            </div>

            <Separator className="bg-slate-50" />

            {/* Génération de codes */}
            <div className="space-y-6">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Type className="h-4 w-4 text-sky-500" /> Structure des Codes
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">Préfixe par défaut</Label>
                  <Input placeholder="Ex: TW-" className="rounded-xl h-12 border-slate-100 font-bold" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">Longueur du code</Label>
                  <Input 
                    type="number" 
                    defaultValue="6" 
                    min="4" 
                    max="12"
                    placeholder="Nombre de caractères" 
                    className="rounded-xl h-12 border-slate-100 font-bold" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  Jeu de caractères autorisés
                </Label>
                <Input 
                  defaultValue="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ" 
                  placeholder="Ex: 0123456789ABCDEF" 
                  className="rounded-xl h-12 border-slate-100 font-bold" 
                />
                <p className="text-[10px] text-slate-400 font-medium italic">Saisissez manuellement les caractères à utiliser pour la génération des codes.</p>
              </div>
            </div>

            <Separator className="bg-slate-50" />

            {/* Reconnexion Automatique */}
            <div className="space-y-6">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Zap className="h-4 w-4 text-sky-500" /> Reconnexion Automatique (MAC Auth)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 md:col-span-2">
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <Shield className="h-4 w-4 text-slate-400" /> Activer l'Authentification MAC
                    </p>
                    <p className="text-xs text-slate-500 font-medium">Mémorise l'appareil pour éviter de resaisir le code à chaque déconnexion.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">Limite de changement d'appareil</Label>
                  <Input type="number" defaultValue="3" className="rounded-xl h-12 border-slate-100 font-bold" />
                  <p className="text-[10px] text-slate-400 font-medium">Nombre de fois qu'un utilisateur peut changer d'appareil avec le même code.</p>
                </div>
              </div>
            </div>

            <Separator className="bg-slate-50" />

            {/* Contrôle d'Accès */}
            <div className="space-y-6">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Monitor className="h-4 w-4 text-sky-500" /> Contrôle d'Accès
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">Appareils simultanés autorisés</Label>
                  <Input type="number" defaultValue="1" min="1" className="rounded-xl h-12 border-slate-100 font-bold" />
                  <p className="text-[10px] text-slate-400 font-medium">Nombre maximal de périphériques connectés avec le même code.</p>
                </div>
              </div>
            </div>

            <Separator className="bg-slate-50" />

            {/* Maintenance automatique */}
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Trash2 className="h-4 w-4 text-sky-500" /> Maintenance et Sécurité
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <Clock className="h-4 w-4 text-slate-400" /> Auto-suppression des expirés
                    </p>
                    <p className="text-xs text-slate-500 font-medium">Nettoie les tickets de la base de données 24h après leur expiration.</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <Shield className="h-4 w-4 text-slate-400" /> Isolement des Clients
                    </p>
                    <p className="text-xs text-slate-500 font-medium">Empêche les clients de communiquer entre eux sur le même réseau Wi-Fi.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
