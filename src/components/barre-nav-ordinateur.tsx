
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Ticket, 
  Map, 
  Settings,
  Bell, 
  Globe,
  Monitor,
  Search,
  ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const navItems = [
  { label: 'Tableau de Bord', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Vouchers', href: '/vouchers', icon: Ticket },
  { label: 'Zones', href: '/zones', icon: Map },
  { label: 'Configuration', href: '/config-assistant', icon: Settings },
];

export function BarreNavOrdinateur() {
  const pathname = usePathname();
  const logoImage = PlaceHolderImages.find((img) => img.id === 'app-logo');

  return (
    <header className="hidden lg:flex items-center justify-between px-8 h-20 bg-white border-b border-slate-100 z-50 w-full shadow-sm">
      {/* Logo & Brand */}
      <div className="flex items-center gap-8">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 p-1.5 bg-sky-50 rounded-xl flex items-center justify-center border border-sky-100 overflow-hidden group-hover:bg-sky-100 transition-colors">
            {logoImage && (
              <Image
                src={logoImage.imageUrl}
                alt="Logo"
                width={32}
                height={32}
                className="object-contain"
                priority
              />
            )}
          </div>
          <div className="flex flex-col">
            <span className="font-black text-slate-900 tracking-tighter leading-none text-lg">TASCOWIFI</span>
            <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest mt-0.5">Admin Central</span>
          </div>
        </Link>

        {/* Horizontal Navigation Links */}
        <nav className="flex items-center gap-1 ml-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href}>
                <div className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200",
                  isActive 
                    ? "text-sky-600 bg-sky-50 shadow-sm" 
                    : "text-slate-500 hover:text-sky-500 hover:bg-slate-50"
                )}>
                  <Icon className={cn("h-4 w-4", isActive ? "text-sky-600" : "text-slate-400")} />
                  {item.label}
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Right Side: Search, Status, Profile */}
      <div className="flex items-center gap-6">
        {/* Network Status */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-full border border-emerald-100">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Réseau Actif</span>
        </div>

        <div className="flex items-center gap-2 border-r border-slate-100 pr-6 mr-2">
          <Button variant="ghost" size="icon" className="rounded-xl text-slate-400 hover:text-sky-500 hover:bg-sky-50 relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-destructive rounded-full border-2 border-white" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-xl text-slate-400 hover:text-sky-500 hover:bg-sky-50">
            <Search className="h-5 w-5" />
          </Button>
        </div>

        {/* User Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-3 pl-2 pr-2 h-12 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-sky-500 flex items-center justify-center text-white font-black text-xs shadow-sm">
                AD
              </div>
              <div className="hidden xl:flex flex-col items-start text-left">
                <span className="text-sm font-black text-slate-900 leading-none">Administrateur</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Super Admin</span>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-2xl p-2 border-slate-100 shadow-xl bg-white">
            <DropdownMenuLabel className="font-bold text-slate-400 px-3 py-2 text-[10px] uppercase tracking-widest">Gestion Compte</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-slate-50" />
            <DropdownMenuItem className="rounded-xl px-3 py-2.5 font-bold text-slate-700 focus:bg-sky-50 focus:text-sky-500 cursor-pointer">
              <Monitor className="mr-2 h-4 w-4" /> Profil Système
            </DropdownMenuItem>
            <DropdownMenuItem className="rounded-xl px-3 py-2.5 font-bold text-slate-700 focus:bg-sky-50 focus:text-sky-500 cursor-pointer">
              <Globe className="mr-2 h-4 w-4" /> Statut Global
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-slate-50" />
            <DropdownMenuItem className="rounded-xl px-3 py-2.5 font-bold text-destructive focus:bg-destructive/5 focus:text-destructive cursor-pointer">
              Déconnexion
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
