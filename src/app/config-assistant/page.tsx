'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Ticket, 
  User, 
  Shield, 
  Database, 
  Bell, 
  Globe,
  Save,
  RefreshCw,
  Lock,
  Cpu,
  Type,
  Zap,
  Monitor,
  Clock,
  Trash2,
  CalendarDays,
  MessageSquare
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
import { Textarea } from '@/components/ui/textarea';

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

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 2000);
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
            <TabsTrigger value="profile" className="rounded-xl font-bold px-6 data-[state=active]:bg-sky-50 data-[state=active]:text-sky-500">
              <User className="h-4 w-4 mr-2" /> Profil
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
                      <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">Priorité de Bande Passante</Label>
                      <Select defaultValue="medium">
                        <SelectTrigger className="rounded-xl h-12 border-slate-100 font-bold">
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl bg-white border-slate-100">
                          <SelectItem value="low" className="font-bold">Basse (Économique)</SelectItem>
                          <SelectItem value="medium" className="font-bold">Moyenne (Standard)</SelectItem>
                          <SelectItem value="high" className="font-bold text-sky-500">Haute (Premium)</SelectItem>
                        </SelectContent>
                      </Select>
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
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">Délai d'inactivité (Idle Timeout)</Label>
                      <div className="flex gap-2">
                        <Input type="number" defaultValue="30" className="rounded-xl h-12 border-slate-100 font-bold" />
                        <div className="h-12 flex items-center px-4 bg-slate-50 rounded-xl font-bold text-slate-400">Min</div>
                      </div>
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

        <TabsContent value="profile" className="space-y-6">
          <motion.div variants={itemVariants}>
            <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
              <CardHeader className="p-8 border-b border-slate-50">
                <CardTitle className="text-xl font-black flex items-center gap-2">
                  <User className="h-5 w-5 text-sky-500" />
                  Profil Administrateur
                </CardTitle>
                <CardDescription>Gérez vos informations personnelles et d'accès.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="flex items-center gap-6 mb-4">
                  <div className="h-20 w-20 rounded-3xl bg-sky-500 flex items-center justify-center text-white text-2xl font-black shadow-lg">
                    AD
                  </div>
                  <div className="space-y-1">
                    <p className="font-black text-lg">Administrateur Principal</p>
                    <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 uppercase text-[9px] font-black tracking-widest">Compte vérifié</Badge>
                  </div>
                  <Button variant="outline" className="ml-auto rounded-xl font-bold border-slate-100 hover:bg-slate-50">Changer la photo</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">Nom complet</Label>
                    <Input defaultValue="Administrateur TASCO" className="rounded-xl h-12 border-slate-100 font-bold" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-slate-400">Adresse Email</Label>
                    <Input defaultValue="admin@tascowifi.com" className="rounded-xl h-12 border-slate-100 font-bold" />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <Button variant="outline" className="rounded-xl h-11 border-slate-100 font-bold hover:bg-slate-50">
                    <Lock className="h-4 w-4 mr-2" /> Modifier le mot de passe
                  </Button>
                  <Button variant="outline" className="rounded-xl h-11 border-slate-100 font-bold hover:bg-slate-50">
                    <Bell className="h-4 w-4 mr-2" /> Notifications
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="system" className="space-y-6">
          <motion.div variants={itemVariants}>
            <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
              <CardHeader className="p-8 border-b border-slate-50">
                <CardTitle className="text-xl font-black flex items-center gap-2">
                  <Shield className="h-5 w-5 text-sky-500" />
                  État du Système
                </CardTitle>
                <CardDescription>Informations techniques sur votre contrôleur réseau.</CardDescription>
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
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Serveur DNS</p>
                      <p className="text-xl font-black text-slate-900">Opérationnel</p>
                    </div>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-100">Latence 12ms</Badge>
                  </div>

                  <div className="p-6 rounded-[24px] bg-slate-50 border border-slate-100 space-y-3">
                    <Cpu className="h-6 w-6 text-amber-500" />
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Version Noyau</p>
                      <p className="text-xl font-black text-slate-900">v4.2.1 Stable</p>
                    </div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Dernière MAJ: 12/05/2024</p>
                  </div>
                </div>

                <div className="mt-8 flex justify-end">
                  <Button variant="destructive" className="rounded-xl h-11 font-bold shadow-lg shadow-destructive/10">
                    Réinitialiser les paramètres d'usine
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
