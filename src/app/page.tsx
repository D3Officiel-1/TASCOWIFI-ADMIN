'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Lottie from 'lottie-react';
import { useEffect, useState } from 'react';

// Animation Lottie : Ondes de connexion élégantes
const networkAnimation = {
  v: "5.5.7",
  fr: 60,
  ip: 0,
  op: 120,
  w: 200,
  h: 200,
  nm: "Waves",
  ddd: 0,
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Onde Centrale",
      sr: 1,
      ks: {
        o: { a: 1, k: [{ t: 0, s: [0] }, { t: 20, s: [40] }, { t: 100, s: [0] }] },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 1, k: [{ t: 0, s: [0, 0] }, { t: 120, s: [500, 500] }] }
      },
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "el",
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              nm: "Cercle"
            },
            {
              ty: "st",
              c: { a: 0, k: [0.47, 0.76, 0.94, 1] }, // Bleu ciel
              o: { a: 0, k: 100 },
              w: { a: 0, k: 1 },
              nm: "Contour"
            }
          ]
        }
      ]
    }
  ]
};

export default function SplashPage() {
  const [mounted, setMounted] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const router = useRouter();
  const logoImage = PlaceHolderImages.find((img) => img.id === 'app-logo');

  useEffect(() => {
    setMounted(true);
    
    // Simulation de chargement
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    const timer = setTimeout(() => {
      router.push('/dashboard');
    }, 4000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [router]);

  if (!mounted) return null;

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-white overflow-hidden">
      {/* Background Cinématique */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sky-50 via-white to-white opacity-60" />
        <Lottie
          animationData={networkAnimation}
          loop={true}
          className="w-[1200px] h-[1200px] opacity-30 blur-sm"
        />
      </div>

      {/* Particules Flottantes */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 100 }}
          animate={{ 
            opacity: [0, 0.4, 0],
            y: -200,
            x: Math.sin(i) * 100
          }}
          transition={{
            duration: 8 + i,
            repeat: Infinity,
            delay: i * 1.5,
            ease: "linear"
          }}
          className="absolute w-2 h-2 rounded-full bg-sky-200 blur-sm"
          style={{
            left: `${15 + i * 15}%`,
            bottom: '10%'
          }}
        />
      ))}

      {/* Contenu Principal */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo avec effet de lueur */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 80,
            damping: 12,
            duration: 1.2
          }}
          className="relative"
        >
          {/* Halo pulsant */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-[-20px] bg-sky-400/20 rounded-full blur-3xl"
          />
          
          <div className="relative w-44 h-44 md:w-56 md:h-56 p-6 rounded-full bg-white/80 backdrop-blur-sm shadow-[0_20px_50px_rgba(186,230,253,0.3)] flex items-center justify-center border border-white/50">
            {logoImage && (
              <Image
                src={logoImage.imageUrl}
                alt="Logo TASCOWIFI"
                width={180}
                height={180}
                className="object-contain"
                priority
              />
            )}
          </div>
        </motion.div>

        {/* Titre Animé Lettre par Lettre */}
        <div className="mt-12 overflow-hidden flex">
          {"TASCOWIFI ADMIN".split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 0.8 + (i * 0.04),
                type: "spring",
                stiffness: 100,
                damping: 20
              }}
              className={`text-4xl md:text-6xl font-black tracking-tighter ${char === " " ? "w-4" : "text-sky-500 drop-shadow-sm"}`}
              style={{
                fontFamily: 'Inter, sans-serif'
              }}
            >
              {char}
            </motion.span>
          ))}
        </div>

        {/* Sous-titre et barre de progression */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-8 flex flex-col items-center gap-4"
        >
          <span className="text-sky-400 font-bold tracking-[0.3em] text-xs uppercase">
            Initialisation du système
          </span>
          
          <div className="w-48 h-1 bg-sky-100 rounded-full overflow-hidden shadow-inner">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${loadingProgress}%` }}
              className="h-full bg-gradient-to-r from-sky-400 to-sky-600 shadow-[0_0_10px_rgba(14,165,233,0.5)]"
            />
          </div>
        </motion.div>
      </div>

      {/* Décoration de bas de page */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 text-sky-300 text-[10px] font-medium tracking-widest uppercase"
      >
        Propulsé par la technologie TASCOWIFI © 2026
      </motion.div>
    </div>
  );
}
