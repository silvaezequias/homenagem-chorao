import { useState } from "react";
import { Award, ShieldAlert, Sparkles, Home, Heart, Compass, Check } from "lucide-react";

interface StoryCard {
  id: string;
  title: string;
  emoji: string;
  narrator: "Nós" | "Chorão" | "Duo";
  quote: string;
  narration: string;
  interactiveType: "flex" | "maze" | "socks" | "cats" | "smell";
}

export default function StoryTime() {
  const [activeTab, setActiveTab] = useState<string>("primeira-semana");
  
  // Interactive States
  const [isSophiaFlipped, setIsSophiaFlipped] = useState(false);
  const [houseEscapeResult, setHouseEscapeResult] = useState<string>("");
  const [sockSelected, setSockSelected] = useState<string>("");
  const [catDodgeSuccess, setCatDodgeSuccess] = useState<boolean | null>(null);
  const [smellReaction, setSmellReaction] = useState<string>("");

  const storyChapters = [
    {
      id: "primeira-semana",
      title: "Primeira Semana",
      emoji: "💕",
      titleText: "Nossos primeiros dias e o primeiro pet juntos",
      speaker: "Nós (Eu & Chorão)",
      text: "Lembra quando a gente comprou ele? Estávamos namorando há apenas uma semana! Época em que tudo era novo, borboletas no estômago, e de repente pensamos: 'Sim, precisamos de um bichinho'. Ele foi o nosso primeiro filho de pelos!",
      chorãoInsert: "E cá entre nós, eu já cheguei sabendo que vocês iam durar para sempre. Fui o cupido no formato de bola de serragem quentinha!",
    },
    {
      id: "sophia",
      title: "O Caso Sophia",
      emoji: "🎀",
      titleText: "Sophia, a fêmea que virou Chorão",
      speaker: "Eu (com um palpite do Chorão)",
      text: "No petshop disseram que era fêmea kkkkkk. Nomeamos de Sophia, colocávamos a maior banca nela. Passou um bom tempo sendo chamada de Sophia e a gente achando ela super meiga...",
      customElement: "sophia"
    },
    {
      id: "fugas",
      title: "O Sobrevivente",
      emoji: "🐈",
      titleText: "O cão cão da casa: Fugindo dos gatos e se perdendo",
      speaker: "Nós",
      text: "De chorar ele só tinha o nome mesmo! Porque o bicho era durão de verdade. Ele passava por cada apuro que ó... fugia dos gatos com manobras de cinema e se perdia por aquela casa que parecia um condomínio imenso pra ele kkkkk.",
      customElement: "fugas"
    },
    {
      id: "reformas",
      title: "Condomínio Novo",
      emoji: "🏡",
      titleText: "As eternas reformas da Casinha e as Meias",
      speaker: "Chorão",
      text: "Meu pai era arquiteto oficial do meu palácio! Minha gaiola passou por mais reformas que o próprio Palácio de Versalhes. Ganhei escadas, andares e, o melhor de tudo: AS MEIAS kkkkkk. Dormir em meias era o áuge da realeza hamster!",
      customElement: "reformas"
    },
    {
      id: "amor",
      title: "O Protetor",
      emoji: "🛡️",
      titleText: "Cuidando de você quando eu não estava por perto",
      speaker: "Duo (Eu & Chorão)",
      text: "Chorão não sabia falar, e cá entre nós, ele tinha um cheiro que misturava serragem molhada e queijo envelhecido kkkk bem bravo mesmo! Mas eu amava aquele cheirinho, porque aquele cheiro era ele. E o mais importante de tudo...",
      textContinued: "Nas noites em que eu não podia estar perto de você, o Chorão assumia o posto de cavaleiro fiel. Ele sentia quando você estava triste, subia nas suas mãos para te fazer rir e trazia aquele conforto puro que só ele sabia dar.",
      customElement: "amor"
    }
  ];

  return (
    <div id="story-section" className="bg-warm-card border-2 border-warm-border rounded-3xl p-6 md:p-8 relative">
      <div className="absolute -top-3 left-8 bg-hamster-pink px-4 py-1 rounded-full text-xs font-semibold text-white tracking-wider uppercase shadow-md flex items-center gap-1">
        <Sparkles size={12} className="animate-spin-slow" /> Crônicas de Sophia ao Chorão
      </div>

      <div className="text-center md:text-left mb-6 mt-2">
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-gray-100">
          Nossa História Com o Chorão
        </h2>
        <p className="text-stone-400 text-sm mt-1">
          Histórias contadas desajeitadamente pelo papai e por mim, direto do céu dos hamsters. Clique nos capítulos!
        </p>
      </div>

      {/* Chapter Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-3 mb-6 scrollbar-thin">
        {storyChapters.map((ch) => (
          <button
            key={ch.id}
            onClick={() => setActiveTab(ch.id)}
            className={`px-4 py-2 rounded-2xl text-xs md:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === ch.id
                ? "bg-gradient-to-r from-hamster-pink to-rose-500 text-white shadow-lg shadow-hamster-pink/20 scale-102"
                : "bg-stone-900/60 border border-warm-border text-stone-400 hover:text-stone-200"
            }`}
          >
            <span>{ch.emoji}</span> {ch.title}
          </button>
        ))}
      </div>

      {/* Main Chapter Content display */}
      <div className="min-h-[280px]">
        {storyChapters.map((ch) => {
          if (ch.id !== activeTab) return null;
          return (
            <div key={ch.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start animate-fadeIn">
              
              {/* Context Block - left 7 columns */}
              <div className="md:col-span-7 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs bg-stone-900 border border-warm-border px-2 py-0.5 rounded-md text-hamster-pink font-semibold">
                    🗣️ Narrador: {ch.speaker || "Nós"}
                  </span>
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-white tracking-tight">
                  {ch.titleText}
                </h3>
                <p className="text-stone-300 leading-relaxed text-sm md:text-base">
                  {ch.text}
                </p>
                {ch.textContinued && (
                  <p className="text-stone-300 leading-relaxed text-sm md:text-base">
                    {ch.textContinued}
                  </p>
                )}

                {ch.chorãoInsert && (
                  <div className="bg-[#1f1618] border-l-4 border-hamster-pink p-3 rounded-r-xl italic text-sm text-stone-300 mt-2">
                    <span className="font-bold text-hamster-pink not-italic block text-xs uppercase mb-1">🐹 Chorão Comenta:</span>
                    "{ch.chorãoInsert}"
                  </div>
                )}
              </div>

              {/* Interactive Module - right 5 columns */}
              <div className="md:col-span-5 bg-stone-950 border border-warm-border p-5 rounded-2xl shadow-inner text-center self-stretch flex flex-col justify-center min-h-[220px]">
                
                {/* 1. SOPHIA GENDER CHECK ACCORDING TO SPECS */}
                {ch.id === "sophia" && (
                  <div className="space-y-4">
                    <span className="text-3xl">🎀 ➔ ♂️</span>
                    <p className="text-xs text-stone-400 font-mono">
                      No papel ela era Sophia, usava tiara invisível. Vamos checar a verdade?
                    </p>
                    
                    {!isSophiaFlipped ? (
                      <button
                        onClick={() => setIsSophiaFlipped(true)}
                        className="w-full py-2.5 px-4 rounded-xl bg-purple-600 text-white font-semibold text-xs hover:bg-purple-500 transition-all cursor-pointer hover:shadow-lg"
                      >
                        🔎 Examinar Sophi... digo, Chorão!
                      </button>
                    ) : (
                      <div className="bg-stone-900 border border-purple-500/20 p-3 rounded-xl animate-scaleUp">
                        <p className="text-xs text-purple-300 font-mono mb-2">
                          [REGISTRO MÉDICO VIRTUAL]
                        </p>
                        <p className="text-sm font-bold text-white text-center">
                          "Espera... cadê o vestido? KKKKKK Ele é um macho barbado! Sophia oficialmente demitida!"
                        </p>
                        <p className="text-xs text-hamster-pink font-semibold mt-2">
                          ➔ Nascia o lendário Chorão! 🐹🏅
                        </p>
                        <button
                          onClick={() => setIsSophiaFlipped(false)}
                          className="mt-3 text-[10px] text-stone-500 hover:text-stone-300 underline"
                        >
                          Jogar de novo kkkk
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* 2. SURVIVING MOCK ESCAPES */}
                {ch.id === "fugas" && (
                  <div className="space-y-3">
                    <span className="text-3xl">😼 🐹 🗺️</span>
                    <p className="text-xs text-stone-400 font-mono">
                      Ajude Chorão a sobreviver aos perigos da super casa!
                    </p>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setCatDodgeSuccess(true);
                          setHouseEscapeResult("");
                        }}
                        className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          catDodgeSuccess === true 
                            ? "bg-emerald-950 border-emerald-500 text-emerald-300"
                            : "bg-stone-900 border-warm-border text-stone-300 hover:border-stone-700"
                        }`}
                      >
                        ⚡ Desviar do Gato
                      </button>
                      <button
                        onClick={() => {
                          setHouseEscapeResult(
                            "Ele fugiu da gaiola e sumiu! Depois de 3 horas de desespero procurando pela casa imensa alemã, encontramos ele roncando feliz dentro do sapato kkkkk!"
                          );
                          setCatDodgeSuccess(null);
                        }}
                        className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          houseEscapeResult !== ""
                            ? "bg-orange-950 border-orange-500 text-orange-300"
                            : "bg-stone-900 border-warm-border text-stone-300 hover:border-stone-700"
                        }`}
                      >
                        🔍 Sair da Gaiola
                      </button>
                    </div>

                    {catDodgeSuccess && (
                      <div className="bg-emerald-950/40 border border-emerald-500/20 p-3 rounded-lg text-xs text-emerald-300 animate-scaleUp">
                        <strong>Nível de Fuga Máximo!</strong> Chorão usou corrida ultra-rápida de hamster e deu um drible desconcertante no gato invisível! 🏆
                      </div>
                    )}

                    {houseEscapeResult && (
                      <div className="bg-orange-950/40 border border-orange-500/20 p-2.5 rounded-lg text-[11px] text-orange-200 animate-scaleUp leading-snug">
                        {houseEscapeResult}
                      </div>
                    )}
                  </div>
                )}

                {/* 3. RENOVATIONS & SOCKS ACCORDING TO USER REQUIREMENT */}
                {ch.id === "reformas" && (
                  <div className="space-y-3 text-left">
                    <p className="text-xs text-stone-400 text-center font-mono">
                      Selecione um conforto que Chorão ganhou na casinha dele:
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: "meia_listrada", name: "🧦 Meia Quentinha", r: "O favorito absoluto de Chorão! Ele entrava e parecia um casulo quentinho de amor." },
                        { id: "roda_luxo", name: "🎡 Roda de F1", r: "A casinha reformada ganhou uma roda super veloz onde ele corria às 3 da manhã fazendo um barulho terrível!" },
                        { id: "mansão", name: "🏰 Condomínio Duplo", r: "Cada andar representava um império de sementes montado especialmente por nós dois." },
                        { id: "serragem", name: "🍂 Serragem Premium", r: "Perfeita para cavar buracos profundos e fingir que era um mineiro lendário." }
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setSockSelected(item.r)}
                          className={`p-2 rounded-lg text-[11px] font-medium border text-center transition-all ${
                            sockSelected === item.r
                              ? "bg-hamster-pink text-white border-hamster-pink"
                              : "bg-stone-900 border-warm-border text-stone-300 hover:border-stone-600"
                          }`}
                        >
                          {item.name}
                        </button>
                      ))}
                    </div>

                    {sockSelected && (
                      <div className="bg-[#1f1618] border-l-4 border-hamster-pink p-2.5 rounded-r-lg text-xs text-stone-200 mt-2 animate-scaleUp">
                        {sockSelected}
                      </div>
                    )}
                  </div>
                )}

                {/* 4. SMELL VS LOVE ACCORDING TO REQUIRED COMPANION TACTICS */}
                {ch.id === "amor" && (
                  <div className="space-y-3">
                    <span className="text-3xl">👃 🧦 💕</span>
                    <p className="text-xs text-stone-400 font-mono">
                      O amor de verdade supera o pior dos perfumes de hamster!
                    </p>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setSmellReaction("A gente brincava que ele tinha um perfume próprio chamado 'Eau de Serragem Exclusif'. Era forte kkkkk, mas o abraço dele valia por mil essências de lavanda!")}
                        className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          smellReaction.includes("Eau de Serragem")
                            ? "bg-slate-900 border-hamster-pink text-white"
                            : "bg-stone-900 border-warm-border text-stone-300"
                        }`}
                      >
                        🦨 Cheirar Chorão
                      </button>
                      <button
                        onClick={() => setSmellReaction("Enquanto eu não estava perto, você pegava ele deitadinho, e ele confortava seu coração instantaneamente. Ele era nosso anjinho da guarda sob medida.")}
                        className={`flex-1 py-1 px-1 rounded-xl text-xs font-semibold border transition-all ${
                          smellReaction.includes("anjinho de guarda")
                            ? "bg-slate-900 border-hamster-pink text-white"
                            : "bg-stone-900 border-warm-border text-stone-300"
                        }`}
                      >
                        💂 Sentir o Conforto
                      </button>
                    </div>

                    {smellReaction && (
                      <p className="bg-[#19191d] border border-stone-800 p-2.5 rounded-lg text-xs text-stone-300 mt-2 animate-scaleUp">
                        {smellReaction}
                      </p>
                    )}
                  </div>
                )}

                {/* BASE TAB CHIEF STABLEFALLBACK */}
                {ch.id === "primeira-semana" && (
                  <div className="space-y-2 text-center p-3">
                    <div className="w-16 h-16 bg-pink-900/30 border border-hamster-pink/40 rounded-full flex items-center justify-center mx-auto text-3xl heart-pulse">
                      💍
                    </div>
                    <p className="text-xs text-stone-300 font-medium">
                      "Comprado na primeira semana de namoro oficial."
                    </p>
                    <p className="text-[11px] text-stone-500 font-mono">
                      Um namoro que começou trazendo amor em dobro desde o primeiro dia!
                    </p>
                  </div>
                )}

              </div>
            </div>
          );
        })}
      </div>
      
      <style>{`
        .animate-fadeIn {
          animation: fIn 0.5s forwards ease-out;
        }
        .animate-scaleUp {
          animation: sUp 0.35s forwards cubic-bezier(0.18, 0.89, 0.32, 1.28);
        }
        @keyframes fIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes sUp {
          from { opacity: 0; transform: scale(0.92); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
