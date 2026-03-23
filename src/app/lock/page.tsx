'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Unlock, ShieldCheck, ArrowRight, KeyRound } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function LockPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleUnlock = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isLoading || isUnlocked) return;

    setIsLoading(true);
    
    // Simulation d'une vérification sécurisée
    setTimeout(() => {
      if (password === 'admin123') { // Nouveau mot de passe par défaut
        setIsUnlocked(true);
        setIsLoading(false);
        setTimeout(() => {
          router.push('/dashboard');
        }, 800);
      } else {
        setError(true);
        setIsLoading(false);
        setTimeout(() => setError(false), 2000);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sky-100/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-sky-50/50 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-sm p-8 flex flex-col items-center"
      >
        {/* Header Icon */}
        <motion.div
          animate={isUnlocked ? { scale: [1, 1.2, 0.9], opacity: [1, 1, 0] } : {}}
          className={cn(
            "w-20 h-20 rounded-[32px] flex items-center justify-center mb-8 shadow-2xl transition-all duration-500",
            isUnlocked ? "bg-emerald-500 text-white" : "bg-sky-500 text-white shadow-sky-500/20"
          )}
        >
          {isUnlocked ? <Unlock className="h-10 w-10" /> : <Lock className="h-10 w-10" />}
        </motion.div>

        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Accès Sécurisé</h1>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-2">Console d'administration</p>
        </div>

        {/* Password Form */}
        <form onSubmit={handleUnlock} className="w-full space-y-4">
          <div className="relative group">
            <div className={cn(
              "absolute left-4 top-1/2 -translate-y-1/2 transition-colors",
              error ? "text-destructive" : "text-slate-400 group-focus-within:text-sky-500"
            )}>
              <KeyRound className="h-5 w-5" />
            </div>
            <Input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading || isUnlocked}
              className={cn(
                "h-14 pl-12 rounded-2xl bg-white border-slate-100 font-bold transition-all text-center tracking-widest focus-visible:ring-sky-500/20",
                error && "border-destructive shake-animation bg-destructive/5"
              )}
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading || isUnlocked || !password}
            className={cn(
              "w-full h-14 rounded-2xl font-black text-white shadow-lg transition-all active:scale-95",
              isUnlocked ? "bg-emerald-500" : "bg-sky-500 shadow-sky-500/20 hover:bg-sky-600"
            )}
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
              />
            ) : isUnlocked ? (
              "Accès Autorisé"
            ) : (
              <>
                Déverrouiller
                <ArrowRight className="ml-2 h-5 w-5" />
              </>
            )}
          </Button>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-xs font-black text-destructive uppercase tracking-widest mt-2"
            >
              Mot de passe incorrect
            </motion.p>
          )}
        </form>

        {/* Footer Info */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]"
        >
          <ShieldCheck className="h-4 w-4" />
          Tascowifi Core Security Active
        </motion.div>
      </motion.div>

      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .shake-animation {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}</style>
    </div>
  );
}
