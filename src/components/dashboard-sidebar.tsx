"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Settings, 
  Ticket, 
  PlusCircle, 
  Wrench,
  ShieldCheck,
  Menu
} from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar"

const menuItems = [
  { title: "Tableau de Bord", icon: LayoutDashboard, href: "/" },
  { title: "Générer Vouchers", icon: PlusCircle, href: "/generate" },
  { title: "Gérer Vouchers", icon: Ticket, href: "/vouchers" },
  { title: "Politiques d'Accès", icon: Settings, href: "/policies" },
  { title: "Assistant pfSense", icon: Wrench, href: "/config-assistant" },
]

export function DashboardSidebar({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" className="border-r border-sidebar-border">
        <SidebarHeader className="h-16 flex items-center px-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg">
              <ShieldCheck className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="font-headline font-bold text-xl group-data-[collapsible=icon]:hidden">
              TASCO<span className="text-accent">WIFI</span>
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent className="py-4">
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton 
                  asChild 
                  isActive={pathname === item.href}
                  tooltip={item.title}
                  className={cn(
                    "h-12 px-6",
                    pathname === item.href ? "bg-sidebar-accent/10 text-accent" : "hover:bg-sidebar-accent/5"
                  )}
                >
                  <Link href={item.href}>
                    <item.icon className={cn("h-5 w-5", pathname === item.href && "text-accent")} />
                    <span className="font-medium">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-card/30 backdrop-blur-md sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="font-headline font-semibold text-lg">
              {menuItems.find(item => item.href === pathname)?.title || "TASCOWIFI Admin"}
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <div className="bg-secondary rounded-full px-3 py-1 text-xs font-medium text-muted-foreground border border-border">
              v1.0.4 Stable
             </div>
          </div>
        </header>
        <main className="p-6 md:p-8 flex-1">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
