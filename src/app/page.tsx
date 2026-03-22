'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Wifi } from 'lucide-react';

export default function SplashPage() {
  const splashImage = PlaceHolderImages.find((img) => img.id === 'splash-bg');

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden">
      {/* Background Image */}
      {splashImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src={splashImage.imageUrl}
            alt={splashImage.description}
            fill
            className="object-cover opacity-40 grayscale-[0.5]"
            priority
            data-ai-hint={splashImage.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl animate-in fade-in zoom-in duration-1000">
        <div className="mb-8 p-4 rounded-2xl bg-primary/10 border border-primary/20 backdrop-blur-sm">
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Wifi className="h-10 w-10 text-primary-foreground" />
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70 uppercase">
          TASCOWIFI ADMIN
        </h1>
        
        <p className="text-xl text-muted-foreground mb-12 max-w-md leading-relaxed">
          Portail d'administration complet pour la gestion de votre infrastructure réseau et services clients.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button asChild size="lg" className="rounded-full px-8 h-12 text-base font-semibold transition-all hover:scale-105">
            <Link href="/dashboard">
              Accéder au Panel <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-base font-semibold backdrop-blur-sm bg-background/50 transition-all hover:bg-background/80">
            <Link href="/login">Se connecter</Link>
          </Button>
        </div>
      </div>

      {/* Footer minimaliste */}
      <div className="absolute bottom-8 z-10 text-sm text-muted-foreground/60">
        © {new Date().getFullYear()} TASCOWIFI ADMIN. Tous droits réservés.
      </div>
    </div>
  );
}
