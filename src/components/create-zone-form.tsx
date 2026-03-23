'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Plus, Zap, Sparkles, ArrowRight, TextQuote } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useToast } from '@/hooks/use-toast';

interface CreateZoneFormProps {
  onSuccess?: () => void;
}

export function CreateZoneForm({ onSuccess }: CreateZoneFormProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const db = useFirestore();
  const { toast } = useToast();

  const handleCreate = async () => {
    if (!name) return;
    
    setIsSaving(true);
    
    // Génération d'un ID basé sur le nom (slug simple)
    const zoneId = name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const zoneRef = doc(db, 'zones', zoneId);
    
    const zoneData = {
      id: zoneId,
      name: name,
      description: description,
      status: 'online', // Statut initial par défaut
      clients: 0,
      aps: 1,
      load: '0%',
      traffic: '0 Mbps',
      createdAt: serverTimestamp(),
    };

    setDoc(zoneRef, zoneData)
      .then(() => {
        toast({
          title: "Zone ajoutée !",
          description: `La zone "${name}" a été configurée avec succès.`,
        });
        if (onSuccess) onSuccess();
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: zoneRef.path,
          operation: 'create',
          requestResourceData: zoneData,
        });
        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => {
        setIsSaving(false);
      });
  };

  return (
    <Card className="border-none shadow-none bg-white/40 backdrop-blur-[40px] rounded-[48px] overflow-hidden relative group">
      <CardHeader className="p-10 pb-6 relative z-10">
        <div className="flex items-center gap-6">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="p-4 bg-gradient-to-br from-sky-500 to-sky-600 rounded-[24px] shadow-lg shadow-sky-500/30"
          >
            <Map className="h-7 w-7 text-white" />
          </motion.div>
          <div>
            <CardTitle className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Nouvelle Zone</CardTitle>
            <CardDescription className="font-black text-[10px] uppercase tracking-[0.3em] text-sky-500/80">Extension de l'infrastructure</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-10 pt-4 space-y-8 relative z-10">
        <div className="space-y-3">
          <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2 ml-1">
            Nom de la Zone
          </Label>
          <Input 
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Riviera Palmeraie, Hall B..." 
            className="h-16 rounded-[22px] bg-white/50 border-white/80 backdrop-blur-md font-bold text-slate-700 focus:ring-sky-500/20 shadow-sm border-[1.5px]"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2 ml-1">
            <TextQuote className="h-3 w-3" /> Description
          </Label>
          <Textarea 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Précisez l'emplacement ou l'usage de ce secteur..." 
            className="min-h-[120px] rounded-[22px] bg-white/50 border-white/80 backdrop-blur-md font-bold text-slate-700 focus:ring-sky-500/20 shadow-sm border-[1.5px] p-5"
          />
        </div>

        <div className="pt-6">
          <Button 
            onClick={handleCreate}
            disabled={isSaving || !name}
            className="w-full h-20 rounded-[32px] text-xl font-black shadow-[0_20px_50px_rgba(14,165,233,0.4)] bg-sky-500/90 backdrop-blur-xl hover:bg-sky-600 border border-white/40 transition-all active:scale-[0.97] group relative overflow-hidden disabled:opacity-50"
          >
            <AnimatePresence mode="wait">
              {isSaving ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-4"
                >
                  <Zap className="h-7 w-7 animate-pulse text-white" />
                  <span>CRÉATION...</span>
                </motion.div>
              ) : (
                <motion.div 
                  key="idle"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-4"
                >
                  <Sparkles className="h-7 w-7 group-hover:rotate-[30deg] transition-transform duration-500 text-white" />
                  <span>AJOUTER LA ZONE</span>
                  <ArrowRight className="h-6 w-6 ml-2 group-hover:translate-x-2 transition-transform duration-500" />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
