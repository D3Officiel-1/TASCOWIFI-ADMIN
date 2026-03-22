
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Lottie from 'lottie-react';
import { useEffect, useState } from 'react';

// Animation Lottie simplifiée (représentant des ondes/réseau)
const networkAnimation = {
  v: "5.5.7",
  fr: 60,
  ip: 0,
  op: 120,
  w: 200,
  h: 200,
  nm: "Ondes Réseau",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Onde 1",
      sr: 1,
      ks: {
        o: { a: 1, k: [{ t: 0, s: [0] }, { t: 40, s: [100] }, { t: 80, s: [0] }] },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 1, k: [{ t: 0, s: [20, 20] }, { t: 120, s: [300, 300] }] }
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
              c: { a: 0, k: [0.27, 0.65, 0.9, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 2 },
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
  const logoImage = PlaceHolderImages.find((img) => img.id === 'app-logo');

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-neutral-950 overflow-hidden">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-40">
        <Lottie
          animationData={networkAnimation}
          loop={true}
          className="w-[800px] h-[800px] blur-3xl"
        />
      </div>

      {/* Decorative Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Logo Container */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotateY: 180 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 20,
            duration: 1.5
          }}
          className="relative group"
        >
          {/* Logo Glow Effect */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-[-20px] bg-accent/30 rounded-full blur-2xl"
          />
          
          <div className="relative w-48 h-48 md:w-56 md:h-56 p-8 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] flex items-center justify-center">
            {logoImage ? (
              <Image
                src={logoImage.imageUrl}
                alt="Logo TASCOWIFI"
                width={180}
                height={180}
                className="object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                priority
              />
            ) : (
              <div className="w-24 h-24 bg-primary rounded-3xl" />
            )}
          </div>
        </motion.div>

        {/* Animated Title */}
        <div className="mt-12 overflow-hidden flex space-x-2">
          {"TASCOWIFI ADMIN".split(" ").map((word, wordIdx) => (
            <div key={wordIdx} className="flex">
              {word.split("").map((char, charIdx) => (
                <motion.span
                  key={charIdx}
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.5 + (wordIdx * 0.2) + (charIdx * 0.05),
                    type: "spring",
                    stiffness: 150,
                    damping: 15
                  }}
                  className="text-4xl md:text-6xl font-black tracking-tighter text-white"
                >
                  {char}
                </motion.span>
              ))}
              <span className="w-4" /> {/* Espace entre les mots */}
            </div>
          ))}
        </div>

        {/* Tagline / Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-6 text-neutral-400 font-medium tracking-widest uppercase text-xs md:text-sm"
        >
          Solution de gestion de réseau d'entreprise
        </motion.p>

        {/* Subtle Enter Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="mt-16"
        >
          <Link href="/dashboard">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white transition-all text-sm font-semibold tracking-widest uppercase flex items-center gap-3 backdrop-blur-md"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Initialisation du système
            </motion.button>
          </Link>
        </motion.div>
      </div>

      {/* Footer Decoration */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1, duration: 2, ease: "circOut" }}
        className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent"
      />
    </div>
  );
}
