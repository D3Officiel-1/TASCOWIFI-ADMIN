import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TASCOWIFI ADMIN',
  description: 'Système de gestion administrative pour TASCOWIFI',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body className="antialiased min-h-screen bg-background">
        {children}
      </body>
    </html>
  );
}
