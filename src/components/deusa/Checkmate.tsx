"use client";

import { useState } from "react";
import { ArrowLeft, Zap } from "lucide-react";

interface CheckmateProps {
  onBack: () => void;
}

export function Checkmate({ onBack }: CheckmateProps) {
  const [situacao, setSituacao] = useState("");
  const [plano, setPlano] = useState<any>(null);

  const situacoes = [
    {
      id: "perdeu-controle",
      titulo: "Perdi o controle emocional",
      descricao: "Demonstrei carência ou necessidade demais"
    },
    {
      id: "ele-distante",
      titulo: "Ele está distante",
      descricao: "Sinto que perdi o interesse dele"
    },
    {
      id: "briga",
      titulo: "Tivemos uma briga",
      descricao: "Discussão ou conflito recente"
    },
    {
      id: "ghosting",
      titulo: "Ele me deu ghosting",
      descricao: "Sumiu sem explicação"
    },
    {
      id: "opcao",
      titulo: "Sou apenas uma opção",
      descricao: "Ele não me prioriza"
    },
    {
      id: "insegura",
      titulo: "Estou insegura",
      descricao: "Perdendo confiança em mim mesma"
    }
  ];

  const planos: Record<string, any> = {
    "perdeu-controle": {
      titulo: "Recuperando Seu Poder",
      etapas: [
        {
          numero: 1,
          titulo: "Recuperar Controle Emocional",
          descricao: "Pare toda comunicação imediatamente. Não envie mensagens, não explique, não se desculpe. Silêncio estratégico é seu maior poder agora.",
          acoes: [
            "Delete conversas antigas para não reler",
            "Silencie notificações dele",
            "Foque em atividades que te fazem bem",
            "Pratique autocuidado intensivo (exercício, amigos, hobbies)"
          ],
          duracao: "3-7 dias mínimo"
        },
        {
          numero: 2,
          titulo: "Reposicionar Valor",
          descricao: "Mostre (não conte) que você tem uma vida incrível. Poste stories estratégicos mostrando você feliz, ocupada e interessante.",
          acoes: [
            "Poste fotos com amigos se divertindo",
            "Compartilhe conquistas e momentos especiais",
            "Mostre-se bem arrumada e confiante",
            "Não poste nada sobre ele ou relacionamentos"
          ],
          duracao: "Durante todo o processo"
        },
        {
          numero: 3,
          titulo: "Ação Estratégica",
          descricao: "Se ele entrar em contato, responda com leveza e indiferença elegante. Se não entrar, você já tem sua resposta.",
          acoes: [
            "Responda após algumas horas (nunca imediatamente)",
            "Seja amigável mas não disponível",
            "Não mencione o passado ou a ausência",
            "Deixe-o fazer todo o trabalho de reconquista"
          ],
          duracao: "Permanente"
        }
      ],
      mensagemFinal: "Lembre-se: você não está jogando jogos, está estabelecendo padrões. Se ele não valoriza, outro valorizará. 👑"
    },
    "ele-distante": {
      titulo: "Virando o Jogo da Distância",
      etapas: [
        {
          numero: 1,
          titulo: "Espelhar o Comportamento",
          descricao: "Ele está distante? Você também. Não persiga, não cobre, não questione. Espelhe a energia que você recebe.",
          acoes: [
            "Pare de iniciar conversas completamente",
            "Responda com o mesmo tempo que ele leva",
            "Mantenha respostas curtas e neutras",
            "Não demonstre que percebeu a distância"
          ],
          duracao: "Até ele mudar o comportamento"
        },
        {
          numero: 2,
          titulo: "Criar Escassez",
          descricao: "Torne-se menos disponível. Esteja genuinamente ocupada com sua vida, não apenas fingindo.",
          acoes: [
            "Faça planos com amigos e família",
            "Invista em hobbies e projetos pessoais",
            "Conheça pessoas novas (não necessariamente romântico)",
            "Poste sua vida interessante nas redes"
          ],
          duracao: "Permanente - isso é seu estilo de vida"
        },
        {
          numero: 3,
          titulo: "Avaliar e Decidir",
          descricao: "Observe se ele reage à sua ausência. Se sim, estabeleça limites. Se não, você tem sua resposta.",
          acoes: [
            "Se ele voltar: seja receptiva mas cautelosa",
            "Comunique suas necessidades claramente",
            "Observe ações, não palavras",
            "Se não mudar, considere seguir em frente"
          ],
          duracao: "2-3 semanas de observação"
        }
      ],
      mensagemFinal: "Distância revela verdadeiras intenções. Se ele não sente sua falta, não é a pessoa certa. 💎"
    },
    "briga": {
      titulo: "Recuperação Pós-Conflito",
      etapas: [
        {
          numero: 1,
          titulo: "Esfriar a Cabeça",
          descricao: "Dê tempo para ambos processarem emoções. Não tente resolver no calor do momento.",
          acoes: [
            "Aguarde 24-48h antes de qualquer contato",
            "Reflita sobre sua parte na situação",
            "Identifique o que realmente te incomodou",
            "Decida se vale a pena resolver ou seguir em frente"
          ],
          duracao: "1-2 dias"
        },
        {
          numero: 2,
          titulo: "Comunicação Madura",
          descricao: "Se decidir resolver, comunique-se com maturidade e sem drama.",
          acoes: [
            "Use 'eu sinto' em vez de 'você fez'",
            "Seja específica sobre o que te incomodou",
            "Ouça o lado dele sem interromper",
            "Foque em soluções, não em culpas"
          ],
          duracao: "Uma conversa honesta"
        },
        {
          numero: 3,
          titulo: "Estabelecer Limites",
          descricao: "Deixe claro o que você aceita e o que não aceita daqui pra frente.",
          acoes: [
            "Comunique seus limites claramente",
            "Não aceite desculpas sem mudança de comportamento",
            "Observe se ele respeita os limites estabelecidos",
            "Esteja preparada para ir embora se necessário"
          ],
          duracao: "Permanente"
        }
      ],
      mensagemFinal: "Conflitos revelam caráter. Observe como ele lida com desacordos - isso diz tudo. 🎯"
    },
    "ghosting": {
      titulo: "Dignidade Após Ghosting",
      etapas: [
        {
          numero: 1,
          titulo: "Aceitar a Realidade",
          descricao: "Ghosting é uma resposta. Uma resposta covarde, mas ainda assim uma resposta. Aceite e siga em frente.",
          acoes: [
            "Não envie mensagens cobrando explicação",
            "Não tente entender o 'porquê'",
            "Aceite que ele não teve coragem de ser honesto",
            "Bloqueie ou silencie para não ficar checando"
          ],
          duracao: "Imediato"
        },
        {
          numero: 2,
          titulo: "Recuperar Autoestima",
          descricao: "Ghosting não é sobre você, é sobre a falta de maturidade dele. Não internalize isso.",
          acoes: [
            "Liste suas qualidades e conquistas",
            "Cerque-se de pessoas que te valorizam",
            "Invista em autocuidado intensivo",
            "Lembre-se: você merece comunicação honesta"
          ],
          duracao: "Processo contínuo"
        },
        {
          numero: 3,
          titulo: "Se Ele Voltar",
          descricao: "Muitos voltam depois de dar ghosting. Você decide se aceita ou não.",
          acoes: [
            "Não facilite - ele precisa explicar e se desculpar",
            "Avalie se a desculpa é genuína ou conveniente",
            "Estabeleça que isso não pode acontecer novamente",
            "Considere seriamente se vale a pena dar segunda chance"
          ],
          duracao: "Sua decisão"
        }
      ],
      mensagemFinal: "Ghosting diz tudo sobre ele, nada sobre você. Mantenha sua dignidade e siga em frente. 🔥"
    },
    "opcao": {
      titulo: "De Opção para Prioridade (ou Saída)",
      etapas: [
        {
          numero: 1,
          titulo: "Confirmar a Situação",
          descricao: "Tenha certeza de que você é realmente uma opção antes de agir.",
          acoes: [
            "Observe padrões: ele some e volta?",
            "Ele só aparece quando conveniente?",
            "Você sempre se adapta à agenda dele?",
            "Ele te esconde ou não te inclui na vida dele?"
          ],
          duracao: "1-2 semanas de observação"
        },
        {
          numero: 2,
          titulo: "Criar Competição (Sutil)",
          descricao: "Mostre que você tem opções também. Não seja exclusiva de quem não é exclusivo com você.",
          acoes: [
            "Não esteja sempre disponível",
            "Poste fotos com amigos (incluindo homens)",
            "Mencione casualmente outros compromissos",
            "Não cancele seus planos por ele"
          ],
          duracao: "Permanente"
        },
        {
          numero: 3,
          titulo: "Ultimato Elegante",
          descricao: "Comunique suas necessidades. Se ele não atender, você tem sua resposta.",
          acoes: [
            "Converse sobre o que você busca em uma relação",
            "Observe se ele se compromete ou foge",
            "Dê prazo mental para mudanças reais",
            "Esteja preparada para ir embora com dignidade"
          ],
          duracao: "2-4 semanas para ver mudanças"
        }
      ],
      mensagemFinal: "Você é um banquete completo, não aceite ser tratada como lanche. Prioridade ou nada. 👑"
    },
    "insegura": {
      titulo: "Recuperando Sua Confiança",
      etapas: [
        {
          numero: 1,
          titulo: "Identificar a Causa",
          descricao: "Entenda de onde vem a insegurança. É dele, sua, ou da situação?",
          acoes: [
            "Ele faz coisas que geram insegurança?",
            "Você tinha essas inseguranças antes dele?",
            "A relação é saudável ou tóxica?",
            "Você está projetando medos passados?"
          ],
          duracao: "Autorreflexão honesta"
        },
        {
          numero: 2,
          titulo: "Fortalecer Autoestima",
          descricao: "Trabalhe em você independente dele. Sua confiança não pode depender de ninguém.",
          acoes: [
            "Liste suas qualidades e conquistas",
            "Invista em aparência e saúde",
            "Desenvolva habilidades e hobbies",
            "Cerque-se de pessoas que te elevam"
          ],
          duracao: "Processo permanente"
        },
        {
          numero: 3,
          titulo: "Comunicar ou Sair",
          descricao: "Se a insegurança vem de comportamentos dele, comunique. Se não mudar, saia.",
          acoes: [
            "Comunique o que te deixa insegura",
            "Observe se ele te tranquiliza ou invalida",
            "Relacionamento saudável não gera ansiedade constante",
            "Priorize sua paz mental acima de qualquer relação"
          ],
          duracao: "Decisão consciente"
        }
      ],
      mensagemFinal: "Sua confiança é seu maior ativo. Não permita que ninguém a diminua. Você é suficiente. ✨"
    }
  };

  const gerarPlano = () => {
    if (situacao && planos[situacao]) {
      setPlano(planos[situacao]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 backdrop-blur-sm border-b border-indigo-500/20 p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-indigo-200 hover:text-indigo-100 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300 mb-2">
              Checkmate ♟️
            </h1>
            <p className="text-indigo-200/80 text-sm md:text-base">
              Vire o jogo a seu favor em 3 etapas
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {!plano ? (
            <div className="space-y-6">
              {/* Escolher Situação */}
              <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-indigo-500/20">
                <h2 className="text-xl md:text-2xl font-bold text-indigo-100 mb-4">
                  Qual é a situação?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {situacoes.map((sit) => (
                    <button
                      key={sit.id}
                      onClick={() => setSituacao(sit.id)}
                      className={`p-4 rounded-xl text-left transition-all duration-300 ${
                        situacao === sit.id
                          ? "bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg scale-105"
                          : "bg-slate-800/50 text-indigo-200 hover:bg-slate-700/50 border border-indigo-500/20"
                      }`}
                    >
                      <h3 className="font-semibold mb-1">{sit.titulo}</h3>
                      <p className="text-xs opacity-80">{sit.descricao}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              {situacao && (
                <button
                  onClick={gerarPlano}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300 flex items-center justify-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-500"
                >
                  <Zap className="w-5 h-5" />
                  Gerar Plano Checkmate
                </button>
              )}
            </div>
          ) : (
            // Plano
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Título do Plano */}
              <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-indigo-500/20 text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-indigo-100 mb-2">
                  {plano.titulo}
                </h2>
                <p className="text-indigo-200/70 text-sm">
                  Siga estas 3 etapas estratégicas
                </p>
              </div>

              {/* Etapas */}
              {plano.etapas.map((etapa: any) => (
                <div
                  key={etapa.numero}
                  className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-indigo-500/20"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <span className="bg-gradient-to-br from-indigo-500 to-purple-500 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0">
                      {etapa.numero}
                    </span>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-indigo-100 mb-2">
                        {etapa.titulo}
                      </h3>
                      <p className="text-indigo-200/80 leading-relaxed">
                        {etapa.descricao}
                      </p>
                    </div>
                  </div>

                  <div className="ml-16 space-y-2">
                    <h4 className="font-semibold text-indigo-200 mb-3">Ações:</h4>
                    {etapa.acoes.map((acao: string, index: number) => (
                      <div key={index} className="flex items-start gap-2">
                        <span className="text-indigo-400 mt-1">•</span>
                        <p className="text-indigo-200/70 text-sm">{acao}</p>
                      </div>
                    ))}
                    <p className="text-indigo-300/60 text-sm mt-3 italic">
                      ⏱️ Duração: {etapa.duracao}
                    </p>
                  </div>
                </div>
              ))}

              {/* Mensagem Final */}
              <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-indigo-500/20">
                <h3 className="text-xl font-bold text-indigo-100 mb-3">
                  ✨ Lembre-se
                </h3>
                <p className="text-indigo-200/80 leading-relaxed">
                  {plano.mensagemFinal}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col md:flex-row gap-3">
                <button
                  onClick={() => {
                    setPlano(null);
                    setSituacao("");
                  }}
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300"
                >
                  Gerar Novo Plano
                </button>
                <button
                  onClick={onBack}
                  className="flex-1 bg-slate-800/50 text-indigo-200 font-bold py-4 px-6 rounded-xl hover:bg-slate-700/50 transition-all duration-300 border border-indigo-500/20"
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
