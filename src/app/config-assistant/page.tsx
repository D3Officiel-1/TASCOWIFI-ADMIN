'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Ticket, 
  Shield, 
  Database, 
  Globe,
  Save,
  RefreshCw,
  Cpu,
  Type,
  Zap,
  Monitor,
  Clock,
  Trash2,
  Download,
  Upload,
  History,
  ShieldAlert,
  Server,
  Cloud,
  Terminal,
  Activity,
  Wrench
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';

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
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 2000);
  };

  const handleUpdateCheck = () => {
    setIsUpdating(true);
    setTimeout(() => setIsUpdating(false), 3000);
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
            Configuration <span className="text-sky-500">Système</span>
          </h1>
          <p className="text-sm md:text-base text-slate-500 font-medium mt-1">
            Gérez les paramètres globaux de votre infrastructure TASCOWIFI.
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
          Enregistrer les modifications
        </Button>
      </motion.div>

      <Tabs defaultValue="vouchers" className="w-full">
        <motion.div variants={itemVariants}>
          <TabsList className="bg-white p-1 rounded-2xl border border-slate-100 shadow-sm h-14 mb-8">
            <TabsTrigger value="vouchers" className="rounded-xl font-bold px-6 data-[state=active]:bg-sky-50 data-[state=active]:text-sky-500">
              <Ticket className="h-4 w-4 mr-2" /> Vouchers
            </TabsTrigger>
            <TabsTrigger value="system" className="rounded-xl font-bold px-6 data-[state=active]:bg-sky-50 data-[state=active]:text-sky-500">
              <Cpu className="h-4 w-4 mr-2" /> Système
            </TabsTrigger>
          </TabsList>
        </motion.div>

        <TabsContent value="vouchers" className="space-y-6">
          <motion.div variants={itemVariants}>
            <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
              <CardHeader className="p-8 border-b border-slate-50">
                <CardTitle className="text-xl font-black flex items-center gap-2">
                  <Ticket className="h-5 w-5 text-sky-500" />
                  Configuration des Vouchers
                </CardTitle>
                <CardDescription>Définissez les règles de génération et les limites réseau par défaut.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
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
        </TabsContent>

        <TabsContent value="system" className="space-y-6">
          {/* État du Système */}
          <motion.div variants={itemVariants}>
            <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
              <CardHeader className="p-8 border-b border-slate-50">
                <CardTitle className="text-xl font-black flex items-center gap-2">
                  <Activity className="h-5 w-5 text-sky-500" />
                  Moniteur Système
                </CardTitle>
                <CardDescription>Performance et ressources du contrôleur TASCOWIFI.</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 rounded-[24px] bg-slate-50 border border-slate-100 space-y-3">
                    <Database className="h-6 w-6 text-sky-500" />
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Base de Données</p>
                      <p className="text-xl font-black text-slate-900">2.4 GB / 10 GB</p>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-sky-500 w-[24%]" />
                    </div>
                  </div>

                  <div className="p-6 rounded-[24px] bg-slate-50 border border-slate-100 space-y-3">
                    <Globe className="h-6 w-6 text-emerald-500" />
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Temps de Réponse</p>
                      <p className="text-xl font-black text-slate-900">8.4 ms</p>
                    </div>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-100">Optimal</Badge>
                  </div>

                  <div className="p-6 rounded-[24px] bg-slate-50 border border-slate-100 space-y-3">
                    <Cpu className="h-6 w-6 text-amber-500" />
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">CPU Load</p>
                      <p className="text-xl font-black text-slate-900">12% / 100%</p>
                    </div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Température 42°C</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Fonctions Avancées Admin */}
          <motion.div variants={itemVariants}>
            <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
              <CardHeader className="p-8 border-b border-slate-50">
                <CardTitle className="text-xl font-black flex items-center gap-2">
                  <Wrench className="h-5 w-5 text-sky-500" />
                  Fonctions Administratives
                </CardTitle>
                <CardDescription>Outils de maintenance et de gestion réseau avancée.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-10">
                
                {/* Sauvegarde & Restauration */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                      <Server className="h-4 w-4 text-sky-500" /> Maintenance des Données
                    </h3>
                    <Badge className="bg-sky-50 text-sky-500 border-sky-100">Dernière sauvegarde : Aujourd'hui, 04:00</Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button variant="outline" className="h-16 rounded-2xl border-slate-100 font-bold hover:bg-sky-50 hover:text-sky-500 transition-all">
                      <Download className="mr-2 h-5 w-5" /> Télécharger la sauvegarde (.tar.gz)
                    </Button>
                    <Button variant="outline" className="h-16 rounded-2xl border-slate-100 font-bold hover:bg-sky-50 hover:text-sky-500 transition-all">
                      <Upload className="mr-2 h-5 w-5" /> Restaurer un point de contrôle
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <Cloud className="h-4 w-4 text-slate-400" /> Sauvegarde Cloud Automatique
                      </p>
                      <p className="text-xs text-slate-500 font-medium">Synchronisation sécurisée de la configuration sur le serveur central.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>

                <Separator className="bg-slate-50" />

                {/* Configuration Réseau Avancée */}
                <div className="space-y-6">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-sky-500" /> Paramètres Réseau Avancés
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">DNS Primaire Personnalisé</Label>
                      <Input defaultValue="1.1.1.1" className="rounded-xl h-12 border-slate-100 font-bold" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">Niveau de Log Système</Label>
                      <Select defaultValue="info">
                        <SelectTrigger className="h-12 rounded-xl border-slate-100 font-bold">
                          <SelectValue placeholder="Choisir le niveau" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          <SelectItem value="debug" className="font-bold">DEBUG (Détaillé)</SelectItem>
                          <SelectItem value="info" className="font-bold">INFO (Standard)</SelectItem>
                          <SelectItem value="warn" className="font-bold">AVERTISSEMENT</SelectItem>
                          <SelectItem value="error" className="font-bold">ERREUR UNIQUEMENT</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <History className="h-4 w-4 text-slate-400" /> Activer l'historique de trafic
                      </p>
                      <p className="text-xs text-slate-500 font-medium">Conserve les métadonnées de connexion pour analyse (7 jours).</p>
                    </div>
                    <Switch />
                  </div>
                </div>

                <Separator className="bg-slate-50" />

                {/* Centre de Mise à Jour */}
                <div className="space-y-6">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                    <Zap className="h-4 w-4 text-sky-500" /> Centre de Mise à Jour
                  </h3>
                  
                  <div className="p-6 rounded-[24px] bg-slate-900 text-white relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-[40px] -mr-16 -mt-16" />
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
                      <div>
                        <p className="text-[10px] font-black text-sky-400 uppercase tracking-[0.2em] mb-1">Version Actuelle</p>
                        <p className="text-2xl font-black">v4.2.1-Stable</p>
                        <p className="text-xs text-slate-400 mt-2">Dernière vérification : il y a 2 heures</p>
                      </div>
                      <Button 
                        onClick={handleUpdateCheck}
                        disabled={isUpdating}
                        className="rounded-xl h-12 px-6 bg-white text-slate-900 font-black hover:bg-sky-50 transition-all active:scale-95"
                      >
                        {isUpdating ? (
                          <>
                            <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> Vérification...
                          </>
                        ) : (
                          "Vérifier les mises à jour"
                        )}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Actions Critiques */}
                <div className="pt-4 flex flex-col md:flex-row gap-4 justify-between items-center">
                   <div className="flex items-center gap-3 text-amber-500 bg-amber-50 px-4 py-2 rounded-xl border border-amber-100">
                     <ShieldAlert className="h-5 w-5" />
                     <span className="text-xs font-black uppercase tracking-widest">Zone Haute Sécurité</span>
                   </div>
                   <div className="flex gap-3">
                     <Button variant="ghost" className="rounded-xl font-bold text-slate-500 hover:text-slate-900">
                       Redémarrer le contrôleur
                     </Button>
                     <Button variant="destructive" className="rounded-xl h-11 font-bold shadow-lg shadow-destructive/10">
                        Réinitialisation d'usine
                     </Button>
                   </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
