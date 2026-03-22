'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Ticket, 
  ShieldCheck, 
  Settings,
  Circle
} from 'lucide-react';
import { cn } from '@/lib/utils';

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
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-6 md:hidden">
      <motion.nav 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 100 }}
        className="flex items-center justify-around w-full max-w-md h-16 bg-white/80 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(186,230,253,0.3)] rounded-2xl px-2"
      >
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link 
              key={item.href} 
              href={item.href}
              className="relative flex flex-col items-center justify-center flex-1 h-full group"
            >
              <div className={cn(
                "relative z-10 flex flex-col items-center justify-center transition-all duration-300",
                isActive ? "text-primary -translate-y-1" : "text-slate-400 hover:text-sky-400"
              )}>
                <Icon className={cn(
                  "h-6 w-6 transition-transform duration-300",
                  isActive ? "scale-110" : "scale-100 group-active:scale-90"
                )} />
                <span className={cn(
                  "text-[10px] font-bold mt-1 transition-all duration-300",
                  isActive ? "opacity-100 scale-100" : "opacity-0 scale-50"
                )}>
                  {item.label}
                </span>
              </div>

              {isActive && (
                <>
                  <motion.div 
                    layoutId="active-pill"
                    className="absolute inset-x-2 inset-y-2 bg-sky-50 rounded-xl -z-0"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1"
                  >
                    <Circle className="h-1.5 w-1.5 fill-primary text-primary" />
                  </motion.div>
                </>
              )}
            </Link>
          );
        })}
      </motion.nav>
    </div>
  );
}
