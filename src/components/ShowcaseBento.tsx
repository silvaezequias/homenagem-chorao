import React, { useState, useEffect, useRef } from "react";
import { Heart, Star, Shield, HelpCircle, Eye, Sparkles, Image, Compass, Award } from "lucide-react";

interface ShowcaseBentoProps {
  heavenHearts: number;
  sendHeartToHeaven: () => void;
  showNotification: boolean;
}

export default function ShowcaseBento({ heavenHearts, sendHeartToHeaven, showNotification }: ShowcaseBentoProps) {
  // Bento states to swap the center picture interactively
  const [activeShowcaseMode, setActiveShowcaseMode] = useState<"romantic" | "lazy" | "heaven" | "adventure">("romantic");
  const [letterOpen, setLetterOpen] = useState(true);
  const bentoContainerRef = useRef<HTMLDivElement>(null);

  // Automatic smooth scroll on load to focus perfectly on the bento book frame
  useEffect(() => {
    const timer = setTimeout(() => {
      if (bentoContainerRef.current) {
        bentoContainerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const showcaseImages = {
    romantic: {
      url: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&q=80&w=900",
      filter: "saturate-[1.1] hue-rotate-[340deg] contrast-[1.02]",
      quote: "Comprado nas nossas primeiras semanas de namoro. O início do nosso infinito. ❤️",
      name: "Chorão & O Amor Supremo",
      tag: "INÍCIO DE TUDO"
    },
    lazy: {
      url: "https://images.unsplash.com/photo-1518155317743-a7ff437dd7b0?auto=format&fit=crop&q=80&w=900",
      filter: "sepia-[0.1] contrast-[1.05] brightness-[0.98]",
      quote: "Quentinho, gordinho e roncando profundamente dentro de uma meia listrada. 💤",
      name: "Chorão Versão Preguição",
      tag: "STATUS: PREGUIÇA"
    },
    heaven: {
      url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=900",
      filter: "brightness-[1.1] saturate-[1.05] contrast-[1.05]",
      quote: "Livre no paraíso das meias infinitas, correndo de volta pra te proteger! ☁️✨",
      name: "Amigo de Luz & Paz",
      tag: "BRILHO ETERNO"
    },
    adventure: {
      url: "https://images.unsplash.com/photo-1472541640071-9a484b689fb6?auto=format&fit=crop&q=80&w=900",
      filter: "saturate-[1.2] brightness-[1.02] contrast-[1.05]",
      quote: "Escapando da gaiola para se esconder atrás da máquina e desafiar os gatos! kkkk 🐹",
      name: "Chorão Versão Sobrevivente de Gatos",
      tag: "AVENTURA ATIVA"
    }
  };

  return (
    <div 
      ref={bentoContainerRef} 
      id="immersive-bento-dashboard" 
      className="space-y-8 scroll-mt-6"
    >

      {/* Responsive Grid Layout designed to:
          - Automatically arrange nicely with perfect sizing
          - On desktop (lg), place cards to the left, centerpiece in the middle, and cards to the right
          - On tablet or smaller, place the centerpiece frame first on top, and cards underneath neatly stacked */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">
        
        {/* ================= COLUMN 1: LEFT-HAND SUPPORTIVE CARDS (lg:col-span-1) ================= */}
        {/* order-2 puts this below the centerpiece on tablet/mobile, lg:order-1 places it left on desktop */}
        <div className="order-2 lg:order-1 flex flex-col gap-6 justify-between">
          
          {/* Card A: O Mistério de Sofia (Pure Text Narrative, Clean and Ideal Size, No Button) */}
          <div className="bg-warm-card border-2 border-warm-border rounded-3xl p-6 flex flex-col justify-between backdrop-blur-md hover:border-hamster-pink/40 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-[-20%] right-[-20%] w-32 h-32 bg-hamster-pink/5 rounded-full blur-2xl group-hover:bg-hamster-pink/10 transition-colors pointer-events-none"></div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xl">🎀 ➔ ♂️</span>
                <span className="font-mono text-[9px] text-hamster-pink uppercase tracking-wider font-extrabold bg-hamster-pink/10 px-2 py-0.5 rounded-full">Gênero</span>
              </div>
              
              <h3 className="font-display text-base font-bold text-stone-100 group-hover:text-hamster-pink transition-colors">
                O Mistério de Sofia kkk
              </h3>
              
              <p className="text-xs text-stone-305 leading-relaxed font-sans">
                Lá no comecinho, achamos que era uma mocinha e batizamos de Sofia! Mas bastou crescer um pouquinho que o Chorão revelou toda a sua masculinidade nos bigodes gigantões. Ficou ainda mais icônico, divo e memorável!
              </p>
            </div>
          </div>

          {/* Card B: O Cheirinho da Felicidade (Narrative focus, No Buttons) */}
          <div className="bg-warm-card border-2 border-warm-border rounded-3xl p-6 flex flex-col justify-between backdrop-blur-md hover:border-amber-500/30 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-[-20%] left-[-20%] w-32 h-32 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors pointer-events-none"></div>
            
            <div className="space-y-3">
              <h3 className="font-display text-base font-bold text-stone-100 group-hover:text-amber-400 transition-colors">
                Fragrância Divina 🦨
              </h3>

              <p className="text-xs text-stone-305 leading-relaxed font-sans font-normal">
                Misturar xixi de hamster com serragem molhada dava o cheirinho mais exótico do universo! Uma fragrância inesquecível de pura felicidade rústica, que grudava no pulmão e fazia sua mãe gritar mais que tudo pra você limpar.
              </p>
            </div>
          </div>


        </div>

        {/* ================= COLUMN 2 & 3: THE HEART OF THE ALBUM (lg:col-span-2) ================= */}
        {/* order-1 puts this absolute centerpiece at the VERY TOP of the screen on mobile or tablet! */}
        <div className="order-1 lg:order-2 lg:col-span-2 flex flex-col justify-center">
          
          <div 
            className="relative aspect-square w-full rounded-[38px] overflow-hidden border-[6px] border-warm-border shadow-[0_0_60px_rgba(255,27,107,0.18)] group transition-all duration-300 hover:border-hamster-pink/65 bg-stone-950 cursor-pointer active:scale-95"
          >
            
            {/* The Active Showcase Image - Filling the COMPLETE central square edge-to-edge with no texts, buttons, or badges. */}
            <img
              src={'https://i.imgur.com/PCEK9vc.jpeg'}
              alt={'eu, chorão e gabrielle'}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover select-none pointer-events-none transition-all duration-700 z-0`}
            />

          </div>

        </div>

        {/* ================= COLUMN 4: RIGHT-HAND SUPPORTIVE CARDS (lg:col-span-1) ================= */}
        {/* order-3 puts this below centerpiece on tablets/mobile, lg:order-3 places it right on desktop */}
        <div className="order-3 lg:order-3 flex flex-col gap-6 justify-between">
          
          {/* Card D: O Grande Escapista (Pure Descriptive Text, Ideal Size, No Button) */}
          <div className="bg-warm-card border-2 border-warm-border rounded-3xl p-6 flex flex-col justify-between backdrop-blur-md hover:border-sky-500/30 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-[-20%] right-[-20%] w-32 h-32 bg-sky-500/5 rounded-full blur-2xl group-hover:bg-sky-500/10 transition-colors pointer-events-none"></div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xl">🐹💨</span>
                <span className="font-mono text-[9px] text-sky-400 uppercase tracking-wider font-extrabold bg-sky-950/40 px-2.5 py-0.5 rounded-full">Proeza</span>
              </div>

              <h3 className="font-display text-base font-bold text-stone-100 group-hover:text-sky-400 transition-colors">
                Missões de Fuga
              </h3>

              <p className="text-xs text-stone-305 leading-relaxed font-sans">
                Fugir pela casa gigante e se esconder perto da pia ou nos labirintos por trpas dos sofás, fazendo a mãe chorar de desespero e revirar tudo só pra achar o bagunceiro inteiro e salvo! Um mestre lendário da fuga.
              </p>
            </div>

          </div>

          {/* Card E: Dormindo na Meia (Descriptive, No Button) */}
          <div className="bg-warm-card border-2 border-warm-border rounded-3xl p-6 flex flex-col justify-between backdrop-blur-md hover:border-indigo-500/30 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-[-20%] left-[-20%] w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-colors pointer-events-none"></div>

            <div className="space-y-3">
              <img className='rounded aspect-square'  src='https://i.imgur.com/u3l3zKp.jpeg' />
            </div>
          </div>
        </div>

      </div>

      {/* ================= COLUMN 4: BOTTOM ROW (lg:col-span-4 stacked nicely) ================= */}
      {/* 3 columns on medium/large screens, perfect sizing, highly responsive, no loud block buttons */}
      <div className="order-4 grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        
        {/* Card 1: Nosso Cupido (Sentimental descriptive block, No Buttons) */}
        <div className="bg-warm-card border-2 border-warm-border rounded-3xl p-6 backdrop-blur-md hover:border-pink-500/20 hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute bottom-[-15%] right-[-15%] w-24 h-24 bg-pink-500/5 rounded-full blur-2xl group-hover:bg-pink-500/10 transition-colors pointer-events-none"></div>
          
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 border-b border-white/5 pb-2.5">
              <div className="w-8 h-8 rounded-full bg-pink-950/40 flex items-center justify-center text-lg">
                💍
              </div>
              <div>
                <h4 className="font-display text-sm font-extrabold text-stone-100 leading-none">Nosso Cupido Fiel</h4>
                <span className="text-[8px] text-hamster-pink font-mono uppercase font-bold tracking-wider">1ª SEMANA JUNTOS</span>
              </div>
            </div>

            <p className="text-xs text-stone-305 leading-relaxed font-sans">
              O Chorão marcou o nosso início de namorados. Ele foi nossa primeira responsabilidade compartilhada que cuidou do nosso carinho e presenciou cada um dos nossos sorrisos juntos!
            </p>
          </div>

          <p className="font-handwritten text-lg text-hamster-pink font-bold mt-4 pt-2.5 border-t border-white/5">
            💔 Sophia ➡️ Chorão 🐹
          </p>
        </div>

        {/* Card 2: Interactive tactile "Stamp Heart" area (Click target is integrated seamlessly into the whole card! NO blocky buttons!) */}
        <div 
          onClick={sendHeartToHeaven}
          className="relative bg-gradient-to-tr from-warm-card to-pink-950/20 border-2 border-[#ff1b6b]/40 rounded-3xl p-6 backdrop-blur-md hover:scale-[1.01] hover:border-[#ff1b6b]/70 active:scale-98 transition-all duration-305 flex flex-col justify-between cursor-pointer group select-none"
        >
          {/* Subtle heartbeat background logo glow */}
          <div className="absolute top-3 right-4 text-[#ff1b6b]/10 text-4xl font-mono select-none pointer-events-none group-hover:scale-110 transition-transform duration-500">❤️</div>
          
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5 text-hamster-pink">
              <Star size={12} className="fill-current text-hamster-pink animate-spin-slow animate-pulse" />
              <span className="font-mono text-[9px] font-extrabold uppercase tracking-widest">ÚTLIMO ADEUS</span>
            </div>
            
            <h4 className="font-display text-base font-extrabold text-stone-150 flex items-center gap-1.5 group-hover:text-hamster-pink transition-colors">
              Enviar Beijos 🐾
            </h4>
            
            <p className="text-xs text-stone-305 leading-relaxed font-sans">
              Toque em qualquer lugar deste card para enviar um beijão pro nosso querido chorão que hoje se encontra em um lugar melhor!
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono font-bold">
            <span className="text-stone-400 flex items-center gap-1">
              <Heart size={12} className="fill-current text-[#ff1b6b] animate-pulse" /> Beijos Enviados:
            </span>
            <span className="text-hamster-pink bg-pink-950/60 px-3 py-1 rounded-full border border-pink-500/20 text-xs font-black shadow-lg">
              {heavenHearts}
            </span>
          </div>
        </div>

        {/* Card 3: A Cartinha do Gordinho (Narrative handwriting block, No Buttons) */}
        <div className="bg-warm-card border-2 border-warm-border rounded-3xl p-6 backdrop-blur-md hover:border-hamster-pink/20 hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute bottom-[-15%] left-[-15%] w-24 h-24 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>

          <div className="flex items-center gap-2.5 border-b border-white/5 pb-2.5">
            <div className="w-8 h-8 rounded-full bg-stone-900/60 flex items-center justify-center text-hamster-pink text-sm">
              👼
            </div>
            <div>
              <h4 className="font-display text-sm font-extrabold text-stone-100 leading-none">Canção de Ninar</h4>
              <span className="text-[8px] text-stone-450 font-mono uppercase font-bold tracking-wider">MENSAGEM DE PAZ</span>
            </div>
          </div>
          
          <p className="font-handwritten text-xl text-stone-150 leading-relaxed italic pt-2">
            "Obrigado por ter sido a melhor mãe de hamster desse mundo, Gabrielle. Eu cuidava de você também da minha forma!."
          </p>

          <p className="text-[9px] uppercase font-mono text-stone-500 text-right mt-3 border-t border-white/5 pt-2">
             — Do seu eterno Gordinho 🐾
          </p>
        </div>

      </div>

      {/* ================= SIMULATED PHYSICAL STATIONERY LETTER FROM CHORÃO ================= */}
      <div className="pt-12 pb-4 scroll-mt-6">
        <div className="text-center space-y-2 mb-8 select-none">
          <h3 className="font-display text-2xl font-bold bg-gradient-to-b from-stone-100 to-stone-400 bg-clip-text text-transparent">
            A Cartinha Secreta do Chorão
          </h3>
          <p className="text-stone-400 text-xs sm:text-sm">
            Uma mensagem selada enviada diretamente pra você!
          </p>
        </div>

        {/* Outer stationery envelope and letter */}
        <div className="relative flex flex-col items-center max-w-3xl mx-auto">
          
          {/* Main Envelope/Letter Body - styled to look like actual vintage letter paper over dark canvas */}
          <div 
            className={`w-full bg-[#fdfaf2] text-stone-900 rounded-3xl p-6 md:p-10 shadow-[0_25px_60px_rgba(255,27,107,0.15)] border-2 border-stone-200 relative overflow-hidden transition-all duration-500 cursor-pointer select-none transform hover:-translate-y-1 ${
              letterOpen 
                ? "scale-100 rotate-0" 
                : "max-h-[140px] scale-[0.98] rotate-1 overflow-hidden hover:rotate-0"
            }`}
          >
            
            {/* Scrapbook/Letter Clutter Details */}
            {/* Paper clip rendering beautifully in CSS */}
            <div className="absolute top-4 right-10 w-4 h-12 bg-zinc-350 rounded-full border border-zinc-400/60 shadow opacity-85 rotate-12 z-20 pointer-events-none">
              <div className="absolute inset-x-1 top-2 bottom-2 border border-zinc-500/30 rounded-full"></div>
            </div>

            {/* Notebook Margin line typical of handwritten letters */}
            <div className="absolute top-0 bottom-0 left-8 md:left-12 w-[1.5px] bg-red-400/30 pointer-events-none"></div>

            {/* Simulated punch hole rings on notebook paper */}
            <div className="absolute top-6 left-2 flex flex-col gap-5 opacity-40 pointer-events-none">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="w-2.5 h-2.5 rounded-full bg-stone-750 border border-stone-400"></div>
              ))}
            </div>

            {/* Letter Content wrapper */}
            <div className="pl-6 md:pl-12 pr-4 md:pr-6 space-y-4">
              
              {!letterOpen ? (
                // Closed state Teaser text
                <div className="space-y-3 py-2">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#ff1b6b]/10 rounded text-[9px] font-mono tracking-widest text-[#ff1b6b] uppercase font-bold">
                    ✉️ CARTINHA ETERNA
                  </div>
                  <h4 className="font-handwritten text-2xl font-bold text-stone-850 leading-none">
                    "De: Chorão (Diretamente do Céu) • Para: Minha Mamãe Sophia..."
                  </h4>
                  <p className="text-xs text-stone-500 italic font-sans">
                     Toque na cartinha para abrir e desdobrar o papel celestial... ❤️
                  </p>
                </div>
              ) : (
                // Overlaid notebook style list
                <div className="space-y-5 font-sans animate-scaleUp">
                  <div className="flex justify-between items-center border-b border-stone-200/60 pb-1.5 pt-1">
                    <span className="text-[10px] font-mono text-stone-450 uppercase tracking-widest">ASS: CHOPHIA ☁️</span>
                    <span className="text-[9px] font-mono text-[#ff1b6b] font-extrabold bg-[#ff1b6b]/10 px-2 py-0.5 rounded-full">ENTREGA DIRETA</span>
                  </div>

                  <h3 className="font-handwritten text-3xl sm:text-4xl font-extrabold text-stone-950 leading-none">
                     Querida mamãe Gabrielle,
                  </h3>

                  {/* Lined paper visual paragraph layout */}
                  <div className="font-handwritten text-2xl sm:text-3xl text-stone-800 leading-relaxed space-y-4 pt-1">
                    <p className="border-b border-dashed border-stone-250 pb-2">
                       Estou te mandando essa cartinha lá do meu novo palácio celestial. Sei que às vezes a saudade vai bater forte, o seu peito vai apertar só de lembrar do meu rostinho e sei que você vai chorar de saudades de mim... Mas quero te contar um segredo: eu estou muito, muito bem aqui em cima!
                    </p>
                    <p className="border-b border-dashed border-stone-250 pb-2">
                       Aqui no céu é tudo de bom. Tem muito espaço, aqueles tuneis que você montou pra mim só que grandes e com muitas cores... e o melhor de tudo, não tem gatos correndo atrás de mim ksksks... Agora, não precisa mais se preocupar se estou passando fome ou sede, aqui tenho tudo o que quero a todo momento. 
                    </p>
                    <p className="border-b border-dashed border-stone-250 pb-2">
                       Obrigado por ter sido a melhor e mais carinhosa mamãe desse mundo inteiro. Obrigado por me dar tanto cheiro fofo, por limpar meus bigodinhos e me acolher nas suas primeiras semanas de namoro com o papai Ezequias. Vocês me ensinaram o que é o amor puro de verdade.
                    </p>
                    <p className="border-b border-dashed border-stone-250 pb-2">
                       Fico feliz que você tenha adotado mais dois irmões, o beta e o briot! Eles são muito bonitos, de verdade. Eu desejo que você cuide muito bem deles assim como cuidou de mim, sempre com muito carinho e com sua vozinha deliciosa e fofinha!!!! 
                    </p>
                    <p className="border-b border-dashed border-stone-250 pb-2">
                       Lembre-se que a nossa vida é como uma roda de hamster só que gigante, uma hora você pode tropeçar e sair rolando ((odiava quando acontecia... mas você sempre continuará correndo, mesmo que pareça que não está saindo do lugar.
                    </p>
                  </div>

                  {/* Warm tender signature block */}
                  <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-stone-200 mt-6 pt-5">

                    <div className="text-center md:text-right">
                      <p className="font-handwritten text-2xl font-black text-rose-600 leading-none">
                        Te amo para todo o sempre,
                      </p>
                      <p className="font-handwritten text-3xl sm:text-4xl font-extrabold text-stone-950 mt-1.5">
                         Seu eterno gordinho, Chorão 🐾❤️
                      </p>
                    </div>
                  </div>

                </div>
              )}

            </div>

          </div>


        </div>
      </div>

    </div>
  );
}
