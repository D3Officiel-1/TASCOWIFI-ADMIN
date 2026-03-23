
'use client';

import type { Metadata } from 'next';
import { usePathname } from 'next/navigation';
import './globals.css';
import { BarreNavTablette } from '@/components/barre-nav-tablette';
import { BarreNavOrdinateur } from '@/components/barre-nav-ordinateur';
import { BarreNavMobile } from '@/components/barre-nav-mobile';
import { AnimatePresence, motion } from 'framer-motion';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isSplash = pathname === '/';

  return (
    <html lang="fr">
      <body className="antialiased min-h-screen bg-white">
        {isSplash ? (
          children
        ) : (
          <div className="flex flex-col lg:flex-row h-screen overflow-hidden bg-white print:block print:h-auto print:overflow-visible">
            {/* Tablet Sidebar (Visible only on md screens, hidden on lg and mobile) */}
            <div className="hidden md:block lg:hidden print:hidden">
              <BarreNavTablette />
            </div>
            
            <main className="flex-1 flex flex-col min-w-0 relative h-full print:block print:h-auto overflow-hidden">
              {/* Desktop Horizontal Header (Top Navigation) */}
              <div className="hidden lg:block print:hidden">
                <BarreNavOrdinateur />
              </div>

              {/* Scrollable Content Area */}
              <div className="flex-1 overflow-y-auto bg-slate-50/30 scroll-smooth h-full print:bg-white print:overflow-visible print:block print:h-auto">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={pathname}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="p-4 md:p-8 pb-24 md:pb-8 print:p-0 print:block"
                  >
                    {children}
                  </motion.div>
                </AnimatePresence>
              </div>
            </main>

            {/* Mobile Bottom Navigation */}
            <div className="print:hidden">
              <BarreNavMobile />
            </div>
          </div>
        )}
      </body>
    </html>
  );
}
