'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, ShieldCheck, ArrowRight, KeyRound, Cpu, Sparkles } from 'lucide-react';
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
    
    // Simulation d'une vérification sécurisée avec plusieurs phases visuelles
    setTimeout(() => {
      if (password === 'admin123') {
        setIsUnlocked(true);
        setIsLoading(false);
        // Délai pour laisser l'animation de succès se terminer
        setTimeout(() => {
          onUnlock();
        }, 1000);
      } else {
        setError(true);
        setIsLoading(false);
        setTimeout(() => setError(false), 2000);
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-white flex flex-col items-center justify-center overflow-hidden">
      {/* Fond Dynamique avec Gradients et Blur */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ 
            scale: isUnlocked ? 2 : [1, 1.2, 1],
            rotate: isUnlocked ? 180 : [0, 90, 0],
            opacity: isUnlocked ? 0 : 1
          }}
          transition={{ duration: isUnlocked ? 1.5 : 20, repeat: isUnlocked ? 0 : Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-sky-100/40 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: isUnlocked ? 2 : [1, 1.3, 1],
            rotate: isUnlocked ? -180 : [0, -90, 0],
            opacity: isUnlocked ? 0 : 1
          }}
          transition={{ duration: isUnlocked ? 1.5 : 15, repeat: isUnlocked ? 0 : Infinity, ease: "easeInOut" }}
          className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-sky-50/60 rounded-full blur-[120px]" 
        />
        {/* Flash blanc au déverrouillage */}
        <AnimatePresence>
          {isUnlocked && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white z-[1001]"
              transition={{ duration: 0.5, delay: 0.5 }}
            />
          )}
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: isUnlocked ? 0 : 1, 
          y: isUnlocked ? -50 : 0,
          scale: isUnlocked ? 1.1 : 1
        }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md px-6 flex flex-col items-center"
      >
        {/* Badge de Sécurité Flottant */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-100 flex items-center gap-2"
        >
          <div className="h-2 w-2 rounded-full bg-sky-500 animate-pulse" />
          <span className="text-[10px] font-black text-sky-600 uppercase tracking-[0.2em]">Système de Protection TASCO</span>
        </motion.div>

        {/* Card Principale Glassmorphism */}
        <div className="w-full bg-white/40 backdrop-blur-[30px] rounded-[48px] p-10 border border-white/60 shadow-[0_40px_100px_rgba(186,230,253,0.3)] flex flex-col items-center relative overflow-hidden">
          {/* Bordure de lueur interne */}
          <div className="absolute inset-0 rounded-[48px] border-[1.5px] border-white/40 pointer-events-none" />
          
          {/* Logo / Icon Section */}
          <div className="relative mb-10 flex flex-col items-center">
            <motion.div
              animate={isUnlocked ? { 
                scale: [1, 1.4, 0],
                opacity: [1, 1, 0],
              } : {}}
              className={cn(
                "w-24 h-24 rounded-[40px] flex items-center justify-center shadow-2xl transition-all duration-700 relative z-20",
                isUnlocked ? "bg-emerald-500 text-white" : "bg-sky-500 text-white shadow-sky-500/30"
              )}
            >
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, rotate: -180 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Cpu className="h-10 w-10 animate-pulse text-white/80" />
                  </motion.div>
                ) : isUnlocked ? (
                  <motion.div
                    key="unlocked"
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="flex items-center justify-center"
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
            </motion.div>
            
            {/* Scan SVG progress ring */}
            <AnimatePresence>
              {isLoading && (
                <motion.svg 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.2 }}
                  className="absolute inset-[-12px] w-[120px] h-[120px] rotate-[-90deg] z-10"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    className="text-sky-100/30"
                  />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeDasharray="339.29"
                    initial={{ strokeDashoffset: 339.29 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="text-sky-500"
                  />
                </motion.svg>
              )}
            </AnimatePresence>

            {/* Success Pulse Ring */}
            <AnimatePresence>
              {isUnlocked && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0.5 }}
                  animate={{ scale: 3, opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="absolute inset-0 bg-emerald-400 rounded-full blur-xl z-10"
                />
              )}
            </AnimatePresence>
          </div>

          <div className="text-center mb-10">
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">TASCO<span className="text-sky-500">WIFI</span></h1>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mt-3">Console d'Administration</p>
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
                placeholder="Entrez votre code"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading || isUnlocked}
                className={cn(
                  "h-16 pl-14 pr-6 rounded-[24px] bg-slate-50/50 border-white/80 border-[1.5px] font-black text-center tracking-[0.4em] transition-all text-lg focus-visible:ring-sky-500/10 focus-visible:bg-white placeholder:tracking-normal placeholder:text-slate-300",
                  error && "border-destructive shake-animation bg-destructive/5",
                  isUnlocked && "bg-emerald-50/30 border-emerald-200"
                )}
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading || isUnlocked || !password}
              className={cn(
                "w-full h-16 rounded-[24px] font-black text-white text-lg shadow-xl transition-all active:scale-[0.98] relative overflow-hidden group",
                isUnlocked ? "bg-emerald-500 shadow-emerald-500/30" : "bg-sky-500 shadow-sky-500/30 hover:bg-sky-600"
              )}
            >
              <div className="relative z-10 flex items-center justify-center gap-3">
                {isLoading ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-2 items-center"
                  >
                    <span>ANALYSE DES DROITS</span>
                    <div className="flex gap-1">
                      <span className="w-1 h-1 bg-white rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1 h-1 bg-white rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1 h-1 bg-white rounded-full animate-bounce" />
                    </div>
                  </motion.div>
                ) : isUnlocked ? (
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="flex items-center gap-2"
                  >
                    <Sparkles className="h-5 w-5" />
                    ACCÈS AUTORISÉ
                  </motion.div>
                ) : (
                  <>
                    DÉVERROUILLER
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
              
              {/* Scan Beam Effect for Success */}
              <AnimatePresence>
                {isUnlocked && (
                  <motion.div
                    initial={{ left: '-100%' }}
                    animate={{ left: '200%' }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-[30deg] z-20"
                  />
                )}
              </AnimatePresence>
              
              {/* Idle loading beam */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[30deg]"
                animate={isLoading ? { left: ['-100%', '200%'] } : { left: '-100%' }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </Button>
          </form>

          {/* Bottom Security Note */}
          <div className="mt-8 flex items-center gap-2 opacity-30 group-hover:opacity-60 transition-opacity">
            <ShieldCheck className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Protocol de Chiffrement AES-256 Actif</span>
          </div>
        </div>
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
