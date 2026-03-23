'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Ticket, 
  Map, 
  Settings,
  ChevronRight,
  Palette,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const navItems = [
  { label: 'Tableau de Bord', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Gestion Vouchers', href: '/vouchers', icon: Ticket },
  { label: 'Gestion des Zones', href: '/zones', icon: Map },
  { label: 'Configuration', href: '/config-assistant', icon: Settings },
  { label: 'Éditeur Portail', href: '/portal-editor', icon: Palette },
  { label: 'Studio Motion', href: '/motion-studio', icon: Sparkles },
];

export function BarreNavTablette() {
  const pathname = usePathname();
  const logoImage = PlaceHolderImages.find((img) => img.id === 'app-logo');

  return (
    <aside className="hidden md:flex lg:hidden flex-col w-72 h-screen bg-white border-r border-slate-100 sticky top-0 z-40 overflow-hidden shadow-[10px_0_30px_rgba(186,230,253,0.1)] print:hidden">
      {/* Header avec Logo */}
      <div className="p-8 flex items-center gap-4">
        <div className="relative w-12 h-12 p-2 bg-sky-50 rounded-xl flex items-center justify-center border border-sky-100 overflow-hidden">
          {logoImage && (
            <Image
              src={logoImage.imageUrl}
              alt="Logo"
              fill
              className="object-contain p-2"
              priority
            />
          )}
        </div>
        <div className="flex flex-col">
          <span className="font-black text-slate-900 tracking-tighter leading-none text-lg">TASCOWIFI</span>
          <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest mt-1">Admin Panel</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link 
              key={item.href} 
              href={item.href}
              className="block group"
            >
              <div className={cn(
                "relative flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300",
                isActive 
                  ? "text-primary bg-sky-50/50 shadow-[inset_0_2px_4px_rgba(186,230,253,0.1)]" 
                  : "text-slate-500 hover:text-sky-500 hover:bg-slate-50"
              )}>
                {/* Indicateur de bordure gauche pour l'item actif */}
                {isActive && (
                  <motion.div 
                    layoutId="active-nav-indicator"
                    className="absolute left-0 top-3 bottom-3 w-1 bg-primary rounded-r-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}

                <Icon className={cn(
                  "h-5 w-5 transition-transform duration-300",
                  isActive ? "scale-110 text-primary" : "group-hover:scale-110 group-hover:text-sky-500"
                )} />
                
                <span className={cn(
                  "text-sm font-bold transition-colors",
                  isActive ? "text-slate-900" : "group-hover:text-slate-900"
                )}>
                  {item.label}
                </span>

                {isActive && (
                  <motion.div
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="ml-auto"
                  >
                    <ChevronRight className="h-4 w-4 text-primary" />
                  </motion.div>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer / User Profile Area */}
      <div className="p-6 border-t border-slate-50 bg-slate-50/30">
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-white shadow-sm border border-slate-100 hover:border-sky-200 transition-colors duration-300 cursor-pointer group">
          <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center text-primary font-bold text-xs border border-sky-200 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
            AD
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-black text-slate-900 truncate">Administrateur</span>
            <span className="text-[10px] text-slate-400 font-medium">Session active</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
