'use client';

import React from 'react';
import { 
  Search, 
  Bell, 
  HelpCircle, 
  Command,
  Globe,
  Monitor
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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

export function BarreNavOrdinateur() {
  return (
    <header className="hidden lg:flex items-center justify-between px-8 h-20 bg-white/60 backdrop-blur-xl border border-white/40 rounded-[28px] sticky top-0 z-50 w-full shadow-[0_20px_40px_rgba(14,165,233,0.05)] transition-all duration-500 hover:shadow-[0_25px_60px_rgba(14,165,233,0.08)] mb-8">
      {/* Zone de Recherche */}
      <div className="flex items-center w-full max-w-md">
        <div className="relative w-full group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-sky-500 transition-colors" />
          <Input 
            placeholder="Rechercher un voucher, un utilisateur..." 
            className="pl-10 h-11 bg-white/50 border-white/40 rounded-2xl focus-visible:ring-2 focus-visible:ring-sky-500/20 transition-all placeholder:text-slate-400 font-medium"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-1.5 py-0.5 rounded border border-slate-200 bg-white shadow-sm pointer-events-none">
            <Command className="h-3 w-3 text-slate-400" />
            <span className="text-[10px] font-bold text-slate-400">K</span>
          </div>
        </div>
      </div>

      {/* Zone d'Actions */}
      <div className="flex items-center gap-4">
        {/* Statut Réseau */}
        <div className="hidden xl:flex items-center gap-2 px-4 py-2 bg-sky-500/10 rounded-full border border-sky-200/30">
          <Globe className="h-4 w-4 text-sky-500 animate-pulse" />
          <span className="text-xs font-bold text-sky-600">Réseau Opérationnel</span>
        </div>

        <div className="flex items-center gap-1 border-r border-white/40 pr-4">
          <Button variant="ghost" size="icon" className="rounded-full text-slate-500 hover:text-sky-500 hover:bg-sky-50 relative">
            <Bell className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center bg-destructive border-2 border-white text-[8px] font-black">
              3
            </Badge>
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full text-slate-500 hover:text-sky-500 hover:bg-sky-50">
            <HelpCircle className="h-5 w-5" />
          </Button>
        </div>

        {/* Menu Profil */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-3 pl-2 pr-4 h-12 rounded-2xl hover:bg-white/40 transition-all">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-white font-black text-xs shadow-lg shadow-sky-200/50">
                AD
              </div>
              <div className="flex flex-col items-start text-left">
                <span className="text-sm font-black text-slate-900 leading-none">Administrateur</span>
                <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest mt-1">Super Admin</span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-2xl p-2 border-slate-100 shadow-xl backdrop-blur-xl bg-white/90">
            <DropdownMenuLabel className="font-bold text-slate-500 px-3 py-2 text-xs uppercase tracking-wider">Mon Compte</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-slate-50" />
            <DropdownMenuItem className="rounded-xl px-3 py-2.5 font-bold text-slate-700 focus:bg-sky-50 focus:text-sky-500 cursor-pointer transition-colors">
              <Monitor className="mr-2 h-4 w-4" /> Profil Système
            </DropdownMenuItem>
            <DropdownMenuItem className="rounded-xl px-3 py-2.5 font-bold text-slate-700 focus:bg-sky-50 focus:text-sky-500 cursor-pointer transition-colors">
              <Bell className="mr-2 h-4 w-4" /> Notifications
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-slate-50" />
            <DropdownMenuItem className="rounded-xl px-3 py-2.5 font-bold text-destructive focus:bg-destructive/5 focus:text-destructive cursor-pointer transition-colors">
              Déconnexion
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}