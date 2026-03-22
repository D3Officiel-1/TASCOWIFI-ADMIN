'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Ticket, 
  ShieldCheck, 
  Settings,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Lottie from 'lottie-react';

// Animation de micro-pulsation pour l'onglet actif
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
        o: { a: 1, k: [{ t: 0, s: [80] }, { t: 30, s: [0] }, { t: 60, s: [0] }] },
        s: { a: 1, k: [{ t: 0, s: [0, 0] }, { t: 40, s: [150, 150] }] }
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
    <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-center px-6 md:hidden">
      <motion.nav 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 120 }}
        className="relative flex items-center justify-around w-full max-w-sm h-20 bg-gradient-to-br from-sky-500 to-sky-600 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(14,165,233,0.5)] rounded-[32px] px-3"
      >
        {/* Effet de brillance interne */}
        <div className="absolute inset-0 rounded-[32px] bg-gradient-to-t from-transparent to-white/10 pointer-events-none" />

        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link 
              key={item.href} 
              href={item.href}
              className="relative flex flex-col items-center justify-center flex-1 h-full outline-none"
            >
              <div className={cn(
                "relative z-10 flex flex-col items-center justify-center transition-all duration-500",
                isActive ? "text-white scale-110 -translate-y-2" : "text-sky-100/60 hover:text-white"
              )}>
                {/* Animation Lottie en arrière-plan de l'icône active */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute inset-0 -z-10 flex items-center justify-center"
                    >
                      <Lottie 
                        animationData={activeTabPulse} 
                        className="w-16 h-16 opacity-40" 
                        loop={true}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <Icon className={cn(
                  "h-6 w-6 transition-all duration-500",
                  isActive ? "drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" : ""
                )} />
                
                <motion.span 
                  initial={false}
                  animate={{ 
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 4 : 10,
                    scale: isActive ? 1 : 0.8
                  }}
                  className="text-[9px] font-black uppercase tracking-[0.15em] mt-1 whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              </div>

              {/* Indicateur de fond (Pillule) */}
              {isActive && (
                <motion.div 
                  layoutId="active-pill-glow"
                  className="absolute inset-x-2 inset-y-3 bg-white/15 rounded-2xl -z-0"
                  transition={{ 
                    type: 'spring', 
                    bounce: 0.35, 
                    duration: 0.8 
                  }}
                >
                  {/* Point indicateur sous la pillule */}
                  <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full shadow-[0_0_10px_white]" />
                </motion.div>
              )}
            </Link>
          );
        })}
      </motion.nav>
    </div>
  );
}
