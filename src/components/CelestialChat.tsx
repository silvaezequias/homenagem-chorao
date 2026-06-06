import React, { useState } from "react";
import { Send, Sparkles, MessageCircle, Heart, Wifi, Radio, Loader2 } from "lucide-react";

export default function CelestialChat() {
  const [mood, setMood] = useState("saudosa");
  const [customMessage, setCustomMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [choraoResponse, setChoraoResponse] = useState<string | null>(null);
  const [loadingPhrase, setLoadingPhrase] = useState("");

  const loadingPhrases = [
    "Sintonizando na frequência de rádio de girassol... 🌻",
    "Chorão está afastando os gatos da nossa antena espacial... 😼",
    "Ele está escolhendo a melhor meia para se aconchegar enquanto dita o texto... 🧦",
    "Traduzindo do dialeto oficial de 'Croc-Croc' para português humano... 🐹",
    "Limpando a poeira de serragem do transmissor celeste... 📻",
    "Recebendo marquinhas de patas no receptor sagrado... 🐾"
  ];

  // Rotate loading phrases slowly
  const startLoadingAnimation = () => {
    let index = 0;
    setLoadingPhrase(loadingPhrases[0]);
    const interval = setInterval(() => {
      index = (index + 1) % loadingPhrases.length;
      setLoadingPhrase(loadingPhrases[index]);
    }, 2500);
    return interval;
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setChoraoResponse(null);
    const intervalId = startLoadingAnimation();

    try {
      const response = await fetch("/api/gemini/letter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userMood: mood,
          messageToChorao: customMessage,
          girlfriendName: "" // Will be parsed automatically inside server
        }),
      });

      const data = await response.json();
      if (data.letter) {
        setChoraoResponse(data.letter);
      } else {
        setChoraoResponse("Oi, mamãe! O sinal de rádio falhou de leve por conta de uma tempestade de sementes de girassol aqui, mas eu sigo te ouvindo! Saiba que eu te amo muito, tá? Não fica triste não!");
      }
    } catch (err) {
      console.error("Failed to connect with celestial space:", err);
      setChoraoResponse("Oi, mamãe! O sinal de rádio falhou de leve por conta de uma tempestade de sementes de girassol aqui, mas eu sigo te ouvindo! Saiba que eu te amo muito, tá? Não fica triste não!");
    } finally {
      clearInterval(intervalId);
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    setCustomMessage("");
    setChoraoResponse(null);
  };

  return (
    <div id="celestial-chat-box" className="bg-warm-card border-2 border-warm-border rounded-3xl p-6 md:p-8 relative">
      {/* Decorative radio light indicator in top right */}
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${isLoading ? "bg-amber-400 animate-ping" : "bg-emerald-500 animate-pulse"}`}></span>
        <span className="text-[10px] text-stone-500 font-mono tracking-wider flex items-center gap-1">
          <Wifi size={10} /> LINK CELESTE ATIVO
        </span>
      </div>

      <div className="text-center md:text-left mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-950/40 border border-purple-500/20 rounded-full text-xs font-mono text-purple-300 mb-2">
          <Radio size={12} className="animate-pulse" /> Sintonizador de Sementes Cósmicas
        </div>
        <h2 className="font-display text-2xl font-bold text-gray-100">
          Mande uma Mensagem para o Chorão
        </h2>
        <p className="text-stone-400 text-sm mt-1">
          Escreva como se sente ou pergunte algo ao Chorão. Nossa rádio envia a mensagem para o paraíso dos hamsters e devolve uma resposta direta dele no mesmo instante!
        </p>
      </div>

      {!choraoResponse ? (
        <form onSubmit={handleSendMessage} className="space-y-4">
          {/* Mood Selectors */}
          <div>
            <label className="block text-xs font-semibold text-stone-400 font-mono mb-2 uppercase">
              Como está o seu peito hoje?
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: "saudosa", emoji: "🥺", name: "Saudosa" },
                { id: "triste", emoji: "😢", name: "Meio Triste" },
                { id: "sorrir", emoji: "🐹", name: "Querendo Sorrir" },
                { id: "primeira-semana", emoji: "💕", name: "Romântica" }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMood(m.id)}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border flex items-center justify-center gap-2 transition-all ${
                    mood === m.id
                      ? "bg-purple-900/30 border-purple-500 text-purple-200 shadow-md"
                      : "bg-stone-900/60 border-warm-border text-stone-400 hover:text-stone-200"
                  }`}
                >
                  <span>{m.emoji}</span> {m.name}
                </button>
              ))}
            </div>
          </div>

          {/* Letter custom textarea input */}
          <div className="relative">
            <label className="block text-xs font-semibold text-stone-400 font-mono mb-2 uppercase">
              Escreva para ele aqui...
            </label>
            <textarea
              rows={4}
              maxLength={280}
              placeholder="Ex: Oi seu fedidinho... Você está gostando das meias listradas aí no céu? Sinto sua falta..."
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              disabled={isLoading}
              className="w-full bg-stone-950 border border-warm-border rounded-2xl p-4 text-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all disabled:opacity-50"
            />
            {/* Character limit tracer */}
            <span className="absolute bottom-3 right-4 font-mono text-[10px] text-stone-600">
              {customMessage.length}/280 caracteres
            </span>
          </div>

          {/* Submit container */}
          <div>
            {!isLoading ? (
              <button
                type="submit"
                disabled={!customMessage.trim()}
                className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-2xl text-sm font-extrabold shadow-lg shadow-purple-950/25 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01] disabled:opacity-40 disabled:pointer-events-none"
              >
                <Send size={16} /> Disparar Sinal para o Paraíso
              </button>
            ) : (
              <div className="bg-stone-900 border border-warm-border rounded-2xl p-6 flex flex-col items-center justify-center gap-3 animate-pulse">
                <Loader2 size={32} className="text-purple-400 animate-spin" />
                <p className="text-xs font-medium text-stone-200 font-mono text-center">
                  {loadingPhrase}
                </p>
                <span className="text-[10px] text-stone-500 font-mono animate-flicker">
                  SINAL DE RÁDIO ENCRIPTADO POR PATAS...
                </span>
              </div>
            )}
          </div>
        </form>
      ) : (
        /* Rendered response block in elegant chat view */
        <div className="space-y-4 animate-scaleUp">
          <div className="bg-[#19151c] border border-purple-950 rounded-2xl p-5 md:p-6 shadow-xl relative overflow-hidden">
            {/* Absolute visual paw stamp */}
            <div className="absolute top-1/2 right-4 text-purple-950/5 text-9xl pointer-events-none select-none transform translate-y-[-50%]">
              🐾
            </div>

            <div className="flex items-center gap-3 border-b border-purple-950/60 pb-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-purple-900/40 border border-purple-500/20 flex items-center justify-center text-2xl heart-pulse">
                🐹
              </div>
              <div>
                <h4 className="text-sm font-bold text-purple-200">Reflexão do Chorão</h4>
                <p className="text-[10px] text-stone-500 font-mono">ENVIADO DO ESPAÇO SIDERAL DAS SEMENTES</p>
              </div>
            </div>

            <p className="text-stone-200 text-sm md:text-base leading-relaxed whitespace-pre-line font-sans italic">
              "{choraoResponse}"
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={resetChat}
              className="flex-grow py-3 bg-stone-900 border border-warm-border hover:bg-stone-800 text-stone-200 rounded-xl text-xs font-bold transition-all"
            >
              🌌 Sintonizar Outro Abraço
            </button>
            <button
              onClick={() => {
                alert("Você guardou as sementes carinhosas no seu coração! ❤️");
              }}
              className="px-4 py-3 bg-purple-950 border border-purple-500/20 text-purple-300 rounded-xl text-xs font-bold hover:bg-purple-900 hover:text-white transition-all flex items-center gap-1.5"
            >
              📥 Guardar na Alma
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
