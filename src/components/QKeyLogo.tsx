import React from 'react';
import { motion } from 'motion/react';

interface QKeyLogoProps {
  size?: number;
  showText?: boolean;
  showSubtitle?: boolean;
  className?: string;
  glowEffect?: boolean;
}

export default function QKeyLogo({
  size = 40,
  showText = false,
  showSubtitle = false,
  className = '',
  glowEffect = true
}: QKeyLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Glow Effect / Vector Logo Container */}
      <div 
        className="relative flex items-center justify-center shrink-0"
        style={{ width: size, height: size }}
      >
        {/* Glow pulsing aura behind the logo */}
        {glowEffect && (
          <motion.div 
            animate={{
              opacity: [0.15, 0.35, 0.15],
              scale: [0.95, 1.1, 0.95],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#00E5FF] to-[#A855F7] blur-md pointer-events-none"
          />
        )}

        {/* Logo SVG */}
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full relative z-10"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Definitions for gradients and glows */}
          <defs>
            <linearGradient id="qKeyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00E5FF" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
            <linearGradient id="cyanGlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.2" />
            </linearGradient>
            <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer Quantum Orbit Ring 1 - Counter Clockwise Rotation */}
          <motion.ellipse 
            cx="50" 
            cy="50" 
            rx="44" 
            ry="14" 
            stroke="#38BDF8" 
            strokeWidth="1.5" 
            strokeDasharray="8 4"
            opacity="0.85"
            animate={{ rotate: -360 }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ transformOrigin: '50px 50px' }}
          />

          {/* Outer Quantum Orbit Ring 2 - Clockwise Rotation */}
          <motion.ellipse 
            cx="50" 
            cy="50" 
            rx="44" 
            ry="14" 
            stroke="#A855F7" 
            strokeWidth="1" 
            opacity="0.6"
            animate={{ rotate: 360 }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ transformOrigin: '50px 50px' }}
          />

          {/* Orbiting Photon Particles */}
          <g style={{ transformOrigin: '50px 50px' }}>
            {/* Photon 1 (Cyan) */}
            <motion.g
              animate={{ rotate: 360 }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ transformOrigin: '50px 50px' }}
            >
              <circle cx="94" cy="50" r="3" fill="#00E5FF" filter="url(#neonGlow)" />
              <circle cx="94" cy="50" r="1.5" fill="#FFFFFF" />
            </motion.g>

            {/* Photon 2 (Purple) */}
            <motion.g
              animate={{ rotate: -360 }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ transformOrigin: '50px 50px' }}
            >
              <circle cx="6" cy="50" r="2.5" fill="#A855F7" filter="url(#neonGlow)" />
              <circle cx="6" cy="50" r="1" fill="#FFFFFF" />
            </motion.g>
          </g>

          {/* Core Q & Key Combined Shape */}
          <g filter="url(#neonGlow)">
            {/* The main ring of the "Q" */}
            <circle 
              cx="50" 
              cy="50" 
              r="22" 
              stroke="url(#qKeyGradient)" 
              strokeWidth="6" 
              strokeLinecap="round"
            />
            
            {/* Key shaft integrated as the tail of the "Q", extending bottom-right */}
            {/* Shaft goes from (64,64) to (84,84) */}
            <path 
              d="M 64.5 64.5 L 85 85" 
              stroke="url(#qKeyGradient)" 
              strokeWidth="6" 
              strokeLinecap="round"
            />

            {/* Key bitting/teeth protruding perpendicular to the shaft */}
            {/* Teeth 1 at top-right aspect of shaft */}
            <path 
              d="M 74 74 L 79 69" 
              stroke="url(#qKeyGradient)" 
              strokeWidth="5" 
              strokeLinecap="round"
            />
            
            {/* Teeth 2 near end of shaft */}
            <path 
              d="M 79.5 79.5 L 84.5 74.5" 
              stroke="url(#qKeyGradient)" 
              strokeWidth="5" 
              strokeLinecap="round"
            />
          </g>

          {/* Central tiny spark core */}
          <circle cx="50" cy="50" r="3" fill="#FFFFFF" filter="url(#neonGlow)" />
        </svg>
      </div>

      {/* Brand Text Header Integration */}
      {showText && (
        <div className="flex flex-col select-none text-left">
          <div className="flex items-center gap-1.5">
            <span className="text-base font-black tracking-widest font-mono text-white uppercase drop-shadow-[0_0_8px_rgba(0,229,255,0.3)]">
              Q-KEY
            </span>
            <span className="bg-[#A855F7]/15 text-[#A855F7] border border-[#A855F7]/30 text-[7px] px-1 font-mono font-black uppercase tracking-widest rounded-none">
              BB84
            </span>
          </div>
          {showSubtitle && (
            <span className="text-[9px] text-[#00E5FF] font-mono tracking-widest uppercase font-extrabold block">
              Quantum Key Distribution Learning Platform
            </span>
          )}
        </div>
      )}
    </div>
  );
}
