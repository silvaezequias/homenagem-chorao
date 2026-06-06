import { useState } from "react";
import { Mail, Sparkles, Heart } from "lucide-react";

export default function MothersDayLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div id="mothers-day-letter-box" className="bg-warm-card border-2 border-warm-border rounded-3xl p-6 md:p-8 relative overflow-hidden transition-all duration-300 hover:border-hamster-pink/40">
      
      {/* Decorative Golden Ambient Star element */}
      <div className="absolute top-4 right-4 text-hamster-gold/20 animate-pulse">
        <Sparkles size={32} />
      </div>

      <div className="text-center max-w-lg mx-auto mb-6">
        <span className="font-mono text-xs text-hamster-gold uppercase tracking-widest bg-yellow-950/40 border border-hamster-gold/20 px-3 py-1 rounded-full inline-block">
          💝 A Lendária Cartinha à Patas
        </span>
        <h3 className="font-display text-xl md:text-2xl font-black text-gray-100 mt-2">
          O Segredo do Dia das Mães
        </h3>
        <p className="text-stone-400 text-xs md:text-sm mt-1">
          Ele não podia formular frases humanas, mas com a ajuda secreta do papai, o Chorão deixou sua marquinha de amor eterno para a mamãe. Toque para abrir o envelope!
        </p>
      </div>

      {/* Interactive Envelope Wrapper */}
      <div className="relative max-w-xl mx-auto flex items-center justify-center min-h-[280px]">
        {!isOpen ? (
          /* Closed Letter mockup */
          <div 
            onClick={() => setIsOpen(true)}
            className="w-full max-w-sm bg-[#1e1719] border-2 border-dashed border-stone-700/60 rounded-3xl p-6 text-center cursor-pointer hover:border-hamster-pink hover:bg-stone-900/60 shadow-xl transform hover:scale-102 active:scale-98 transition-all duration-300 flex flex-col items-center justify-center gap-4"
          >
            {/* Standard stamp replica */}
            <div className="w-16 h-16 rounded-full bg-slate-900 border border-warm-border flex items-center justify-center text-3xl heart-pulse">
              💌
            </div>
            
            <div>
              <p className="text-sm font-semibold text-stone-200">Destinatário: Mamãe Mais Linda do Mundo</p>
              <p className="text-xs text-stone-500 font-mono mt-1">Remetente: Chorão (ex-Sophia) direto do céu ☁️</p>
            </div>

            {/* Simulated Wax Seal Button with a pink wax style */}
            <button className="mt-2 px-4 py-2 rounded-xl bg-gradient-to-r from-rose-950 to-pink-950 border border-hamster-pink/40 text-stone-200 text-xs font-semibold hover:text-white transition-all flex items-center gap-1">
              🔥 Romper Selo de Patinhas
            </button>
          </div>
        ) : (
          /* Opened beautiful parchment letter */
          <div 
            className="w-full bg-[#fcf8f2] text-stone-850 rounded-2xl p-6 md:p-8 shadow-2xl relative select-none animate-unfold border-l-8 border-amber-600/30"
            style={{ backgroundImage: "radial-gradient(#fcf8f2 85%, #f6edd9 100%)" }}
          >
            {/* Floating Paw prints inside the letter */}
            <div className="absolute top-8 right-8 text-amber-900/10 text-5xl transform rotate-12 pointer-events-none select-none">🐾</div>
            <div className="absolute bottom-12 left-8 text-amber-900/10 text-6xl transform -rotate-45 pointer-events-none select-none">🐾</div>
            <div className="absolute top-1/2 right-12 text-amber-900/10 text-4xl transform rotate-45 pointer-events-none select-none">🐾</div>

            {/* Letter Headings using imported high-quality visual text font Caveat */}
            <div className="font-handwritten text-xl md:text-2xl font-bold text-amber-950 mb-4 border-b border-amber-900/15 pb-2 flex items-center justify-between">
              <span>Para: Minha Mamãe Querida 💖</span>
              <span className="text-sm font-mono text-amber-800/60 font-normal">Dia das Mães Eterno</span>
            </div>

            {/* Body using beautiful Caveat cursive */}
            <div className="font-handwritten text-lg md:text-xl text-stone-800 leading-relaxed space-y-4">
              <p>
                Oi, mamãe! Eu sei que eu era bem pequenininho, não sabia falar a sua língua de gigante, e meu dia consistia basicamente em cavar, correr e roer coisas aleatórias kkkk.
              </p>
              <p>
                Mas eu tinha olhos bem pretinhos e via tudo: via como você voltava cansada, via quando seu coração ficava meio cinza e triste e, principalmente, <strong>lembro como o papai me pedia para cuidar de você enquanto ele estivesse longe.</strong>
              </p>
              <p>
                Eu fiz meu melhor! Eu deitava na sua mão, rastejava pelas meias quentinhas que você costumava me arrumar e tentava fazer você esquecer o mundo lá fora por um minutinho. Eu tinha aquele cheiro bravo de hamster selvagem kkkk, mas sei que você me amava com cheiro e tudo!
              </p>
              <p>
                Obrigado por ter me comprado logo na primeira semana de namoro de vocês. Foi o melhor abrigo que um 'hamster disfarçado de Sophia' poderia ter sonhado. Hoje eu moro nas nuvens de girassol, mas continuo mandando vibrações lindas pras suas mãos.
              </p>
              <p className="font-bold text-amber-900 text-center pt-2">
                Amo você com cada minúscula batida do meu peito! 🐾
              </p>
            </div>

            {/* Letter Signoff with a cute custom heart and paw imprint */}
            <div className="mt-6 pt-4 border-t border-amber-900/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-stone-600">
              <span className="font-handwritten text-base italic text-amber-800">
                Escrito à próprias patas (e com ajuda do papai)
              </span>
              
              <div className="flex items-center gap-2">
                <span className="font-handwritten text-xl font-bold text-amber-950">Chorão</span>
                <span className="text-2xl">🐾🐾</span>
              </div>
            </div>

            {/* Mini Toggle back button to fold the letter back */}
            <button 
              onClick={() => setIsOpen(false)}
              className="mt-6 w-full py-1.5 bg-amber-900/10 hover:bg-amber-900/20 text-amber-900 font-mono text-[10px] rounded-lg tracking-wider uppercase"
            >
              ↩ Guardar no Envelope Virtual
            </button>
          </div>
        )}
      </div>

      <style>{`
        .animate-unfold {
          animation: unfoldEffect 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes unfoldEffect {
          0% {
            transform: perspective(600px) rotateX(-20deg) scale(0.95);
            opacity: 0;
          }
          100% {
            transform: perspective(600px) rotateX(0deg) scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
