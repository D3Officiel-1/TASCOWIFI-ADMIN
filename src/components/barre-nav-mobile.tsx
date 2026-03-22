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
  const containerRef = useRef<HTMLDivElement>(null);
  const activeIndex = navItems.findIndex(item => item.href === pathname);
  const itemWidthPercent = 100 / navItems.length;

  const handleDragEnd = (event: any, info: any) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = info.point.x - rect.left;
    const containerWidth = rect.width;
    
    // Calcul de l'index cible basé sur la position finale du glissement
    const targetIndex = Math.max(0, Math.min(navItems.length - 1, Math.floor((x / containerWidth) * navItems.length)));
    
    if (targetIndex !== activeIndex) {
      router.push(navItems[targetIndex].href);
    }
  };

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 md:hidden">
      <motion.nav 
        ref={containerRef}
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 100 }}
        className="relative flex items-center w-full max-w-[340px] h-16 bg-sky-500 shadow-[0_20px_50px_rgba(14,165,233,0.4)] rounded-[40px] border border-white/20 overflow-hidden select-none touch-none"
      >
        {/* Effets visuels de fond */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400/20 to-transparent pointer-events-none" />

        {/* Le Sélecteur Draggable (La pillule morphique) */}
        {/* Z-index 30 pour être au-dessus et capter tout le glissement sur sa surface */}
        <motion.div 
          drag="x"
          dragConstraints={containerRef}
          dragElastic={0.05}
          dragMomentum={false}
          onDragEnd={handleDragEnd}
          whileDrag={{ scale: 1.05, cursor: 'grabbing' }}
          animate={{ 
            left: `${activeIndex * itemWidthPercent}%`,
            width: `${itemWidthPercent}%`
          }}
          transition={{ 
            type: 'spring', 
            bounce: 0.2, 
            duration: 0.5 
          }}
          className="absolute top-1 bottom-1 z-30 bg-white/20 backdrop-blur-md rounded-[32px] border border-white/20 shadow-lg cursor-grab active:cursor-grabbing"
        >
          {/* Lueur de focus inférieure */}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1.5 bg-white/40 blur-sm rounded-full" />
        </motion.div>

        {/* Les Items de Navigation */}
        {navItems.map((item, index) => {
          const isActive = activeIndex === index;
          const Icon = item.icon;

          return (
            <div 
              key={item.href} 
              className="relative z-20 flex items-center justify-center flex-1 h-full cursor-pointer"
              onClick={() => router.push(item.href)}
            >
              <div className={cn(
                "relative flex items-center justify-center transition-all duration-500",
                isActive ? "text-white scale-110" : "text-sky-100/60"
              )}>
                {/* Animation Pulse Lottie pour l'onglet actif */}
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
                  isActive ? "drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" : ""
                )} />
              </div>
            </div>
          );
        })}
      </motion.nav>
    </div>
  );
}
