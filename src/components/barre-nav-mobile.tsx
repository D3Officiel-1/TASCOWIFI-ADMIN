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
    
    const targetIndex = Math.max(0, Math.min(navItems.length - 1, Math.floor((x / containerWidth) * navItems.length)));
    
    if (targetIndex !== activeIndex) {
      router.push(navItems[targetIndex].href);
    }
  };

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 md:hidden">
      <motion.nav 
        ref={containerRef}
        initial={{ y: 100, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 120 }}
        className="relative flex items-center w-full max-w-[340px] h-16 bg-sky-500/40 backdrop-blur-[5px] shadow-[0_20px_50px_rgba(14,165,233,0.3),_inset_0_1px_2px_rgba(255,255,255,0.4),_inset_0_-1px_2px_rgba(0,0,0,0.1)] rounded-[40px] border border-white/30 overflow-hidden select-none touch-none"
      >
        {/* Effet d'épaisseur cristalline (Highlight supérieur) */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/60 to-transparent z-10" />
        
        {/* Bordures cristallines (Lueur interne) */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-sky-400/5 pointer-events-none" />

        {/* Sélecteur Liquide Déformable - Centrage Dynamique Optimisé */}
        <motion.div 
          drag="x"
          dragConstraints={containerRef}
          dragElastic={0.1}
          dragMomentum={false}
          onDragEnd={handleDragEnd}
          whileDrag={{ 
            scaleX: 1.1,
            scaleY: 0.9,
            cursor: 'grabbing',
          }}
          animate={{ 
            left: `${(activeIndex * itemWidthPercent) + (itemWidthPercent * 0.1)}%`,
            width: `${itemWidthPercent * 0.8}%`,
            scaleX: 1,
            scaleY: 1,
          }}
          transition={{ 
            type: 'spring', 
            stiffness: 350, 
            damping: 30,
            mass: 0.8,
            left: { type: 'spring', stiffness: 350, damping: 25 },
          }}
          className="absolute top-1.5 bottom-1.5 z-30 bg-white/10 backdrop-blur-[2px] rounded-[32px] border border-white/20 shadow-lg cursor-grab active:cursor-grabbing origin-center"
        >
          {/* Brillance interne liquide mouvante */}
          <motion.div 
            animate={{
              x: [-2, 2, -2],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent rounded-[32px] pointer-events-none" 
          />
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-white/30 blur-[2px] rounded-full" />
        </motion.div>

        {navItems.map((item, index) => {
          const isActive = activeIndex === index;
          const Icon = item.icon;

          return (
            <div 
              key={item.href} 
              className="relative z-20 flex items-center justify-center flex-1 h-full cursor-pointer"
              onClick={() => router.push(item.href)}
            >
              <motion.div 
                animate={{
                  scale: isActive ? 1.15 : 1,
                  y: isActive ? -1 : 0,
                  opacity: isActive ? 1 : 0.5
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className={cn(
                  "relative flex items-center justify-center transition-colors duration-300",
                  isActive ? "text-white" : "text-sky-100"
                )}
              >
                <AnimatePresence>
                  {isActive && (
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1.6, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center -z-10"
                    >
                      <Lottie 
                        animationData={activeTabPulse} 
                        className="w-24 h-24 opacity-30" 
                        loop={true}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <Icon className={cn(
                  "h-6 w-6 transition-all duration-500",
                  isActive ? "drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" : ""
                )} />
              </motion.div>
            </div>
          );
        })}
      </motion.nav>
    </div>
  );
}
