'use client';

import React, { useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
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
  const router = useRouter();
  const constraintsRef = useRef<HTMLDivElement>(null);
  const activeIndex = navItems.findIndex(item => item.href === pathname);

  // Gère la navigation lors du glissement du sélecteur
  const handleDragEnd = (event: any, info: any) => {
    const threshold = 50; // Distance nécessaire pour déclencher le changement d'onglet
    if (info.offset.x > threshold && activeIndex < navItems.length - 1) {
      router.push(navItems[activeIndex + 1].href);
    } else if (info.offset.x < -threshold && activeIndex > 0) {
      router.push(navItems[activeIndex - 1].href);
    }
  };

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 md:hidden">
      <motion.nav 
        ref={constraintsRef}
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 100 }}
        className="relative flex items-center justify-around w-full max-w-[340px] h-16 bg-sky-500 shadow-[0_20px_50px_rgba(14,165,233,0.4)] rounded-[40px] px-2 py-2 border border-white/20 overflow-hidden select-none touch-none"
      >
        {/* Reflet de brillance supérieur */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        
        {/* Fond avec gradient léger interne */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400/20 to-transparent pointer-events-none" />

        {navItems.map((item, index) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <div 
              key={item.href} 
              className="relative flex items-center justify-center flex-1 h-full cursor-pointer"
              onClick={() => router.push(item.href)}
            >
              {/* Conteneur de l'icône */}
              <div className={cn(
                "relative z-10 flex items-center justify-center transition-all duration-500 ease-out",
                isActive ? "text-white scale-110" : "text-sky-100/60 hover:text-white/80"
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
                        className="w-16 h-16 opacity-30" 
                        loop={true}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <Icon className={cn(
                  "h-6 w-6 transition-all duration-500",
                  isActive ? "drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]" : ""
                )} />
              </div>

              {/* Indicateur Pillule Morphique Draggable */}
              {isActive && (
                <motion.div 
                  layoutId="active-nav-glow"
                  drag="x"
                  dragConstraints={constraintsRef}
                  dragElastic={0.1}
                  onDragEnd={handleDragEnd}
                  whileDrag={{ scale: 1.02, cursor: 'grabbing' }}
                  className="absolute inset-1 bg-white/15 backdrop-blur-md rounded-[32px] -z-0 border border-white/10 shadow-lg flex items-center justify-between px-2 cursor-grab active:cursor-grabbing group"
                  transition={{ 
                    type: 'spring', 
                    bounce: 0.25, 
                    duration: 0.5 
                  }}
                >
                  {/* Micro-poignées de drag visuelles */}
                  <div className="w-1 h-3 flex flex-col gap-0.5 opacity-20 group-hover:opacity-40 transition-opacity">
                    <div className="w-full h-full bg-white rounded-full" />
                    <div className="w-full h-full bg-white rounded-full" />
                  </div>
                  
                  {/* Point de lueur inférieur discret */}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-1 bg-white/30 blur-sm rounded-full" />

                  <div className="w-1 h-3 flex flex-col gap-0.5 opacity-20 group-hover:opacity-40 transition-opacity text-right">
                    <div className="w-full h-full bg-white rounded-full" />
                    <div className="w-full h-full bg-white rounded-full" />
                  </div>
                </motion.div>
              )}
            </div>
          );
        })}
      </motion.nav>
    </div>
  );
}
