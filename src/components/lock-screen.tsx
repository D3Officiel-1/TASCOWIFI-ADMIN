'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, ShieldCheck, ArrowRight, KeyRound, Fingerprint, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface LockScreenProps {
  onUnlock: () => void;
}

export function LockScreen({ onUnlock }: LockScreenProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleUnlock = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isLoading || isUnlocked) return;

    setIsLoading(true);
    
    // Simulation d'une vérification sécurisée
    setTimeout(() => {
      if (password === 'admin123') {
        setIsUnlocked(true);
        setIsLoading(false);
        setTimeout(() => {
          onUnlock();
        }, 800);
      } else {
        setError(true);
        setIsLoading(false);
        setTimeout(() => setError(false), 2000);
      }
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-white flex flex-col items-center justify-center overflow-hidden">
      {/* Fond Dynamique avec Gradients et Blur */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-sky-100/40 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-sky-50/60 rounded-full blur-[120px]" 
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_white_80%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md px-6 flex flex-col items-center"
      >
        {/* Badge de Sécurité Flottant */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-8 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-100 flex items-center gap-2"
        >
          <div className="h-2 w-2 rounded-full bg-sky-500 animate-pulse" />
          <span className="text-[10px] font-black text-sky-600 uppercase tracking-[0.2em]">Système Sécurisé</span>
        </motion.div>

        {/* Card Principale Glassmorphism */}
        <CardContainer isUnlocked={isUnlocked}>
          {/* Logo / Icon Section */}
          <div className="relative mb-10 flex flex-col items-center">
            <motion.div
              animate={isUnlocked ? { scale: [1, 1.2, 0], opacity: [1, 1, 0] } : {}}
              className={cn(
                "w-24 h-24 rounded-[40px] flex items-center justify-center shadow-2xl transition-all duration-700 relative z-20 overflow-hidden",
                isUnlocked ? "bg-emerald-500 text-white" : "bg-sky-500 text-white shadow-sky-500/30"
              )}
            >
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Cpu className="h-10 w-10 animate-spin text-white/80" />
                  </motion.div>
                ) : isUnlocked ? (
                  <motion.div
                    key="unlocked"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <Unlock className="h-10 w-10" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="locked"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <Lock className="h-10 w-10" />
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Effet de brillance interne */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent" />
            </motion.div>
            
            {/* Anneau de chargement extérieur */}
            {isLoading && (
              <svg className="absolute inset-[-10px] w-32 h-32 rotate-[-90deg]">
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-sky-100"
                />
                <motion.circle
                  cx="64"
                  cy="64"
                  r="58"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="364.4"
                  initial={{ strokeDashoffset: 364.4 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="text-sky-500"
                />
              </svg>
            )}
          </div>

          <div className="text-center mb-10">
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">TASCO<span className="text-sky-500">WIFI</span></h1>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mt-3">Administration Centralisée</p>
          </div>

          {/* Password Form */}
          <form onSubmit={handleUnlock} className="w-full space-y-6">
            <div className="relative group">
              <div className={cn(
                "absolute left-5 top-1/2 -translate-y-1/2 transition-all duration-300 z-10",
                error ? "text-destructive" : "text-slate-300 group-focus-within:text-sky-500 group-focus-within:scale-110"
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
                  "h-16 pl-14 pr-6 rounded-[24px] bg-slate-50/50 border-white/80 border-[1.5px] font-black text-center tracking-[0.4em] transition-all text-lg focus-visible:ring-sky-500/10 focus-visible:bg-white placeholder:tracking-normal placeholder:text-slate-300",
                  error && "border-destructive shake-animation bg-destructive/5"
                )}
              />
              {/* Indicateur visuel d'erreur */}
              <AnimatePresence>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute -right-2 -top-2"
                  >
                    <div className="bg-destructive text-white p-1 rounded-full shadow-lg">
                      <Lock className="h-3 w-3" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Button
              type="submit"
              disabled={isLoading || isUnlocked || !password}
              className={cn(
                "w-full h-16 rounded-[24px] font-black text-white text-lg shadow-xl transition-all active:scale-[0.98] relative overflow-hidden group",
                isUnlocked ? "bg-emerald-500" : "bg-sky-500 shadow-sky-500/30 hover:bg-sky-600"
              )}
            >
              <div className="relative z-10 flex items-center justify-center gap-3">
                {isLoading ? (
                  <div className="flex gap-1.5 items-center">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" />
                  </div>
                ) : isUnlocked ? (
                  "Accès Autorisé"
                ) : (
                  <>
                    Se connecter
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
              
              {/* Effet de balayage au survol */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[30deg]"
                animate={{ left: ['-100%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </Button>
          </form>

          {/* Liens Discrets / Aide */}
          <div className="mt-8 flex items-center justify-between w-full px-2">
            <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-sky-500 transition-colors">Mot de passe oublié ?</button>
            <div className="flex items-center gap-2">
              <Fingerprint className="h-4 w-4 text-slate-300" />
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">ID Tactile Prêt</span>
            </div>
          </div>
        </CardContainer>

        {/* Footer Info */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
            <ShieldCheck className="h-4 w-4 text-sky-500" />
            <span>Tascowifi Core Security v2.5</span>
          </div>
          <div className="flex gap-4">
            <div className="h-1 w-8 bg-sky-100 rounded-full" />
            <div className="h-1 w-8 bg-sky-500 rounded-full" />
            <div className="h-1 w-8 bg-sky-100 rounded-full" />
          </div>
        </motion.div>
      </motion.div>

      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-8px); }
          80% { transform: translateX(8px); }
        }
        .shake-animation {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>
    </div>
  );
}

function CardContainer({ children, isUnlocked }: { children: React.ReactNode, isUnlocked: boolean }) {
  return (
    <motion.div
      animate={isUnlocked ? { scale: 1.05, opacity: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="w-full bg-white/40 backdrop-blur-[30px] rounded-[48px] p-10 border border-white/60 shadow-[0_40px_100px_rgba(186,230,253,0.3)] flex flex-col items-center relative"
    >
      {/* Bordure de lueur interne */}
      <div className="absolute inset-0 rounded-[48px] border-[1.5px] border-white/40 pointer-events-none" />
      {children}
    </motion.div>
  );
}
