"use client";

import { useState } from "react";
import { ArrowLeft, Heart, Sparkles, Loader2, Send } from "lucide-react";

interface TragoAmorDeVoltaProps {
  onBack: () => void;
}

export function TragoAmorDeVolta({ onBack }: TragoAmorDeVoltaProps) {
  const [messages, setMessages] = useState<Array<{type: 'bot' | 'user', content: string}>>([
    { type: 'bot', content: 'Olá, minha Deusa! 💘 Sou sua guia para reconquista ou cura. Vamos conversar sobre o que aconteceu no seu relacionamento. Me conte, o que levou ao término?' }
  ]);
  const [currentInput, setCurrentInput] = useState('');
  const [step, setStep] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const questions = [
    'Me conte, o que levou ao término?',
    'Há quanto tempo vocês terminaram? (em meses)',
    'Qual foi o principal motivo do término?',
    'Como está o contato atual entre vocês?',
    'Como você se sente sobre ele agora?'
  ];

  const handleSend = () => {
    if (!currentInput.trim()) return;

    const newMessages = [...messages, { type: 'user', content: currentInput }];
    setMessages(newMessages);
    setResponses({ ...responses, [questions[step]]: currentInput });
    setCurrentInput('');

    if (step < questions.length - 1) {
      setTimeout(() => {
        setMessages([...newMessages, { type: 'bot', content: questions[step + 1] }]);
        setStep(step + 1);
      }, 1000);
    } else {
      setLoading(true);
      setTimeout(() => {
        const result = analyzeSituation(responses);
        setAnalysis(result);
        setMessages([...newMessages, { type: 'bot', content: 'Analisei sua situação. Aqui está minha orientação personalizada:' }]);
        setLoading(false);
      }, 2500);
    }
  };

  const analyzeSituation = (dados: Record<string, string>) => {
    const tempoNum = parseInt(dados[questions[1]] || '0');
    const viavel = evaluateViability(dados);

    return {
      viavel,
      analiseEmocional: generateEmotionalAnalysis(dados),
      verdadeNecessaria: generateTruth(dados, viavel),
      planoReconquista: viavel ? generateReconquistaPlan(dados) : null,
      alternativaCura: !viavel ? generateHealingPath(dados) : null,
      ritualEmpoderamento: generateRitual(viavel)
    };
  };

  const evaluateViability = (dados: Record<string, string>): boolean => {
    const motivosInviaveis = ["traição", "abuso", "desrespeito", "violência"];
    const tempoNum = parseInt(dados[questions[1]] || '0');
    
    if (motivosInviaveis.some(m => dados[questions[2]]?.toLowerCase().includes(m))) {
      return false;
    }
    
    if (tempoNum > 12) {
      return false;
    }
    
    if (dados[questions[3]]?.includes("bloqueado") || dados[questions[3]]?.includes("hostil")) {
      return false;
    }
    
    return true;
  };

  const generateEmotionalAnalysis = (dados: Record<string, string>): string => {
    const tempo = parseInt(dados[questions[1]] || '0');
    
    if (tempo < 1) {
      return "O término é muito recente. Ambos ainda estão processando emoções intensas. Este é um momento de alta vulnerabilidade emocional onde decisões precipitadas podem ser prejudiciais. É essencial dar espaço para clareza mental.";
    } else if (tempo <= 3) {
      return "Vocês estão na fase de processamento emocional. As feridas ainda estão frescas, mas há espaço para reflexão. Este é um período crítico onde ações estratégicas podem fazer diferença, mas também onde erros podem afastar definitivamente.";
    } else if (tempo <= 6) {
      return "Tempo suficiente passou para ambos ganharem perspectiva. As emoções iniciais se acalmaram e há espaço para avaliação racional. Se houver reconquista, será baseada em mudanças reais, não em saudade momentânea.";
    } else {
      return "Muito tempo se passou. Ambos provavelmente seguiram em frente emocionalmente. Reconquista neste ponto exige que vocês sejam praticamente pessoas novas, com mudanças profundas e genuínas.";
    }
  };

  const generateTruth = (dados: Record<string, string>, viavel: boolean): string => {
    if (!viavel) {
      return "A verdade que você precisa ouvir: nem todo amor deve ser reconquistado. Alguns términos são bênçãos disfarçadas. Se houve traição, abuso ou desrespeito profundo, reconquistar é se desvalorizar. Você merece alguém que te escolha desde o início, não alguém que você precise convencer a te amar.";
    }
    
    const tempo = parseInt(dados[questions[1]] || '0');
    
    if (tempo < 1) {
      return "A verdade: você ainda está na montanha-russa emocional. O que você sente agora pode não ser o que sentirá em 2 semanas. Antes de tentar reconquistar, tenha certeza de que quer a pessoa, não apenas o conforto do familiar.";
    } else {
      return "A verdade: reconquista só funciona se ambos mudarem. Se você voltar sendo a mesma pessoa, terá os mesmos problemas. Pergunte-se: você quer ele de volta ou quer evitar a dor da perda? Seja honesta consigo mesma.";
    }
  };

  const generateReconquistaPlan = (dados: Record<string, string>) => {
    return {
      titulo: "Plano de Reconquista Ética",
      etapas: [
        {
          fase: "Fase 1: Silêncio Estratégico (2-4 semanas)",
          descricao: "Corte todo contato. Não é joguinho, é necessidade. Ambos precisam sentir a ausência real.",
          acoes: [
            "Zero contato: sem mensagens, ligações ou interações em redes sociais",
            "Foque em você: terapia, academia, hobbies, amigos",
            "Trabalhe nas questões que causaram o término",
            "Torne-se uma versão melhorada de si mesma"
          ]
        },
        {
          fase: "Fase 2: Reaproximação Sutil (1-2 semanas)",
          descricao: "Reapareça no radar dele de forma natural e intrigante.",
          acoes: [
            "Poste stories mostrando sua vida incrível (sem exageros)",
            "Se encontrarem por acaso, seja amigável mas não disponível",
            "Não mencione o relacionamento ou sentimentos",
            "Deixe-o perceber que você está bem sem ele"
          ]
        },
        {
          fase: "Fase 3: Reconexão Genuína",
          descricao: "Se ele demonstrar interesse, permita reconexão gradual.",
          acoes: [
            "Converse sobre como ambos mudaram",
            "Seja honesta sobre o que não funcionou antes",
            "Estabeleça limites e expectativas claras",
            "Vá devagar - reconstruir confiança leva tempo"
          ]
        }
      ],
      avisos: [
        "Se ele não reagir ao seu silêncio, você tem sua resposta",
        "Se ele voltar mas não mudou nada, não aceite",
        "Não aceite voltar como 'ficante' se você quer relacionamento",
        "Esteja preparada para ele ter seguido em frente"
      ]
    };
  };

  const generateHealingPath = (dados: Record<string, string>) => {
    return {
      titulo: "Caminho da Cura e Superação",
      mensagem: "Às vezes, o maior ato de amor próprio é deixar ir. Não porque você não ama, mas porque você se ama mais.",
      passos: [
        {
          titulo: "Aceitar a Realidade",
          descricao: "Pare de lutar contra o que é. O término aconteceu e tem motivos válidos.",
          acoes: [
            "Permita-se sentir a dor sem julgamento",
            "Pare de checar redes sociais dele",
            "Remova gatilhos (fotos, presentes, músicas)",
            "Aceite que você não controla os sentimentos dele"
          ]
        },
        {
          titulo: "Reconstruir Identidade",
          descricao: "Você não é metade de um casal. Você é uma pessoa completa.",
          acoes: [
            "Reconecte-se com quem você era antes dele",
            "Invista em seus sonhos e objetivos pessoais",
            "Fortaleça amizades e vínculos familiares",
            "Descubra novos hobbies e paixões"
          ]
        },
        {
          titulo: "Abrir-se para o Novo",
          descricao: "Quando você se cura, atrai pessoas melhores.",
          acoes: [
            "Não compare novos pretendentes com ele",
            "Esteja aberta para conhecer pessoas diferentes",
            "Aprenda com os erros do relacionamento passado",
            "Confie que algo melhor está por vir"
          ]
        }
      ]
    };
  };

  const generateRitual = (viavel: boolean): any => {
    if (viavel) {
      return {
        titulo: "Ritual de Preparação para Reconquista",
        descricao: "Um ritual simbólico para fortalecer sua energia antes da reconquista.",
        passos: [
          "Escreva uma carta para si mesma sobre por que você quer ele de volta (não envie)",
          "Liste 3 mudanças reais que você fará para o relacionamento funcionar",
          "Visualize o relacionamento ideal - seja específica",
          "Faça uma promessa a si mesma: 'Só voltarei se for saudável para mim'",
          "Acenda uma vela e declare: 'Estou pronta para reconquistar ou seguir em frente'"
        ]
      };
    } else {
      return {
        titulo: "Ritual de Libertação",
        descricao: "Um ritual para liberar o passado e abrir espaço para o novo.",
        passos: [
          "Escreva tudo que você sente em uma carta (não envie)",
          "Liste as lições que esse relacionamento te ensinou",
          "Escreva uma carta de perdão (para ele e para você)",
          "Queime as cartas simbolicamente (com segurança)",
          "Declare em voz alta: 'Eu me liberto com amor e gratidão. Estou pronta para o novo.'"
        ]
      };
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-black via-purple-900 to-black">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b border-border/50 p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-pink-200 hover:text-pink-100 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-purple-300 mb-2">
              Amor de Volta 💘
            </h1>
            <p className="text-pink-200/80 text-sm md:text-base">
              Chatbot para reconquista ética ou cura profunda
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Chat Container */}
          <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-border/50 mb-4 max-h-[60vh] overflow-y-auto">
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl ${
                    message.type === 'user'
                      ? 'bg-pink-500 text-white'
                      : 'bg-slate-800/50 text-pink-100 border border-pink-500/20'
                  }`}>
                    {message.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-slate-800/50 text-pink-100 border border-pink-500/20 p-4 rounded-2xl">
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Analisando sua situação...
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Input */}
          {!analysis && (
            <div className="flex gap-2">
              <input
                type="text"
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Digite sua resposta..."
                className="flex-1 bg-slate-800/50 text-pink-100 rounded-xl p-4 border border-pink-500/20 focus:border-pink-400/40 focus:outline-none"
                disabled={loading}
              />
              <button
                onClick={handleSend}
                disabled={!currentInput.trim() || loading}
                className="bg-pink-500 text-white p-4 rounded-xl hover:bg-pink-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Analysis Results */}
          {analysis && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Viabilidade */}
              <div className={`bg-gradient-to-br ${analysis.viavel ? 'from-green-900/30 to-emerald-900/30 border-green-500/20' : 'from-pink-900/30 to-red-900/30 border-pink-500/20'} backdrop-blur-sm rounded-2xl p-6 md:p-8 border`}>
                <div className="text-center">
                  <span className="text-6xl mb-4 block">{analysis.viavel ? '💚' : '💔'}</span>
                  <h2 className="text-2xl md:text-3xl font-bold text-pink-100 mb-3">
                    {analysis.viavel ? 'Reconquista Viável' : 'Hora de Seguir em Frente'}
                  </h2>
                </div>
              </div>

              {/* Análise Emocional */}
              <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-border/50">
                <h2 className="text-xl md:text-2xl font-bold text-pink-100 mb-4">
                  💭 Análise Emocional
                </h2>
                <p className="text-pink-200/80 leading-relaxed">
                  {analysis.analiseEmocional}
                </p>
              </div>

              {/* Verdade Necessária */}
              <div className="bg-gradient-to-br from-pink-900/30 to-red-900/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-pink-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-pink-100 mb-4">
                  🎯 A Verdade que Você Precisa Ouvir
                </h2>
                <p className="text-pink-200/80 leading-relaxed">
                  {analysis.verdadeNecessaria}
                </p>
              </div>

              {/* Plano ou Alternativa */}
              {analysis.viavel && analysis.planoReconquista ? (
                <div className="space-y-6">
                  <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-border/50">
                    <h2 className="text-xl md:text-2xl font-bold text-pink-100 mb-6">
                      💘 {analysis.planoReconquista.titulo}
                    </h2>
                    
                    {analysis.planoReconquista.etapas.map((etapa: any, index: number) => (
                      <div key={index} className="mb-6 last:mb-0">
                        <h3 className="text-lg font-bold text-pink-200 mb-3">{etapa.fase}</h3>
                        <p className="text-pink-200/70 mb-3">{etapa.descricao}</p>
                        <div className="space-y-2 ml-4">
                          {etapa.acoes.map((acao: string, i: number) => (
                            <div key={i} className="flex items-start gap-2">
                              <span className="text-pink-400 mt-1">•</span>
                              <p className="text-pink-200/60 text-sm">{acao}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    <div className="mt-6 pt-6 border-t border-pink-500/20">
                      <h3 className="text-lg font-bold text-pink-200 mb-3">⚠️ Avisos Importantes</h3>
                      <div className="space-y-2">
                        {analysis.planoReconquista.avisos.map((aviso: string, i: number) => (
                          <div key={i} className="flex items-start gap-2">
                            <span className="text-pink-400 mt-1">⚠️</span>
                            <p className="text-pink-200/70 text-sm">{aviso}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : analysis.alternativaCura && (
                <div className="space-y-6">
                  <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-border/50">
                    <h2 className="text-xl md:text-2xl font-bold text-pink-100 mb-4">
                      🌸 {analysis.alternativaCura.titulo}
                    </h2>
                    <p className="text-pink-200/80 leading-relaxed mb-6 italic">
                      {analysis.alternativaCura.mensagem}
                    </p>
                    
                    {analysis.alternativaCura.passos.map((passo: any, index: number) => (
                      <div key={index} className="mb-6 last:mb-0">
                        <h3 className="text-lg font-bold text-pink-200 mb-3">{passo.titulo}</h3>
                        <p className="text-pink-200/70 mb-3">{passo.descricao}</p>
                        <div className="space-y-2 ml-4">
                          {passo.acoes.map((acao: string, i: number) => (
                            <div key={i} className="flex items-start gap-2">
                              <span className="text-pink-400 mt-1">•</span>
                              <p className="text-pink-200/60 text-sm">{acao}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Ritual */}
              <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-purple-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-pink-100 mb-4">
                  ✨ {analysis.ritualEmpoderamento.titulo}
                </h2>
                <p className="text-pink-200/80 leading-relaxed mb-4">
                  {analysis.ritualEmpoderamento.descricao}
                </p>
                <div className="space-y-3">
                  {analysis.ritualEmpoderamento.passos.map((passo: string, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="bg-gradient-to-br from-purple-500 to-pink-500 w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <p className="text-pink-200/80 leading-relaxed">{passo}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col md:flex-row gap-3">
                <button
                  onClick={() => {
                    setMessages([{ type: 'bot', content: 'Olá, minha Deusa! 💘 Sou sua guia para reconquista ou cura. Vamos conversar sobre o que aconteceu no seu relacionamento. Me conte, o que levou ao término?' }]);
                    setStep(0);
                    setResponses({});
                    setAnalysis(null);
                  }}
                  className="flex-1 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300"
                >
                  Nova Conversa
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