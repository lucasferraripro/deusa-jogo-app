"use client";

import { useState } from "react";
import { ArrowLeft, Heart } from "lucide-react";

interface TermometroProps {
  onBack: () => void;
}

export function Termometro({ onBack }: TermometroProps) {
  const [respostas, setRespostas] = useState<Record<number, string>>({});
  const [resultado, setResultado] = useState<string | null>(null);

  const perguntas = [
    {
      id: 1,
      texto: "Com que frequência ele inicia conversas?",
      opcoes: [
        { valor: 5, texto: "Sempre ou quase sempre" },
        { valor: 3, texto: "Às vezes" },
        { valor: 1, texto: "Raramente ou nunca" }
      ]
    },
    {
      id: 2,
      texto: "Ele faz planos para se encontrarem?",
      opcoes: [
        { valor: 5, texto: "Sim, com frequência e cumpre" },
        { valor: 3, texto: "Às vezes, mas nem sempre cumpre" },
        { valor: 1, texto: "Não faz ou sempre cancela" }
      ]
    },
    {
      id: 3,
      texto: "Como ele responde suas mensagens?",
      opcoes: [
        { valor: 5, texto: "Rápido e com engajamento" },
        { valor: 3, texto: "Demora mas responde bem" },
        { valor: 1, texto: "Demora muito ou responde seco" }
      ]
    },
    {
      id: 4,
      texto: "Ele demonstra interesse pela sua vida?",
      opcoes: [
        { valor: 5, texto: "Sim, faz perguntas e lembra detalhes" },
        { valor: 3, texto: "Às vezes demonstra curiosidade" },
        { valor: 1, texto: "Não pergunta nada ou só fala dele" }
      ]
    },
    {
      id: 5,
      texto: "Ele te incluiu na vida dele?",
      opcoes: [
        { valor: 5, texto: "Sim, conheci amigos/família" },
        { valor: 3, texto: "Ainda não, mas fala sobre" },
        { valor: 1, texto: "Não, me mantém separada" }
      ]
    },
    {
      id: 6,
      texto: "Qual o padrão de comportamento dele?",
      opcoes: [
        { valor: 5, texto: "Consistente e previsível" },
        { valor: 3, texto: "Varia mas é presente" },
        { valor: 1, texto: "Some e volta, inconsistente" }
      ]
    }
  ];

  const calcularResultado = () => {
    const total = Object.values(respostas).reduce((acc, val) => acc + parseInt(val), 0);
    const pontuacaoMaxima = perguntas.length * 5;
    const percentual = (total / pontuacaoMaxima) * 100;

    if (percentual >= 80) {
      return "alto";
    } else if (percentual >= 60) {
      return "moderado";
    } else if (percentual >= 40) {
      return "estrategico";
    } else if (percentual >= 20) {
      return "baixo";
    } else {
      return "red-flag";
    }
  };

  const handleSubmit = () => {
    if (Object.keys(respostas).length === perguntas.length) {
      setResultado(calcularResultado());
    }
  };

  const resultadosInfo: Record<string, { icon: string; titulo: string; descricao: string; conselhos: string[] }> = {
    "alto": {
      icon: "🔥🔥🔥",
      titulo: "Alto Interesse",
      descricao: "Ele está genuinamente interessado em você! Demonstra consistência, faz você se sentir prioridade e investe tempo e energia na conexão.",
      conselhos: [
        "Continue sendo você mesma - está funcionando!",
        "Mantenha sua vida independente e interessante",
        "Seja receptiva mas não abandone seus padrões",
        "Observe se a consistência se mantém ao longo do tempo"
      ]
    },
    "moderado": {
      icon: "🔥🔥",
      titulo: "Interesse Moderado",
      descricao: "Ele gosta de você mas pode estar indeciso, conhecendo outras pessoas ou ainda avaliando. O interesse existe mas não é prioridade total.",
      conselhos: [
        "Não force nada - deixe as coisas fluírem naturalmente",
        "Continue conhecendo outras pessoas também",
        "Não fique disponível demais",
        "Observe se o interesse aumenta ou diminui com o tempo"
      ]
    },
    "estrategico": {
      icon: "🔥",
      titulo: "Interesse Estratégico",
      descricao: "Ele te mantém como opção, não como prioridade. Dá atenção suficiente para te manter interessada mas sem compromisso real.",
      conselhos: [
        "Estabeleça limites claros sobre o que você aceita",
        "Não aceite migalhas de atenção",
        "Considere se afastar para ver se ele reage",
        "Avalie se isso é o que você realmente quer"
      ]
    },
    "baixo": {
      icon: "❄️",
      titulo: "Baixo Interesse",
      descricao: "Infelizmente, os sinais indicam pouco ou nenhum interesse real. Ele não está investindo energia na conexão.",
      conselhos: [
        "Pare de iniciar contato e observe",
        "Foque sua energia em quem te valoriza",
        "Não tente convencer ninguém a te querer",
        "Siga em frente com dignidade - você merece mais"
      ]
    },
    "red-flag": {
      icon: "🚩",
      titulo: "Red Flag - Atenção!",
      descricao: "Os sinais indicam comportamento problemático. Pode ser manipulação, falta de respeito ou interesse apenas físico.",
      conselhos: [
        "Reavalie seriamente essa conexão",
        "Não ignore seus instintos",
        "Estabeleça limites firmes ou considere encerrar",
        "Priorize seu bem-estar emocional"
      ]
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-pink-900/50 to-rose-900/50 backdrop-blur-sm border-b border-pink-500/20 p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-pink-200 hover:text-pink-100 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-rose-300 mb-2">
              Termômetro de Interesse 🌡️
            </h1>
            <p className="text-pink-200/80 text-sm md:text-base">
              Descubra o nível real de interesse dele
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {!resultado ? (
            <div className="space-y-6">
              {/* Perguntas */}
              {perguntas.map((pergunta) => (
                <div
                  key={pergunta.id}
                  className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-pink-500/20"
                >
                  <h2 className="text-lg md:text-xl font-bold text-pink-100 mb-4">
                    {pergunta.id}. {pergunta.texto}
                  </h2>
                  <div className="space-y-3">
                    {pergunta.opcoes.map((opcao) => (
                      <button
                        key={opcao.valor}
                        onClick={() => setRespostas({ ...respostas, [pergunta.id]: opcao.valor.toString() })}
                        className={`w-full p-4 rounded-xl text-left transition-all duration-300 ${
                          respostas[pergunta.id] === opcao.valor.toString()
                            ? "bg-gradient-to-br from-pink-600 to-rose-600 text-white shadow-lg"
                            : "bg-slate-800/50 text-pink-200 hover:bg-slate-700/50 border border-pink-500/20"
                        }`}
                      >
                        {opcao.texto}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              {/* Submit Button */}
              {Object.keys(respostas).length === perguntas.length && (
                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 flex items-center justify-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-500"
                >
                  <Heart className="w-5 h-5" />
                  Ver Resultado
                </button>
              )}
            </div>
          ) : (
            // Resultado
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Resultado Principal */}
              <div className="bg-gradient-to-br from-pink-900/30 to-rose-900/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-pink-500/20">
                <div className="text-center mb-6">
                  <span className="text-6xl mb-4 block">{resultadosInfo[resultado].icon}</span>
                  <h2 className="text-2xl md:text-3xl font-bold text-pink-100 mb-3">
                    {resultadosInfo[resultado].titulo}
                  </h2>
                  <p className="text-pink-200/80 leading-relaxed">
                    {resultadosInfo[resultado].descricao}
                  </p>
                </div>
              </div>

              {/* Conselhos */}
              <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-pink-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-pink-100 mb-4">
                  💡 O que fazer agora?
                </h2>
                <div className="space-y-3">
                  {resultadosInfo[resultado].conselhos.map((conselho, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="bg-gradient-to-br from-pink-500 to-rose-500 w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <p className="text-pink-200/80 leading-relaxed">{conselho}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lembrete */}
              <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-pink-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-pink-100 mb-4">
                  ✨ Lembre-se
                </h2>
                <p className="text-pink-200/80 leading-relaxed">
                  Você merece alguém que te faça sentir escolhida, não uma opção. 
                  Se ele não está demonstrando o interesse que você merece, não é sobre você - 
                  é sobre ele não estar pronto ou não ser a pessoa certa. 
                  Mantenha seu valor e siga em frente com dignidade. 👑
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col md:flex-row gap-3">
                <button
                  onClick={() => {
                    setResultado(null);
                    setRespostas({});
                  }}
                  className="flex-1 bg-gradient-to-r from-pink-600 to-rose-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300"
                >
                  Fazer Novo Teste
                </button>
                <button
                  onClick={onBack}
                  className="flex-1 bg-slate-800/50 text-pink-200 font-bold py-4 px-6 rounded-xl hover:bg-slate-700/50 transition-all duration-300 border border-pink-500/20"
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
