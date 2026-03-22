'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function SplashPage() {
  const splashImage = PlaceHolderImages.find((img) => img.id === 'splash-bg');
  const logoImage = PlaceHolderImages.find((img) => img.id === 'app-logo');

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden">
      {/* Background Image */}
      {splashImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src={splashImage.imageUrl}
            alt={splashImage.description}
            fill
            className="object-cover opacity-30 grayscale-[0.2]"
            priority
            data-ai-hint={splashImage.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl animate-in fade-in zoom-in duration-1000">
        <div className="mb-8 p-1 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
          <div className="relative w-32 h-32 flex items-center justify-center p-4">
            {logoImage ? (
              <Image
                src={logoImage.imageUrl}
                alt="TASCOWIFI Logo"
                width={128}
                height={128}
                className="object-contain"
                priority
              />
            ) : (
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center" />
            )}
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60">
          TASCOWIFI ADMIN
        </h1>
      </div>
    </div>
  );
}
