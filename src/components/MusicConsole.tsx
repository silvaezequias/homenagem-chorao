import { useState, useRef, useEffect } from "react";
import { Music, Volume2, VolumeX, Heart, Sparkles, Smile, Radio } from "lucide-react";

export default function MusicConsole() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSound, setCurrentSound] = useState<"lullaby" | "purr" | "chew">("lullaby");
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthIntervalRef = useRef<number | null>(null);

  // Initialize AudioContext
  const getAudioContext = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  // Synthesize soft, warm, angelic piano chord progression for sleepy hamster lullaby
  const playCelestialChord = (ctx: AudioContext, time: number, freq: number, duration: number) => {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, time);

    // Warm lowpass filter to make it sound like a soft ambient toy piano
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(800, time);

    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(0.08, time + 0.1); // soft attack
    gainNode.gain.exponentialRampToValueAtTime(0.0001, time + duration); // smooth decay

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + duration);
  };

  // Safe sound constructor
  const triggerHamsterChew = () => {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Quick burst of high-pitched soft click
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = "triangle";
    osc.frequency.setValueAtTime(4000 + Math.random() * 2000, now);
    
    gainNode.gain.setValueAtTime(0.02, now);
    gainNode.gain.exponentialRampToValueAtTime(0.00001, now + 0.04);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.05);
  };

  const triggerTinyPurr = () => {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = "sine";
    // Soft low frequency vibrating purr
    osc.frequency.setValueAtTime(120 + Math.sin(now * 50) * 10, now);
    
    gainNode.gain.setValueAtTime(0.04, now);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.16);
  };

  // Main sound scheduler loop
  useEffect(() => {
    if (isPlaying) {
      const ctx = getAudioContext();

      if (currentSound === "lullaby") {
        // Pentatonic beautiful notes: C4, D4, E4, G4, A4, C5
        const melody = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
        let step = 0;

        // Schedule melody cycles
        const intervalId = window.setInterval(() => {
          const now = ctx.currentTime;
          // Play a nice arpeggio chord note
          const noteIndex = step % melody.length;
          const rootNote = melody[noteIndex];
          
          // Play root note
          playCelestialChord(ctx, now, rootNote, 2.5);
          
          // Occasionally add a sweet third or fifth harmony
          if (step % 3 === 0) {
            const harmony = melody[(noteIndex + 2) % melody.length] * 2;
            playCelestialChord(ctx, now + 0.25, harmony, 2.0);
          }
          
          // Soft sleep bass note on beat 0 and 4
          if (step % 4 === 0) {
            const bass = melody[step % 3] / 2;
            playCelestialChord(ctx, now, bass, 3.5);
          }

          step++;
        }, 1200);

        synthIntervalRef.current = intervalId;
      } else if (currentSound === "purr") {
        const intervalId = window.setInterval(() => {
          triggerTinyPurr();
          if (Math.random() > 0.4) {
            triggerTinyPurr();
          }
        }, 220);
        synthIntervalRef.current = intervalId;
      } else if (currentSound === "chew") {
        const intervalId = window.setInterval(() => {
          // hamsters chew in small double bursts
          triggerHamsterChew();
          setTimeout(() => triggerHamsterChew(), 60);
          if (Math.random() > 0.6) {
            setTimeout(() => triggerHamsterChew(), 120);
          }
        }, 350);
        synthIntervalRef.current = intervalId;
      }
    } else {
      if (synthIntervalRef.current) {
        clearInterval(synthIntervalRef.current);
        synthIntervalRef.current = null;
      }
    }

    return () => {
      if (synthIntervalRef.current) {
        clearInterval(synthIntervalRef.current);
        synthIntervalRef.current = null;
      }
    };
  }, [isPlaying, currentSound]);

  // Clean up on component unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const togglePlayback = () => {
    // Resume context first
    try {
      getAudioContext();
    } catch (e) {
      console.warn("Failed to initialize system speaker:", e);
    }
    setIsPlaying(!isPlaying);
  };

  const changeSoundMode = (mode: "lullaby" | "purr" | "chew") => {
    setCurrentSound(mode);
    setIsPlaying(true);
  };

  return (
    <div id="music-console" className="bg-warm-card border-2 border-warm-border rounded-3xl p-6 shadow-xl relative overflow-hidden transition-all duration-300 hover:border-hamster-pink/40">
      {/* Absolute faint background hearts */}
      <div className="absolute top-2 right-2 text-hamster-pink/10 text-9xl pointer-events-none select-none">
        📻
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
        {/* Animated spinning Vinyl/Disc representer */}
        <div className="relative flex-shrink-0">
          <div 
            className={`w-24 h-24 rounded-full bg-stone-900 border-4 border-stone-800 flex items-center justify-center shadow-lg relative ${isPlaying ? "spin-slow" : "opacity-80"}`}
          >
            {/* Grooves on the vinyl */}
            <div className="absolute inset-2 rounded-full border border-stone-800/60"></div>
            <div className="absolute inset-4 rounded-full border border-stone-700/40"></div>
            <div className="absolute inset-6 rounded-full border border-stone-800/80"></div>
            
            {/* Center label */}
            <div className={`w-8 h-8 rounded-full bg-hamster-pink flex items-center justify-center text-[10px] text-white font-bold`}>
              🐹
            </div>
          </div>
          
          {/* Tone-arm that sits on the vinyl if playing */}
          <div 
            className="absolute -top-1 -right-1 w-8 h-12 border-t-2 border-r-2 border-stone-400 rounded-tr-lg origin-top-left transition-transform duration-500"
            style={{
              transform: isPlaying ? "rotate(15deg) translate(2px, 0)" : "rotate(-10deg)"
            }}
          ></div>
        </div>

        {/* Info & Controls */}
        <div className="flex-grow text-center md:text-left">
          <span className="font-mono text-xs text-hamster-pink uppercase tracking-widest flex items-center justify-center md:justify-start gap-1">
            <Radio size={12} className={isPlaying ? "animate-pulse" : ""} /> Sintonia Celeste do Chorão
          </span>
          <h3 className="font-display text-xl font-bold text-gray-100 mt-1">
            {currentSound === "lullaby" && "✨ Caixinha de Música Cósmica"}
            {currentSound === "purr" && "🛌 Ronronar Quentinho das Meias"}
            {currentSound === "chew" && "🌾 Croc-Croc Supremo de Lembrança"}
          </h3>
          <p className="text-stone-400 text-sm mt-1 max-w-md">
            {currentSound === "lullaby" && "Arpejos de ninar gerados em tempo real na frequência do amor hamster."}
            {currentSound === "purr" && "A vibração macia e tranquila de quando ele dormia aninhado no frio."}
            {currentSound === "chew" && "O som clássico mais amado: ele roendo e mastigando futilidades."}
          </p>

          <div className="flex flex-wrap gap-2 mt-4 justify-center md:justify-start">
            <button
              onClick={() => changeSoundMode("lullaby")}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                currentSound === "lullaby" 
                  ? "bg-hamster-pink text-white shadow-md shadow-hamster-pink/20" 
                  : "bg-[#20181b] border border-warm-border text-stone-300 hover:text-white"
              }`}
            >
              🌌 Melodia
            </button>
            <button
              onClick={() => changeSoundMode("purr")}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                currentSound === "purr" 
                  ? "bg-hamster-pink text-white shadow-md shadow-hamster-pink/20" 
                  : "bg-[#20181b] border border-warm-border text-stone-300 hover:text-white"
              }`}
            >
              😴 Ronrom
            </button>
            <button
              onClick={() => changeSoundMode("chew")}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                currentSound === "chew" 
                  ? "bg-hamster-pink text-white shadow-md shadow-hamster-pink/20" 
                  : "bg-[#20181b] border border-warm-border text-stone-300 hover:text-white"
              }`}
            >
              🌻 Croc-Croc
            </button>
          </div>
        </div>

        {/* Master Play/Stop Button representing standard interaction */}
        <div className="flex-shrink-0 flex items-center gap-2">
          <button
            onClick={togglePlayback}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
              isPlaying
                ? "bg-zinc-800 text-hamster-pink hover:bg-zinc-700 animate-pulse border border-hamster-pink/30"
                : "bg-hamster-pink text-white hover:bg-opacity-90 shadow-lg shadow-hamster-pink/30 hover:scale-105 active:scale-95"
            }`}
            title={isPlaying ? "Desligar sons" : "Ligar sons"}
          >
            {isPlaying ? <VolumeX size={24} /> : <Volume2 size={24} />}
          </button>
        </div>
      </div>
    </div>
  );
}
