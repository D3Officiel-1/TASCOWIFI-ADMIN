'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, ShieldCheck, Delete, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function LockPage() {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const router = useRouter();

  const handleKeyPress = (num: string) => {
    if (pin.length < 4) {
      setPin(prev => prev + num);
      setError(false);
    }
  };

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
    setError(false);
  };

  useEffect(() => {
    if (pin.length === 4) {
      if (pin === '1234') { // Code PIN par défaut pour l'exemple
        setIsUnlocked(true);
        setTimeout(() => {
          router.push('/dashboard');
        }, 800);
      } else {
        setError(true);
        setTimeout(() => setPin(''), 500);
      }
    }
  }, [pin, router]);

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
        className="relative z-10 w-full max-w-md p-8 flex flex-col items-center"
      >
        {/* Header Icon */}
        <motion.div
          animate={isUnlocked ? { scale: [1, 1.2, 0.9], opacity: [1, 1, 0] } : {}}
          className={cn(
            "w-20 h-20 rounded-[32px] flex items-center justify-center mb-8 shadow-2xl transition-colors duration-500",
            isUnlocked ? "bg-emerald-500 text-white" : "bg-sky-500 text-white shadow-sky-500/20"
          )}
        >
          {isUnlocked ? <Unlock className="h-10 w-10" /> : <Lock className="h-10 w-10" />}
        </motion.div>

        <div className="text-center mb-12">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Accès Sécurisé</h1>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-2">Veuillez saisir votre code PIN</p>
        </div>

        {/* PIN Indicators */}
        <div className="flex gap-4 mb-12">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              animate={error ? { x: [0, -10, 10, -10, 10, 0] } : {}}
              className={cn(
                "w-4 h-4 rounded-full border-2 transition-all duration-300",
                pin.length > i 
                  ? (error ? "bg-destructive border-destructive" : "bg-sky-500 border-sky-500 scale-125") 
                  : "border-slate-200"
              )}
            />
          ))}
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-4 w-full max-w-[300px]">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <Button
              key={num}
              variant="ghost"
              onClick={() => handleKeyPress(num)}
              className="h-20 rounded-[24px] text-2xl font-black text-slate-700 hover:bg-sky-50 hover:text-sky-500 hover:scale-105 active:scale-90 transition-all border border-slate-50 shadow-sm"
            >
              {num}
            </Button>
          ))}
          <div /> {/* Empty space */}
          <Button
            variant="ghost"
            onClick={() => handleKeyPress('0')}
            className="h-20 rounded-[24px] text-2xl font-black text-slate-700 hover:bg-sky-50 hover:text-sky-500 hover:scale-105 active:scale-90 transition-all border border-slate-50 shadow-sm"
          >
            0
          </Button>
          <Button
            variant="ghost"
            onClick={handleDelete}
            className="h-20 rounded-[24px] text-slate-400 hover:bg-destructive/5 hover:text-destructive active:scale-90 transition-all border border-transparent"
          >
            <Delete className="h-8 w-8" />
          </Button>
        </div>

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
    </div>
  );
}
