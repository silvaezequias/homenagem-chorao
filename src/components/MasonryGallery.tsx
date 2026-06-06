import React, { useState, useEffect } from "react";
import { Camera, Plus, Trash2, Heart, ZoomIn, Eye, Sparkles } from "lucide-react";
import { MemoryImage } from "../types";

export default function MasonryGallery() {
  const [images, setImages] = useState<MemoryImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<MemoryImage | null>(null);
  const [newCaption, setNewCaption] = useState("");

  // Base pre-seeded illustrated aesthetic placeholder memories representing the specifications
  const defaultMemories: MemoryImage[] = [
    {
      id: "seed-1",
      url: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&q=80&w=600",
      caption: "Primeiro dia em casa! Quando ainda achávamos que o Chorão era a meiga 'Sophia' 🎀",
      date: "Primeira Semana de Namoro"
    },
    {
      id: "seed-2",
      url: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=600",
      caption: "Cochilo supremo! Durmindo quentinho todo enfiado na meia listrada que a mamãe deu 🧦",
      date: "Inverno Aconchegante"
    },
    {
      id: "seed-3",
      url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600",
      caption: "O sobrevivente nato encarando os perigos da imensa casa após fugir da gaiola kkk 🏆",
      date: "Dia de Descoberta"
    },
    {
      id: "seed-4",
      url: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=600",
      caption: "Nova casinha reformada! Fiscalizando as obras e testando o novo andar duplo 🏰",
      date: "Reforma Gloriosa"
    },
    {
      id: "seed-5",
      url: "https://images.unsplash.com/photo-1472491235688-bdc81a63246e?auto=format&fit=crop&q=80&w=600",
      caption: "Aquele cheirinho horrível de serragem molhada, mas que representava o maior amor do mundo! 🦨💖",
      date: "Cotidiano de Carinho"
    }
  ];

  // Load custom user memories from localStorage on startup
  useEffect(() => {
    try {
      const stored = localStorage.getItem("chorao_gallery_images");
      if (stored) {
        const parsed = JSON.parse(stored) as MemoryImage[];
        // Combine default seeds with stored custom memories
        setImages([...parsed, ...defaultMemories]);
      } else {
        setImages(defaultMemories);
      }
    } catch (e) {
      console.error("Failed to load local storage images:", e);
      setImages(defaultMemories);
    }
  }, []);

  // Sync custom memories to localStorage
  const saveCustomMemories = (customOnly: MemoryImage[]) => {
    try {
      localStorage.setItem("chorao_gallery_images", JSON.stringify(customOnly));
    } catch (e) {
      console.error("Failed to save images to local storage:", e);
    }
  };

  // Handle local file uploads
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();

    reader.onload = (event) => {
      const base64Url = event.target?.result as string;
      if (!base64Url) return;

      const newImage: MemoryImage = {
        id: `user-${Date.now()}-${Math.random()}`,
        url: base64Url,
        caption: newCaption.trim() || `Nova lembrança linda do Chorão tirada do rolo de câmera 🐹✨`,
        date: new Date().toLocaleDateString("pt-BR"),
        isCustom: true
      };

      const customOnly = images.filter(img => img.isCustom);
      const updatedCustom = [newImage, ...customOnly];
      
      saveCustomMemories(updatedCustom);
      setImages([newImage, ...images]);
      
      // Reset inputs
      setNewCaption("");
      // Launch a small heart burst notification feeling
      console.log("Memory uploaded successfully!");
    };

    reader.readAsDataURL(file);
  };

  // Delete a uploaded memory
  const handleDeleteMemory = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid opening lightbox
    if (!window.confirm("Quer mesmo apagar esta lembrança linda?")) return;

    const updatedImages = images.filter(img => img.id !== id);
    setImages(updatedImages);

    const customOnly = updatedImages.filter(img => img.isCustom);
    saveCustomMemories(customOnly);

    if (selectedImage?.id === id) {
      setSelectedImage(null);
    }
  };

  return (
    <div id="gallery-container" className="space-y-6">
      {/* Upload Form and Title */}
      <div className="bg-warm-card border-2 border-warm-border rounded-3xl p-6 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-950/40 border border-hamster-pink/20 rounded-full text-xs font-mono text-hamster-pink mb-2">
            <Camera size={12} /> Álbum de Memórias
          </div>
          <h2 className="font-display text-2xl font-bold text-gray-100">
            Mural da Vida do Chorão
          </h2>
          <p className="text-stone-400 text-sm mt-1 max-w-md">
            Espaço reservado para bastantes fotos! Abaixo estão as ilustrações históricas, mas você pode subir fotos REAIS dele para eternizar aqui.
          </p>
        </div>

        {/* Dynamic File Uploader input card */}
        <div className="w-full lg:w-auto bg-stone-900 border border-warm-border p-4 rounded-2xl flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <input
            type="text"
            placeholder="Legenda para a foto..."
            value={newCaption}
            onChange={(e) => setNewCaption(e.target.value)}
            className="bg-stone-950 border border-warm-border px-3 py-2 rounded-xl text-stone-200 text-xs focus:outline-none focus:ring-1 focus:ring-hamster-pink flex-grow w-full sm:w-48"
          />
          
          <label className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-hamster-pink to-rose-500 hover:from-rose-500 hover:to-hamster-pink text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-md hover:shadow-rose-950/40 transform active:scale-95 whitespace-nowrap">
            <Plus size={14} /> Selecionar Foto
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Masonry Columns Layout */}
      <div className="columns-1 sm:columns-2 md:columns-3 gap-4 [column-fill:_balance] box-border">
        {images.map((img) => (
          <div
            key={img.id}
            onClick={() => setSelectedImage(img)}
            className="break-inside-avoid mb-4 bg-[#141012] border border-stone-900 rounded-2xl overflow-hidden group relative cursor-pointer hover:border-hamster-pink/40 shadow-md hover:shadow-lg hover:shadow-pink-950/10 transition-all duration-300 transform hover:-translate-y-1 block"
          >
            {/* Visual Header tag */}
            <div className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs border border-white/10 text-[9px] font-mono text-stone-300 uppercase tracking-widest">
              {img.date || "Memória"}
            </div>

            {/* Delete button for uploaded files */}
            {img.isCustom && (
              <button
                onClick={(e) => handleDeleteMemory(img.id, e)}
                className="absolute top-2.5 right-2.5 z-20 w-7 h-7 bg-red-950/80 border border-red-500/20 hover:bg-red-900 rounded-full flex items-center justify-center text-red-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                title="Apagar esta foto"
              >
                <Trash2 size={13} />
              </button>
            )}

            {/* Main Picture */}
            <img
              src={img.url}
              alt={img.caption}
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover max-h-[360px] filter saturate-[0.9] group-hover:saturate-[1.1] transition-all duration-500"
            />

            {/* Polaroid style footer caption */}
            <div className="p-4 bg-gradient-to-t from-stone-950 to-stone-900 border-t border-stone-950">
              <p className="text-stone-300 text-xs leading-relaxed font-sans">{img.caption}</p>
              
              <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-stone-900">
                <span className="text-[10px] text-stone-500 flex items-center gap-1">
                  <Sparkles size={8} className="text-hamster-pink animate-pulse" /> {img.isCustom ? "Foto Carregada" : "Do Acervo Lendário"}
                </span>
                <span className="text-stone-600 group-hover:text-hamster-pink transition-colors">
                  <Eye size={12} />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox / Inspect Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-stone-950/95 backdrop-blur-md z-50 flex items-center justify-center p-4 transition-all duration-300">
          <div 
            className="bg-[#181416] border border-warm-border rounded-3xl max-w-4xl w-full overflow-hidden max-h-[90vh] flex flex-col md:flex-row shadow-2xl relative"
            style={{ animation: "scaleUp 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards" }}
          >
            {/* Close button top right */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center text-sm hover:bg-stone-800 transition-colors border border-stone-800"
            >
              ✕
            </button>

            {/* Left/Top: Large Image */}
            <div className="md:w-3/5 bg-black flex items-center justify-center p-2 min-h-[250px]">
              <img
                src={selectedImage.url}
                alt={selectedImage.caption}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[50vh] md:max-h-[75vh] object-contain"
              />
            </div>

            {/* Right/Bottom: Captions & Interactivity */}
            <div className="md:w-2/5 p-6 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs text-hamster-pink uppercase tracking-widest">
                  ⏱️ {selectedImage.date || "Eternidade"}
                </span>
                <h3 className="font-display text-lg font-bold text-white mt-1">
                  Chorão Guardado no Peito
                </h3>
                <div className="w-8 h-1 bg-hamster-pink rounded-full mt-2 mb-4"></div>
                
                <p className="text-stone-300 text-sm leading-relaxed italic bg-stone-950 p-4 rounded-xl border border-stone-900">
                  "{selectedImage.caption}"
                </p>
              </div>

              <div className="mt-6 space-y-4 pt-4 border-t border-stone-900">
                <p className="text-xs text-stone-500 leading-snug">
                  "Ele não voa alto com asas, mas com o amor que plantou nas nossas vidas."
                </p>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="flex-grow py-2.5 bg-stone-900 border border-warm-border hover:bg-stone-800 text-white rounded-xl text-xs font-semibold whitespace-nowrap transition-all"
                  >
                    Voltar pro Mural
                  </button>

                  {selectedImage.isCustom && (
                    <button
                      onClick={(e) => {
                        handleDeleteMemory(selectedImage.id, e);
                      }}
                      className="px-3 py-2.5 bg-red-950 border border-red-500/20 text-red-400 hover:bg-red-900 transition-all rounded-xl text-xs"
                      title="Excluir lembrança"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
