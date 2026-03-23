'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Map, 
  Plus, 
  UserCheck, 
  Users, 
  Zap, 
  Activity,
  ArrowUpRight,
  MoreVertical,
  RefreshCw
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
import { collection, deleteDoc, doc } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { CreateZoneForm } from '@/components/create-zone-form';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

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
  const db = useFirestore();
  
  const zonesQuery = useMemoFirebase(() => collection(db, 'zones'), [db]);
  const { data: zones, loading: loadingZones } = useCollection(zonesQuery);

  const vouchersQuery = useMemoFirebase(() => collection(db, 'vouchers'), [db]);
  const { data: allVouchers, loading: loadingVouchers } = useCollection(vouchersQuery);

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

  const getZoneVoucherStats = (zoneId: string) => {
    if (!allVouchers || allVouchers.length === 0) return { count: 0, percentage: 0 };
    const zoneVouchersCount = allVouchers.filter((v: any) => v.zoneId === zoneId).length;
    const percentage = Math.round((zoneVouchersCount / allVouchers.length) * 100);
    return { count: zoneVouchersCount, percentage };
  };

  const isLoading = loadingZones || loadingVouchers;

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
            Surveillance et répartition des vouchers par secteur réseau.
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
          {zones?.map((zone: any) => {
            const { count, percentage } = getZoneVoucherStats(zone.id);
            
            return (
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
                          <DropdownMenuItem className="rounded-xl px-3 py-2.5 font-bold text-slate-700 focus:bg-sky-50 focus:text-sky-500 cursor-pointer">
                            Configurer la zone
                          </DropdownMenuItem>
                          <DropdownMenuItem className="rounded-xl px-3 py-2.5 font-bold text-slate-700 focus:bg-sky-50 focus:text-sky-500 cursor-pointer">
                            Voir les distributeurs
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
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Vouchers Émis</span>
                        </div>
                        <div className="text-2xl font-black text-slate-900">{count}</div>
                      </div>
                      
                      <div className="p-4 rounded-2xl bg-slate-50/50 border border-slate-100/50">
                        <div className="flex items-center gap-2 mb-2">
                          <UserCheck className="h-3.5 w-3.5 text-sky-500" />
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Distributeurs</span>
                        </div>
                        <div className="text-2xl font-black text-slate-900">{zone.distributorsCount || 1}</div>
                      </div>
                    </div>

                    <div className="mt-6 space-y-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-400 uppercase tracking-widest">Part des Vouchers Globaux</span>
                        <span className="font-black text-sky-500">{percentage}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          className="h-full rounded-full bg-sky-500 transition-all duration-1000"
                        />
                      </div>
                      
                      <div className="flex items-center justify-between pt-2 border-t border-dashed border-slate-100">
                        <div className="flex items-center gap-2">
                          <Zap className="h-4 w-4 text-emerald-500" />
                          <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Trafic Estimé : {zone.traffic || '0 Mbps'}</span>
                        </div>
                        <Button variant="ghost" size="sm" className="h-8 rounded-lg text-xs font-black text-sky-500 hover:bg-sky-50 group">
                          Détails <ArrowUpRight className="ml-1 h-3 w-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
          {zones?.length === 0 && (
            <div className="col-span-full text-center py-20 border-2 border-dashed border-slate-100 rounded-[32px]">
              <p className="text-slate-400 font-bold uppercase tracking-widest">Aucune zone configurée.</p>
            </div>
          )}
        </div>
      )}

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
                <p className="text-slate-400 text-sm font-medium">Répartition équilibrée des vouchers sur l'ensemble des zones.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-center px-6 border-r border-white/10">
                <p className="text-[10px] font-black text-sky-400 uppercase tracking-[0.2em] mb-1">Total Vouchers</p>
                <p className="text-3xl font-black">{allVouchers?.length || 0}</p>
              </div>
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