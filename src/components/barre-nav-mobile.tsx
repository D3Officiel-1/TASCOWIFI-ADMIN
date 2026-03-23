'use client';

import React, { useMemo } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Ticket, 
  Palette, 
  Settings,
  Map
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
  { label: 'Accueil', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Vouchers', href: '/vouchers', icon: Ticket },
  { label: 'Zones', href: '/zones', icon: Map },
  { label: 'Portail', href: '/portal-editor', icon: Palette },
  { label: 'Réglages', href: '/config-assistant', icon: Settings },
];

export function BarreNavMobile() {
  const pathname = usePathname();
  const router = useRouter();
  
  const activeIndex = useMemo(() => {
    const index = navItems.findIndex(item => item.href === pathname);
    return index === -1 ? 0 : index;
  }, [pathname]);

  const itemWidthPercent = 100 / navItems.length;

  return (
    <div className="fixed bottom-6 left-0 right-0 z-[100] flex justify-center px-4 md:hidden pointer-events-none print:hidden">
      <motion.nav 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 120 }}
        className="relative flex items-center w-full max-w-[400px] h-16 bg-sky-500/40 backdrop-blur-[12px] shadow-[0_20px_50px_rgba(14,165,233,0.3)] rounded-[40px] border border-white/30 overflow-hidden pointer-events-auto"
      >
        {/* Sélecteur Liquide Magnétique */}
        <motion.div 
          animate={{ 
            left: `${(activeIndex * itemWidthPercent) + (itemWidthPercent * 0.1)}%`,
          }}
          transition={{ 
            type: 'spring', 
            stiffness: 400, 
            damping: 30,
            mass: 0.8
          }}
          className="absolute top-2 bottom-2 z-30 bg-white/25 backdrop-blur-[6px] rounded-[32px] border border-white/40 shadow-lg pointer-events-none"
          style={{ width: `${itemWidthPercent * 0.8}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent rounded-[32px]" />
        </motion.div>

        {navItems.map((item, index) => {
          const isActive = activeIndex === index;
          const Icon = item.icon;

          return (
            <div 
              key={item.href} 
              className="relative z-40 flex items-center justify-center flex-1 h-full cursor-pointer"
              onClick={() => router.push(item.href)}
            >
              <motion.div 
                animate={{
                  scale: isActive ? 1.15 : 1,
                  opacity: isActive ? 1 : 0.65
                }}
                className={cn(
                  "relative flex items-center justify-center transition-colors",
                  isActive ? "text-white" : "text-sky-100"
                )}
              >
                <AnimatePresence>
                  {isActive && (
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1.8, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center -z-10"
                    >
                      <Lottie 
                        animationData={activeTabPulse} 
                        className="w-20 h-20 opacity-50" 
                        loop={true}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
                <Icon className="h-6 w-6" />
              </motion.div>
            </div>
          );
        })}
      </motion.nav>
    </div>
  );
}
