'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Lottie from 'lottie-react';
import { useEffect, useState } from 'react';

// Animation Lottie simplifiée (représentant des ondes/réseau) en bleu ciel
const networkAnimation = {
  v: "5.5.7",
  fr: 60,
  ip: 0,
  op: 120,
  w: 200,
  h: 200,
  nm: "Ondes Réseau",
  ddd: 0,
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
              c: { a: 0, k: [0.47, 0.76, 0.94, 1] }, // Bleu ciel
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
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-white overflow-hidden">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20">
        <Lottie
          animationData={networkAnimation}
          loop={true}
          className="w-[800px] h-[800px] blur-3xl"
        />
      </div>

      {/* Decorative Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Logo Container */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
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
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-[-10px] bg-primary/20 rounded-full blur-2xl"
          />
          
          <div className="relative w-40 h-40 md:w-48 md:h-48 p-4 rounded-full bg-white shadow-xl flex items-center justify-center border border-primary/10">
            {logoImage ? (
              <Image
                src={logoImage.imageUrl}
                alt="Logo TASCOWIFI"
                width={150}
                height={150}
                className="object-contain"
                priority
              />
            ) : (
              <div className="w-24 h-24 bg-primary rounded-full" />
            )}
          </div>
        </motion.div>

        {/* Animated Title */}
        <div className="mt-8 flex space-x-2">
          {"TASCOWIFI ADMIN".split(" ").map((word, wordIdx) => (
            <div key={wordIdx} className="flex">
              {word.split("").map((char, charIdx) => (
                <motion.span
                  key={charIdx}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.5 + (wordIdx * 0.2) + (charIdx * 0.05),
                    type: "spring",
                    stiffness: 150,
                    damping: 15
                  }}
                  className="text-4xl md:text-5xl font-black tracking-tighter text-primary"
                >
                  {char}
                </motion.span>
              ))}
              <span className="w-3" />
            </div>
          ))}
        </div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-12"
        >
          <Link href="/dashboard">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 rounded-full bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all text-sm font-bold tracking-widest uppercase flex items-center gap-3"
            >
              <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
              Lancer le système
            </motion.button>
          </Link>
        </motion.div>
      </div>

      {/* Footer Decoration */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1, duration: 1.5, ease: "circOut" }}
        className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      />
    </div>
  );
}