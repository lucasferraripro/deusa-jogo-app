"use client";

import { useState } from "react";
import { ArrowLeft, Crown, BookOpen } from "lucide-react";
import modoDeusaData from "@/lib/data/modo-deusa.json";

interface ModoDeusaProps {
  onBack: () => void;
}

export function ModoDeusa({ onBack }: ModoDeusaProps) {
  const [secaoAtiva, setSecaoAtiva] = useState<"conquista" | "conversa" | "relacionamento" | "interpretar">("conquista");
  const [topicoExpandido, setTopicoExpandido] = useState<number | null>(null);

  const secoes = [
    { id: "conquista" as const, label: "Conquista", icon: "💘" },
    { id: "conversa" as const, label: "Conversa", icon: "💬" },
    { id: "relacionamento" as const, label: "Relacionamento", icon: "💑" },
    { id: "interpretar" as const, label: "Interpretar", icon: "🔍" }
  ];

  const dadosSecao = modoDeusaData.modoDeusa[secaoAtiva];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 backdrop-blur-sm border-b border-amber-500/20 p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-amber-200 hover:text-amber-100 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-300 mb-2">
              Modo Deusa 👑
            </h1>
            <p className="text-amber-200/80 text-sm md:text-base">
              Domine a arte da sedução e comunicação
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {secoes.map((secao) => (
              <button
                key={secao.id}
                onClick={() => {
                  setSecaoAtiva(secao.id);
                  setTopicoExpandido(null);
                }}
                className={`p-4 rounded-xl text-center transition-all duration-300 ${
                  secaoAtiva === secao.id
                    ? "bg-gradient-to-br from-amber-600 to-yellow-600 text-white shadow-lg scale-105"
                    : "bg-slate-800/50 text-amber-200 hover:bg-slate-700/50 border border-amber-500/20"
                }`}
              >
                <span className="text-2xl block mb-1">{secao.icon}</span>
                <span className="text-sm font-semibold">{secao.label}</span>
              </button>
            ))}
          </div>

          {/* Conteúdo da Seção */}
          <div className="space-y-6">
            {/* Descrição */}
            <div className="bg-gradient-to-br from-amber-900/30 to-yellow-900/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-amber-500/20">
              <h2 className="text-2xl md:text-3xl font-bold text-amber-100 mb-3">
                {dadosSecao.titulo}
              </h2>
              <p className="text-amber-200/80 leading-relaxed">
                {dadosSecao.descricao}
              </p>
            </div>

            {/* Tópicos */}
            {dadosSecao.topicos.map((topico: any, index: number) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 overflow-hidden"
              >
                <button
                  onClick={() => setTopicoExpandido(topicoExpandido === index ? null : index)}
                  className="w-full p-6 md:p-8 text-left flex items-center justify-between hover:bg-slate-800/30 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="bg-gradient-to-br from-amber-500 to-yellow-500 w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      {index + 1}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-amber-100">
                      {topico.titulo}
                    </h3>
                  </div>
                  <span className={`text-amber-300 text-2xl transition-transform duration-300 ${topicoExpandido === index ? 'rotate-180' : ''}`}>
                    ↓
                  </span>
                </button>

                {topicoExpandido === index && (
                  <div className="px-6 md:px-8 pb-6 md:pb-8 animate-in fade-in slide-in-from-top-4 duration-300">
                    <div className="ml-14 space-y-3">
                      {topico.conteudo.map((item: string, itemIndex: number) => (
                        <div key={itemIndex} className="flex items-start gap-3 group">
                          <span className="text-amber-400 mt-1 group-hover:scale-125 transition-transform">✨</span>
                          <p className="text-amber-200/80 leading-relaxed">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Dica Final */}
            <div className="bg-gradient-to-br from-amber-900/30 to-yellow-900/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-amber-500/20">
              <div className="flex items-start gap-4">
                <Crown className="w-8 h-8 text-amber-300 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-amber-100 mb-2">
                    Lembre-se, Deusa
                  </h3>
                  <p className="text-amber-200/80 leading-relaxed">
                    Estas não são regras rígidas, mas princípios de inteligência emocional. 
                    Adapte-os à sua personalidade e situação. O objetivo não é manipular, 
                    mas comunicar-se de forma estratégica mantendo sua autenticidade e valor. 
                    Você é o prêmio. 👑
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
