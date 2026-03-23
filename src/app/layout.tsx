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
  // On masque la navigation sur le splash screen (/) et sur l'écran de verrouillage (/lock)
  const isFullScreenPage = pathname === '/' || pathname === '/lock';

  return (
    <html lang="fr">
      <body className="antialiased min-h-screen bg-white">
        {isFullScreenPage ? (
          children
        ) : (
          <div className="flex flex-col md:flex-row h-screen overflow-hidden bg-white print:block print:h-auto print:overflow-visible">
            {/* Barre latérale spécifique à la tablette (visible uniquement sur md) */}
            <BarreNavTablette />
            
            <main className="flex-1 flex flex-col min-w-0 relative h-full print:block print:h-auto overflow-hidden">
              {/* Barre supérieure spécifique à l'ordinateur (visible uniquement sur lg+) */}
              <BarreNavOrdinateur />

              {/* Zone de contenu défilante */}
              <div className="flex-1 overflow-y-auto bg-slate-50/30 scroll-smooth print:bg-white print:overflow-visible print:block print:h-auto">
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

            {/* Navigation Mobile (bas d'écran) */}
            <BarreNavMobile />
          </div>
        )}
      </body>
    </html>
  );
}
