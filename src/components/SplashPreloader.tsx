import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, ShieldAlert, Sparkles, ShoppingBag } from 'lucide-react';

interface SplashPreloaderProps {
  onComplete: () => void;
}

export const SplashPreloader: React.FC<SplashPreloaderProps> = ({ onComplete }) => {
  const [step, setStep] = useState<number>(0); // 0: Lightning storm, 1: Glowing Logo, 2: Ready
  const [flickers, setFlickers] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  // Play synthetic lightning hum sound if unmuted
  const playLightningSound = () => {
    if (isMuted) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Rumble (low noise)
      const bufferSize = ctx.sampleRate * 1.5;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(100, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 1.2);
      
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.5, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.4);
      
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();

      // Sharp spark (high frequency pulse)
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1500, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.3);
      
      oscGain.gain.setValueAtTime(0.3, ctx.currentTime);
      oscGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      
      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch (e) {
      console.log("Audio failed to load", e);
    }
  };

  useEffect(() => {
    // Stage 0: Initial Lightning Strike
    const lightningTimer = setTimeout(() => {
      setStep(1);
      playLightningSound();
    }, 1500);

    // Dynamic lightning flickering loop during start
    const flickerInterval = setInterval(() => {
      setFlickers(prev => !prev);
    }, 110);

    // Stage 1 -> 2: Reveal Enter Button
    const readyTimer = setTimeout(() => {
      setStep(2);
    }, 3800);

    return () => {
      clearTimeout(lightningTimer);
      clearInterval(flickerInterval);
      clearTimeout(readyTimer);
    };
  }, [isMuted]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-electro-blue-950 overflow-hidden text-white font-sans selection:bg-electro-blue-700">
      
      {/* Background ambient pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-electro-blue-900/40 via-electro-blue-950 to-neutral-950 opacity-90" />
      
      {/* Electric grid representation */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.03)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(14,165,233,0.03)_1px,_transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* STAGE 0: LIGHTNING FLASHES ("Chaqmoq chaqsin") */}
      {step === 0 && (
        <div className={`absolute inset-0 transition-opacity duration-75 z-20 pointer-events-none ${flickers ? 'bg-white/95 opacity-100' : 'bg-transparent opacity-0'}`} />
      )}

      {/* Decorative Lightning Bolt SVGs during Stage 0 */}
      <AnimatePresence>
        {step === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.2, 1, 0.3, 0.9, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, repeat: 1 }}
            className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
          >
            <svg className="w-full h-full max-w-lg stroke-electro-blue-300 fill-none stroke-[3]" viewBox="0 0 400 400">
              <path d="M 200,10 L 170,140 L 250,140 L 150,260 L 220,260 L 110,390" />
              <path d="M 180,30 L 160,110 L 210,115 L 140,210 Z" className="opacity-40 fill-electro-blue-400 stroke-none" />
              <path d="M 250,50 L 230,150 L 280,155 L 200,280" className="stroke-electro-orange-400 stroke-[1.5]" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sound enable button prompt */}
      <div className="absolute top-6 right-6 z-30">
        <button 
          onClick={() => {
            setIsMuted(!isMuted);
            if (isMuted) {
              // trigger a pleasant chime test
              setTimeout(() => playLightningSound(), 100);
            }
          }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-electro-blue-700/60 bg-electro-blue-900/50 hover:bg-electro-blue-800 text-xs backdrop-blur-md transition-all cursor-pointer"
          id="toggle-sound-splash"
        >
          {isMuted ? "🔇 Ovoz o'chiq" : "🔊 Ovoz yoqildi"}
        </button>
      </div>

      {/* Main Branding Logo Wrapper */}
      <div className="relative flex flex-col items-center justify-center text-center px-4 max-w-md z-30">
        
        {/* Animated Lightning Bolt underlaying standard logo */}
        <div className="absolute top-[-80px] w-48 h-48 opacity-10 blur-xl bg-gradient-to-tr from-electro-blue-500 to-electro-orange-500 animate-pulse pointer-events-none" />

        {/* LOGO SHIELD BRANDING */}
        <motion.div
          initial={{ scale: 0.1, rotate: -45, opacity: 0 }}
          animate={step >= 1 ? { scale: 1, rotate: 0, opacity: 1 } : {}}
          transition={{ type: "spring", damping: 12, stiffness: 80, delay: 0.1 }}
          className="relative w-44 h-44 mb-6 flex items-center justify-center"
        >
          {/* Rotating outer rings */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-electro-blue-500/40 animate-[spin_30s_linear_infinite]" />
          <div className="absolute inset-3 rounded-full border border-electro-orange-500/30 animate-[spin_15s_linear_infinite_reverse]" />
          
          <div className="absolute inset-6 bg-slate-900/90 rounded-full border-2 border-electro-blue-500 shadow-[0_0_30px_rgba(14,165,233,0.3)] flex items-center justify-center">
            
            {/* The EB Custom Glowing Logo */}
            <svg viewBox="0 0 200 200" className="w-28 h-28 transform select-none">
              <defs>
                <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0369a1" />
                </linearGradient>
                <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fb923c" />
                  <stop offset="100%" stopColor="#ea580c" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Bold industrial E letter (Left side in Blue) */}
              <path 
                d="M 45,55 H 85 V 72 H 65 V 90 H 80 V 107 H 65 V 126 H 86 V 143 H 45 Z" 
                fill="url(#blueGrad)" 
                className="drop-shadow-[0_0_6px_rgba(14,165,233,0.5)]"
              />

              {/* Bold industrial B letter (Right side in Orange) */}
              <path 
                d="M 115,55 H 145 C 158,55 163,63 163,74 C 163,82 157,89 148,93 C 159,97 165,105 165,119 C 165,133 155,143 141,143 H 115 Z M 133,71 V 91 H 141 C 147,91 149,88 149,81 C 149,74 146,71 141,71 Z M 133,107 V 127 H 143 C 149,127 151,123 151,117 C 151,111 149,107 143,107 Z" 
                fill="url(#orangeGrad)"
                className="drop-shadow-[0_0_6px_rgba(234,88,12,0.5)]"
              />

              {/* Central Glowing Lightning Bolt cutting through letters */}
              <polygon 
                points="110,32 104,100 124,100 90,168 96,100 76,100" 
                fill="#facc15" 
                filter="url(#glow)"
                className="animate-pulse origin-center"
              />
            </svg>
          </div>
        </motion.div>

        {/* Brand Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={step >= 1 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight mb-2">
            <span className="text-electro-blue-400 electric-glow">ELECTRO</span>{" "}
            <span className="text-electro-orange-400">BREND</span>
          </h1>
          
          <p className="text-slate-400 text-sm tracking-wider uppercase font-mono max-w-sm mx-auto mb-6">
            Elektr va Sanoat Avtomatika Do'koni
          </p>
        </motion.div>

        {/* Loading Indicator or Welcome triggers */}
        <div className="h-16 flex items-center justify-center w-full">
          {step === 1 && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-electro-blue-300 font-mono tracking-widest animate-pulse">
                SAYTGA ULANIYOTIBDI...
              </span>
              <div className="w-48 h-1 bg-electro-blue-950 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.2, ease: "easeInOut" }}
                  className="h-full bg-gradient-to-r from-electro-blue-500 to-electro-orange-500"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="flex flex-col items-center gap-3"
            >
              <button
                onClick={onComplete}
                className="group relative px-8 py-3 rounded-xl border border-electro-blue-400 bg-gradient-to-r from-electro-blue-600 to-electro-blue-800 font-sans font-bold text-sm tracking-widest text-white shadow-[0_0_25px_rgba(14,165,233,0.4)] hover:shadow-[0_0_35px_rgba(249,115,22,0.6)] hover:from-electro-orange-500 hover:to-electro-orange-600 transition-all duration-300 cursor-pointer overflow-hidden transform hover:-translate-y-0.5 active:translate-y-0"
                id="btn-complete-splash"
              >
                {/* Highlight slider layer */}
                <span className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                
                <span className="flex items-center gap-2">
                  <span>DO'KONGA KIRISH</span>
                  <Zap className="w-4 h-4 text-yellow-300 group-hover:scale-130 transition-transform" />
                </span>
              </button>
              
              <p className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-electro-orange-400" />
                Tizim ishga shay. Yuklandi.
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Decorative footer elements */}
      <div className="absolute bottom-6 flex flex-col items-center text-center font-mono opacity-40 text-[10px] select-none z-20">
        <span>© {new Date().getFullYear()} ELECTRO BREND</span>
        <span className="text-electro-blue-300">YUKLAMALAR, SAQLAGICHLAR, AVTOMATLAR VA AQLLI TIZIMLAR</span>
      </div>
    </div>
  );
};
