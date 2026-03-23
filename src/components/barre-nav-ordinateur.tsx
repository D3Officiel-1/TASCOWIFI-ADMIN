'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Ticket, 
  Map, 
  Settings,
  ChevronDown,
  FileText,
  Palette,
  Sparkles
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
    <header className="hidden lg:flex items-center px-8 h-20 bg-white border-b border-slate-100 z-50 w-full shadow-sm print:hidden">
      {/* Logo & Brand - Aligné à gauche */}
      <div className="flex-1 flex items-center">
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
      </div>

      {/* Horizontal Navigation Links - Centré au milieu */}
      <nav className="flex items-center gap-1">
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

      {/* Right Side: Profile - Aligné à droite */}
      <div className="flex-1 flex items-center justify-end">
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
          <DropdownMenuContent align="end" className="w-64 rounded-2xl p-2 border-slate-100 shadow-xl bg-white">
            <DropdownMenuLabel className="font-bold text-slate-400 px-3 py-2 text-[10px] uppercase tracking-widest">Outils de Création</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-slate-50" />
            <Link href="/portal-editor">
              <DropdownMenuItem className="rounded-xl px-3 py-2.5 font-bold text-slate-700 focus:bg-sky-50 focus:text-sky-500 cursor-pointer">
                <Palette className="mr-2 h-4 w-4 text-sky-500" /> Éditeur Portail
              </DropdownMenuItem>
            </Link>
            <Link href="/motion-studio">
              <DropdownMenuItem className="rounded-xl px-3 py-2.5 font-bold text-slate-700 focus:bg-sky-50 focus:text-sky-500 cursor-pointer">
                <Sparkles className="mr-2 h-4 w-4 text-sky-500" /> Studio Motion
              </DropdownMenuItem>
            </Link>
            <DropdownMenuSeparator className="bg-slate-50" />
            <Link href="/api-docs">
              <DropdownMenuItem className="rounded-xl px-3 py-2.5 font-bold text-slate-700 focus:bg-sky-50 focus:text-sky-500 cursor-pointer">
                <FileText className="mr-2 h-4 w-4 text-slate-400" /> Documentation API
              </DropdownMenuItem>
            </Link>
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
