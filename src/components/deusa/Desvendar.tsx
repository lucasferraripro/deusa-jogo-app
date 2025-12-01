"use client";

import { useState } from "react";
import { ArrowLeft, Eye, Loader2 } from "lucide-react";

interface DesvendarProps {
  onBack: () => void;
}

export function Desvendar({ onBack }: DesvendarProps) {
  const [mensagem, setMensagem] = useState("");
  const [contexto, setContexto] = useState("");
  const [analise, setAnalise] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const analisarMensagem = () => {
    setLoading(true);
    
    // Simulação de análise (em produção, conectar com API de IA)
    setTimeout(() => {
      const nivelInteresse = calcularNivelInteresse(mensagem);
      
      setAnalise({
        significadoEmocional: gerarSignificado(mensagem),
        nivelInteresse: nivelInteresse,
        risco: gerarRisco(nivelInteresse),
        intencaoReal: gerarIntencao(mensagem),
        respostaIdeal: gerarResposta(mensagem, nivelInteresse),
        proximosPassos: gerarProximosPassos(nivelInteresse)
      });
      
      setLoading(false);
    }, 2000);
  };

  const calcularNivelInteresse = (msg: string): string => {
    const msgLower = msg.toLowerCase();
    
    if (msgLower.includes("saudade") || msgLower.includes("pensei em você") || msgLower.includes("te amo")) {
      return "alto";
    } else if (msgLower.includes("oi") || msgLower.includes("tudo bem") || msgLower.length < 20) {
      return "baixo";
    } else if (msgLower.includes("ocupado") || msgLower.includes("depois")) {
      return "estrategico";
    } else {
      return "moderado";
    }
  };

  const gerarSignificado = (msg: string): string => {
    const msgLower = msg.toLowerCase();
    
    if (msgLower.includes("sumida") || msgLower.includes("sumido")) {
      return "Ele está colocando a responsabilidade em você pelo distanciamento, quando provavelmente ele também não entrou em contato. É uma forma sutil de testar seu interesse sem assumir a própria ausência.";
    } else if (msgLower.includes("ocupado") || msgLower.includes("trabalho")) {
      return "Ele está sinalizando que tem outras prioridades no momento. Pode ser verdade ou uma forma educada de criar distância. Observe se esse padrão se repete.";
    } else if (msgLower.includes("saudade")) {
      return "Demonstração clara de interesse emocional. Ele está sentindo sua falta e quer que você saiba disso. É um sinal positivo de conexão.";
    } else {
      return "Mensagem neutra que pode indicar interesse moderado. Ele está mantendo contato mas sem grande investimento emocional no momento.";
    }
  };

  const gerarRisco = (nivel: string): string => {
    switch (nivel) {
      case "alto":
        return "Baixo risco. Ele está demonstrando interesse genuíno. Você pode ser mais receptiva sem perder valor.";
      case "moderado":
        return "Risco moderado. Mantenha equilíbrio - não se afaste demais nem demonstre muita disponibilidade.";
      case "baixo":
        return "Alto risco de investir energia em quem não está reciprocando. Mantenha distância e observe ações, não palavras.";
      case "estrategico":
        return "Risco de ser mantida como opção. Ele quer sua atenção mas sem compromisso. Estabeleça limites claros.";
      default:
        return "Avalie o contexto geral da relação antes de responder.";
    }
  };

  const gerarIntencao = (msg: string): string => {
    const msgLower = msg.toLowerCase();
    
    if (msgLower.includes("encontrar") || msgLower.includes("sair")) {
      return "Ele quer encontro presencial - sinal positivo de interesse em aprofundar conexão.";
    } else if (msgLower.includes("noite") || msgLower.includes("tarde")) {
      return "Pode estar buscando encontro casual. Observe se ele propõe horários específicos ou apenas testa disponibilidade.";
    } else if (msgLower.length < 20) {
      return "Esforço mínimo. Ele quer manter contato mas sem investir energia real na conversa.";
    } else {
      return "Ele está testando as águas, querendo ver sua receptividade antes de se expor mais.";
    }
  };

  const gerarResposta = (msg: string, nivel: string): string => {
    switch (nivel) {
      case "alto":
        return "\"Que bom saber! Também estava pensando em você. Como você está? 😊\"";
      case "moderado":
        return "\"Oi! Tudo ótimo por aqui, bem ocupada. E você, como andam as coisas?\"";
      case "baixo":
        return "\"Oi! Tudo bem sim.\" [Não puxe assunto - deixe ele fazer o trabalho]";
      case "estrategico":
        return "\"Oi! Estava ocupada também. O que te traz por aqui?\"";
      default:
        return "\"Olá! Como você está?\"";
    }
  };

  const gerarProximosPassos = (nivel: string): string[] => {
    switch (nivel) {
      case "alto":
        return [
          "Seja receptiva mas não abandone sua rotina por ele",
          "Observe se o interesse se mantém consistente nos próximos dias",
          "Deixe-o tomar iniciativa de marcar encontro se ainda não marcaram"
        ];
      case "moderado":
        return [
          "Mantenha conversas leves e não force intimidade",
          "Continue postando sua vida interessante nas redes",
          "Aguarde ele demonstrar mais interesse antes de investir mais energia"
        ];
      case "baixo":
        return [
          "Não inicie mais conversas - deixe ele vir até você",
          "Foque em outras áreas da sua vida e outros pretendentes",
          "Se ele não se esforçar mais, siga em frente sem drama"
        ];
      case "estrategico":
        return [
          "Estabeleça limites claros sobre disponibilidade",
          "Não aceite padrão de aparecer e sumir",
          "Observe ações nos próximos dias - palavras são fáceis"
        ];
      default:
        return [
          "Observe o padrão geral de comportamento",
          "Não tire conclusões de uma mensagem isolada",
          "Mantenha sua vida interessante e independente"
        ];
    }
  };

  const getNivelIcon = (nivel: string) => {
    switch (nivel) {
      case "alto":
        return "🔥🔥🔥";
      case "moderado":
        return "🔥🔥";
      case "baixo":
        return "❄️";
      case "estrategico":
        return "🔥";
      default:
        return "⚠️";
    }
  };

  const getNivelLabel = (nivel: string) => {
    switch (nivel) {
      case "alto":
        return "Alto Interesse";
      case "moderado":
        return "Interesse Moderado";
      case "baixo":
        return "Baixo Interesse";
      case "estrategico":
        return "Interesse Estratégico";
      default:
        return "Indefinido";
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-900/50 to-rose-900/50 backdrop-blur-sm border-b border-red-500/20 p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-red-200 hover:text-red-100 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-300 to-rose-300 mb-2">
              Desvendar 🎭
            </h1>
            <p className="text-red-200/80 text-sm md:text-base">
              Decodifique mensagens e descubra intenções reais
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {!analise ? (
            <div className="space-y-6">
              {/* Input Form */}
              <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-red-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-red-100 mb-4">
                  Cole a mensagem que você recebeu
                </h2>
                <textarea
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  placeholder="Ex: Oi, sumida! Tudo bem?"
                  className="w-full bg-slate-800/50 text-red-100 rounded-xl p-4 border border-red-500/20 focus:border-red-400/40 focus:outline-none min-h-[120px] resize-none"
                />
              </div>

              {/* Context (Optional) */}
              <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-red-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-red-100 mb-4">
                  Contexto (opcional)
                </h2>
                <textarea
                  value={contexto}
                  onChange={(e) => setContexto(e.target.value)}
                  placeholder="Ex: Ele sumiu por 2 semanas e agora voltou..."
                  className="w-full bg-slate-800/50 text-red-100 rounded-xl p-4 border border-red-500/20 focus:border-red-400/40 focus:outline-none min-h-[100px] resize-none"
                />
              </div>

              {/* Analyze Button */}
              <button
                onClick={analisarMensagem}
                disabled={!mensagem.trim() || loading}
                className="w-full bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-2xl hover:shadow-red-500/50 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analisando...
                  </>
                ) : (
                  <>
                    <Eye className="w-5 h-5" />
                    Desvendar Mensagem
                  </>
                )}
              </button>
            </div>
          ) : (
            // Results
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Nível de Interesse */}
              <div className="bg-gradient-to-br from-red-900/30 to-rose-900/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-red-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-red-100 mb-4">
                  Nível de Interesse
                </h2>
                <div className="flex items-center gap-4">
                  <span className="text-5xl">{getNivelIcon(analise.nivelInteresse)}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-red-100">{getNivelLabel(analise.nivelInteresse)}</h3>
                    <p className="text-red-200/70 text-sm mt-1">{analise.risco}</p>
                  </div>
                </div>
              </div>

              {/* Significado Emocional */}
              <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-red-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-red-100 mb-4">
                  💭 Significado Emocional
                </h2>
                <p className="text-red-200/80 leading-relaxed">
                  {analise.significadoEmocional}
                </p>
              </div>

              {/* Intenção Real */}
              <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-red-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-red-100 mb-4">
                  🎯 Intenção Real
                </h2>
                <p className="text-red-200/80 leading-relaxed">
                  {analise.intencaoReal}
                </p>
              </div>

              {/* Resposta Ideal */}
              <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-red-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-red-100 mb-4">
                  💬 Resposta Ideal
                </h2>
                <div className="bg-gradient-to-br from-red-600/20 to-rose-600/20 rounded-xl p-4 md:p-6 border border-red-400/30">
                  <p className="text-red-100 text-base md:text-lg leading-relaxed">
                    {analise.respostaIdeal}
                  </p>
                </div>
              </div>

              {/* Próximos Passos */}
              <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-red-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-red-100 mb-4">
                  📋 Próximos Passos
                </h2>
                <div className="space-y-3">
                  {analise.proximosPassos.map((passo: string, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="bg-gradient-to-br from-red-500 to-rose-500 w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <p className="text-red-200/80 leading-relaxed">{passo}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col md:flex-row gap-3">
                <button
                  onClick={() => {
                    setAnalise(null);
                    setMensagem("");
                    setContexto("");
                  }}
                  className="flex-1 bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-2xl hover:shadow-red-500/50 transition-all duration-300"
                >
                  Analisar Nova Mensagem
                </button>
                <button
                  onClick={onBack}
                  className="flex-1 bg-slate-800/50 text-red-200 font-bold py-4 px-6 rounded-xl hover:bg-slate-700/50 transition-all duration-300 border border-red-500/20"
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
