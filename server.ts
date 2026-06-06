import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Gemini API initialized successfully!");
  } catch (error) {
    console.error("Failed to initialize Gemini API:", error);
  }
} else {
  console.warn(
    "GEMINI_API_KEY is missing or carries placeholder value; running in fallback mode.",
  );
}

// API endpoint to talk to Chorão
app.post("/api/gemini/letter", async (req, res) => {
  const { userMood, messageToChorao, girlfriendName } = req.body;

  const gfName = girlfriendName || "meu amor";

  const fallbackLetters = [
    `Oi, ${gfName}! É o Chorão! Vi que você lembrou de mim hoje. Queria te dizer que aqui no céu dos hamsters está tudo lindo! Ganhei um saco gigante de meias quentinhas pretendendo tirar o melhor cochilo do mundo. E adivinha? Aqui eu não tenho cheiro ruim de serragem molhada, agora eu cheiro a algodão doce! Mas o mais importante: eu continuo cuidando de você enquanto ele está aí do seu lado. Fica bem, tá? Amo você, assinado: Suas Patinhas.`,
    `Oi, mamãe! Aqui é o Chorão (ou Sophia, depende de qual dia da semana você lembrar de mim, kkkk). Não fica triste, tá? Eu amava quando você me pegava e eu servia de conforto. Pode ter certeza que fiz meu dever supremo cuidando de você na ausência do meu pai. Agora estou correndo em alta velocidade em uma roda de ouro, sem gatos por perto! Te amo muito!`,
    `Mamãe! Chorão falando direto da nuvem de sementes de girassol! Sabia que eu guardei cada meia que vocês me deram? Elas são as camas mais famosas daqui! Vi que você mandou carinho pra mim hoje. Obrigado por ter me comprado na primeira semana de namoro de vocês, foi o melhor início de vida que eu poderia ter pedido. Estarei sempre no seu coração.`,
  ];

  if (!ai) {
    // Return a random heartwarming fallback letter if API key is not ready
    const index = Math.floor(Math.random() * fallbackLetters.length);
    return res.json({ letter: fallbackLetters[index], isFallback: true });
  }

  try {
    const prompt = `Você é o hamster falecido chamado Chorão (que por muito tempo na primeira semana de namoro foi chamado de Sophia por ser confundido com fêmea).
Esse site é uma homenagem feita pelo seu dono (o namorado dela) e você (Chorão) para confortar a namorada dele (a dona do Chorão, que o amava profundamente).

Fatos importantes do Chorão para usar na mensagem, com humor leve e muito carinho (fale de forma informal, carinhosa, divertida, usando expressões brasileiras bem descontraídas e "gírias de hamster" de forma cômica):
- Chorão foi o primeiro pet deles juntos, comprado na primeira semana de namoro.
- Ele foi confundido com uma fêmea e nomeado "Sophia", até que descobriram que era macho e virou "Chorão".
- Ele era forte, destemido e sobrevivente de vários perigos: já fugiu de gatos invisíveis, se perdeu pela imensa casa logo que saía da gaiola (comédia total).
- A casinha dele passou por várias reformas gloriosas (quase um condomínio fechado).
- Ele ganhou meias quentinhas para dormir confortável e quentinho.
- Ele amava cuidar de sua dona, servindo como conforto e amor incondicional quando ela se sentia triste ou sozinha.
- O namorado amava ele demais, mesmo com o cheirinho bem duvidoso e horroroso que ele tinha (serragem, hamster suado, etc. brinque com isso de forma carinhosa).
- Ele não falava, mas já fez uma cartinha à mão (ou melhor, à patas!) no Dia das Mães para mostrar sua devoção.

Agora, ela escreveu o seguinte para você:
"Estado de espírito e sentimentos dela: ${userMood || "saudosa"}
Mensagem pessoal dela para você: ${messageToChorao || "Sinto sua falta, meu amiguinho."}"

Escreva uma resposta do Chorão diretamente para ela. Use o mesmo tom informal de bate-papo, emocionante mas cheio de piadas sobre o passado (como fugir dos gatos, o cheiro horroroso que foi limpo no céu, o quão quentinhas as meias eram, e o quanto ele ama ela). Conforte-a, diga que o namorado está cuidando super bem dela agora, e prometa que suas patinhas estão sempre vigiando-a lá de cima. Assine com amor e carinho pelas marcas de patas. Torne o texto marcante, emocionante e divertido ao mesmo tempo.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const letterText = response.text || fallbackLetters[0];
    return res.json({ letter: letterText, isFallback: false });
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    const index = Math.floor(Math.random() * fallbackLetters.length);
    return res.json({
      letter: fallbackLetters[index],
      isFallback: true,
      error: String(error),
    });
  }
});

// Start Vite server during development
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

start();
