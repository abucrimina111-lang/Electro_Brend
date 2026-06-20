import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, RotateCcw, AlertTriangle, ShieldCheck, Flame, Info } from 'lucide-react';

interface Appliance {
  id: string;
  name: string;
  amps: number;
  watts: number;
  icon: string;
  isActive: boolean;
}

export const BreakerPlayground: React.FC = () => {
  const [mcbOn, setMcbOn] = useState<boolean>(true);
  const [tripped, setTripped] = useState<boolean>(false);
  const [showSparks, setShowSparks] = useState<boolean>(false);
  
  const [appliances, setAppliances] = useState<Appliance[]>([
    { id: 'lighting', name: "Xonadon LED chiroqlari", amps: 1.5, watts: 330, icon: '💡', isActive: true },
    { id: 'television', name: "Smart TV va Kompyuterlar", amps: 2.2, watts: 484, icon: '🖥️', isActive: true },
    { id: 'refrigerator', name: "Muzlatgich va Oshxona jihozlari", amps: 4.5, watts: 990, icon: '⚡', isActive: false },
    { id: 'ac', name: "Konditsioner (Inverter 18K)", amps: 9.8, watts: 2156, icon: '❄️', isActive: false },
    { id: 'iron', name: "Elektr choynak va Dazmol", amps: 11.5, watts: 2530, icon: '💨', isActive: false },
    { id: 'welder', name: "Payvandlash apparati (Sanoat)", amps: 16.0, watts: 3520, icon: '🔥', isActive: false },
  ]);

  // Calculate Amps of toggled/active devices
  const activeAmps = appliances.filter(a => a.isActive).reduce((sum, a) => sum + a.amps, 0);
  const activeWatts = appliances.filter(a => a.isActive).reduce((sum, a) => sum + a.watts, 0);
  const limitAmps = 25; // C25 Avtomat

  // Check for overload condition
  useEffect(() => {
    if (mcbOn && activeAmps > limitAmps) {
      // TRIP!
      setMcbOn(false);
      setTripped(true);
      setShowSparks(true);
      
      // Auto dim sparks after some milliseconds
      const timer = setTimeout(() => {
        setShowSparks(false);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [activeAmps, mcbOn]);

  const toggleAppliance = (id: string) => {
    setAppliances(prev => prev.map(app => {
      if (app.id === id) {
        return { ...app, isActive: !app.isActive };
      }
      return app;
    }));
  };

  const handleMcbToggle = () => {
    if (tripped) {
      // Try to turn on, if load is already over 25A, it will immediately trip again
      if (activeAmps > limitAmps) {
        setMcbOn(true); // Will trigger the useEffect and trip again with sparks!
      } else {
        setMcbOn(true);
        setTripped(false);
      }
    } else {
      setMcbOn(!mcbOn);
    }
  };

  const resetAll = () => {
    setAppliances(prev => prev.map((app, idx) => ({
      ...app,
      isActive: idx < 2 // Only turn on light and tv by default
    })));
    setMcbOn(true);
    setTripped(false);
    setShowSparks(false);
  };

  const percentage = Math.min((activeAmps / limitAmps) * 100, 100);

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-electro-blue-100 p-6 shadow-md overflow-hidden relative" id="breaker-playground-container">
      
      {/* Visual spark explosion rings for trip animation */}
      <AnimatePresence>
        {showSparks && (
          <div className="absolute inset-0 bg-yellow-400/10 pointer-events-none flex items-center justify-center z-20">
            {/* Spark circles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: [0, i * 1.5 + 1], opacity: [1, 0] }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute w-20 h-20 rounded-full border-4 border-dashed border-yellow-500/80"
              />
            ))}
            {/* Floating yellow particles */}
            {[...Array(12)].map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const radius = 120 + Math.random() * 80;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              return (
                <motion.div
                  key={'p' + i}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{ x, y, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="absolute w-2 h-2 rounded-full bg-electro-orange-500"
                />
              );
            })}
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row gap-6">
        
        {/* PHYSICAL MCB REPRESENTATION (Avtomat) */}
        <div className="md:w-1/3 flex flex-col items-center p-4 bg-slate-50 border border-slate-200 rounded-2xl relative">
          <div className="absolute top-2 left-2 bg-electro-blue-600 text-[10px] text-white font-mono px-2 py-0.5 rounded-md">
            MUTAI TECH
          </div>

          <h3 className="text-sm font-display font-medium text-slate-500 mt-4 mb-2">Simulyator</h3>
          
          {/* THE BREAKING DEVICE VIEW */}
          <div className="relative w-28 py-6 px-4 bg-gradient-to-b from-stone-100 to-stone-200 rounded-xl border-x-4 border-b-8 border-stone-300 shadow-md flex flex-col items-center">
            
            {/* Model text details */}
            <span className="text-[10px] text-zinc-600 font-mono font-bold">CMTB1-63</span>
            <span className="text-[11px] text-electro-blue-700 font-sans font-black tracking-tight mt-0.5">MUTAI</span>
            
            <div className="w-10 h-0.5 bg-zinc-300 my-2" />
            
            <span className="text-[12px] text-amber-600 font-mono font-bold bg-white px-1.5 py-0.5 rounded border border-zinc-300">C 25</span>
            <span className="text-[9px] text-zinc-500 font-mono mt-0.5">230/400V~</span>
            <span className="text-[9px] text-zinc-500 font-mono">6000A</span>

            {/* MECHANICAL TOGGLE SWITCH (LEVER) */}
            <div className="my-6 w-14 h-24 bg-stone-300 rounded-lg inset-shadow-sm flex flex-col justify-between items-center relative py-1 border border-stone-400">
              <span className="text-[10px] font-mono text-zinc-500 font-bold select-none leading-none">I-ON</span>
              
              {/* Actuating Lever component with motion */}
              <motion.button
                onClick={handleMcbToggle}
                animate={{
                  y: mcbOn ? -12 : 12,
                  rotateX: mcbOn ? -15 : 15,
                  backgroundColor: mcbOn ? "#fcfcfc" : "#e5e5e5"
                }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
                className={`w-11 h-14 rounded-md shadow-md border-x border-stone-300 border-b-4 border-stone-400 cursor-pointer flex flex-col items-center justify-center focus:outline-none relative group`}
                id="mcb-lever"
              >
                {/* Colored ridge on handle */}
                <div className={`w-8 h-2 rounded-sm mb-1 ${mcbOn ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-red-500'}`} />
                <span className="text-[9px] font-mono text-stone-600 font-bold tracking-tight">
                  {mcbOn ? "ON" : "OFF"}
                </span>
                
                {/* Glow ring in development */}
                <span className="absolute inset-x-1.5 bottom-1 h-1 bg-stone-300 rounded-sm group-hover:bg-electro-blue-300 transition-colors" />
              </motion.button>

              <span className="text-[10px] font-mono text-zinc-500 font-bold select-none leading-none">O-OFF</span>
            </div>

            {/* STATUS LED INDICATOR */}
            <div className="flex items-center gap-1.5 bg-stone-800 text-[10px] font-mono text-zinc-300 px-2 py-1 rounded-full">
              <span className={`w-2.5 h-2.5 rounded-full inline-block transition-colors duration-200 ${
                mcbOn 
                  ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)] animate-pulse' 
                  : tripped 
                    ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.7)]' 
                    : 'bg-zinc-600'
              }`} />
              <span>{mcbOn ? "ULANGAN" : tripped ? "XAVF" : "O'CHIQ"}</span>
            </div>
            
            {/* Direct voltage line schematic */}
            <svg className="w-8 h-8 mt-3 stroke-zinc-500 stroke-1 fill-none" viewBox="0 0 40 40">
              <path d="M 20,2 L 20,12" />
              <path d={mcbOn ? "M 20,12 L 20,28" : "M 20,12 L 32,22"} />
              <circle cx="20" cy="12" r="1.5" className="fill-zinc-400" />
              <circle cx="20" cy="28" r="1.5" className="fill-zinc-400" />
              <path d="M 20,28 L 20,38" />
            </svg>
          </div>

          {/* RESET SIMULATOR ACTION */}
          <button
            onClick={resetAll}
            className="mt-4 flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-500 hover:text-electro-blue-600 hover:bg-slate-200 border border-slate-300/60 rounded-lg transition-all font-mono cursor-pointer"
            id="reset-simulation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Qayta yuklash
          </button>
        </div>

        {/* APPLIANCE SELECTOR PANEL */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
              <div>
                <h4 className="text-md font-display font-bold text-slate-800 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-electro-orange-500 fill-electro-orange-400" />
                  Xonadon jihozlarini boshqarish
                </h4>
                <p className="text-xs text-slate-500">Jihozlarni yoqish orqali tarmoq yuki va Amperni oshirib ko'ring</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                  C25 limit: 25A
                </span>
              </div>
            </div>

            {/* APPLIANCE GRID */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
              {appliances.map((app) => (
                <button
                  key={app.id}
                  onClick={() => toggleAppliance(app.id)}
                  className={`relative p-3 rounded-xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                    app.isActive 
                      ? 'bg-electro-blue-50 border-electro-blue-300/70 shadow-sm shadow-electro-blue-100' 
                      : 'bg-white hover:bg-slate-50 border-slate-200 shadow-sm'
                  }`}
                  id={`appliance-toggle-${app.id}`}
                >
                  {/* Indicator Dot */}
                  <span className={`absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full ${app.isActive ? 'bg-electro-blue-500' : 'bg-slate-300'}`} />

                  {/* Icon & Name */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{app.icon}</span>
                    <span className="text-xs font-semibold text-slate-700 leading-tight pr-2">
                      {app.name}
                    </span>
                  </div>

                  {/* Rating parameters in monospace */}
                  <div className="flex items-center justify-between font-mono text-[10px] text-slate-500 mt-2 border-t border-slate-100 pt-1.5">
                    <span>{app.amps.toFixed(1)} A</span>
                    <span>{app.watts} Vt</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* ACTIVE ANALYTICS METER */}
          <div className="mt-6 p-4 bg-slate-900 text-white rounded-2xl border border-slate-800 relative overflow-hidden">
            <div className="absolute right-[-10px] bottom-[-10px] opacity-10 pointer-events-none">
              <Zap className="w-24 h-24 text-electro-blue-400" />
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-3">
              <div>
                <span className="text-[10px] font-mono text-slate-400 tracking-wider block">HAQIQIY VAQTDAGI KUCHLANISH NAGRUZKASI (220V)</span>
                <span className="text-2xl font-mono font-extrabold text-electro-blue-400 leading-none">
                  {mcbOn ? activeAmps.toFixed(1) : "0.0"} <span className="text-lg text-slate-300 font-normal">Amper</span>
                </span>
                <span className="text-xs text-slate-400 font-mono ml-2">
                  ({mcbOn ? activeWatts : "0"} Vt total)
                </span>
              </div>

              <div className="flex flex-col items-end">
                <span className="text-[10px] font-mono text-slate-400">YUKLAMA CHЕGARASI</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold font-mono text-slate-200">MAX: {limitAmps}A</span>
                  {activeAmps > limitAmps * 0.8 && mcbOn && (
                    <span className="flex items-center gap-1 text-[10px] font-mono text-red-400 bg-red-950 border border-red-800 px-2 py-0.5 rounded animate-pulse">
                      <Flame className="w-3 h-3" />
                      XAF LI yuklama
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* PROGRESS BAR */}
            <div className="w-full h-3.5 bg-neutral-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div 
                className={`h-full rounded-full transition-all duration-300 ${
                  !mcbOn 
                    ? 'w-0' 
                    : percentage < 50 
                      ? 'bg-emerald-500' 
                      : percentage < 85 
                        ? 'bg-yellow-500' 
                        : 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]'
                }`}
                style={{ width: `${mcbOn ? percentage : 0}%` }}
              />
            </div>

            {/* WARNING / SUCCESS DISPLAY PANEL IN MONO */}
            <div className="mt-3.5 pt-3 border-t border-slate-800 text-xs font-medium flex items-start gap-2 text-slate-300 font-mono">
              <AnimatePresence mode="wait">
                {tripped ? (
                  <motion.div
                    key="tripped"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    className="flex flex-col gap-1 text-red-400"
                  >
                    <span className="flex items-center gap-1.5 text-red-400 font-bold">
                      <AlertTriangle className="w-4 h-4 animate-bounce" />
                      XAVF: AVTOMAT O'CHDI (OVERLOAD TRIP)
                    </span>
                    <p className="text-[11px] leading-relaxed text-slate-300">
                      Yuklama safi <strong className="text-red-400">{activeAmps.toFixed(1)}A</strong> ga yetdi. 
                      MUTAI CMTB1-63 C25 avtomati elektr simlarini erib ketishdan va xonadonni yong'indan saqlab qoldi! 
                      Avtomatni tiklash uchun avval ba'zi katta jihozlarni (m/s Dazmol yoki Payvandlash jihozi) o'chiring, keyin Avtomat dastagini bosing.
                    </p>
                  </motion.div>
                ) : !mcbOn ? (
                  <motion.div
                    key="manual-off"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    className="flex items-center gap-1.5 text-amber-400"
                  >
                    <Info className="w-4 h-4" />
                    Bosh tarmoq qo'lda o'chirildi. Xonadonda quvvat yo'q. Avtomat dastagini ON holatiga keltiring.
                  </motion.div>
                ) : (
                  <motion.div
                    key="safe"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    className="flex items-center gap-1.5 text-emerald-400"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    MUTAI Aqlli himoyasi faol. Tizim xavfsiz holatda (yukori barqarorlik).
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
