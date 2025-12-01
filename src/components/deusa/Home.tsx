"use client";

import { Sparkles, Eye, Crown, Zap, Heart, BookOpen, ChevronDown } from "lucide-react";
import { useState } from "react";

interface HomeProps {
  onNavigate: (screen: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const features = [
    {
      id: "desvendar",
      title: "Desvendar",
      description: "Decodifique mensagens e intenções",
      emoji: "🎭"
    },
    {
      id: "enfeiticar",
      title: "Enfeitiçar",
      description: "Gere respostas magnéticas",
      emoji: "✨"
    },
    {
      id: "modo-deusa",
      title: "Modo Deusa",
      description: "Domine a arte da sedução",
      emoji: "👑"
    },
    {
      id: "checkmate",
      title: "Checkmate",
      description: "Vire o jogo a seu favor",
      emoji: "♟️"
    },
    {
      id: "termometro",
      title: "Termômetro",
      description: "Meça o nível de interesse",
      emoji: "🌡️"
    },
    {
      id: "trago-amor",
      title: "Amor de Volta",
      description: "Reconquista estratégica",
      emoji: "💘"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-black via-purple-900 to-black">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b border-border/50 p-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Ative Sua <span className="text-pink-500">Deusa Interior.</span>
          </h1>
          <p className="text-muted-foreground text-sm md:text-base mb-4">
            Assuma o controle, gere desejo e ganhe o jogo.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Welcome Message */}
          <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 mb-8 border border-border/50">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Bem-vinda, Deusa! 👑
            </h2>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              Você está prestes a dominar a arte da comunicação estratégica e inteligência emocional.
              Escolha sua ferramenta e comece a transformação.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-6">
            {features.map((feature) => (
              <button
                key={feature.id}
                onClick={() => onNavigate(feature.id)}
                className="group relative bg-card/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-border/50 hover:border-pink-500/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/20 text-left"
              >
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-center mb-4">
                    <span className="text-4xl">{feature.emoji}</span>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-white mb-2 text-center">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-xs md:text-sm text-center">
                    {feature.description}
                  </p>
                </div>

                {/* Hover Arrow */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-6 h-6 rounded-full bg-pink-500 flex items-center justify-center">
                    <span className="text-white text-sm">→</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Footer Quote */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground italic text-sm md:text-base">
              "Você é o prêmio, não a perseguidora" ✨
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}