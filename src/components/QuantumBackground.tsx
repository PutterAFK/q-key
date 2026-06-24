import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
}

export default function QuantumBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const items: Particle[] = [];
    const colors = ['#22D3EE', '#6366F1', '#A855F7', '#67E8F9'];
    for (let i = 0; i < 28; i++) {
      items.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        duration: Math.random() * 18 + 12,
        delay: Math.random() * -12,
      });
    }
    setParticles(items);

    const starItems: Star[] = [];
    for (let i = 0; i < 15; i++) {
      starItems.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 80,
        size: Math.random() * 2 + 1,
        delay: Math.random() * -5,
      });
    }
    setStars(starItems);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#0F172A]">
      {/* Interactive scanning grid pattern in primary/secondary accents */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.04)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-75" />

      {/* Radiant background glowing orbs in requested brand colors */}
      <div className="absolute top-[10%] left-[5%] w-[350px] sm:w-[450px] h-[350px] sm:h-[450px] rounded-full bg-[#22D3EE]/8 blur-[120px] animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-[20%] right-[5%] w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] rounded-full bg-[#6366F1]/8 blur-[130px] animate-pulse duration-[12000ms]" />
      <div className="absolute top-[40%] right-[30%] w-[300px] h-[300px] rounded-full bg-[#A855F7]/4 blur-[90px]" />

      {/* Subtle Glowing Stars */}
      {stars.map((star) => (
        <motion.div
          key={`star-${star.id}`}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            boxShadow: '0 0 8px rgba(255, 255, 255, 0.8)',
          }}
          animate={{
            opacity: [0.2, 0.9, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            delay: star.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Particle Flow / Moving photons simulation */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 10px ${p.color}, 0 0 2px ${p.color}`,
          }}
          animate={{
            y: ['0vh', '-100vh'],
            x: ['0vw', `${(Math.random() - 0.5) * 6}vw`],
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
        />
      ))}

      {/* Horizontal flowing photons */}
      {[...Array(4)].map((_, idx) => (
        <motion.div
          key={`photon-line-${idx}`}
          className="absolute h-[1px] bg-gradient-to-r from-transparent via-[#22D3EE]/25 to-transparent w-[30vw] md:w-[153px]"
          style={{
            top: `${20 + idx * 22}%`,
            left: '-20%',
          }}
          animate={{
            x: ['0vw', '130vw'],
            opacity: [0, 0.3, 0.3, 0],
          }}
          transition={{
            duration: 9 + idx * 3,
            repeat: Infinity,
            delay: idx * 2.5,
            ease: 'linear',
          }}
        />
      ))}

      {/* Elegant digital noise/tech metrics text decor at background borders */}
      <div className="absolute bottom-4 left-6 hidden lg:block font-mono text-[8px] text-slate-500/60 tracking-widest uppercase">
        SYS_BACKGROUND_WAVES: 521.84 THz // CHANNEL_LOSS: -0.18 dB/km // EST_ENTANGLED: OK
      </div>
      <div className="absolute top-[18%] right-6 hidden lg:block font-mono text-[8px] text-slate-500/60 tracking-widest uppercase [writing-mode:vertical-lr]">
        SEC_LEVEL: 100% QUANTUM_SAFE // BB84_PROTOCOL_ACTIVE // NO_CLONING_VAL: APPROVED
      </div>
    </div>
  );
}
