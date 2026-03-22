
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
          <div className="flex h-screen overflow-hidden bg-white">
            <BarreNavTablette />
            
            <main className="flex-1 flex flex-col min-w-0 relative h-full">
              {/* Header fixe pour ordinateur */}
              <div className="hidden lg:block bg-slate-50/30 px-8 pt-8 shrink-0 z-50">
                <BarreNavOrdinateur />
              </div>

              {/* Zone de contenu défilante */}
              <div className="flex-1 overflow-y-auto bg-slate-50/30 scroll-smooth h-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={pathname}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="p-4 md:p-8 pb-24 md:pb-8"
                  >
                    {children}
                  </motion.div>
                </AnimatePresence>
              </div>
            </main>

            <BarreNavMobile />
          </div>
        )}
      </body>
    </html>
  );
}
