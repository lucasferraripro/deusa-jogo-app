"use client";

import { useState } from "react";
import { ArrowLeft, Sparkles, Send } from "lucide-react";
import situacoesData from "@/lib/data/situacoes.json";

interface EnfeiticarProps {
  onBack: () => void;
}

export function Enfeiticar({ onBack }: EnfeiticarProps) {
  const [selectedSituacao, setSelectedSituacao] = useState<number | null>(null);
  const [selectedTom, setSelectedTom] = useState<"fria" | "neutra" | "magnetica" | null>(null);
  const [showResult, setShowResult] = useState(false);

  const situacao = selectedSituacao 
    ? situacoesData.situacoes.find(s => s.id === selectedSituacao)
    : null;

  const handleGenerate = () => {
    if (selectedSituacao && selectedTom) {
      setShowResult(true);
    }
  };

  const resetForm = () => {
    setSelectedSituacao(null);
    setSelectedTom(null);
    setShowResult(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-sm border-b border-purple-500/20 p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-purple-200 hover:text-purple-100 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 mb-2">
              Enfeitiçar ✨
            </h1>
            <p className="text-purple-200/80 text-sm md:text-base">
              Gere respostas magnéticas para qualquer situação
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {!showResult ? (
            <div className="space-y-6">
              {/* Step 1: Escolher Situação */}
              <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-purple-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-purple-100 mb-4 flex items-center gap-2">
                  <span className="bg-gradient-to-br from-purple-500 to-pink-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                  Escolha a Situação
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {situacoesData.situacoes.map((sit) => (
                    <button
                      key={sit.id}
                      onClick={() => {
                        setSelectedSituacao(sit.id);
                        setSelectedTom(null);
                        setShowResult(false);
                      }}
                      className={`p-4 rounded-xl text-left transition-all duration-300 ${
                        selectedSituacao === sit.id
                          ? "bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg scale-105"
                          : "bg-slate-800/50 text-purple-200 hover:bg-slate-700/50 border border-purple-500/20"
                      }`}
                    >
                      <h3 className="font-semibold mb-1">{sit.titulo}</h3>
                      <p className="text-xs opacity-80">{sit.descricao}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Escolher Tom */}
              {selectedSituacao && (
                <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-purple-500/20 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h2 className="text-xl md:text-2xl font-bold text-purple-100 mb-4 flex items-center gap-2">
                    <span className="bg-gradient-to-br from-purple-500 to-pink-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                    Escolha o Tom
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      { value: "fria" as const, label: "Fria ❄️", desc: "Distante e elegante" },
                      { value: "neutra" as const, label: "Neutra ⚖️", desc: "Equilibrada e madura" },
                      { value: "magnetica" as const, label: "Magnética ✨", desc: "Envolvente e feminina" }
                    ].map((tom) => (
                      <button
                        key={tom.value}
                        onClick={() => setSelectedTom(tom.value)}
                        className={`p-4 rounded-xl text-center transition-all duration-300 ${
                          selectedTom === tom.value
                            ? "bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg scale-105"
                            : "bg-slate-800/50 text-purple-200 hover:bg-slate-700/50 border border-purple-500/20"
                        }`}
                      >
                        <h3 className="font-semibold mb-1">{tom.label}</h3>
                        <p className="text-xs opacity-80">{tom.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Generate Button */}
              {selectedSituacao && selectedTom && (
                <button
                  onClick={handleGenerate}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-500"
                >
                  <Sparkles className="w-5 h-5" />
                  Gerar Mensagem Mágica
                </button>
              )}
            </div>
          ) : (
            // Results
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Análise */}
              <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-purple-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-purple-100 mb-4">
                  📊 Análise da Situação
                </h2>
                <p className="text-purple-200/80 leading-relaxed">
                  {situacao?.analise}
                </p>
              </div>

              {/* Mensagem Gerada */}
              <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-purple-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-purple-100 mb-4 flex items-center gap-2">
                  ✨ Sua Mensagem {selectedTom === "fria" ? "Fria" : selectedTom === "neutra" ? "Neutra" : "Magnética"}
                </h2>
                <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-xl p-4 md:p-6 mb-4 border border-purple-400/30">
                  <p className="text-purple-100 text-base md:text-lg leading-relaxed">
                    {situacao?.mensagens[selectedTom!]}
                  </p>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(situacao?.mensagens[selectedTom!] || "");
                  }}
                  className="flex items-center gap-2 text-purple-300 hover:text-purple-200 transition-colors text-sm"
                >
                  <Send className="w-4 h-4" />
                  Copiar mensagem
                </button>
              </div>

              {/* Timing */}
              <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-purple-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-purple-100 mb-4">
                  ⏰ Timing Ideal
                </h2>
                <p className="text-purple-200/80 leading-relaxed">
                  {situacao?.timing}
                </p>
              </div>

              {/* Outras Opções */}
              <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-purple-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-purple-100 mb-4">
                  💡 Outras Opções de Tom
                </h2>
                <div className="space-y-3">
                  {(["fria", "neutra", "magnetica"] as const).filter(t => t !== selectedTom).map((tom) => (
                    <div key={tom} className="bg-slate-800/30 rounded-lg p-4 border border-purple-500/10">
                      <h3 className="font-semibold text-purple-200 mb-2">
                        {tom === "fria" ? "Fria ❄️" : tom === "neutra" ? "Neutra ⚖️" : "Magnética ✨"}
                      </h3>
                      <p className="text-purple-300/70 text-sm">
                        {situacao?.mensagens[tom]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col md:flex-row gap-3">
                <button
                  onClick={resetForm}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300"
                >
                  Gerar Nova Mensagem
                </button>
                <button
                  onClick={onBack}
                  className="flex-1 bg-slate-800/50 text-purple-200 font-bold py-4 px-6 rounded-xl hover:bg-slate-700/50 transition-all duration-300 border border-purple-500/20"
                >
                  Voltar ao Início
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
