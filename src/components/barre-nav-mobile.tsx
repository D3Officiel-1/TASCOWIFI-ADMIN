'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Ticket, 
  ShieldCheck, 
  Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Lottie from 'lottie-react';

// Animation de micro-pulsation pour l'onglet actif (Cercle de lumière)
const activeTabPulse = {
  v: "5.5.7",
  fr: 60,
  ip: 0,
  op: 60,
  w: 100,
  h: 100,
  nm: "TabPulse",
  ddd: 0,
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Pulse",
      ks: {
        o: { a: 1, k: [{ t: 0, s: [100] }, { t: 40, s: [0] }, { t: 60, s: [0] }] },
        s: { a: 1, k: [{ t: 0, s: [0, 0] }, { t: 45, s: [250, 250] }] }
      },
      shapes: [
        {
          ty: "gr",
          it: [
            { ty: "el", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [50, 50] } },
            { ty: "fl", c: { a: 0, k: [1, 1, 1, 1] } }
          ]
        }
      ]
    }
  ]
};

const navItems = [
  {
    label: 'Accueil',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Vouchers',
    href: '/vouchers',
    icon: Ticket,
  },
  {
    label: 'Sécurité',
    href: '/policies',
    icon: ShieldCheck,
  },
  {
    label: 'Réglages',
    href: '/config-assistant',
    icon: Settings,
  },
];

export function BarreNavMobile() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 md:hidden">
      <motion.nav 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 100 }}
        className="relative flex items-center justify-around w-full max-w-sm h-22 bg-sky-500 shadow-[0_20px_50px_rgba(14,165,233,0.4)] rounded-[40px] px-2 py-3 border border-white/20 overflow-hidden"
      >
        {/* Reflet de brillance supérieur (Effet Verre Saphir) */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        
        {/* Fond avec gradient léger interne */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400/20 to-transparent pointer-events-none" />

        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link 
              key={item.href} 
              href={item.href}
              className="relative flex flex-col items-center justify-center flex-1 h-full"
            >
              {/* Conteneur de l'icône */}
              <div className={cn(
                "relative z-10 flex flex-col items-center justify-center transition-all duration-500 ease-out",
                isActive ? "text-white -translate-y-1 scale-110" : "text-sky-100/50 hover:text-white/80"
              )}>
                {/* Lottie Pulse Effect */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1.2, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center -z-10"
                    >
                      <Lottie 
                        animationData={activeTabPulse} 
                        className="w-20 h-20 opacity-30" 
                        loop={true}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <Icon className={cn(
                  "h-6 w-6 transition-all duration-500",
                  isActive ? "drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]" : ""
                )} />
                
                <motion.span 
                  initial={false}
                  animate={{ 
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 4 : 8,
                    scale: isActive ? 1 : 0.8
                  }}
                  className="text-[8px] font-black uppercase tracking-[0.2em] mt-1 whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              </div>

              {/* Indicateur Pillule Morphique */}
              {isActive && (
                <motion.div 
                  layoutId="active-nav-glow"
                  className="absolute inset-x-1 inset-y-1 bg-white/10 backdrop-blur-sm rounded-[30px] -z-0 border border-white/10"
                  transition={{ 
                    type: 'spring', 
                    bounce: 0.2, 
                    duration: 0.6 
                  }}
                >
                  {/* Point de lueur inférieur */}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-white/40 blur-sm rounded-full" />
                </motion.div>
              )}
            </Link>
          );
        })}
      </motion.nav>
    </div>
  );
}