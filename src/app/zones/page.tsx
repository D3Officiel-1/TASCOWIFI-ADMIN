'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Map, 
  Plus, 
  Minus,
  UserCheck, 
  Users, 
  Zap, 
  Activity,
  ArrowUpRight,
  MoreVertical,
  RefreshCw,
  Copy,
  Check,
  Shield,
  Info,
  Signal
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { 
  Dialog, 
  DialogContent, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { CreateZoneForm } from '@/components/create-zone-form';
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

export default function ZonesPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [detailZoneId, setDetailZoneId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState(false);
  const db = useFirestore();
  const { toast } = useToast();
  
  const zonesQuery = useMemoFirebase(() => collection(db, 'zones'), [db]);
  const { data: zones, loading: loadingZones } = useCollection(zonesQuery);

  const detailZone = zones?.find(z => z.id === detailZoneId);

  const handleDeleteZone = (zoneId: string) => {
    const zoneRef = doc(db, 'zones', zoneId);
    deleteDoc(zoneRef).catch(async (error) => {
      const permissionError = new FirestorePermissionError({
        path: zoneRef.path,
        operation: 'delete',
      });
      errorEmitter.emit('permission-error', permissionError);
    });
  };

  const handleUpdateDistributors = (zoneId: string, currentCount: number, delta: number) => {
    const newCount = Math.max(0, currentCount + delta);
    const zoneRef = doc(db, 'zones', zoneId);
    
    updateDoc(zoneRef, { distributorsCount: newCount })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: zoneRef.path,
          operation: 'update',
          requestResourceData: { distributorsCount: newCount },
        });
        errorEmitter.emit('permission-error', permissionError);
      });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(true);
    toast({
      title: "Clé API copiée",
      description: "La clé a été enregistrée dans le presse-papier.",
    });
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const isLoading = loadingZones;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto space-y-8"
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">
            Gestion des <span className="text-sky-500">Zones</span>
          </h1>
          <p className="text-sm md:text-base text-slate-500 font-medium mt-1">
            Surveillance et configuration des secteurs réseau actifs.
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-2xl h-12 px-6 shadow-lg shadow-sky-500/20 bg-sky-500 hover:bg-sky-600 font-bold text-white transition-all active:scale-95">
              <Plus className="mr-2 h-5 w-5" /> Ajouter une Zone
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] p-0 bg-transparent border-none shadow-none">
            <CreateZoneForm onSuccess={() => setIsDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </motion.div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <RefreshCw className="h-10 w-10 text-sky-500 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {zones?.map((zone: any) => (
            <motion.div key={zone.id} variants={itemVariants}>
              <Card className="border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white rounded-[32px] overflow-hidden group hover:shadow-[0_20px_50px_rgba(14,165,233,0.1)] transition-all duration-500">
                <CardHeader className="p-8 pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "p-3 rounded-2xl transition-colors bg-sky-50 text-sky-500"
                      )}>
                        <Map className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-xl font-black text-slate-900">{zone.name}</CardTitle>
                          <Badge className="rounded-full px-2 py-0 text-[8px] font-black uppercase tracking-wider shadow-none border bg-emerald-50 text-emerald-600 border-emerald-100">
                            OPÉRATIONNEL
                          </Badge>
                        </div>
                        <CardDescription className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
                          Clé API : {zone.apiKey ? `${zone.apiKey.substring(0, 8)}...` : 'Non définie'}
                        </CardDescription>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-xl hover:bg-slate-50">
                          <MoreVertical className="h-5 w-5 text-slate-400" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="rounded-2xl w-48 p-2 border-slate-100 shadow-xl bg-white/95 backdrop-blur-md">
                        <DropdownMenuItem 
                          onClick={() => setDetailZoneId(zone.id)}
                          className="rounded-xl px-3 py-2.5 font-bold text-slate-700 focus:bg-sky-50 focus:text-sky-500 cursor-pointer"
                        >
                          <Info className="h-4 w-4 mr-2" /> Voir Détails
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleDeleteZone(zone.id)}
                          className="rounded-xl px-3 py-2.5 font-bold text-destructive focus:bg-destructive/5 focus:text-destructive cursor-pointer"
                        >
                          Supprimer la zone
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                
                <CardContent className="p-8 pt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-50/50 border border-slate-100/50">
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="h-3.5 w-3.5 text-sky-500" />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Clients Actifs</span>
                      </div>
                      <div className="text-2xl font-black text-slate-900">{zone.clients || 0}</div>
                    </div>
                    
                    <div className="p-4 rounded-2xl bg-slate-50/50 border border-slate-100/50">
                      <div className="flex items-center gap-2 mb-2">
                        <UserCheck className="h-3.5 w-3.5 text-sky-500" />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Distributeurs</span>
                      </div>
                      <div className="text-2xl font-black text-slate-900">{zone.distributorsCount || 1}</div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4 pt-4 border-t border-dashed border-slate-100">
                    <div className="flex items-center justify-end">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 rounded-lg text-xs font-black text-sky-500 hover:bg-sky-50 group"
                        onClick={() => setDetailZoneId(zone.id)}
                      >
                        Détails <ArrowUpRight className="ml-1 h-3 w-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          {zones?.length === 0 && (
            <div className="col-span-full text-center py-20 border-2 border-dashed border-slate-100 rounded-[32px]">
              <p className="text-slate-400 font-bold uppercase tracking-widest">Aucune zone configurée.</p>
            </div>
          )}
        </div>
      )}

      {/* Modal de Détails de la Zone */}
      <Dialog open={!!detailZoneId} onOpenChange={(open) => !open && setDetailZoneId(null)}>
        <DialogContent className="sm:max-w-[500px] p-0 bg-transparent border-none shadow-none">
          {detailZone && (
            <Card className="border-none shadow-2xl bg-white rounded-[40px] overflow-hidden border border-white/40">
              <CardHeader className="p-8 bg-slate-900 text-white relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-[40px] -mr-16 -mt-16" />
                <CardTitle className="text-2xl font-black flex items-center gap-3 relative z-10">
                  <Map className="h-6 w-6 text-sky-400" />
                  {detailZone.name}
                </CardTitle>
                <CardDescription className="text-slate-400 font-bold uppercase tracking-widest text-[10px] relative z-10">
                  Configuration Complète de la Zone
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                <div className="space-y-4">
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                    <Shield className="h-4 w-4 text-sky-500" /> Clé d'Authentification
                  </h3>
                  <div className="flex items-center gap-2 p-4 bg-slate-50 rounded-2xl border border-slate-100 group relative">
                    <code className="text-[10px] md:text-xs font-mono font-black text-sky-600 break-all flex-1">
                      {detailZone.apiKey}
                    </code>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => copyToClipboard(detailZone.apiKey)}
                      className="h-10 w-10 shrink-0 rounded-xl hover:bg-white hover:shadow-sm text-slate-400 hover:text-sky-500"
                    >
                      {copiedKey ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                  <p className="text-[9px] font-bold text-slate-400 px-1 italic">
                    Utilisez cette clé pour configurer vos routeurs et antennes dans ce secteur.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                      <Users className="h-4 w-4 text-sky-500" /> Usage Actuel
                    </h3>
                    <div className="p-5 bg-slate-50 rounded-[28px] space-y-4">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Clients Connectés</span>
                        <span className="text-xl font-black text-slate-900">{detailZone.clients || 0}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Charge Secteur</span>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-sm font-black text-sky-500">{detailZone.load || '0%'}</span>
                          <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-sky-500" 
                              style={{ width: detailZone.load || '0%' }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                      <Signal className="h-4 w-4 text-sky-500" /> Réseau
                    </h3>
                    <div className="p-5 bg-slate-50 rounded-[28px] space-y-4">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Distributeurs Agréés</span>
                        <div className="flex items-center gap-4 mt-1">
                          <Button 
                            variant="outline" 
                            size="icon" 
                            className="h-8 w-8 rounded-lg"
                            onClick={() => handleUpdateDistributors(detailZone.id, detailZone.distributorsCount || 0, -1)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="text-xl font-black text-slate-900">{detailZone.distributorsCount || 1}</span>
                          <Button 
                            variant="outline" 
                            size="icon" 
                            className="h-8 w-8 rounded-lg"
                            onClick={() => handleUpdateDistributors(detailZone.id, detailZone.distributorsCount || 0, 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Button 
                    variant="outline" 
                    className="w-full rounded-2xl h-12 font-bold border-slate-100 text-slate-400 hover:bg-slate-50"
                    onClick={() => setDetailZoneId(null)}
                  >
                    Fermer les détails
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </DialogContent>
      </Dialog>

      <motion.div variants={itemVariants} className="pt-4">
        <Card className="border-none bg-slate-900 text-white rounded-[32px] p-8 shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-[80px] -mr-32 -mt-32" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="h-16 w-16 rounded-2xl bg-white/10 flex items-center justify-center">
                <Activity className="h-8 w-8 text-sky-400" />
              </div>
              <div>
                <h3 className="text-xl font-black">État Global de l'Infrastructure</h3>
                <p className="text-slate-400 text-sm font-medium">Surveillance centralisée des accès réseau TASCOWIFI.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-center px-6">
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-1">Zones Actives</p>
                <p className="text-3xl font-black">{zones?.length || 0}</p>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
