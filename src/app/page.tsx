'use client';

import { motion, AnimatePresence } from 'framer-motion';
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

const LOADING_STEPS = [
  "Initialisation du noyau...",
  "Analyse des protocoles...",
  "Sécurisation des accès...",
  "Synchronisation réseau...",
  "Optimisation de l'interface...",
  "Prêt pour le déploiement."
];

export default function SplashPage() {
  const [mounted, setMounted] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();
  const logoImage = PlaceHolderImages.find((img) => img.id === 'app-logo');

  useEffect(() => {
    setMounted(true);
    
    const duration = 4000;
    const intervalTime = 30;
    const totalSteps = duration / intervalTime;
    const increment = 100 / totalSteps;

    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + increment;
      });
    }, intervalTime);

    const timer = setTimeout(() => {
      // On redirige vers le dashboard, le layout gérera l'écran de verrouillage
      router.push('/dashboard');
    }, duration + 500);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [router]);

  useEffect(() => {
    const stepIndex = Math.min(
      Math.floor((loadingProgress / 100) * LOADING_STEPS.length),
      LOADING_STEPS.length - 1
    );
    setCurrentStep(stepIndex);
  }, [loadingProgress]);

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
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 100 }}
          animate={{ 
            opacity: [0, 0.4, 0],
            y: -200,
            x: Math.sin(i) * 150
          }}
          transition={{
            duration: 10 + i,
            repeat: Infinity,
            delay: i * 1.2,
            ease: "linear"
          }}
          className="absolute w-2 h-2 rounded-full bg-sky-300 blur-sm"
          style={{
            left: `${10 + i * 12}%`,
            bottom: '10%'
          }}
        />
      ))}

      {/* Contenu Principal */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo avec effet de lueur */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 15,
            duration: 1.5
          }}
          className="relative"
        >
          {/* Halo pulsant complexe */}
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-[-40px] bg-sky-400/10 rounded-full blur-3xl"
          />
          
          <div className="relative w-48 h-48 md:w-64 md:h-64 p-8 rounded-full bg-white/40 backdrop-blur-md shadow-[0_25px_60px_rgba(186,230,253,0.4)] flex items-center justify-center border border-white/60 group overflow-hidden">
            {/* Effet de balayage lumineux sur le logo */}
            <motion.div
              animate={{
                left: ['-100%', '200%']
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
            />
            
            {logoImage && (
              <Image
                src={logoImage.imageUrl}
                alt="Logo TASCOWIFI"
                width={200}
                height={200}
                className="object-contain relative z-10"
                priority
              />
            )}
          </div>
        </motion.div>

        {/* Titre avec animation de lettres */}
        <div className="mt-14 overflow-hidden flex">
          {"TASCOWIFI ADMIN".split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 0.5 + (i * 0.05),
                type: "spring",
                stiffness: 80,
                damping: 20
              }}
              className={`text-5xl md:text-7xl font-black tracking-tighter ${char === " " ? "w-6" : "text-sky-500 drop-shadow-md"}`}
              style={{
                fontFamily: 'Inter, sans-serif'
              }}
            >
              {char}
            </motion.span>
          ))}
        </div>

        {/* Section de Chargement Réinventée */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-12 w-80 md:w-96 flex flex-col items-center"
        >
          {/* Messages de chargement dynamiques */}
          <div className="h-6 mb-4 overflow-hidden relative w-full text-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={currentStep}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="absolute inset-0 text-sky-400 font-bold tracking-[0.15em] text-[10px] md:text-xs uppercase"
              >
                {LOADING_STEPS[currentStep]}
              </motion.span>
            </AnimatePresence>
          </div>
          
          {/* Barre de progression ultra-moderne */}
          <div className="relative w-full h-1.5 bg-sky-100/50 rounded-full overflow-hidden shadow-inner border border-sky-200/20 backdrop-blur-sm">
            {/* Remplissage principal */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${loadingProgress}%` }}
              transition={{ ease: "linear" }}
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-sky-400 via-sky-500 to-sky-600 shadow-[0_0_15px_rgba(14,165,233,0.6)]"
            />
            
            {/* Effet de brillance qui voyage */}
            <motion.div
              animate={{
                left: ['-50%', '150%']
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-white/80 to-transparent"
            />
          </div>

          {/* Pourcentage discret */}
          <motion.span
            className="mt-3 text-sky-300 font-mono text-[10px] tabular-nums"
          >
            {Math.round(loadingProgress)}%
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
}
