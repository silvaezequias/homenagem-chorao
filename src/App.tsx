import React, { useState, useEffect } from "react";
import { Heart, Star } from "lucide-react";
import FloatingHearts from "./components/FloatingHearts";
import ShowcaseBento from "./components/ShowcaseBento";

export default function App() {
  const [heavenHearts, setHeavenHearts] = useState(0);
  const [showNotification, setShowNotification] = useState(false);

  // Initialize heart counter
  useEffect(() => {
    try {
      const stored = localStorage.getItem("chorao_heaven_hearts");
      if (stored) {
        setHeavenHearts(parseInt(stored, 10));
      } else {
        // Pre-seed with a lovely start number
        setHeavenHearts(128);
      }
    } catch (e) {
      setHeavenHearts(128);
    }
  }, []);

  const sendHeartToHeaven = () => {
    const newCount = heavenHearts + 1;
    setHeavenHearts(newCount);
    try {
      localStorage.setItem("chorao_heaven_hearts", newCount.toString());
    } catch (e) {
      console.warn("Storage write blocked");
    }

    // Interactive soft feedback
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-warm-dark text-gray-100 flex flex-col font-sans relative selection:bg-hamster-pink selection:text-white overflow-x-hidden">
      
      {/* Decorative Immersive Atmosphere Backglow */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[45vw] h-[45vw] bg-[#ff1b6b] rounded-full blur-[140px] animate-pulse" style={{ animationDuration: "12s" }}></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] bg-[#45caff] rounded-full blur-[140px] animate-pulse" style={{ animationDuration: "16s" }}></div>
      </div>

      {/* Floating Heart System in background */}
      <FloatingHearts />

      {/* Main Container */}
      <main className="flex-grow max-w-5xl w-full mx-auto px-4 py-8 md:py-12 z-10 space-y-6 select-none flex flex-col justify-center">
        
        {/* HERO TITLE BLOCK */}
        <section className="text-center space-y-3 pb-2 border-b border-white/10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-pink-950/40 border border-[#ff1b6b]/20 rounded-full text-[11px] font-mono text-hamster-pink font-semibold uppercase tracking-widest leading-none">
            <Heart size={10} className="fill-current text-hamster-pink heart-pulse" /> Memorial Eterno do Chorão
          </div>
          
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-b from-white to-stone-400 bg-clip-text text-transparent px-2">
            Para o Nosso <span className="text-[#ff1b6b] drop-shadow-[0_0_15px_rgba(255,27,107,0.4)]">Chorão</span> ❤️
          </h1>
          
          <h2 className="font-handwritten text-2xl sm:text-3xl text-hamster-pink font-bold">
            Sophia para sempre no nosso coração ❤️
          </h2>
          
          <p className="max-w-2xl mx-auto text-stone-450 text-xs sm:text-sm leading-relaxed px-4">
            Comprado nas nossas <strong className="text-white">primeiras semanas de namoro</strong>, confundido com uma fêmea cheia e rebatizado como Chorão. Fortão, destemido sobrevivente de gatos e campeão do cheiro extraordinariamente peculiar do mundo!
          </p>
        </section>

        {/* EXCLUSIVE SHOWCASE BENTO INTERACTIVE ENGINE */}
        <div className="relative pt-2">
          <ShowcaseBento 
            heavenHearts={heavenHearts} 
            sendHeartToHeaven={sendHeartToHeaven} 
            showNotification={showNotification} 
          />
        </div>

        {/* TENDER SOOTHING FOOTER */}
        <footer className="text-center pt-8 pb-4 border-t border-warm-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-stone-500 font-mono italic">
            "Um hamster não fala, mas escreve histórias com a ponta de patinhas molhadas."
          </p>
          <p className="text-stone-600 font-mono">
            © {new Date().getFullYear()} — Feito com amor para o nosso ratinho.
          </p>
        </footer>

      </main>
    </div>
  );
}
