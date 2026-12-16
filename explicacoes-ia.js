"use strict";

/* Explicações geradas por IA, escritas uma vez e salvas aqui. O app só lê este arquivo; não chama IA ao abrir uma questão.
   Chaves:
     "simulado:N"        questão N (1 a 70) da prova PCMG; só completa o que falta (diagrama), sem regerar o texto existente.
     "autoral:S:COD#N"   N-ésima questão (1 a 3) do tópico COD da matéria S (índice 0 a 11) no banco de exercícios autorais;
                         os códigos de tópico se repetem entre matérias, por isso a matéria faz parte da chave.
   Em "autoral", as letras de "alternativas" seguem a ORDEM ORIGINAL do banco; o app reconverte para a ordem embaralhada
   na tela. "gabarito" e "enunciadoInicio" repetem dados do banco e são conferidos antes do uso: se divergirem, a explicação é ignorada.
   Regras de precisão: nada de artigo, súmula ou prazo inventado; na dúvida, "confirmar no texto da lei". */
globalThis.PCMG_EXPLICACOES_IA={

"simulado:9":{geradaPorIA:true,diagrama:{tipo:"fluxo",titulo:"Como achar o recurso mal indicado",itens:[
  "A questão pede a forma de precisar a informação que NÃO está corretamente indicada",
  "Frase E: «Não se trata das importações, mas das exportações»",
  "As duas palavras têm sentidos contrários",
  "Isso é contraste (oposição), e não o uso de palavras de sentido próximo",
  "Por isso a alternativa E está mal indicada: é o gabarito"]}},

"simulado:10":{geradaPorIA:true,diagrama:{tipo:"fluxo",titulo:"Trocar a oração «Quem…» por um substantivo",itens:[
  "Passo 1: leia a oração original, «Quem vive sozinho não conversa»",
  "Passo 2: veja que «quem vive sozinho» define o solitário",
  "Passo 3: «O solitário não conversa» mantém o sentido",
  "Nas demais opções o substantivo muda ou acrescenta sentido",
  "Gabarito: B"]}},

"simulado:19":{geradaPorIA:true,diagrama:{tipo:"comparativo",titulo:"Funções do Word e do LibreOffice Writer",colunas:["Word","LibreOffice Writer"],itens:[
  {titulo:"Inserir tabelas",valores:["Sim","Sim"]},
  {titulo:"Aplicar estilos",valores:["Sim","Sim"]},
  {titulo:"Mala direta",valores:["Sim","Sim"]},
  {titulo:"Exportar para PDF",valores:["Sim","Sim"]},
  {titulo:"Coautoria em tempo real no arquivo",valores:["Depende de nuvem (OneDrive/SharePoint)","Não nativamente no desktop"]}]}},

"simulado:28":{geradaPorIA:true,diagrama:{tipo:"fluxo",titulo:"Itens sobre verbas na LC 129/2013, art. 49",itens:[
  "Item I: auxílio-natalidade, reproduz o art. 49, XIV: correto",
  "Item II: ajuda de custo é devida em remoção de ofício; a banca acrescentou «ou a pedido»: errado",
  "Item III: translado ou remoção quando ferido, acidentado ou falecido em serviço, art. 49, VI: correto",
  "Corretos: I e III, gabarito D"]}},

"simulado:36":{geradaPorIA:true,diagrama:{tipo:"fluxo",titulo:"Itens sobre a Lei de Improbidade (Lei 8.429/1992)",itens:[
  "Item I: manifestação por escrito e juntada de documentos, art. 22, parágrafo único: correto",
  "Item II: provas e decisões dos órgãos de controle consideradas pelo juiz, sem dispensar a análise do dolo, art. 21, § 2º: correto",
  "Item III: sanções aplicadas em outras esferas, art. 21, § 5º: correto",
  "Os três reproduzem a lei: I, II e III, gabarito E"]}},

"simulado:53":{geradaPorIA:true,diagrama:{tipo:"fluxo",titulo:"Inquirição da vítima: Lei 11.340/2006, art. 10-A, § 1º",itens:[
  "Salvaguarda da integridade física, psíquica e emocional da depoente",
  "Garantia de que vítima, familiares e testemunhas não tenham contato direto com investigados ou suspeitos",
  "Não revitimização: evitar sucessivas inquirições sobre o mesmo fato",
  "Os três itens são diretrizes da lei: I, II e III, gabarito E"]}},

"autoral:0:1.1#1":{geradaPorIA:true,enunciadoInicio:"Leia o trecho: “Às 8h, a equipe encontro",gabarito:"A",
  ideiaCentral:"Inferir é concluir apenas o que o texto sustenta; o que ele não diz não pode virar fato.",
  aprofundada:"O trecho informa três coisas: às 8h a equipe encontrou o portão aberto, comunicou o fato à central e não havia testemunhas. Tudo o que vai além disso, como quem abriu, quando abriu ou se alguém fugiu, é suposição. Em interpretação de texto, a alternativa correta costuma ser a mais próxima do que foi dito, mesmo que pareça simples demais.",
  diagrama:{tipo:"fluxo",titulo:"Do texto à conclusão segura",itens:["Dado: portão aberto às 8h, fato comunicado, sem testemunhas","Pergunta: o que o texto permite afirmar?","Estado do portão na chegada: aberto (está no texto)","Quem abriu e quando: não informado (não dá para concluir)","Conclusão segura: estava aberto, sem se saber quem abriu nem quando"]},
  porQueGabarito:"A alternativa A repete o que o texto diz (portão aberto na chegada) e reconhece o que ficou em aberto (quem abriu e quando).",
  alternativas:{
    A:"Correta. Afirma só o que o texto sustenta e admite o que não foi informado.",
    B:"Errada. O texto não diz que a equipe abriu o portão; ele já estava aberto quando foi encontrado.",
    C:"Errada. Não há informação sobre fuga; afirmar isso é extrapolar.",
    D:"Errada. Não haver testemunhas não prova que não houve crime: ausência de testemunha não é ausência de fato.",
    E:"Errada. O trecho diz que a equipe comunicou o fato à central, não que a central a enviou ao local."},
  exemplo:"Se um relatório diz «a janela estava quebrada», você pode escrever «a janela estava quebrada». Escrever «o ladrão quebrou a janela» já é inferência sem prova.",
  dicaProva:"Em «conclua apenas com base no texto», desconfie de alternativas que trazem culpado, motivo ou horário que o texto não menciona."},

"autoral:0:1.1#2":{geradaPorIA:true,enunciadoInicio:"Leia: “A digitalização reduziu o tempo d",gabarito:"A",
  ideiaCentral:"A ideia principal é a que resume o trecho inteiro, respeitando o contraste criado por «mas».",
  aprofundada:"O trecho tem duas partes ligadas por «mas»: a digitalização reduziu o tempo de consulta (ganho), porém não eliminou a necessidade de conferir origem e integridade (limite). A ideia central une as duas partes. Opções que ficam só com uma parte, ou que exageram com «toda», «sempre» e «deixou de», distorcem o texto.",
  diagrama:{tipo:"fluxo",titulo:"Como o «mas» organiza a ideia",itens:["Parte 1: a digitalização reduziu o tempo de consulta","«Mas»: indica contraste","Parte 2: ainda é preciso conferir origem e integridade","Ideia central: ganho de rapidez, sem dispensar a conferência"]},
  porQueGabarito:"A alternativa A traz as duas partes: consulta mais rápida e verificação de autenticidade e integridade ainda necessária.",
  alternativas:{
    A:"Correta. Reúne o ganho de rapidez e a necessidade de conferir os documentos.",
    B:"Errada. Diz que toda conferência ficou desnecessária, o oposto do que o texto afirma.",
    C:"Errada. O texto não compara a confiabilidade de registros digitais e impressos.",
    D:"Errada. O texto mantém a importância da origem dos documentos.",
    E:"Errada. O texto diz que a consulta ficou mais rápida, não que seja impossível."},
  exemplo:"«O aplicativo agilizou a emissão do boletim, mas não dispensa a leitura atenta dos dados.» Ideia central: agiliza, mas exige conferência.",
  dicaProva:"Marque palavras absolutas (toda, sempre, nunca, deixou de) nas alternativas: costumam sinalizar exagero."},

"autoral:0:1.1#3":{geradaPorIA:true,enunciadoInicio:"No enunciado “A equipe voltou a vistoria",gabarito:"A",
  ideiaCentral:"Certas expressões carregam informações implícitas, os pressupostos, que o texto trata como já ocorridas.",
  aprofundada:"«Voltar a + verbo» indica repetição: se a equipe voltou a vistoriar o depósito, já o tinha vistoriado antes. Isso é pressuposto, não opinião. O enunciado não informa o resultado da vistoria, a frequência (diária, por exemplo) nem quem é o dono do depósito.",
  diagrama:{tipo:"linha",titulo:"Linha do tempo implícita",itens:[{rotulo:"Antes",texto:"Houve pelo menos uma vistoria anterior (pressuposto de «voltou a»)"},{rotulo:"Segunda-feira",texto:"Nova vistoria do depósito (dito no texto)"},{rotulo:"Não informado",texto:"Resultado, frequência e propriedade do depósito"}]},
  porQueGabarito:"Porque «voltou a» só faz sentido se a ação já tinha acontecido ao menos uma vez.",
  alternativas:{
    A:"Correta. O pressuposto de «voltou a» é a existência de uma vistoria anterior.",
    B:"Errada. Se voltou a vistoriar, a de segunda-feira não foi a primeira.",
    C:"Errada. O texto não diz o que a equipe encontrou.",
    D:"Errada. «Voltou a» indica repetição, não frequência diária.",
    E:"Errada. Nada indica quem é o dono do depósito."},
  exemplo:"«Ele parou de fumar» pressupõe que ele fumava. «Voltou a» e «parou de» são marcadores clássicos de pressuposto.",
  dicaProva:"Procure verbos como voltar a, deixar de, continuar e passar a: entregam informação implícita cobrada em prova."},

"autoral:0:1.1.1#1":{geradaPorIA:true,enunciadoInicio:"Leia o trecho: “O agente recebeu a ordem",gabarito:"A",
  ideiaCentral:"Texto narrativo organiza ações no tempo, geralmente protagonizadas por personagens.",
  aprofundada:"No trecho, três ações em sequência (receber a ordem, atravessar o pátio, entregar o envelope) têm um agente e uma ordem no tempo. Isso caracteriza a narração. A descrição apresentaria características, a dissertação defenderia uma tese e o texto injuntivo daria instruções ao leitor.",
  diagrama:{tipo:"fluxo",titulo:"Sequência de ações",itens:["Recebeu a ordem","Atravessou o pátio","Entregou o envelope à escrivã","Ações encadeadas no tempo: narração"]},
  porQueGabarito:"Porque o trecho encadeia ações sucessivas de um personagem, que é o que organiza uma narração.",
  alternativas:{
    A:"Correta. Ações sucessivas organizam os acontecimentos: narração.",
    B:"Errada. O trecho não enumera características físicas de um ambiente.",
    C:"Errada. Não há tese nem argumentos.",
    D:"Errada. Não há instruções dirigidas ao leitor.",
    E:"Errada. O trecho não define conceito abstrato."},
  exemplo:"«Abriu a porta, acendeu a luz e sentou-se.» Três ações em sequência: narração.",
  dicaProva:"Pergunte o que predomina: ações (narrar), qualidades (descrever), tese (dissertar) ou ordens (instruir)."},

"autoral:0:1.1.1#2":{geradaPorIA:true,enunciadoInicio:"Em um relatório, lê-se: “A sala era estr",gabarito:"A",
  ideiaCentral:"Descrever é apresentar características de seres, lugares ou objetos, sem sequência de ações como eixo.",
  aprofundada:"O fragmento diz como a sala é: estreita, com duas janelas altas e paredes claras. São atributos observáveis. Os verbos no passado («era», «tinha») indicam estado, não uma ação que avança no tempo; por isso não tornam o texto narrativo.",
  diagrama:{tipo:"comparativo",titulo:"Narrar ou descrever?",colunas:["Narrar","Descrever"],itens:[{titulo:"Foco",valores:["Ações no tempo","Características e estados"]},{titulo:"Verbos típicos",valores:["Ação (entrou, saiu)","Estado (era, tinha)"]},{titulo:"No trecho",valores:["Não há sucessão de ações","Estreita, janelas altas, paredes claras"]}]},
  porQueGabarito:"Porque o texto lista propriedades da sala, sem encadear ações.",
  alternativas:{
    A:"Correta. Apresenta características e propriedades, sem sequência principal de ações.",
    B:"Errada. Não há opinião sobre a segurança do local.",
    C:"Errada. Não narra acontecimentos sucessivos.",
    D:"Errada. Não há ordem ao leitor.",
    E:"Errada. Não apresenta conclusão baseada em argumentos."},
  exemplo:"«O carro era azul, tinha vidros escuros e um amassado na porta.» Só características: descrição.",
  dicaProva:"Verbo no passado não significa narração. Veja se há ações em sequência ou apenas estados e qualidades."},

"autoral:0:1.1.1#3":{geradaPorIA:true,enunciadoInicio:"Leia: “A preservação do local deve ser p",gabarito:"A",
  ideiaCentral:"Dissertar é defender uma posição e justificá-la com argumentos.",
  aprofundada:"O trecho afirma que a preservação do local deve ser prioridade (posição) e justifica com «pois»: a circulação descontrolada pode alterar vestígios e comprometer a análise. Posição mais justificativa forma a sequência dissertativa, ou argumentativa.",
  diagrama:{tipo:"fluxo",titulo:"Estrutura argumentativa",itens:["Tese: a preservação do local deve ser prioridade","O conector «pois» introduz a justificativa","Argumento: a circulação descontrolada pode alterar vestígios e comprometer a análise","Tese mais argumento: dissertação"]},
  porQueGabarito:"Porque o trecho apresenta uma posição e a justifica por uma relação argumentativa, marcada por «pois».",
  alternativas:{
    A:"Correta. Apresenta uma posição e a justifica.",
    B:"Errada. Não se limita a enumerar características visuais.",
    C:"Errada. Não há ações sucessivas de personagens.",
    D:"Errada. Não há conversa em discurso direto.",
    E:"Errada. Não é uma lista de instruções; há justificativa."},
  exemplo:"«Devemos ler o edital com calma, porque detalhes mudam o resultado.» Tese mais «porque»: dissertação.",
  dicaProva:"Conectivos como pois, porque, portanto e logo indicam relação argumentativa."},

"autoral:0:1.1.2#1":{geradaPorIA:true,enunciadoInicio:"Leia: “A perita recebeu os formulários e",gabarito:"A",
  ideiaCentral:"Pronomes retomam termos já citados e ligam as partes do texto: é a coesão referencial.",
  aprofundada:"Em «A perita recebeu os formulários e os encaminhou ao arquivo», «os» é pronome oblíquo, objeto direto, no plural masculino. Concorda com «os formulários» e evita repeti-los. Não pode retomar «a perita» (feminino singular) nem «o arquivo» (singular).",
  diagrama:{tipo:"fluxo",titulo:"Quem o pronome retoma",itens:["A perita recebeu os formulários","e os encaminhou ao arquivo","«os»: plural masculino, objeto do verbo «encaminhou»","Só «os formulários» combina em gênero e número"]},
  porQueGabarito:"Porque «os» é plural masculino e substitui o objeto «os formulários».",
  alternativas:{
    A:"Correta. «Os formulários» é o termo plural masculino retomado pelo pronome.",
    B:"Errada. «A perita» é singular e feminino; o pronome seria «a».",
    C:"Errada. «O arquivo» é singular e aparece como complemento de lugar.",
    D:"Errada. «Os funcionários» nem aparecem no período.",
    E:"Errada. «Os resultados da perícia» não são mencionados."},
  exemplo:"«Comprei as provas e as guardei.» O «as» retoma «as provas».",
  dicaProva:"Teste o pronome: troque-o pelo termo candidato e veja se gênero e número concordam."},

"autoral:0:1.1.2#2":{geradaPorIA:true,enunciadoInicio:"Um relatório afirma: “Nenhum documento f",gabarito:"A",
  ideiaCentral:"Há coerência quando as informações do texto não se contradizem.",
  aprofundada:"A primeira frase nega que algum documento tenha sido localizado no imóvel; a segunda afirma que um documento foi encontrado no mesmo imóvel. Sem informação que diferencie os documentos ou os momentos, as afirmações são incompatíveis: há incoerência.",
  diagrama:{tipo:"comparativo",titulo:"As duas frases lado a lado",colunas:["Frase 1","Frase 2"],itens:[{titulo:"O que afirma",valores:["Nenhum documento foi localizado","O único documento encontrado estava sobre a mesa"]},{titulo:"Efeito",valores:["Nega qualquer documento","Admite que um foi encontrado"]},{titulo:"Resultado",valores:["Contradição, sem contexto que concilie","Contradição, sem contexto que concilie"]}]},
  porQueGabarito:"Porque a segunda frase contradiz a primeira sem que o texto explique a diferença.",
  alternativas:{
    A:"Correta. A segunda afirmação contradiz a primeira.",
    B:"Errada. Há tensão de sentido; coesão perfeita não resolve problema de coerência.",
    C:"Errada. Não há causa e consequência entre as frases.",
    D:"Errada. As frases não dizem a mesma coisa.",
    E:"Errada. O artigo definido «o» não elimina a contradição."},
  exemplo:"«Ninguém entrou na sala. O vigia viu o suspeito entrar.» Sem explicação, é incoerente.",
  dicaProva:"Em coerência, compare as informações: se uma nega o que a outra afirma, desconfie."},

"autoral:0:1.1.2#3":{geradaPorIA:true,enunciadoInicio:"Complete: “A equipe preservou o local, _",gabarito:"A",
  ideiaCentral:"O conector deve expressar a relação lógica pretendida; aqui, a causa.",
  aprofundada:"A frase quer dizer que a equipe preservou o local por causa da ameaça de chuva. «Porque» introduz causa. «Embora» e «ainda que» indicam concessão, «contudo» indica oposição e «portanto» indica conclusão.",
  diagrama:{tipo:"comparativo",titulo:"Conectores e relações",colunas:["Relação","Conector"],itens:[{titulo:"Causa",valores:["Explica o motivo","porque"]},{titulo:"Concessão",valores:["Admite um obstáculo que não impede","embora, ainda que"]},{titulo:"Oposição",valores:["Contrasta ideias","contudo"]},{titulo:"Conclusão",valores:["Indica consequência","portanto"]}]},
  porQueGabarito:"Porque a chuva era o motivo da preservação, relação de causa, expressa por «porque».",
  alternativas:{
    A:"Correta. «Porque» expressa a causa da preservação.",
    B:"Errada. «Embora» expressa concessão e inverteria a lógica da frase.",
    C:"Errada. «Contudo» expressa oposição, e não há oposição entre as ideias.",
    D:"Errada. «Portanto» expressa conclusão; a chuva é a causa, não a consequência.",
    E:"Errada. «Ainda que» expressa concessão."},
  exemplo:"«Levei o guarda-chuva porque o céu fechou.» O motivo vem depois de «porque».",
  dicaProva:"Identifique a relação (causa, oposição, concessão, conclusão) antes de olhar as alternativas."},

"autoral:0:1.1.3#1":{geradaPorIA:true,enunciadoInicio:"No período “Sons suaves surgiam sob a ch",gabarito:"A",
  ideiaCentral:"Recursos fonológicos exploram os sons das palavras para produzir efeito de sentido.",
  aprofundada:"Em «Sons suaves surgiam sob a chuva», o som /s/ se repete várias vezes. A repetição de um som consonante chama-se aliteração e ajuda a sugerir suavidade. O efeito vem dos sons, não da flexão de gênero (morfologia), da ordem das orações (sintaxe) ou da sinonímia (semântica).",
  diagrama:{tipo:"fluxo",titulo:"Do som ao efeito",itens:["Repetição do som /s/ em «Sons suaves surgiam sob»","Recurso: aliteração, no plano dos sons","Efeito: sugestão de suavidade","Natureza do recurso: fonológica"]},
  porQueGabarito:"Porque a repetição de um mesmo som consonante é recurso sonoro, ou seja, fonológico.",
  alternativas:{
    A:"Correta. A repetição sonora contribui para a expressividade.",
    B:"Errada. Não se trata de flexão de gênero.",
    C:"Errada. Não há inversão obrigatória de orações; é um único período.",
    D:"Errada. Não há sinonímia entre todas as palavras.",
    E:"Errada. A pontuação não é o recurso em jogo."},
  exemplo:"«O rato roeu a roupa do rei de Roma» repete o som do R: efeito sonoro de aliteração.",
  dicaProva:"Repetição de sons (aliteração, assonância) é recurso fonológico; repetição de palavras ou ideias é outro assunto."},

"autoral:0:1.1.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Na palavra “investigador”, derivada de “",
  "gabarito": "A",
  "ideiaCentral": "Derivação sufixal forma uma palavra nova acrescentando um sufixo a uma base.",
  "aprofundada": "«Investigador» vem de «investigar» mais o sufixo «-dor». O sufixo transforma a base verbal em um nome que designa quem pratica a ação. Como surge uma palavra nova, não é flexão; também não é composição, pois não há duas palavras independentes, nem derivação regressiva, que retira terminação.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Como surge «investigador»",
    "itens": [
      "Base: investigar (verbo)",
      "Acréscimo do sufixo «-dor»",
      "Palavra nova: investigador (nome do agente)",
      "Processo: derivação sufixal"
    ]
  },
  "porQueGabarito": "Porque «investigador» nasce de «investigar» pelo acréscimo do sufixo «-dor», o que forma uma nova palavra.",
  "alternativas": {
    "A": "Correta. É derivação sufixal: um sufixo se soma a uma base e forma nova palavra.",
    "B": "Errada. Composição por justaposição junta duas palavras independentes; aqui há uma base e um sufixo.",
    "C": "Errada. Flexão de número só muda singular e plural, sem criar vocábulo novo; aqui surge uma palavra nova.",
    "D": "Errada. Derivação regressiva retira terminação; aqui houve acréscimo de sufixo.",
    "E": "Errada. Hibridismo junta radicais de línguas distintas, o que não ocorre aqui."
  },
  "exemplo": "«Pescar» mais «-dor» forma «pescador»: o sufixo cria o nome de quem pratica a ação.",
  "dicaProva": "Pergunte: houve acréscimo (sufixo ou prefixo), junção de duas palavras ou só mudança de número ou gênero? Isso separa derivação, composição e flexão."
},

"autoral:0:1.1.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em “A notícia correu pelos corredores”, ",
  "gabarito": "A",
  "ideiaCentral": "O sentido de uma palavra depende do contexto: o mesmo verbo pode ser literal ou figurado.",
  "aprofundada": "Uma notícia não tem pernas para correr. O contexto mostra que «correu» está em sentido figurado: a notícia se espalhou, circulou rapidamente. É um recurso semântico, baseado em metáfora. O sentido literal, de movimento físico, não cabe a uma notícia.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Sentido literal ou figurado?",
    "colunas": [
      "Literal",
      "Figurado"
    ],
    "itens": [
      {
        "titulo": "Exemplo",
        "valores": [
          "O atleta correu pelos corredores",
          "A notícia correu pelos corredores"
        ]
      },
      {
        "titulo": "Quem corre",
        "valores": [
          "Alguém com corpo, que se desloca",
          "Uma informação, que se espalha"
        ]
      },
      {
        "titulo": "Sentido",
        "valores": [
          "Movimento físico",
          "Propagação rápida"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque uma notícia não se desloca fisicamente: «correu» significa que ela se espalhou rapidamente.",
  "alternativas": {
    "A": "Correta. Uso figurado: propagação rápida, e não deslocamento físico.",
    "B": "Errada. Tomaria «correu» ao pé da letra, como movimento físico de um objeto por um corredor.",
    "C": "Errada. Não há mudança de tempo verbal; «correu» continua no passado.",
    "D": "Errada. O sujeito é «a notícia», não um sujeito oculto que praticou corrida.",
    "E": "Errada. «Notícia» e «corredor» não são sinônimos; essa relação não existe no trecho."
  },
  "exemplo": "«O tempo voa» não fala de um tempo com asas: voar significa passar depressa.",
  "dicaProva": "Se o sentido literal não combina com o sujeito, procure o sentido figurado."
},

"autoral:0:1.1.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma servidora redige comunicação destina",
  "gabarito": "A",
  "ideiaCentral": "Na redação oficial, a linguagem serve à finalidade pública: clareza, precisão, formalidade e impessoalidade.",
  "aprofundada": "Ao pedir dados a outro órgão, a servidora representa a instituição, não a si mesma. Por isso o texto deve ser claro, preciso e impessoal, em registro formal, conforme o Manual de Redação da Presidência da República. Emoção, vocabulário rebuscado, informalidade e ambiguidade atrapalham o fim administrativo.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "O que a redação oficial prioriza",
    "itens": [
      "Finalidade: solicitar dados a outro órgão público",
      "Quem fala: a instituição, não a pessoa",
      "Como escrever: clareza, precisão, formalidade e impessoalidade",
      "Resultado: o destinatário entende o pedido e pode atendê-lo"
    ]
  },
  "porQueGabarito": "Porque a forma do texto oficial existe para comunicar com clareza e precisão a finalidade pública, sem pessoalidade.",
  "alternativas": {
    "A": "Correta. Clareza, precisão e impessoalidade atendem à finalidade pública.",
    "B": "Errada. Expressões emotivas e opinião pessoal contrariam a impessoalidade.",
    "C": "Errada. Vocabulário rebuscado que dificulta a compreensão fere a clareza.",
    "D": "Errada. Informalidade e abreviações de mensagens privadas não cabem em comunicação oficial.",
    "E": "Errada. A ambiguidade impede saber exatamente o que se pede."
  },
  "exemplo": "Em vez de «Gostaria muito, se possível, de umas informações», escreva «Solicito as informações a seguir:».",
  "dicaProva": "Alternativas com emoção, rebuscamento, gíria ou ambiguidade quase sempre estão erradas em redação oficial."
},

"autoral:0:1.1.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em ofício institucional, o redator escre",
  "gabarito": "A",
  "ideiaCentral": "Impessoalidade: o ofício trata do assunto institucional, sem autoelogio nem opinião pessoal.",
  "aprofundada": "A frase «Tenho certeza de que meu brilhante setor solucionará o problema» mistura opinião pessoal («tenho certeza») com autoelogio («brilhante») e não informa nada ao destinatário. A revisão deve trocar a avaliação por uma formulação objetiva, dizendo qual providência o setor adotará.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Antes e depois da revisão",
    "colunas": [
      "Texto original",
      "Texto revisado"
    ],
    "itens": [
      {
        "titulo": "Voz",
        "valores": [
          "Pessoal («Tenho certeza»)",
          "Institucional (o setor)"
        ]
      },
      {
        "titulo": "Adjetivo",
        "valores": [
          "«brilhante» (autoelogio)",
          "Sem adjetivo avaliativo"
        ]
      },
      {
        "titulo": "Informação útil",
        "valores": [
          "Nenhuma providência indicada",
          "Indica a providência a ser adotada"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a revisão adequada troca a avaliação pessoal por uma formulação objetiva que informa a providência institucional.",
  "alternativas": {
    "A": "Correta. Objetividade e informação sobre a providência, sem autoelogio.",
    "B": "Errada. A redação oficial não existe para valorizar o autor.",
    "C": "Errada. Mais adjetivos aumentam a pessoalidade, não a objetividade.",
    "D": "Errada. Retirar a providência e manter só a opinião tira do ofício o que importa.",
    "E": "Errada. Gírias são incompatíveis com o registro formal."
  },
  "exemplo": "Em vez de «Nosso excelente time resolverá tudo», escreva «A equipe de manutenção realizará o reparo».",
  "dicaProva": "Adjetivos elogiosos e «tenho certeza» são sinais de pessoalidade; a alternativa certa costuma ser a objetiva."
},

"autoral:0:1.1.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Qual versão é mais adequada para uma com",
  "gabarito": "A",
  "ideiaCentral": "Boa comunicação oficial diz o que precisa, de forma curta, formal e com os dados essenciais.",
  "aprofundada": "A versão correta traz a ação (solicitar o envio) e o prazo (15 de maio) em uma só frase. As outras falham: uma exagera nas fórmulas de cortesia, outra é informal, outra é vaga e hesitante, e a última omite o prazo, que é a informação essencial.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Checklist da frase oficial",
    "itens": [
      "Ação clara: solicitamos o envio",
      "Objeto claro: o documento",
      "Prazo claro: até 15 de maio",
      "Tom: formal, sem excesso de fórmulas",
      "Resultado: alternativa A"
    ]
  },
  "porQueGabarito": "Porque «Solicitamos o envio do documento até 15 de maio» traz ação e prazo de modo claro, conciso e formal.",
  "alternativas": {
    "A": "Correta. Comunica ação e prazo com clareza, concisão e formalidade.",
    "B": "Errada. O excesso de fórmulas e as expressões vagas («se possível», «oportunamente») prejudicam a concisão e não indicam o prazo.",
    "C": "Errada. «Manda o documento quando der» é informal e não fixa prazo.",
    "D": "Errada. É vaga e hesitante («talvez devesse», «em breve») e não indica data.",
    "E": "Errada. Diz expressamente que não indica prazo, omitindo a informação essencial."
  },
  "exemplo": "«Encaminhe o relatório até sexta-feira» comunica ação e prazo em poucas palavras.",
  "dicaProva": "Quando o enunciado dá um prazo, a alternativa certa o repete; a que o omite costuma ser a errada."
},

"autoral:0:1.1.4.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma unidade pública comunica a conclusão",
  "gabarito": "A",
  "ideiaCentral": "Impessoalidade: a comunicação representa a instituição, e não quem a escreveu.",
  "aprofundada": "Ao comunicar a conclusão de uma apuração, o ofício deve apresentar a informação institucional, sem promover o redator nem o órgão. O texto trata do assunto público com objetividade, conforme o Manual de Redação da Presidência da República.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Quem fala no ofício",
    "itens": [
      {
        "rotulo": "Autor",
        "texto": "O redator fala em nome da instituição"
      },
      {
        "rotulo": "Conteúdo",
        "texto": "Informação sobre a apuração concluída"
      },
      {
        "rotulo": "Evitar",
        "texto": "Autopromoção, opinião pessoal e elogios"
      }
    ]
  },
  "porQueGabarito": "Porque a impessoalidade pede informação institucional, sem promoção pessoal do agente ou do órgão.",
  "alternativas": {
    "A": "Correta. Informa de modo institucional, sem autopromoção.",
    "B": "Errada. Destacar méritos pessoais é o oposto de impessoalidade.",
    "C": "Errada. Opinião particular não deve fundamentar comunicação oficial.",
    "D": "Errada. Omitir o órgão responsável prejudica a identificação; impessoal não é anônimo.",
    "E": "Errada. Trocar fatos por elogios elimina a informação que o ofício deve transmitir."
  },
  "exemplo": "«A apuração foi concluída e o relatório está disponível» é impessoal; «Graças ao meu empenho, concluímos a apuração» não é.",
  "dicaProva": "Impessoal não é anônimo nem vazio: o órgão aparece, o ego do redator não."
},

"autoral:0:1.1.4.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um despacho informa que “as providências",
  "gabarito": "A",
  "ideiaCentral": "Clareza e precisão exigem dizer qual ação será feita e, quando possível, o prazo ou a condição.",
  "aprofundada": "«Em momento oportuno» não informa nada concreto: o leitor não sabe o que será feito nem quando. A revisão deve explicitar a providência e, se conhecidos, o prazo ou a condição. Fórmulas vagas e excesso de linguagem dificultam a compreensão e a execução.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Do vago ao preciso",
    "itens": [
      "Original: «as providências serão adotadas em momento oportuno»",
      "Problema: não diz qual providência nem quando",
      "Revisão: indicar a providência",
      "Revisão: indicar prazo ou condição, se conhecido",
      "Resultado: o leitor sabe o que esperar"
    ]
  },
  "porQueGabarito": "Porque a alternativa A corrige exatamente a falta de informação: mostra qual providência será adotada e o prazo ou a condição.",
  "alternativas": {
    "A": "Correta. Explicita a providência e, se conhecido, o prazo ou a condição.",
    "B": "Errada. Manter a frase vaga mantém o defeito.",
    "C": "Errada. Expressões rebuscadas não esclarecem o prazo.",
    "D": "Errada. Retirar sujeito e objeto da providência deixa a frase ainda mais vaga.",
    "E": "Errada. Uma fórmula de cortesia extensa não substitui a informação."
  },
  "exemplo": "«A análise será feita após o recebimento da documentação completa» indica uma condição concreta.",
  "dicaProva": "Se o enunciado reclama de vagueza, a resposta traz informação concreta: ação, prazo ou condição."
},

"autoral:0:1.1.4.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Duas unidades de um mesmo órgão precisam",
  "gabarito": "A",
  "ideiaCentral": "Padronização e formalidade facilitam reconhecer, ler e tramitar os documentos oficiais.",
  "aprofundada": "Quando duas unidades do mesmo órgão emitem comunicações semelhantes, uma estrutura e uma linguagem formal comuns tornam o documento fácil de identificar e de tramitar. Padronizar não é copiar o conteúdo: cada texto continua adequado ao seu assunto e à sua finalidade.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "O que a padronização faz e não faz",
    "colunas": [
      "Faz",
      "Não faz"
    ],
    "itens": [
      {
        "titulo": "Estrutura",
        "valores": [
          "Uniformiza",
          "Não impõe conteúdo idêntico"
        ]
      },
      {
        "titulo": "Linguagem",
        "valores": [
          "Formal, clara e concisa",
          "Não troca a clareza por fórmulas fixas"
        ]
      },
      {
        "titulo": "Adequação",
        "valores": [
          "Facilita identificação e tramitação",
          "Não elimina a adaptação ao assunto"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a padronização busca uniformizar estrutura e linguagem formal, facilitando identificação, leitura e tramitação.",
  "alternativas": {
    "A": "Correta. Uniformiza estrutura e linguagem e facilita identificação, leitura e tramitação.",
    "B": "Errada. Padronizar não obriga que documentos diferentes tenham conteúdo idêntico.",
    "C": "Errada. O texto continua adequado à finalidade.",
    "D": "Errada. Abreviações informais distintas em cada unidade quebram a padronização.",
    "E": "Errada. A padronização não substitui a clareza por fórmulas ambíguas."
  },
  "exemplo": "Dois ofícios do mesmo órgão têm o mesmo formato e tom formal, mas tratam de assuntos diferentes.",
  "dicaProva": "Cuidado com alternativas com «obrigar», «eliminar» e «substituir»: extrapolam o que a padronização significa."
},

"autoral:0:1.1.4.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao dirigir-se diretamente a uma autorida",
  "gabarito": "A",
  "ideiaCentral": "Pronomes de tratamento levam verbo e pronomes na terceira pessoa.",
  "aprofundada": "«Vossa Senhoria» refere-se à pessoa com quem se fala, mas a gramática do pronome é de terceira pessoa. Por isso se escreve «Vossa Senhoria encaminhará», e não «encaminhareis», que é segunda pessoa do plural. O «Vossa» não torna o verbo plural.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Concordância com pronome de tratamento",
    "colunas": [
      "Forma adequada",
      "Forma inadequada"
    ],
    "itens": [
      {
        "titulo": "Verbo",
        "valores": [
          "Vossa Senhoria encaminhará (3ª pessoa)",
          "Vossa Senhoria encaminhareis (2ª do plural)"
        ]
      },
      {
        "titulo": "Por quê",
        "valores": [
          "O pronome é de terceira pessoa",
          "«Vossa» não torna o verbo plural"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o pronome de tratamento, mesmo dirigido ao interlocutor, exige concordância na terceira pessoa: «Vossa Senhoria encaminhará».",
  "alternativas": {
    "A": "Correta. A concordância é na terceira pessoa.",
    "B": "Errada. A segunda pessoa («encaminhareis») não é a concordância adequada ao pronome de tratamento.",
    "C": "Errada. «Vossa» não pluraliza o verbo; o núcleo é singular.",
    "D": "Errada. A primeira pessoa do plural não é regra de concordância com o pronome.",
    "E": "Errada. O pronome exige concordância; evitar verbos não resolve nada."
  },
  "exemplo": "«Vossa Excelência decidirá» e «Vossa Senhoria receberá» ficam sempre em terceira pessoa.",
  "dicaProva": "Se a alternativa pede «-eis» ou «-ais» com «Vossa», desconfie: o verbo fica na terceira pessoa."
},

"autoral:0:1.1.4.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em uma comunicação, o servidor escreve d",
  "gabarito": "A",
  "ideiaCentral": "«Vossa» serve para falar com a autoridade; «Sua» serve para falar dela a terceiros.",
  "aprofundada": "No trecho, o servidor se dirige diretamente ao destinatário («Solicito a Vossa Excelência…»). No tratamento direto usa-se «Vossa Excelência». Quando se fala da autoridade a outras pessoas, usa-se «Sua Excelência». O verbo permanece na terceira pessoa.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Vossa ou Sua?",
    "colunas": [
      "Vossa Excelência",
      "Sua Excelência"
    ],
    "itens": [
      {
        "titulo": "Uso",
        "valores": [
          "Falar diretamente com a autoridade",
          "Falar da autoridade a terceiros"
        ]
      },
      {
        "titulo": "Exemplo",
        "valores": [
          "Solicito a Vossa Excelência que informe",
          "Sua Excelência informou a decisão"
        ]
      },
      {
        "titulo": "Verbo",
        "valores": [
          "Terceira pessoa",
          "Terceira pessoa"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque «Vossa» é a forma de tratamento direto, e «Sua» é usada ao mencionar a autoridade em terceira pessoa.",
  "alternativas": {
    "A": "Correta. «Vossa» no tratamento direto e «Sua» ao falar da autoridade a terceiros.",
    "B": "Errada. As formas não são intercambiáveis: dependem de quem recebe a mensagem.",
    "C": "Errada. «Vossa» é de tratamento direto, não serve só para falar de pessoa ausente.",
    "D": "Errada. «Sua Excelência» é usada para falar da autoridade a terceiros, não na saudação direta.",
    "E": "Errada. O verbo permanece na terceira pessoa."
  },
  "exemplo": "Ofício à autoridade: «Vossa Excelência poderá…». Comunicado a terceiros: «Sua Excelência poderá…».",
  "dicaProva": "Pergunte a quem o texto se dirige: à própria autoridade (Vossa) ou a outra pessoa, sobre ela (Sua)."
},

"autoral:0:1.1.4.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Assinale a forma de tratamento e concord",
  "gabarito": "A",
  "ideiaCentral": "Com pronome de tratamento, o verbo fica na terceira pessoa do singular.",
  "aprofundada": "Em «Vossa Senhoria deverá encaminhar», o verbo está na terceira pessoa do singular. As formas «devereis» e «deverás» estão na segunda pessoa, «deverão» está no plural e «deveremos» está na primeira pessoa do plural. A palavra «Vossa» não altera a regra de concordância.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Qual forma concorda com «Vossa Senhoria»?",
    "colunas": [
      "Pessoa e número",
      "Resultado"
    ],
    "itens": [
      {
        "titulo": "deverá",
        "valores": [
          "3ª do singular",
          "Adequada"
        ]
      },
      {
        "titulo": "devereis",
        "valores": [
          "2ª do plural",
          "Inadequada"
        ]
      },
      {
        "titulo": "deverás",
        "valores": [
          "2ª do singular",
          "Inadequada"
        ]
      },
      {
        "titulo": "deverão",
        "valores": [
          "3ª do plural",
          "Inadequada"
        ]
      },
      {
        "titulo": "deveremos",
        "valores": [
          "1ª do plural",
          "Inadequada"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o pronome de tratamento exige verbo na terceira pessoa do singular: «Vossa Senhoria deverá».",
  "alternativas": {
    "A": "Correta. «Deverá» está na terceira pessoa do singular.",
    "B": "Errada. «Devereis» é segunda pessoa do plural.",
    "C": "Errada. «Deverás» é segunda pessoa do singular.",
    "D": "Errada. «Deverão» está no plural, mas o pronome é tratado como singular.",
    "E": "Errada. «Deveremos» é primeira pessoa do plural."
  },
  "exemplo": "«Vossa Senhoria deverá comparecer», e não «Vossa Senhoria deverás comparecer».",
  "dicaProva": "Com «Vossa» mais pronome de tratamento, procure o verbo na forma de «ele» (deverá, encaminhará)."
},

"autoral:0:1.1.4.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após uma diligência, o servidor precisa ",
  "gabarito": "A",
  "ideiaCentral": "Relatório expõe de forma organizada atividades, fatos e resultados, sem emitir parecer não solicitado.",
  "aprofundada": "Após uma diligência, o servidor deve registrar o que fez, os dados observados e os resultados. Isso é função do relatório. O requerimento formula pedido, o parecer oferece opinião técnica fundamentada e o ofício é comunicação oficial. O Manual de Redação da Presidência da República, 3ª edição, adotou o padrão ofício e deixou de tratar o memorando como espécie autônoma padronizada.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Escolhendo o gênero",
    "itens": [
      "Expor atividades, fatos e resultados: relatório",
      "Pedir direito ou providência: requerimento",
      "Apresentar opinião técnica fundamentada: parecer",
      "Comunicar oficialmente: ofício"
    ]
  },
  "porQueGabarito": "Porque o relatório organiza e apresenta atividades, fatos e resultados, que é o que o servidor precisa registrar.",
  "alternativas": {
    "A": "Correta. O relatório expõe atividades, fatos e resultados de forma organizada.",
    "B": "Errada. Requerimento formula pedido, e o servidor não está pedindo nada.",
    "C": "Errada. Parecer traz opinião técnica fundamentada, e o enunciado diz que a conclusão não foi solicitada.",
    "D": "Errada. «Ofício, necessariamente» é exagero: ofício é comunicação oficial, não o gênero para registrar toda observação.",
    "E": "Errada. «Obrigatório e exclusivo» é exagero; o Manual, na 3ª edição, deixou de tratar o memorando como espécie autônoma padronizada."
  },
  "exemplo": "Depois de uma vistoria, o servidor descreve o que fez, o que viu e o que apurou: isso é um relatório.",
  "dicaProva": "Palavras como «obrigatório», «exclusivo» e «necessariamente» costumam denunciar alternativa errada em gêneros textuais."
},

"autoral:0:1.1.4.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma servidora solicita formalmente à aut",
  "gabarito": "A",
  "ideiaCentral": "Requerimento é o gênero usado para formular pedido a autoridade ou órgão competente.",
  "aprofundada": "Quem solicita formalmente uma licença prevista em lei está pedindo uma providência. O requerimento identifica o requerente, a providência pretendida e, quando pertinente, os fundamentos e documentos. Relatório expõe atividades, parecer apresenta análise, ata registra reunião e certidão atesta fato.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "O que cada gênero faz",
    "itens": [
      {
        "rotulo": "Requerimento",
        "texto": "Formula pedido a quem pode decidir"
      },
      {
        "rotulo": "Relatório",
        "texto": "Expõe atividades, fatos e resultados"
      },
      {
        "rotulo": "Parecer",
        "texto": "Apresenta análise e conclusão fundamentadas"
      },
      {
        "rotulo": "Ata e certidão",
        "texto": "Registrar reunião (ata) e atestar fato (certidão)"
      }
    ]
  },
  "porQueGabarito": "Porque a finalidade descrita é pedir uma licença à autoridade competente, e isso é o requerimento.",
  "alternativas": {
    "A": "Correta. O requerimento formula pedido à autoridade competente.",
    "B": "Errada. O relatório expõe atividades, não formula pedido.",
    "C": "Errada. O parecer apresenta análise técnica ou jurídica, não pedido.",
    "D": "Errada. A ata registra o que ocorreu em reunião.",
    "E": "Errada. A certidão atesta fato, não formula pedido."
  },
  "exemplo": "«Venho requerer a concessão da licença prevista no art. tal, nos termos da lei» é fórmula típica de requerimento.",
  "dicaProva": "Se o verbo do enunciado é «solicitar formalmente» um direito, pense em requerimento."
},

"autoral:0:1.1.4.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma unidade técnica examina a legalidade",
  "gabarito": "A",
  "ideiaCentral": "Parecer apresenta análise técnica ou jurídica e uma conclusão que ajuda a decisão da autoridade.",
  "aprofundada": "Quando uma unidade técnica examina a legalidade de uma proposta e conclui de forma fundamentada, produz um parecer. Ele subsidia a decisão, mas não substitui, necessariamente, o ato da autoridade competente.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Do exame à decisão",
    "itens": [
      "Unidade técnica examina a legalidade da proposta",
      "Parecer expõe a análise e a conclusão fundamentada",
      "Autoridade usa o parecer para decidir",
      "O parecer subsidia; não decide por ela"
    ]
  },
  "porQueGabarito": "Porque o documento descrito traz análise técnica e conclusão para subsidiar a decisão, o que caracteriza o parecer.",
  "alternativas": {
    "A": "Correta. O parecer expõe análise técnica ou jurídica e uma conclusão.",
    "B": "Errada. O requerimento registra pedido, e não há pedido aqui.",
    "C": "Errada. O relatório não é usado «exclusivamente para deferir direitos»; a afirmação é exagerada.",
    "D": "Errada. O ofício não é, «necessariamente», sem análise ou conclusão; a alternativa generaliza.",
    "E": "Errada. O memorando não substitui o conteúdo técnico exigido."
  },
  "exemplo": "A consultoria jurídica examina um contrato e conclui que ele é legal: o documento é um parecer.",
  "dicaProva": "«Análise mais conclusão fundamentada para subsidiar decisão» é a assinatura do parecer."
},

"autoral:0:1.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao revisar um comunicado, a servidora ob",
  "gabarito": "A",
  "ideiaCentral": "Revisar um texto é olhar além da grafia: sintaxe, sentido e contexto também contam.",
  "aprofundada": "Uma palavra pode estar corretamente grafada e a frase ainda ser ambígua. Por isso a revisão linguística considera a forma, a organização sintática e a construção de sentido no contexto, e não apenas a ortografia isolada.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "O que a revisão examina",
    "itens": [
      "Grafia das palavras",
      "Organização sintática da frase",
      "Sentido e possível ambiguidade",
      "Adequação ao contexto"
    ]
  },
  "porQueGabarito": "Porque a ambiguidade nasce da construção da frase e do contexto, que a grafia isolada não revela.",
  "alternativas": {
    "A": "Correta. Sintaxe, sentido e contexto fazem parte da revisão.",
    "B": "Errada. Palavra no dicionário não garante frase clara.",
    "C": "Errada. O tamanho do texto não resolve ambiguidade.",
    "D": "Errada. Abreviações não eliminam ambiguidade e podem criar outras.",
    "E": "Errada. Pontuação é só um dos aspectos; é preciso examinar o enunciado."
  },
  "exemplo": "«Vi o policial com o binóculo» está bem escrita, mas é ambígua: quem tinha o binóculo?",
  "dicaProva": "Em questões de revisão, descarte alternativas que reduzem o texto a um único aspecto (só grafia, só pontuação)."
},

"autoral:0:1.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em um relatório oficial, a escolha entre",
  "gabarito": "A",
  "ideiaCentral": "A escolha da linguagem depende do gênero, do destinatário e da finalidade.",
  "aprofundada": "Em relatório oficial espera-se registro formal e compreensível. Adequar a linguagem não significa rebuscar, mas ajustar o texto à situação. A preferência informal do redator, as gírias e o excesso de estrangeirismos não são o critério.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Critério de adequação",
    "colunas": [
      "Considera",
      "Não é critério"
    ],
    "itens": [
      {
        "titulo": "Gênero",
        "valores": [
          "Relatório pede registro formal",
          "—"
        ]
      },
      {
        "titulo": "Destinatário",
        "valores": [
          "Quem vai ler e como",
          "Gosto pessoal do redator"
        ]
      },
      {
        "titulo": "Finalidade",
        "valores": [
          "O que o texto precisa cumprir",
          "Dificultar o texto"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a adequação linguística responde ao gênero, ao destinatário e à finalidade do texto.",
  "alternativas": {
    "A": "Correta. Gênero, destinatário e finalidade orientam a escolha da forma.",
    "B": "Errada. A preferência informal do redator não define a linguagem do documento.",
    "C": "Errada. A quantidade de palavras estrangeiras não é o critério principal.",
    "D": "Errada. Tornar o texto mais difícil contraria a clareza.",
    "E": "Errada. Gírias no lugar de termos precisos fogem do registro formal."
  },
  "exemplo": "Numa conversa, «tá» é aceitável; num relatório oficial, escreve-se «está».",
  "dicaProva": "Adequação não é rebuscamento: formal e simples é a combinação segura."
},

"autoral:0:1.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma alteração na ordem dos termos de uma",
  "gabarito": "A",
  "ideiaCentral": "Forma e sentido caminham juntos: mudar a ordem dos termos pode mudar o foco da informação.",
  "aprofundada": "Mesmo com as mesmas palavras, reorganizar a frase altera o que se destaca e como se interpreta. Isso mostra que a sintaxe participa da construção do sentido. Não é verdade que só o vocabulário importa, nem que a ordem sempre mude a classe gramatical ou torne a frase incoerente.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Da ordem ao sentido",
    "itens": [
      "Mesmas palavras",
      "Ordem dos termos alterada",
      "Foco da informação muda",
      "Conclusão: a sintaxe também constrói sentido"
    ]
  },
  "porQueGabarito": "Porque o efeito descrito (mudança de foco com as mesmas palavras) só é explicável se a organização sintática contribui para o sentido.",
  "alternativas": {
    "A": "Correta. A organização sintática também participa da construção de sentido.",
    "B": "Errada. Se só o vocabulário contasse, a mudança de ordem não alteraria nada.",
    "C": "Errada. A sintaxe é relevante, como o próprio efeito mostra.",
    "D": "Errada. A ordem das palavras nem sempre altera a classe gramatical.",
    "E": "Errada. A frase não deixa necessariamente de ser coerente."
  },
  "exemplo": "«Só a polícia chegou» e «A polícia só chegou» não dizem a mesma coisa.",
  "dicaProva": "Alternativas com «somente», «sempre» e «necessariamente» costumam extrapolar o que o enunciado afirma."
},

"autoral:0:1.2.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em relatório, o sujeito da frase é “A eq",
  "gabarito": "A",
  "ideiaCentral": "O verbo concorda com o núcleo do sujeito, não com o termo mais próximo.",
  "aprofundada": "Em «A equipe de peritos analisou os vestígios», o núcleo do sujeito é «equipe», substantivo coletivo no singular. O verbo fica no singular: «analisou». O plural «peritos» é complemento do núcleo, e não o núcleo.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Achando o núcleo do sujeito",
    "itens": [
      "Sujeito: «A equipe de peritos»",
      "Núcleo: «equipe» (coletivo, singular)",
      "«de peritos» apenas especifica a equipe",
      "Verbo no singular: analisou"
    ]
  },
  "porQueGabarito": "Porque o núcleo do sujeito é «equipe», no singular, e o verbo concorda com ele: «analisou».",
  "alternativas": {
    "A": "Correta. Verbo no singular, concordando com «equipe».",
    "B": "Errada. «Analisaram» concordaria com «peritos», que não é o núcleo.",
    "C": "Errada. «Analisarão» está no futuro e no plural, sem concordar com «equipe».",
    "D": "Errada. «Analisastes» é segunda pessoa do plural.",
    "E": "Errada. «Analisava-se os vestígios» trata o complemento como sujeito e desrespeita a concordância."
  },
  "exemplo": "«O grupo de alunos saiu» concorda com «grupo», e não com «alunos».",
  "dicaProva": "Risque os termos entre «de» e o verbo para achar o núcleo do sujeito."
},

"autoral:0:1.2.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Complete a frase conforme a norma-padrão",
  "gabarito": "A",
  "ideiaCentral": "O adjetivo «anexo» concorda em gênero e número com o termo a que se refere.",
  "aprofundada": "Na construção «Seguem anexas as cópias», «anexas» é adjetivo e concorda com «cópias» (feminino plural). Diferente é a locução invariável «em anexo», usada como expressão fixa.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "«Anexo» como adjetivo e como locução",
    "colunas": [
      "Adjetivo",
      "Locução"
    ],
    "itens": [
      {
        "titulo": "Forma",
        "valores": [
          "Seguem anexas as cópias",
          "Seguem em anexo as cópias"
        ]
      },
      {
        "titulo": "Concordância",
        "valores": [
          "Varia com «cópias»",
          "Invariável"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque «anexas» concorda em gênero e número com «as cópias».",
  "alternativas": {
    "A": "Correta. «Anexas» concorda com «cópias» (feminino plural).",
    "B": "Errada. «Anexo» (masculino singular) não concorda com «cópias».",
    "C": "Errada. «Anexos» é masculino plural, e «cópias» é feminino.",
    "D": "Errada. «Anexa» é singular, e «cópias» é plural.",
    "E": "Errada. «Anexamente» é uma forma que não cabe nessa construção."
  },
  "exemplo": "«Segue anexo o relatório» (masculino singular) e «Seguem anexas as cópias» (feminino plural).",
  "dicaProva": "Antes de marcar «anexo», veja se existe um substantivo a que ele se refere: então ele varia."
},

"autoral:0:1.2.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em comunicação formal, qual frase empreg",
  "gabarito": "A",
  "ideiaCentral": "«Assistir» no sentido de presenciar exige a preposição «a».",
  "aprofundada": "Quem assiste a algo no sentido de presenciar usa a preposição «a». Como «apresentação» é feminino e admite artigo «a», a preposição se une ao artigo e forma crase: «assistiram à apresentação». As outras preposições (na, com, pela) não correspondem à regência.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Da regência à crase",
    "itens": [
      "«Assistir» (presenciar) pede a preposição «a»",
      "«Apresentação» é feminino e aceita artigo «a»",
      "a + a = à (crase)",
      "«Assistiram à apresentação»"
    ]
  },
  "porQueGabarito": "Porque «assistir» no sentido de presenciar rege «a», e a união com o artigo de «apresentação» resulta em «à».",
  "alternativas": {
    "A": "Correta. «Assistiram à apresentação» respeita a regência e a crase.",
    "B": "Errada. «Assistiram a apresentação» falta a crase, já que há preposição mais artigo.",
    "C": "Errada. «Assistiram na apresentação» usa a preposição «em».",
    "D": "Errada. «Assistiram com a apresentação» usa a preposição «com».",
    "E": "Errada. «Assistiram pela apresentação» usa «por»."
  },
  "exemplo": "«Assisti ao jogo» e «Assisti à aula»: preposição mais artigo.",
  "dicaProva": "Troque o termo feminino por um masculino: se aparecer «ao», há crase no feminino."
},

"autoral:0:1.2.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "O depoimento registra: “A testemunha afi",
  "gabarito": "A",
  "ideiaCentral": "No discurso indireto, o narrador relata a fala de outra pessoa com suas próprias palavras.",
  "aprofundada": "«A testemunha afirmou que ouvira um ruído» relata a fala por meio da oração subordinada «que ouvira…», sem aspas nem travessão. Isso é discurso indireto. O direto reproduziria literalmente a fala, marcado por travessão ou aspas.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Discurso direto ou indireto?",
    "colunas": [
      "Direto",
      "Indireto"
    ],
    "itens": [
      {
        "titulo": "Como aparece",
        "valores": [
          "Fala reproduzida, com travessão ou aspas",
          "Fala relatada pelo narrador"
        ]
      },
      {
        "titulo": "Marca",
        "valores": [
          "Pontuação própria",
          "Oração subordinada com «que»"
        ]
      },
      {
        "titulo": "No trecho",
        "valores": [
          "Não ocorre",
          "«afirmou que ouvira um ruído»"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a fala é relatada por oração subordinada («que ouvira…»), sem reprodução literal.",
  "alternativas": {
    "A": "Correta. Fala relatada por oração subordinada: discurso indireto.",
    "B": "Errada. O discurso direto reproduz a fala literalmente, marcada por travessão.",
    "C": "Errada. O discurso indireto livre não tem marca de subordinação, mas aqui há «que».",
    "D": "Errada. Não há aspas nem citação integral.",
    "E": "Errada. Paródia é imitação crítica de outro texto, o que não ocorre."
  },
  "exemplo": "Direto: «Ouvi um ruído», disse ela. Indireto: ela disse que ouvira um ruído.",
  "dicaProva": "Se há «que» introduzindo a fala e mudança de pessoa verbal, pense em discurso indireto."
},

"autoral:0:1.2.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um relatório apresenta a ideia de uma no",
  "gabarito": "A",
  "ideiaCentral": "Paráfrase reformula um conteúdo com palavras próprias, preservando a ideia, e continua exigindo fonte.",
  "aprofundada": "No relatório, a ideia de uma norma é apresentada com outras palavras e com a fonte indicada. Isso é paráfrase. Não é plágio, porque a fonte foi identificada, nem citação direta, que reproduz as palavras originais.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Paráfrase, citação e plágio",
    "colunas": [
      "O que faz",
      "Fonte"
    ],
    "itens": [
      {
        "titulo": "Paráfrase",
        "valores": [
          "Reformula mantendo a ideia",
          "Indica a fonte"
        ]
      },
      {
        "titulo": "Citação direta",
        "valores": [
          "Reproduz as palavras originais",
          "Indica a fonte"
        ]
      },
      {
        "titulo": "Plágio",
        "valores": [
          "Apresenta ideia alheia como própria",
          "Omite a fonte"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o procedimento descrito reformula o conteúdo, preserva a ideia central e cita a fonte, o que é paráfrase.",
  "alternativas": {
    "A": "Correta. Paráfrase reformula sem alterar a ideia essencial.",
    "B": "Errada. A paródia imita com tom crítico ou humorístico; não é o caso.",
    "C": "Errada. Com a fonte indicada e reformulação, não há plágio.",
    "D": "Errada. Citação direta reproduz as palavras originais, o que não ocorre aqui.",
    "E": "Errada. A alusão não exige transcrição literal integral."
  },
  "exemplo": "Original: «a administração deve agir com impessoalidade». Paráfrase: a administração não pode favorecer ninguém.",
  "dicaProva": "Paráfrase muda as palavras, mas mantém a ideia e a fonte."
},

"autoral:0:1.2.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em uma campanha, a frase “Quem não deve ",
  "gabarito": "A",
  "ideiaCentral": "Intertextualidade é retomar e transformar um texto ou dito conhecido para criar novo sentido.",
  "aprofundada": "A campanha pega o dito «Quem não deve não teme» e o adapta para «Quem investiga não teme a transparência». Reconhecemos o original e vemos o novo efeito. Isso é intertextualidade. Não há fala de personagem, descrição de características nem substituição pronominal.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Como funciona a intertextualidade",
    "itens": [
      "Texto de origem: «Quem não deve não teme»",
      "Retomada: estrutura reconhecível",
      "Transformação: «Quem investiga não teme a transparência»",
      "Efeito: novo sentido para a campanha"
    ]
  },
  "porQueGabarito": "Porque a frase retoma uma expressão conhecida e a modifica para criar novo sentido.",
  "alternativas": {
    "A": "Correta. Retoma e transforma uma expressão reconhecível: intertextualidade.",
    "B": "Errada. Não há fala de personagem identificada.",
    "C": "Errada. Não há enumeração de características: não é descrição.",
    "D": "Errada. A frase foi alterada, portanto não é paráfrase literal.",
    "E": "Errada. O recurso não é coesão por pronome."
  },
  "exemplo": "«Ser ou não ser, eis a questão» é retomado em muitos anúncios, com a mesma estrutura e outro sentido.",
  "dicaProva": "Se a questão cita um dito popular modificado, pense em intertextualidade."
},

"autoral:0:1.2.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Leia: “A equipe chegou ao banco da praça",
  "gabarito": "A",
  "ideiaCentral": "Polissemia é quando uma mesma palavra assume sentidos diferentes conforme o contexto.",
  "aprofundada": "Em «banco da praça» a palavra designa um assento; em «banco de dados», uma base de informações. A forma é a mesma, e o contexto escolhe o sentido. Isso é polissemia. Não é sinonímia, antonímia nem paronímia.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Um mesmo «banco»",
    "colunas": [
      "Banco da praça",
      "Banco de dados"
    ],
    "itens": [
      {
        "titulo": "Sentido",
        "valores": [
          "Assento",
          "Base de informações"
        ]
      },
      {
        "titulo": "Forma",
        "valores": [
          "banco",
          "banco"
        ]
      },
      {
        "titulo": "Quem escolhe o sentido",
        "valores": [
          "O contexto",
          "O contexto"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a mesma palavra tem sentidos distintos nas duas ocorrências, selecionados pelo contexto.",
  "alternativas": {
    "A": "Correta. Uma palavra, sentidos diferentes: polissemia.",
    "B": "Errada. Sinonímia seria o mesmo sentido, mas aqui os sentidos mudam.",
    "C": "Errada. Os sentidos são diferentes, não opostos.",
    "D": "Errada. Paronímia é semelhança entre palavras diferentes, e a palavra aqui é a mesma.",
    "E": "Errada. As duas ocorrências têm denotações diferentes."
  },
  "exemplo": "«Manga» da camisa e «manga» a fruta: mesma forma, sentidos distintos.",
  "dicaProva": "Mesma palavra, sentidos diferentes: polissemia. Palavras diferentes, mesmo sentido: sinonímia."
},

"autoral:0:1.2.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em “A investigação abriu uma janela para",
  "gabarito": "A",
  "ideiaCentral": "Conotação é o sentido figurado; denotação é o sentido literal.",
  "aprofundada": "Em «A investigação abriu uma janela para novas hipóteses», ninguém abriu uma janela física. A expressão significa possibilitar novas perspectivas. É uso figurado, ou seja, conotativo.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Denotação e conotação",
    "colunas": [
      "Denotação",
      "Conotação"
    ],
    "itens": [
      {
        "titulo": "Sentido",
        "valores": [
          "Literal",
          "Figurado"
        ]
      },
      {
        "titulo": "Na frase",
        "valores": [
          "Abrir uma janela de verdade",
          "Abrir novas perspectivas"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque «abriu uma janela» é usada em sentido figurado, para dizer que surgiram novas perspectivas.",
  "alternativas": {
    "A": "Correta. Uso conotativo: possibilitar novas perspectivas.",
    "B": "Errada. Denotativo seria abrir uma janela de verdade, o que não ocorre.",
    "C": "Errada. A expressão não é antônimo de «investigação».",
    "D": "Errada. Não é termo técnico de regência verbal.",
    "E": "Errada. Ninguém constrói uma abertura na parede."
  },
  "exemplo": "«Estou com a cabeça cheia» fala de preocupações, não de um objeto dentro da cabeça.",
  "dicaProva": "Se o sentido literal não cabe no contexto, a expressão é conotativa."
},

"autoral:0:1.2.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "No trecho “A medida foi revogada após a ",
  "gabarito": "A",
  "ideiaCentral": "Sinônimos nem sempre são intercambiáveis: a troca depende do contexto.",
  "aprofundada": "Revogar e anular podem ser aproximados em algum uso, mas, em linguagem jurídica, têm fundamentos e efeitos distintos. Por isso a substituição só é adequada quando o contexto trata a medida como retirada ou desfeita, e exige cuidado.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Antes de trocar um sinônimo",
    "itens": [
      "Identifique o contexto",
      "Veja o que cada palavra significa nele",
      "Confira se há diferença de fundamento ou efeito",
      "Só então substitua"
    ]
  },
  "porQueGabarito": "Porque a sinonímia é contextual e a equivalência depende do uso, sobretudo em linguagem jurídica.",
  "alternativas": {
    "A": "Correta. A equivalência depende do contexto e do uso.",
    "B": "Errada. Sinônimos nem sempre são intercambiáveis.",
    "C": "Errada. «Revogar» e «anular» não são sempre antônimos.",
    "D": "Errada. O tempo verbal não é o critério.",
    "E": "Errada. O contexto influencia, sim, a sinonímia."
  },
  "exemplo": "«Casa» e «lar» podem se equivaler numa frase, mas «lar doce lar» não aceita «casa doce casa» sem mudar o efeito.",
  "dicaProva": "Em sinonímia, desconfie de alternativas com «sempre» e «em qualquer situação»."
},

"autoral:0:1.2.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em uma comunicação, lê-se: “Senhora dele",
  "gabarito": "A",
  "ideiaCentral": "Vocativo é o termo que chama o interlocutor e se isola por vírgula.",
  "aprofundada": "Em «Senhora delegada, os documentos seguem anexos», «Senhora delegada» chama diretamente a pessoa com quem se fala. É vocativo, separado por vírgula. O sujeito de «seguem» é «os documentos».",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Anatomia da frase",
    "itens": [
      {
        "rotulo": "Vocativo",
        "texto": "Senhora delegada"
      },
      {
        "rotulo": "Sujeito",
        "texto": "os documentos"
      },
      {
        "rotulo": "Verbo",
        "texto": "seguem"
      },
      {
        "rotulo": "Predicativo",
        "texto": "anexos"
      }
    ]
  },
  "porQueGabarito": "Porque o termo «Senhora delegada» chama a interlocutora e, por isso, é vocativo, separado por vírgula.",
  "alternativas": {
    "A": "Correta. A vírgula isola o vocativo.",
    "B": "Errada. O sujeito de «seguem» é «os documentos».",
    "C": "Errada. Não é objeto direto do verbo.",
    "D": "Errada. Não há oração subordinada causal.",
    "E": "Errada. «Senhora delegada» não identifica os documentos; não é aposto."
  },
  "exemplo": "«Delegado, assine aqui» e «Maria, venha cá»: nomes que chamam o interlocutor.",
  "dicaProva": "Se o termo está chamando a pessoa, é vocativo, e vai entre vírgulas ou antes da vírgula."
},

"autoral:0:1.2.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Assinale a frase pontuada conforme a nor",
  "gabarito": "A",
  "ideiaCentral": "Não se separa sujeito e verbo por vírgula.",
  "aprofundada": "A frase correta é «A equipe responsável pelo exame encaminhou o laudo». O sujeito é «A equipe responsável pelo exame» e o predicado é «encaminhou o laudo». As demais opções inserem vírgulas entre termos ligados sintaticamente.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Partes da frase",
    "itens": [
      {
        "rotulo": "Sujeito",
        "texto": "A equipe responsável pelo exame"
      },
      {
        "rotulo": "Verbo",
        "texto": "encaminhou"
      },
      {
        "rotulo": "Objeto",
        "texto": "o laudo"
      },
      {
        "rotulo": "Vírgula",
        "texto": "não entra entre estes termos"
      }
    ]
  },
  "porQueGabarito": "Porque a vírgula não pode separar o sujeito do predicado nem o verbo do complemento.",
  "alternativas": {
    "A": "Correta. Sem vírgulas indevidas.",
    "B": "Errada. A vírgula separa o sujeito do verbo.",
    "C": "Errada. A vírgula corta o sujeito e atrapalha a ligação com o verbo.",
    "D": "Errada. A vírgula separa o adjunto «pelo exame» de «responsável».",
    "E": "Errada. A vírgula separa o verbo do objeto direto."
  },
  "exemplo": "«Os peritos, chegaram cedo» está errada; «Os peritos chegaram cedo» está certa.",
  "dicaProva": "Leia a frase sem as vírgulas: se sujeito, verbo e objeto ficam separados por vírgula, desconfie."
},

"autoral:0:1.2.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Compare: “Os agentes que chegaram primei",
  "gabarito": "A",
  "ideiaCentral": "Vírgula pode mudar o sentido: sem vírgulas, a oração adjetiva restringe; com vírgulas, explica.",
  "aprofundada": "«Os agentes que chegaram primeiro preservaram o local» restringe o grupo aos agentes que chegaram primeiro. Já «Os agentes, que chegaram primeiro, preservaram o local» acrescenta uma informação explicativa sobre o grupo já identificado. A pontuação altera o alcance da frase.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Restritiva ou explicativa?",
    "colunas": [
      "Sem vírgulas",
      "Com vírgulas"
    ],
    "itens": [
      {
        "titulo": "Função",
        "valores": [
          "Restringe o grupo",
          "Explica sobre o grupo todo"
        ]
      },
      {
        "titulo": "Sentido",
        "valores": [
          "Só quem chegou primeiro",
          "Todos os agentes chegaram primeiro"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a oração entre vírgulas acrescenta informação explicativa sobre o grupo já identificado.",
  "alternativas": {
    "A": "Correta. A oração entre vírgulas é explicativa.",
    "B": "Errada. A primeira frase, sem vírgulas, é que restringe o grupo.",
    "C": "Errada. A frase não afirma que nenhum agente chegou primeiro.",
    "D": "Errada. Não se forma pergunta indireta.",
    "E": "Errada. A vírgula nesse caso é correta, e a frase não fica incorreta."
  },
  "exemplo": "«Os alunos que estudaram passaram» (só os que estudaram) e «Os alunos, que estudaram, passaram» (todos estudaram).",
  "dicaProva": "Vírgula antes e depois de «que»: informação explicativa. Sem vírgulas: restritiva."
},

"autoral:0:1.2.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "No período “A equipe isolou o local e os",
  "gabarito": "A",
  "ideiaCentral": "Coordenar é ligar orações independentes entre si.",
  "aprofundada": "Em «A equipe isolou o local e os peritos iniciaram o exame», cada oração tem sujeito e predicado próprios e uma não completa a outra. A conjunção «e» as liga por coordenação aditiva.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Coordenação no período",
    "itens": [
      "Oração 1: A equipe isolou o local",
      "Conjunção «e»: soma as ideias",
      "Oração 2: os peritos iniciaram o exame",
      "As duas são independentes: coordenação"
    ]
  },
  "porQueGabarito": "Porque as duas orações têm estrutura sintática independente e são ligadas por conjunção coordenativa.",
  "alternativas": {
    "A": "Correta. Orações independentes ligadas por «e».",
    "B": "Errada. A segunda oração não é objeto direto da primeira.",
    "C": "Errada. A primeira não é subordinada substantiva da segunda.",
    "D": "Errada. «Iniciaram» tem sujeito: «os peritos».",
    "E": "Errada. O «e» aqui soma ideias, não indica condição."
  },
  "exemplo": "«Chovia e fazia frio» são duas orações coordenadas.",
  "dicaProva": "Se dá para separar o período em duas frases completas sem mudar quase nada, a ligação é coordenação."
},

"autoral:0:1.2.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "No período “A autoridade determinou que ",
  "gabarito": "A",
  "ideiaCentral": "Oração subordinada substantiva completa o sentido do verbo da principal.",
  "aprofundada": "Em «A autoridade determinou que a equipe preservasse o local», a oração «que a equipe preservasse o local» responde «o quê?» ao verbo «determinou». Por isso é subordinada substantiva objetiva direta.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Teste do «o quê?»",
    "itens": [
      "Oração principal: A autoridade determinou…",
      "Pergunta: determinou o quê?",
      "Resposta: que a equipe preservasse o local",
      "Função: objeto direto, em oração subordinada substantiva"
    ]
  },
  "porQueGabarito": "Porque «que a equipe preservasse o local» completa o sentido de «determinou», funcionando como seu objeto direto.",
  "alternativas": {
    "A": "Correta. É oração subordinada substantiva objetiva direta.",
    "B": "Errada. Não há ideia de oposição: não é coordenada adversativa.",
    "C": "Errada. Não se refere a um substantivo e não é adjetiva explicativa.",
    "D": "Errada. Não indica o tempo em que algo ocorreu.",
    "E": "Errada. A principal é «A autoridade determinou»."
  },
  "exemplo": "«Desejo que você venha»: o que desejo? Que você venha. Oração substantiva objetiva direta.",
  "dicaProva": "Troque a oração por «isso». Se a frase continua fazendo sentido («determinou isso»), é substantiva."
},

"autoral:0:1.2.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Complete conforme a norma-padrão: “O ser",
  "gabarito": "A",
  "ideiaCentral": "«Obedecer» pede a preposição «a»; com artigo feminino, ocorre crase.",
  "aprofundada": "O verbo «obedecer» rege a preposição «a». Como «determinação» é feminino e admite o artigo «a», a preposição se une ao artigo e forma crase: «obedeceu à determinação da chefia».",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Da regência à crase",
    "itens": [
      "«Obedecer» pede a preposição «a»",
      "«Determinação» é feminino e aceita o artigo «a»",
      "a + a = à",
      "«Obedeceu à determinação»"
    ]
  },
  "porQueGabarito": "Porque a regência de «obedecer» mais o artigo feminino resulta em crase.",
  "alternativas": {
    "A": "Correta. «À» une preposição e artigo.",
    "B": "Errada. «A» sozinho não marca a união com o artigo feminino.",
    "C": "Errada. «Há» indica tempo decorrido, e não cabe aqui.",
    "D": "Errada. «Na» é a preposição «em» com o artigo e não corresponde à regência.",
    "E": "Errada. «Pela» é «por» com artigo e não corresponde à regência."
  },
  "exemplo": "«Obedeceu ao chefe» e «Obedeceu à chefe»: o gênero muda o ao/à.",
  "dicaProva": "Troque por um termo masculino: se aparecer «ao», o feminino leva crase."
},

"autoral:7:4.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante a instrução criminal, a defesa p",
  "gabarito": "A",
  "ideiaCentral": "O contraditório e a ampla defesa garantem que a defesa conheça e conteste a prova da acusação.",
  "aprofundada": "Pedir para se manifestar sobre prova apresentada pela acusação é exercer o contraditório. O art. 5º, LV, da Constituição assegura aos acusados em processo judicial o contraditório e a ampla defesa, com os meios e recursos inerentes. A defesa deve ter oportunidade efetiva de conhecer e contestar a prova.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Contraditório na prática",
    "itens": [
      "A acusação apresenta uma prova",
      "A defesa é informada dela",
      "A defesa se manifesta e contesta",
      "O juiz decide ouvindo as duas partes"
    ]
  },
  "porQueGabarito": "Porque a garantia que assegura à defesa a oportunidade de contestar a prova é o contraditório e a ampla defesa, art. 5º, LV, da CF.",
  "alternativas": {
    "A": "Correta. Contraditório e ampla defesa, art. 5º, LV, da CF.",
    "B": "Errada. Não existe presunção de culpa que dispense a defesa; a regra constitucional é a presunção de inocência.",
    "C": "Errada. Publicidade não elimina a defesa técnica.",
    "D": "Errada. Inquisitividade é característica da investigação, e não impede, por si, a defesa de conhecer provas já documentadas.",
    "E": "Errada. A legalidade não autoriza só a acusação a produzir prova."
  },
  "exemplo": "O juiz junta um laudo pedido pelo Ministério Público: antes de decidir, intima a defesa para se manifestar.",
  "dicaProva": "Pedido para «se manifestar sobre a prova» aponta para o contraditório (CF, art. 5º, LV)."
},

"autoral:7:4.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em entrevista, uma autoridade afirma que",
  "gabarito": "A",
  "ideiaCentral": "Ninguém é considerado culpado até o trânsito em julgado de sentença penal condenatória.",
  "aprofundada": "A autoridade não pode tratar o investigado como culpado antes da condenação definitiva. O art. 5º, LVII, da CF consagra a presunção de não culpabilidade. Inquérito, denúncia, prisão cautelar e confissão policial não equivalem a condenação definitiva.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Etapas e presunção de inocência",
    "itens": [
      "Inquérito: investigação, sem condenação",
      "Denúncia recebida: processo, sem condenação",
      "Prisão cautelar: medida de necessidade, sem condenação",
      "Sentença transitada em julgado: só então há culpa declarada"
    ]
  },
  "porQueGabarito": "Porque o art. 5º, LVII, da CF impõe tratar o acusado como não culpado até o trânsito em julgado da condenação.",
  "alternativas": {
    "A": "Correta. Presunção de inocência até o trânsito em julgado, art. 5º, LVII.",
    "B": "Errada. Instaurar inquérito não cria presunção definitiva de culpa.",
    "C": "Errada. Receber a denúncia não equivale a condenação transitada.",
    "D": "Errada. A prisão cautelar não elimina a presunção de inocência; apenas impõe medida necessária.",
    "E": "Errada. Confissão policial não dispensa decisão judicial."
  },
  "exemplo": "Um investigado preso preventivamente continua presumido inocente até a condenação definitiva.",
  "dicaProva": "Veja o verbo da alternativa: «elimina», «equivale», «dispensa». A presunção de inocência não se perde por atos da investigação."
},

"autoral:7:4.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao ser interrogado, o investigado inform",
  "gabarito": "A",
  "ideiaCentral": "O silêncio é um direito: a pessoa pode permanecer calada sem que isso valha como confissão.",
  "aprofundada": "O art. 5º, LXIII, da CF assegura ao preso o direito de permanecer calado, com assistência de advogado e comunicação à família. Exercer o silêncio não pode ser tratado como confissão nem como prova autônoma de culpa.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Silêncio: o que pode e o que não pode",
    "colunas": [
      "Pode",
      "Não pode"
    ],
    "itens": [
      {
        "titulo": "Direito",
        "valores": [
          "Permanecer calado",
          "Tratar o silêncio como confissão"
        ]
      },
      {
        "titulo": "Assistência",
        "valores": [
          "Advogado e comunicação à família",
          "Retirar a assistência por se calar"
        ]
      },
      {
        "titulo": "Consequência",
        "valores": [
          "Nenhuma contra o investigado",
          "Prisão automática pela recusa"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o direito ao silêncio decorre do art. 5º, LXIII, da CF e seu exercício não pode ser tratado como confissão.",
  "alternativas": {
    "A": "Correta. O silêncio é direito e não vale como confissão.",
    "B": "Errada. Silêncio não é confissão tácita nem prova suficiente de autoria.",
    "C": "Errada. O investigado não perde o direito à assistência de advogado.",
    "D": "Errada. A recusa em responder não autoriza automaticamente a preventiva.",
    "E": "Errada. O silêncio não depende de identificação civil: o direito existe no interrogatório."
  },
  "exemplo": "Indagado sobre o fato, o investigado diz: «só falarei em juízo». Isso não pode ser usado contra ele.",
  "dicaProva": "Alternativas que transformam o silêncio em confissão ou em prisão estão sempre erradas."
},

"autoral:7:4.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A polícia judiciária instaura procedimen",
  "gabarito": "A",
  "ideiaCentral": "O inquérito policial apura infrações e autoria; ele investiga, mas não julga nem substitui a ação penal.",
  "aprofundada": "O art. 4º do CPP atribui à polícia judiciária, dentro de sua competência, a apuração das infrações penais e de sua autoria. O inquérito tem finalidade informativa e serve de base para o Ministério Público decidir sobre a ação. Não condena, não substitui a defesa e não produz prova judicial definitiva sem contraditório.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Papel do inquérito",
    "itens": [
      "Fato aparentemente criminoso",
      "Polícia judiciária apura materialidade e autoria (CPP, art. 4º)",
      "Ministério Público avalia a ação penal",
      "Juiz julga, em processo com contraditório"
    ]
  },
  "porQueGabarito": "Porque a finalidade do inquérito é apurar infrações e autoria, sem substituir a ação penal nem o julgamento judicial.",
  "alternativas": {
    "A": "Correta. Investigar, sem substituir a ação penal nem o juiz.",
    "B": "Errada. Sentença é ato judicial e não ocorre no inquérito.",
    "C": "Errada. O inquérito não tem função de defesa.",
    "D": "Errada. Ele não impede o Ministério Público de formar opinião; ao contrário, a subsidia.",
    "E": "Errada. Elementos do inquérito não são prova judicial definitiva sem contraditório."
  },
  "exemplo": "A polícia colhe depoimentos e laudos no inquérito e os envia ao Ministério Público, que decide se denuncia.",
  "dicaProva": "Inquérito = investigação. Sentença, condenação e prova definitiva pertencem ao processo judicial."
},

"autoral:7:4.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "O Ministério Público recebe, por fonte l",
  "gabarito": "A",
  "ideiaCentral": "O inquérito não é indispensável: o Ministério Público pode dispensá-lo se já tiver elementos suficientes.",
  "aprofundada": "O CPP não torna o inquérito condição indispensável da ação penal. O art. 39, § 5º, permite ao Ministério Público dispensá-lo quando a representação vier acompanhada de elementos que o habilitem a promover a ação. A dispensa não transforma elementos informativos em prova produzida sob contraditório.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Inquérito dispensável",
    "colunas": [
      "Pode",
      "Não ocorre"
    ],
    "itens": [
      {
        "titulo": "Dispensa",
        "valores": [
          "MP já tem elementos suficientes",
          "Dispensa por ato da autoridade policial"
        ]
      },
      {
        "titulo": "Ausência do inquérito",
        "valores": [
          "Não impede denúncia se houver elementos",
          "Impede denúncia sempre"
        ]
      },
      {
        "titulo": "Valor dos elementos",
        "valores": [
          "Continuam informativos",
          "Viram prova judicial automaticamente"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o inquérito é peça informativa e dispensável quando o Ministério Público já dispõe de elementos para a ação.",
  "alternativas": {
    "A": "Correta. Não é indispensável e pode ser dispensado diante de elementos suficientes.",
    "B": "Errada. Não é obrigatório em qualquer crime.",
    "C": "Errada. A ausência do inquérito não impede a denúncia em qualquer circunstância.",
    "D": "Errada. Quem avalia a dispensa é o Ministério Público, não a autoridade policial.",
    "E": "Errada. A dispensa não converte automaticamente os elementos em prova judicial."
  },
  "exemplo": "Uma representação já traz documentos e laudos suficientes: o Ministério Público pode denunciar sem inquérito.",
  "dicaProva": "Palavras como «sempre», «em qualquer circunstância» e «obrigatório» apontam para alternativa errada sobre o inquérito."
},

"autoral:7:4.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "A defesa requer acesso a elementos de pr",
  "gabarito": "A",
  "ideiaCentral": "A Súmula Vinculante 14 garante ao defensor acesso aos elementos já documentados, não às diligências em andamento.",
  "aprofundada": "A SV 14 assegura ao defensor amplo acesso aos elementos de prova já documentados em procedimento investigatório e relacionados ao exercício da defesa. Isso não implica acesso irrestrito a diligências ainda em andamento e não documentadas.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Acesso do defensor",
    "colunas": [
      "Assegurado",
      "Não exigido"
    ],
    "itens": [
      {
        "titulo": "Elementos já documentados",
        "valores": [
          "Acesso, se interessam à defesa",
          "—"
        ]
      },
      {
        "titulo": "Diligências em andamento",
        "valores": [
          "—",
          "Acesso a detalhes ainda não documentados"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a SV 14 garante acesso ao que já está documentado e interessa à defesa, sem alcançar diligências ainda em andamento.",
  "alternativas": {
    "A": "Correta. Acesso aos elementos já documentados que interessem à defesa, conforme a SV 14.",
    "B": "Errada. Não se nega todo acesso até o fim do inquérito.",
    "C": "Errada. Não é preciso esperar sentença para o acesso.",
    "D": "Errada. O acesso é ao defensor, não só ao Ministério Público.",
    "E": "Errada. Diligências futuras e não documentadas não precisam ser entregues."
  },
  "exemplo": "O advogado pede cópia do laudo já juntado ao inquérito: deve ter acesso. Uma interceptação ainda em curso não precisa ser revelada.",
  "dicaProva": "SV 14: elementos já documentados, sim; diligências em andamento, não necessariamente."
},

"autoral:7:4.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em crime de ação penal pública, o Minist",
  "gabarito": "A",
  "ideiaCentral": "Na ação penal pública, a peça inicial é a denúncia, oferecida pelo Ministério Público.",
  "aprofundada": "A ação penal pública é promovida pelo Ministério Público, titular da ação, conforme o art. 129, I, da CF e o art. 24 do CPP. A peça inicial é a denúncia. A queixa-crime é a peça da ação privada.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Denúncia e queixa",
    "colunas": [
      "Denúncia",
      "Queixa-crime"
    ],
    "itens": [
      {
        "titulo": "Ação",
        "valores": [
          "Pública",
          "Privada"
        ]
      },
      {
        "titulo": "Quem oferece",
        "valores": [
          "Ministério Público",
          "Ofendido ou representante"
        ]
      },
      {
        "titulo": "Base",
        "valores": [
          "CF, art. 129, I; CPP, art. 24",
          "Ação penal privada"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o Ministério Público é titular da ação penal pública e a inicia por denúncia (CF, art. 129, I; CPP, art. 24).",
  "alternativas": {
    "A": "Correta. Denúncia oferecida pelo Ministério Público.",
    "B": "Errada. Queixa-crime é da ação privada, e a autoridade policial não a oferece.",
    "C": "Errada. O juiz não oferece peça acusatória.",
    "D": "Errada. Alegações finais são posteriores e não iniciam a ação.",
    "E": "Errada. A portaria não substitui a acusação em juízo."
  },
  "exemplo": "Crime de ação pública: o promotor oferece denúncia; crime de ação privada: o ofendido oferece queixa.",
  "dicaProva": "Ação pública = denúncia (MP). Ação privada = queixa (ofendido)."
},

"autoral:7:4.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao redigir denúncia, o órgão acusador pr",
  "gabarito": "A",
  "ideiaCentral": "O art. 41 do CPP lista o que a denúncia ou queixa deve conter.",
  "aprofundada": "A denúncia ou queixa conterá a exposição do fato criminoso com todas as suas circunstâncias, a qualificação do acusado ou esclarecimentos para identificá-lo, a classificação do crime e, quando necessário, o rol de testemunhas (CPP, art. 41).",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Conteúdo da denúncia (art. 41)",
    "itens": [
      {
        "rotulo": "1",
        "texto": "Exposição do fato criminoso com circunstâncias"
      },
      {
        "rotulo": "2",
        "texto": "Qualificação do acusado ou dados para identificá-lo"
      },
      {
        "rotulo": "3",
        "texto": "Classificação do crime"
      },
      {
        "rotulo": "4",
        "texto": "Rol de testemunhas, quando necessário"
      }
    ]
  },
  "porQueGabarito": "Porque os requisitos da denúncia ou queixa estão no art. 41 do CPP.",
  "alternativas": {
    "A": "Correta. Art. 41 do CPP, que também exige a classificação do crime e o rol de testemunhas.",
    "B": "Errada. O art. 5º do CP trata do lugar do crime e da territorialidade, não da peça acusatória.",
    "C": "Errada. O art. 302 do CPP enumera hipóteses de flagrante.",
    "D": "Errada. O art. 319 do CPP trata de medidas cautelares diversas da prisão.",
    "E": "Errada. O art. 121 do CP define o homicídio, não a peça acusatória."
  },
  "exemplo": "Uma denúncia por furto narra o fato, identifica o acusado, classifica o crime e, se necessário, arrola testemunhas.",
  "dicaProva": "Número do artigo: 41 para a denúncia; 302 para o flagrante; 319 para as cautelares diversas."
},

"autoral:7:4.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em crime de ação pública, o Ministério P",
  "gabarito": "A",
  "ideiaCentral": "A ação privada subsidiária da pública é possível quando o Ministério Público não age no prazo legal.",
  "aprofundada": "Se a ação pública não for intentada no prazo legal, admite-se a ação privada subsidiária (CF, art. 5º, LIX; CPP, art. 29). O Ministério Público pode aditar a queixa, repudiá-la e oferecer denúncia substitutiva, além de retomar a ação nos casos legais.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Ação privada subsidiária",
    "itens": [
      "Crime de ação pública",
      "Ministério Público não age no prazo legal",
      "Legitimado pode ajuizar queixa subsidiária",
      "MP pode aditar, repudiar ou retomar a ação (CPP, art. 29)"
    ]
  },
  "porQueGabarito": "Porque a inércia do Ministério Público no prazo legal autoriza a ação privada subsidiária, mantidas as faculdades do art. 29.",
  "alternativas": {
    "A": "Correta. Ação privada subsidiária, sem retirar as faculdades do MP previstas no art. 29.",
    "B": "Errada. O MP não é substituído definitivamente e pode intervir.",
    "C": "Errada. O juiz não oferece denúncia de ofício.",
    "D": "Errada. A polícia não apresenta queixa em nome do ofendido.",
    "E": "Errada. A mera declaração não converte a infração em ação privada exclusiva."
  },
  "exemplo": "O promotor deixa passar o prazo para denunciar: a vítima pode ajuizar queixa subsidiária.",
  "dicaProva": "Subsidiária: só depois da inércia do MP, e sem afastá-lo do processo."
},

"autoral:7:4.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante a investigação, é decretada pris",
  "gabarito": "A",
  "ideiaCentral": "A prisão preventiva é cautelar e instrumental: não é pena antecipada.",
  "aprofundada": "A preventiva se submete aos arts. 312 e 313 do CPP e aos critérios de necessidade e adequação do art. 282. Exige decisão fundamentada em elementos concretos. Não é cumprimento antecipado de pena, não decorre automaticamente da gravidade abstrata do crime e não afasta definitivamente a presunção de inocência.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Requisitos de uma preventiva",
    "itens": [
      "Hipótese de admissibilidade (art. 313)",
      "Requisitos do art. 312",
      "Necessidade e adequação (art. 282)",
      "Decisão judicial fundamentada em fatos concretos"
    ]
  },
  "porQueGabarito": "Porque a prisão preventiva é medida cautelar instrumental, sujeita a requisitos legais, e não antecipa a pena.",
  "alternativas": {
    "A": "Correta. Natureza instrumental, sem antecipar pena, observando os requisitos legais.",
    "B": "Errada. O indiciamento não transforma a preventiva em pena.",
    "C": "Errada. A gravidade abstrata do delito não basta automaticamente.",
    "D": "Errada. Exige decisão judicial fundamentada, mesmo se a polícia requerer.",
    "E": "Errada. A presunção de inocência não é afastada definitivamente por ela."
  },
  "exemplo": "O juiz decreta a preventiva citando fatos concretos que mostram risco à aplicação da lei penal, e não só a gravidade do crime.",
  "dicaProva": "Preventiva = cautelar. Se a alternativa fala em «automática» ou «antecipação de pena», está errada."
},

"autoral:7:4.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "O juiz avalia pedido de prisão preventiv",
  "gabarito": "A",
  "ideiaCentral": "A preventiva exige o art. 313 mais os requisitos do art. 312, com fundamentação concreta.",
  "aprofundada": "Além da hipótese de admissibilidade do art. 313, o art. 312 exige prova da existência do crime, indício suficiente de autoria e perigo gerado pelo estado de liberdade do imputado. A decisão deve ser concretamente fundamentada.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Requisitos do art. 312",
    "itens": [
      {
        "rotulo": "1",
        "texto": "Prova da existência do crime"
      },
      {
        "rotulo": "2",
        "texto": "Indício suficiente de autoria"
      },
      {
        "rotulo": "3",
        "texto": "Perigo gerado pelo estado de liberdade do imputado"
      },
      {
        "rotulo": "+",
        "texto": "Admissibilidade (art. 313) e fundamentação concreta"
      }
    ]
  },
  "porQueGabarito": "Porque o art. 312 exige prova do crime, indício de autoria e perigo da liberdade, além da admissibilidade do art. 313.",
  "alternativas": {
    "A": "Correta. Prova da existência do crime, indício suficiente de autoria e perigo da liberdade, nos termos do art. 312.",
    "B": "Errada. Notícia anônima, sem verificação, não basta.",
    "C": "Errada. A confissão não é requisito indispensável.",
    "D": "Errada. Condenação definitiva é pressuposto de execução da pena, não de preventiva.",
    "E": "Errada. A decisão deve ter fundamentação concreta; a alternativa exige o oposto."
  },
  "exemplo": "O juiz decreta a preventiva demonstrando, em fatos, o crime, o indício de autoria e o risco da liberdade do imputado.",
  "dicaProva": "Decore o trio do art. 312: crime provado, autoria indiciada, perigo da liberdade."
},

"autoral:7:4.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "O juiz considera suficiente impor compar",
  "gabarito": "A",
  "ideiaCentral": "As cautelares diversas da prisão estão no art. 319 do CPP e seguem os critérios do art. 282.",
  "aprofundada": "Comparecimento periódico em juízo e proibição de contato com pessoa determinada estão entre as medidas cautelares diversas da prisão do art. 319. Devem ser necessárias, adequadas e fundamentadas, conforme o art. 282.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Prisão e cautelares diversas",
    "colunas": [
      "Cautelares diversas (art. 319)",
      "Preventiva (art. 312)"
    ],
    "itens": [
      {
        "titulo": "Exemplos",
        "valores": [
          "Comparecimento periódico; proibição de contato",
          "Prisão processual"
        ]
      },
      {
        "titulo": "Liberdade",
        "valores": [
          "Preservada",
          "Restringida"
        ]
      },
      {
        "titulo": "Critério",
        "valores": [
          "Necessidade e adequação (art. 282)",
          "Requisitos do art. 312"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque comparecimento periódico e proibição de contato são medidas cautelares diversas da prisão previstas no art. 319.",
  "alternativas": {
    "A": "Correta. Medidas cautelares diversas da prisão, art. 319, sujeitas ao art. 282.",
    "B": "Errada. Não são penas privativas de liberdade e há decisão judicial fundamentada.",
    "C": "Errada. Medidas de segurança têm outra natureza e outro momento.",
    "D": "Errada. O art. 302 trata de flagrante, não dessas medidas.",
    "E": "Errada. Dependem de decisão judicial."
  },
  "exemplo": "O juiz impõe comparecimento mensal ao fórum e proíbe contato com a testemunha, sem decretar prisão.",
  "dicaProva": "Cautelar sem cela: pense no art. 319."
},

"autoral:7:4.4.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma equipe policial encontra o agente ex",
  "gabarito": "A",
  "ideiaCentral": "Flagrante próprio: o agente é preso cometendo a infração ou logo após cometê-la.",
  "aprofundada": "O art. 302, I, considera em flagrante quem está cometendo a infração penal; o inciso II, quem acabou de cometê-la. Ambos formam o flagrante próprio, diferente da perseguição logo após (inciso III) e do encontro posterior com objetos indicativos (inciso IV).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Hipóteses do art. 302",
    "colunas": [
      "Inciso",
      "Nome usual"
    ],
    "itens": [
      {
        "titulo": "I e II",
        "valores": [
          "Está cometendo ou acabou de cometer",
          "Flagrante próprio"
        ]
      },
      {
        "titulo": "III",
        "valores": [
          "Perseguido logo após, em situação que faça presumir a autoria",
          "Flagrante impróprio"
        ]
      },
      {
        "titulo": "IV",
        "valores": [
          "Encontrado logo depois com instrumentos, armas, objetos ou papéis",
          "Flagrante presumido ou ficto"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o agente está cometendo a infração penal (art. 302, I), hipótese de flagrante próprio.",
  "alternativas": {
    "A": "Correta. Está cometendo a infração, conforme o inciso I.",
    "B": "Errada. Localizado dias depois, sem perseguição nem objetos, não há flagrante.",
    "C": "Errada. Sentença recorrível não é hipótese de flagrante.",
    "D": "Errada. Denúncia anônima não verificada não configura flagrante.",
    "E": "Errada. O flagrante não leva obrigatoriamente à preventiva."
  },
  "exemplo": "O policial vê o agente arrombando uma porta e o prende no ato: flagrante próprio.",
  "dicaProva": "Flagrante próprio: durante o crime (I) ou acabou de cometer (II)."
},

"autoral:7:4.4.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Logo após o crime, a vítima aponta o sus",
  "gabarito": "A",
  "ideiaCentral": "Flagrante impróprio: perseguição logo após o crime, em situação que faça presumir a autoria.",
  "aprofundada": "O art. 302, III, abrange quem é perseguido, logo após a infração, em situação que faça presumir ser autor. A doutrina o chama flagrante impróprio. A lei não fixa prazo em horas, por isso não se deve transformar «logo após» em número de horas.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Flagrante impróprio",
    "itens": [
      "Crime acabou de acontecer",
      "Vítima aponta o suspeito",
      "Polícia persegue sem interrupção",
      "Alcance em situação indicativa de autoria: art. 302, III"
    ]
  },
  "porQueGabarito": "Porque a perseguição logo após a infração, em situação indicativa de autoria, é o flagrante impróprio do art. 302, III.",
  "alternativas": {
    "A": "Correta. Flagrante impróprio exige perseguição logo após, em situação indicativa de autoria.",
    "B": "Errada. O flagrante presumido é o do inciso IV e não é este caso.",
    "C": "Errada. Flagrante próprio ocorre durante a execução ou logo ao final, sem perseguição.",
    "D": "Errada. Prisão temporária é decretada por juiz, não pela autoridade policial.",
    "E": "Errada. Preventiva não é automática."
  },
  "exemplo": "O ladrão foge da loja e é seguido ininterruptamente por policiais até ser alcançado.",
  "dicaProva": "Procure a palavra «perseguição»: isso indica flagrante impróprio."
},

"autoral:7:4.4.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Pouco depois da infração, uma pessoa é e",
  "gabarito": "A",
  "ideiaCentral": "Flagrante presumido: encontro logo depois com instrumentos, armas, objetos ou papéis que indiquem a autoria.",
  "aprofundada": "O art. 302, IV, trata de quem é encontrado logo depois com instrumentos, armas, objetos ou papéis que façam presumir ser autor da infração. É o flagrante presumido, também chamado ficto, e não exige a perseguição do inciso III.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Flagrante presumido",
    "itens": [
      "Crime acabou de ocorrer",
      "Não houve perseguição",
      "Pessoa é encontrada logo depois com objetos indicativos",
      "Art. 302, IV: flagrante presumido ou ficto"
    ]
  },
  "porQueGabarito": "Porque o encontro, logo depois, com objetos que indicam autoria e sem perseguição é a hipótese do art. 302, IV.",
  "alternativas": {
    "A": "Correta. Flagrante presumido ou ficto, art. 302, IV.",
    "B": "Errada. O flagrante impróprio exige perseguição, que aqui não ocorreu.",
    "C": "Errada. O flagrante próprio ocorre durante a execução ou logo ao final.",
    "D": "Errada. A preventiva depende de decisão judicial.",
    "E": "Errada. Prisão para averiguação não é modalidade prevista no CPP."
  },
  "exemplo": "Minutos depois do furto, a pessoa é parada com a ferramenta e os objetos subtraídos.",
  "dicaProva": "Sem perseguição, mas com objetos: pense em flagrante presumido (inciso IV)."
},

"autoral:7:4.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Na sentença, o juiz avalia depoimentos c",
  "gabarito": "A",
  "ideiaCentral": "O juiz decide com base na prova produzida em contraditório judicial, não só no inquérito.",
  "aprofundada": "O art. 155 do CPP estabelece que a convicção judicial se forma pela livre apreciação da prova produzida em contraditório, vedada a fundamentação exclusivamente em elementos informativos da investigação, ressalvadas as provas cautelares, não repetíveis e antecipadas.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Elementos informativos e provas",
    "colunas": [
      "Elementos do inquérito",
      "Prova judicial"
    ],
    "itens": [
      {
        "titulo": "Contraditório",
        "valores": [
          "Em regra, não",
          "Sim"
        ]
      },
      {
        "titulo": "Pode fundar sozinha a sentença?",
        "valores": [
          "Não, salvo cautelares, não repetíveis e antecipadas",
          "Sim"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 155 do CPP veda condenar apenas com elementos do inquérito, ressalvadas as provas cautelares, não repetíveis e antecipadas.",
  "alternativas": {
    "A": "Correta. Prova em contraditório judicial, com as ressalvas legais.",
    "B": "Errada. A sentença não pode se apoiar exclusivamente em informações policiais, sem exceção.",
    "C": "Errada. Provas não repetíveis do inquérito podem ser consideradas.",
    "D": "Errada. O indiciamento não dispensa a prova judicial.",
    "E": "Errada. A confissão extrajudicial não é prova absoluta nem vinculante."
  },
  "exemplo": "Depoimentos colhidos em audiência, com a defesa presente, sustentam a sentença; o laudo pericial feito na investigação também pode ser usado.",
  "dicaProva": "Art. 155: sentença com prova judicial; inquérito só complementa, salvo as exceções."
},

"autoral:7:4.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante investigação, uma evidência é ob",
  "gabarito": "A",
  "ideiaCentral": "Provas obtidas por meios ilícitos são inadmissíveis e devem ser desentranhadas do processo.",
  "aprofundada": "O art. 5º, LVI, da CF veda provas obtidas por meios ilícitos. O art. 157 do CPP determina sua inadmissibilidade e o desentranhamento, e disciplina também as provas derivadas e suas exceções legais.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Prova ilícita",
    "itens": [
      "Evidência obtida com violação de garantia",
      "Inadmissível (CF, art. 5º, LVI)",
      "Desentranhada do processo (CPP, art. 157)",
      "Derivadas e exceções seguem as regras legais"
    ]
  },
  "porQueGabarito": "Porque a Constituição e o art. 157 do CPP tornam inadmissíveis as provas ilícitas, que devem ser desentranhadas.",
  "alternativas": {
    "A": "Correta. Inadmissíveis e desentranhadas, observadas as regras sobre derivadas e exceções.",
    "B": "Errada. A ilicitude não é irrelevante só porque a prova confirma a hipótese policial.",
    "C": "Errada. Juntar ao inquérito não convalida prova ilícita.",
    "D": "Errada. A gravidade do crime não autoriza usar prova ilícita.",
    "E": "Errada. A concordância da vítima não torna lícita a prova."
  },
  "exemplo": "Um celular é devassado sem ordem judicial: a prova pode ser declarada ilícita e retirada do processo.",
  "dicaProva": "Prova ilícita: inadmissível e desentranhada. Cuidado com alternativas que a «validam» por gravidade do crime."
},

"autoral:7:4.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em ação penal, a acusação afirma que o r",
  "gabarito": "A",
  "ideiaCentral": "A prova da alegação incumbe a quem a fizer, sem afastar a presunção de inocência.",
  "aprofundada": "O art. 156 do CPP prevê que a prova da alegação incumbe a quem a fizer. Essa regra deve ser lida com a presunção de inocência (CF, art. 5º, LVII): cabe à acusação sustentar a imputação, e o silêncio ou a falta de prova defensiva não produzem condenação automática.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Ônus da prova",
    "colunas": [
      "Acusação",
      "Defesa"
    ],
    "itens": [
      {
        "titulo": "Imputação",
        "valores": [
          "Sustenta o fato imputado",
          "Não precisa provar a inocência para ser absolvida"
        ]
      },
      {
        "titulo": "Silêncio do réu",
        "valores": [
          "Não supre a falta de prova",
          "Não gera condenação automática"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 156 deve ser aplicado com a presunção de inocência: a acusação sustenta a imputação.",
  "alternativas": {
    "A": "Correta. Quem alega prova, sem afastar a presunção de inocência.",
    "B": "Errada. O acusado não deve provar sua inocência sob pena de condenação automática.",
    "C": "Errada. A acusação não fica dispensada de provar após o recebimento da denúncia.",
    "D": "Errada. O silêncio não transfere o ônus da prova ao réu.",
    "E": "Errada. O ônus não recai sozinho sobre a polícia judiciária."
  },
  "exemplo": "A acusação diz que o réu furtou; precisa apresentar elementos que sustentem a imputação em juízo.",
  "dicaProva": "Ônus da prova no processo penal: a acusação sustenta a imputação; silêncio não condena."
},

"autoral:7:4.5.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma equipe recolhe vestígio em local de ",
  "gabarito": "A",
  "ideiaCentral": "Cadeia de custódia é o conjunto de procedimentos para documentar a história do vestígio, do reconhecimento ao descarte.",
  "aprofundada": "O art. 158-A do CPP define cadeia de custódia como o conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio, rastreando sua posse e manuseio a partir de seu reconhecimento até o descarte.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Linha do vestígio",
    "itens": [
      "Reconhecimento do vestígio",
      "Documentação de posse e manuseio",
      "Análise pericial",
      "Descarte"
    ]
  },
  "porQueGabarito": "Porque o art. 158-A define cadeia de custódia como o conjunto de procedimentos que documenta a história do vestígio.",
  "alternativas": {
    "A": "Correta. Procedimentos para manter e documentar a história cronológica do vestígio.",
    "B": "Errada. Não é um registro facultativo depois do laudo.",
    "C": "Errada. Não é a guarda exclusiva pelo perito.",
    "D": "Errada. Não é uma relação de testemunhas.",
    "E": "Errada. Não é uma sequência de decisões sobre prisão."
  },
  "exemplo": "Uma arma apreendida é lacrada, registrada, enviada ao laboratório e devolvida com o registro de quem a manuseou.",
  "dicaProva": "Cadeia de custódia = rastreabilidade do vestígio, do início ao fim."
},

"autoral:7:4.5.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao acondicionar vestígio, o agente deve ",
  "gabarito": "A",
  "ideiaCentral": "O acondicionamento é uma das etapas da cadeia de custódia previstas no art. 158-B.",
  "aprofundada": "Embalar o vestígio de forma individualizada, lacrá-lo e registrar data, hora e responsável corresponde à etapa de acondicionamento. O art. 158-B do CPP enumera as etapas da cadeia de custódia.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Acondicionar o vestígio",
    "itens": [
      "Individualizar o recipiente",
      "Lacrar",
      "Registrar data, hora e responsável",
      "Etapa: acondicionamento (CPP, art. 158-B)"
    ]
  },
  "porQueGabarito": "Porque individualizar a embalagem e registrar quem teve contato com o material é a etapa de acondicionamento.",
  "alternativas": {
    "A": "Correta. Acondicionamento integra as etapas do art. 158-B.",
    "B": "Errada. Julgamento encerra o processo e não cuida do vestígio.",
    "C": "Errada. Indiciamento atribui formalmente autoria; não é etapa de custódia.",
    "D": "Errada. Reconhecimento pessoal é o ato do art. 226 do CPP, com outra finalidade.",
    "E": "Errada. O interrogatório não substitui a perícia."
  },
  "exemplo": "Um fio de cabelo é guardado em um saco lacrado, etiquetado e com registro de quem o recolheu.",
  "dicaProva": "Embalar e lacrar com registro = acondicionamento."
},

"autoral:7:4.5.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "A perícia identifica lacuna nos registro",
  "gabarito": "A",
  "ideiaCentral": "A falha na cadeia de custódia exige avaliar a confiabilidade do vestígio e o efeito concreto da falha.",
  "aprofundada": "Os arts. 158-A a 158-F do CPP exigem documentação e rastreabilidade do vestígio. Uma lacuna deve ser avaliada quanto à integridade, autenticidade e confiabilidade, e quanto aos seus efeitos concretos, sem presumir automaticamente nem a admissibilidade nem a exclusão da prova.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Diante da lacuna",
    "itens": [
      "Identificar a falha no registro",
      "Avaliar integridade e autenticidade do vestígio",
      "Medir o efeito da falha no caso concreto",
      "Decidir sem presumir admissibilidade nem exclusão"
    ]
  },
  "porQueGabarito": "Porque a falha deve ser examinada quanto à regularidade e confiabilidade do vestígio, sem consequência automática.",
  "alternativas": {
    "A": "Correta. Examinar a confiabilidade e o impacto da falha no caso concreto.",
    "B": "Errada. Ser recolhido por agente público não torna o vestígio sempre autêntico.",
    "C": "Errada. Não há nulidade automática de todo o processo.",
    "D": "Errada. Não se descarta a necessidade de demonstrar origem e integridade.",
    "E": "Errada. A lacuna documental não presume culpa do investigado."
  },
  "exemplo": "Se faltar o registro de uma transferência, o juiz avalia se a integridade do vestígio foi comprometida e quanto isso pesa no caso.",
  "dicaProva": "Respostas absolutas («sempre autêntico», «nulidade automática») costumam ser as erradas aqui."
},

"autoral:11:8.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma equipe entrevista vítimas, consulta ",
  "gabarito": "A",
  "ideiaCentral": "A Criminologia é ciência empírica e interdisciplinar: observa o fenômeno criminal na realidade.",
  "aprofundada": "Entrevistar vítimas, consultar registros e comparar contextos sociais é pesquisa de campo e análise de dados, com contribuição de áreas diferentes. Esse é o método criminológico. Deduzir a pena do tipo penal ou interpretar normas literalmente é tarefa da dogmática jurídica, e entrevistas não substituem o processo criminal.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Criminologia e dogmática penal",
    "colunas": [
      "Criminologia",
      "Dogmática penal"
    ],
    "itens": [
      {
        "titulo": "Método",
        "valores": [
          "Empírico e interdisciplinar",
          "Interpretação de normas"
        ]
      },
      {
        "titulo": "Pergunta",
        "valores": [
          "Como e por que o fenômeno ocorre?",
          "O que a lei prevê e que pena cabe?"
        ]
      },
      {
        "titulo": "Exemplo",
        "valores": [
          "Estudar a subnotificação",
          "Aplicar o tipo penal ao caso"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a equipe investiga empiricamente o fenômeno criminal usando dados e contextos de diferentes áreas.",
  "alternativas": {
    "A": "Correta. Investigação empírica e interdisciplinar do fenômeno criminal.",
    "B": "Errada. Deduzir a pena do tipo penal é dogmática jurídica.",
    "C": "Errada. Limitar-se à interpretação literal de normas é a dogmática, não a criminologia.",
    "D": "Errada. Entrevistas não substituem o processo criminal.",
    "E": "Errada. Relato não equivale a condenação, e nada disso é presumido."
  },
  "exemplo": "Comparar dados de saúde, registros policiais e entrevistas para estimar crimes não notificados é trabalho criminológico.",
  "dicaProva": "Criminologia = ciência empírica. Se a alternativa fala em interpretar norma ou fixar pena, é dogmática."
},

"autoral:11:8.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao estudar um delito, uma pesquisa crimi",
  "gabarito": "A",
  "ideiaCentral": "O objeto tradicional da Criminologia é o crime, o autor, a vítima e o controle social.",
  "aprofundada": "Ao considerar a infração, a pessoa autora, a vítima e as formas de controle social, a pesquisa trabalha o objeto criminológico tradicional. O estudo é descritivo e explicativo e não substitui a análise jurídica da responsabilidade individual.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Os quatro elementos do objeto",
    "itens": [
      {
        "rotulo": "1",
        "texto": "Crime (a infração)"
      },
      {
        "rotulo": "2",
        "texto": "Autor (a pessoa autora)"
      },
      {
        "rotulo": "3",
        "texto": "Vítima"
      },
      {
        "rotulo": "4",
        "texto": "Controle social (reação e instituições)"
      }
    ]
  },
  "porQueGabarito": "Porque crime, autor, vítima e controle social compõem o objeto tradicional da Criminologia.",
  "alternativas": {
    "A": "Correta. É o objeto tradicional de estudo da Criminologia.",
    "B": "Errada. Não é exclusivo da dogmática penal.",
    "C": "Errada. Não são requisitos legais para condenação.",
    "D": "Errada. Não são circunstâncias judiciais obrigatórias.",
    "E": "Errada. A perícia criminal tem outro objeto e outra finalidade."
  },
  "exemplo": "Uma pesquisa sobre roubos que analisa o fato, o perfil dos autores, as vítimas e a resposta da polícia cobre os quatro elementos.",
  "dicaProva": "Decore o quarteto: crime, autor, vítima e controle social."
},

"autoral:11:8.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pesquisa criminológica identifica fa",
  "gabarito": "A",
  "ideiaCentral": "A Criminologia explica padrões e subsidia a prevenção, sem decidir a culpa de ninguém.",
  "aprofundada": "Uma pesquisa que identifica fatores associados à repetição de violência e propõe intervenções contribui para compreender o fenômeno e para formular políticas de prevenção. Associação coletiva não prova autoria nem determina o destino de uma pessoa, e a responsabilidade individual depende do processo e da lei.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Da pesquisa à política",
    "itens": [
      "Identificar fatores associados ao fenômeno",
      "Compreender os padrões",
      "Subsidiar políticas de prevenção",
      "Responsabilidade individual: só pelo processo e pela lei"
    ]
  },
  "porQueGabarito": "Porque a função do trabalho é explicar o fenômeno e subsidiar prevenção, sem determinar culpa individual.",
  "alternativas": {
    "A": "Correta. Compreensão e prevenção, sem determinar culpa individual.",
    "B": "Errada. Exposição a fatores comuns não torna ninguém culpado.",
    "C": "Errada. Fixar pena sem processo não é função criminológica.",
    "D": "Errada. A criminologia não substitui a prova exigida para condenação.",
    "E": "Errada. Classificar grupos como criminosos por natureza é determinismo, refutado pela pesquisa séria."
  },
  "exemplo": "Um estudo mostra que falta de iluminação se associa a mais furtos em uma rua e leva a nova política de iluminação.",
  "dicaProva": "Se a alternativa liga fator coletivo a culpa individual, ela está errada."
},

"autoral:11:8.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma corrente criminológica iluminista en",
  "gabarito": "A",
  "ideiaCentral": "A Escola Clássica, iluminista, defende legalidade, livre-arbítrio e proporcionalidade da pena.",
  "aprofundada": "A descrição corresponde à Escola Clássica, associada ao pensamento iluminista e a autores como Beccaria. Ela vê o crime como escolha livre, defende que a pena seja proporcional e limita o poder punitivo. Não se confunde com o positivismo, que busca causas.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Clássica e positivista",
    "colunas": [
      "Escola Clássica",
      "Positivismo"
    ],
    "itens": [
      {
        "titulo": "Foco",
        "valores": [
          "O ato e a escolha",
          "O autor e suas causas"
        ]
      },
      {
        "titulo": "Ideia central",
        "valores": [
          "Livre-arbítrio, legalidade, proporcionalidade",
          "Determinismo e causas do comportamento"
        ]
      },
      {
        "titulo": "Origem",
        "valores": [
          "Iluminismo (Beccaria)",
          "Pretensão científica"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque legalidade, livre-arbítrio e proporcionalidade, com limite ao poder punitivo, caracterizam a Escola Clássica.",
  "alternativas": {
    "A": "Correta. É a Escola Clássica do Direito Penal.",
    "B": "Errada. O determinismo biológico é característica do positivismo.",
    "C": "Errada. O etiquetamento analisa a reação social e não é o que a descrição indica.",
    "D": "Errada. A Escola de Chicago estuda a ecologia urbana.",
    "E": "Errada. A criminologia crítica contemporânea examina poder e seletividade."
  },
  "exemplo": "Beccaria defendeu que a pena deve ser proporcional ao crime e prevista em lei, contra punições arbitrárias.",
  "dicaProva": "Iluminismo, legalidade, livre-arbítrio e proporcionalidade: Escola Clássica."
},

"autoral:11:8.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma abordagem histórica procura identifi",
  "gabarito": "A",
  "ideiaCentral": "O positivismo criminológico busca causas do comportamento criminal e põe o foco no autor.",
  "aprofundada": "A abordagem que procura fatores explicativos do crime por observação e com pretensão científica, deslocando o foco do ato para o autor, é o positivismo criminológico. Ele desenvolveu um paradigma etiológico. Suas formulações históricas devem ser contextualizadas, e não usadas como determinismo individual atual.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Paradigma etiológico",
    "itens": [
      "Observar o autor e seu ambiente",
      "Procurar causas do comportamento criminal",
      "Foco desloca do ato para o autor",
      "Leitura hoje: histórica, nunca determinismo individual"
    ]
  },
  "porQueGabarito": "Porque a busca de causas por observação, com foco no autor, caracteriza o positivismo criminológico.",
  "alternativas": {
    "A": "Correta. É o positivismo criminológico.",
    "B": "Errada. O modelo clássico trata do livre-arbítrio e da proporcionalidade.",
    "C": "Errada. A legalidade penal é um princípio, não uma escola explicativa.",
    "D": "Errada. A justiça restaurativa é um modelo de resposta ao conflito.",
    "E": "Errada. O método dogmático trata da interpretação das normas."
  },
  "exemplo": "Pesquisadores positivistas tentavam explicar o crime por fatores do autor, como hereditariedade e meio, e não pela escolha racional.",
  "dicaProva": "Causas e foco no autor: positivismo. Escolha e limite da pena: Escola Clássica."
},

"autoral:11:8.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Qual alternativa distingue de modo mais ",
  "gabarito": "A",
  "ideiaCentral": "O enfoque clássico centra-se no ato e na escolha; o positivista, nas causas do comportamento.",
  "aprofundada": "A tradição clássica concentra-se no ato, na escolha e nos limites jurídicos da punição. O positivismo busca explicações causais do comportamento. São paradigmas históricos distintos e não servem de regra atual para presumir a periculosidade de pessoas.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Clássico × positivista",
    "colunas": [
      "Clássico",
      "Positivista"
    ],
    "itens": [
      {
        "titulo": "Pergunta",
        "valores": [
          "Que ato foi praticado e que limite à pena?",
          "Por que a pessoa agiu?"
        ]
      },
      {
        "titulo": "Ênfase",
        "valores": [
          "Escolha, legalidade, limites da pena",
          "Causas e fatores do comportamento"
        ]
      },
      {
        "titulo": "Uso hoje",
        "valores": [
          "Base de garantias penais",
          "Contexto histórico"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a alternativa A associa corretamente cada escola ao seu foco histórico.",
  "alternativas": {
    "A": "Correta. Clássico: escolha, legalidade e limites da pena; positivista: causas e fatores.",
    "B": "Errada. Inverte as escolas: fatores biológicos são do positivismo.",
    "C": "Errada. As escolas não são idênticas.",
    "D": "Errada. O positivismo é empírico, não rejeita a investigação empírica.",
    "E": "Errada. A Escola Clássica não surgiu para classificar vítimas, e o positivismo não tratou só do processo penal."
  },
  "exemplo": "Para o clássico: «o que fez e qual pena proporcional?». Para o positivista: «que fatores levaram a isso?».",
  "dicaProva": "Alternativas que invertem as escolas (biológico para o clássico) são armadilha comum."
},

"autoral:11:8.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pesquisa combina dados sobre desenvo",
  "gabarito": "A",
  "ideiaCentral": "Modelos biológicos, psicológicos e sociológicos explicam em níveis diferentes e se complementam.",
  "aprofundada": "Uma pesquisa que combina desenvolvimento individual, processos psicológicos e contexto comunitário reconhece que nenhum nível sozinho explica o crime. Cada hipótese exige evidência adequada, e nenhuma associação isolada determina comportamento ou responsabilidade individual.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Níveis explicativos",
    "itens": [
      "Individual: desenvolvimento e biologia",
      "Psicológico: processos mentais",
      "Comunitário e social: contexto",
      "Integração sem causa única"
    ]
  },
  "porQueGabarito": "Porque a pesquisa combina níveis distintos sem reduzir o fenômeno a uma causa única.",
  "alternativas": {
    "A": "Correta. Níveis distintos contribuem sem causa única.",
    "B": "Errada. Não só fatores biológicos são objeto de pesquisa.",
    "C": "Errada. Fatores sociais não provam culpa individual.",
    "D": "Errada. Nenhuma característica psicológica determina inevitavelmente o crime.",
    "E": "Errada. A criminologia científica é interdisciplinar."
  },
  "exemplo": "Estudar juntas a impulsividade, a escola e o bairro de jovens sem concluir que um fator isolado explica tudo.",
  "dicaProva": "Palavras como «apenas», «inevitavelmente» e «exclui» indicam alternativa errada."
},

"autoral:11:8.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um estudo encontra associação entre deso",
  "gabarito": "A",
  "ideiaCentral": "Correlação não é causalidade e não permite concluir sobre cada pessoa.",
  "aprofundada": "A associação entre desorganização social e mais registros criminais merece investigação, mas não prova causalidade nem que cada morador praticará crime. A pesquisa deve considerar método, variáveis, qualidade dos dados e explicações alternativas, inclusive o efeito do policiamento sobre os registros.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "O que a associação permite",
    "colunas": [
      "Permite",
      "Não permite"
    ],
    "itens": [
      {
        "titulo": "Hipótese",
        "valores": [
          "Investigar a relação",
          "Concluir causa sem teste"
        ]
      },
      {
        "titulo": "Indivíduo",
        "valores": [
          "Nada sobre uma pessoa",
          "Presumir periculosidade"
        ]
      },
      {
        "titulo": "Dados",
        "valores": [
          "Checar método e alternativas",
          "Dispensar análise"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque associação estatística não demonstra causalidade nem autoriza inferir conduta individual.",
  "alternativas": {
    "A": "Correta. A associação merece investigação, mas não prova causalidade nem conduta individual.",
    "B": "Errada. Nenhum morador é potencial autor só por morar ali.",
    "C": "Errada. Correlação não é prova de autoria.",
    "D": "Errada. O contexto não elimina a análise de dados.",
    "E": "Errada. Não se presume periculosidade individual."
  },
  "exemplo": "Sorvete e afogamentos sobem no verão: há associação, mas um não causa o outro.",
  "dicaProva": "Se a alternativa transforma estatística de grupo em conclusão sobre pessoa, descarte."
},

"autoral:11:8.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma teoria explica parte do comportament",
  "gabarito": "A",
  "ideiaCentral": "A associação diferencial, de Sutherland, explica o crime como comportamento aprendido em interações.",
  "aprofundada": "Edwin Sutherland propôs que se aprendem, em interações sociais, técnicas e definições favoráveis ou contrárias à violação da lei. É um modelo sociológico explicativo, e não uma presunção de autoria ou culpa.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Associação diferencial",
    "itens": [
      "Convivência em grupos",
      "Aprendizado de técnicas",
      "Aprendizado de definições favoráveis ou contrárias à lei",
      "Predominância favorável aumenta a chance do comportamento"
    ]
  },
  "porQueGabarito": "Porque aprendizagem de técnicas e definições em interações sociais descreve a associação diferencial, de Sutherland.",
  "alternativas": {
    "A": "Correta. Associação diferencial, ligada a Edwin Sutherland.",
    "B": "Errada. A Escola Clássica trata do livre-arbítrio e da proporcionalidade.",
    "C": "Errada. Não é teoria biológica de uma característica física única.",
    "D": "Errada. A neutralização não é sinônimo de perícia penal.",
    "E": "Errada. O art. 26 do Código Penal trata de inimputabilidade."
  },
  "exemplo": "Um adolescente aprende com colegas como furtar e que furtar «não é grave»: aprendizagem em interação.",
  "dicaProva": "Aprendizagem em grupo e definições favoráveis ao crime: Sutherland."
},

"autoral:11:8.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma transformação social rápida enfraque",
  "gabarito": "A",
  "ideiaCentral": "Anomia, em Durkheim, é a fragilidade ou a falta de regulação normativa, em geral em tempos de mudança.",
  "aprofundada": "Uma transformação social rápida que enfraquece as referências normativas aproxima-se da anomia. O conceito é explicativo e não significa ausência absoluta de regras em cada caso individual.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Anomia",
    "itens": [
      "Mudança social rápida",
      "Normas perdem força de regulação",
      "Expectativas e desejos ficam sem referência",
      "Situação descrita como anomia"
    ]
  },
  "porQueGabarito": "Porque o enfraquecimento das regras que regulavam expectativas e desejos coletivos é o que Durkheim chama de anomia.",
  "alternativas": {
    "A": "Correta. Anomia: insuficiência ou desregulação das normas sociais.",
    "B": "Errada. Etiquetamento é a reação institucional ao desvio.",
    "C": "Errada. Associação diferencial trata de aprendizagem em grupos.",
    "D": "Errada. Livre-arbítrio clássico não explica toda infração.",
    "E": "Errada. Vitimização secundária decorre do atendimento institucional à vítima."
  },
  "exemplo": "Após uma crise econômica brusca, as pessoas perdem referências do que é aceitável e as regras deixam de orientar a conduta.",
  "dicaProva": "Anomia = desregulação normativa (Durkheim). Etiquetamento = reação social."
},

"autoral:11:8.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "No esquema de Robert Merton, uma pessoa ",
  "gabarito": "A",
  "ideiaCentral": "Na tipologia de Merton, inovação é aceitar as metas culturais e usar meios ilegítimos.",
  "aprofundada": "Merton combina aceitação ou rejeição das metas culturais e dos meios institucionalizados. A inovação mantém as metas de sucesso e substitui os meios legítimos por outros. Conformidade aceita metas e meios; ritualismo reduz as metas; retraimento rejeita ambos; rebelião busca substituí-los.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Adaptações de Merton",
    "colunas": [
      "Metas",
      "Meios"
    ],
    "itens": [
      {
        "titulo": "Conformidade",
        "valores": [
          "Aceita",
          "Aceita"
        ]
      },
      {
        "titulo": "Inovação",
        "valores": [
          "Aceita",
          "Rejeita (usa ilegítimos)"
        ]
      },
      {
        "titulo": "Ritualismo",
        "valores": [
          "Reduz",
          "Aceita"
        ]
      },
      {
        "titulo": "Retraimento",
        "valores": [
          "Rejeita",
          "Rejeita"
        ]
      },
      {
        "titulo": "Rebelião",
        "valores": [
          "Substitui",
          "Substitui"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a pessoa mantém a meta de sucesso, mas usa meios ilegítimos: é a inovação.",
  "alternativas": {
    "A": "Correta. Inovação: aceita metas e recorre a meios ilegítimos.",
    "B": "Errada. Conformidade aceita metas e meios.",
    "C": "Errada. Ritualismo reduz as metas e mantém os meios.",
    "D": "Errada. Retraimento rejeita metas e meios.",
    "E": "Errada. Rebelião busca substituir metas e meios."
  },
  "exemplo": "Quem quer enriquecer, mas sem acesso a meios legítimos, recorre ao tráfico ou à fraude.",
  "dicaProva": "Meta aceita + meio ilegítimo = inovação."
},

"autoral:11:8.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma leitura funcionalista sustenta que a",
  "gabarito": "A",
  "ideiaCentral": "A análise funcionalista pode apontar funções sociais do desvio sem aprová-lo.",
  "aprofundada": "A reação coletiva a uma transgressão pode reafirmar limites normativos compartilhados. Descrever uma função social não equivale a aprovar a infração nem a justificar punição automática.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Função social do desvio",
    "itens": [
      "Ocorre uma transgressão",
      "A sociedade reage",
      "A reação reafirma as normas e os limites",
      "Descrição analítica, não aprovação do crime"
    ]
  },
  "porQueGabarito": "Porque a análise descreve funções do desvio, mas não torna a conduta desejável ou legítima.",
  "alternativas": {
    "A": "Correta. O desvio pode ter funções sociais em certas análises, sem tornar a conduta desejável.",
    "B": "Errada. A teoria não propõe incentivar delitos.",
    "C": "Errada. As normas continuam relevantes após a infração.",
    "D": "Errada. A função social não prova a culpabilidade de ninguém.",
    "E": "Errada. A criminalidade não é causada exclusivamente por fatores biológicos."
  },
  "exemplo": "Um escândalo gera debates e reformas que fortalecem as normas violadas, mas isso não justifica o ato.",
  "dicaProva": "Descrever função não é aprovar o crime: fuja de alternativas que incentivam o delito."
},

"autoral:11:8.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma teoria explica que certos grupos juv",
  "gabarito": "A",
  "ideiaCentral": "As teorias das subculturas criminais associam o crime a grupos com valores e status próprios, em conflito com os convencionais.",
  "aprofundada": "A explicação de que grupos juvenis criam valores e critérios de status próprios, conflitantes com os convencionais, está ligada à teoria das subculturas criminais, na formulação de Albert K. Cohen. É uma explicação sociológica, e não uma afirmação de que todo jovem de uma classe praticará delitos.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Subcultura delinquente",
    "itens": [
      "Grupo com dificuldade de obter status pelos critérios convencionais",
      "Cria valores e critérios próprios",
      "Valores entram em conflito com os convencionais",
      "Subcultura delinquente (Cohen)"
    ]
  },
  "porQueGabarito": "Porque a criação de valores e status próprios que conflitam com os convencionais é a ideia central da teoria de Cohen.",
  "alternativas": {
    "A": "Correta. Teoria das subculturas criminais, de Albert K. Cohen.",
    "B": "Errada. A teoria clássica da legalidade não trata disso.",
    "C": "Errada. O etiquetamento não nega a existência de grupos sociais.",
    "D": "Errada. Não é teoria biológica de um traço físico.",
    "E": "Errada. A vitimologia estuda a vítima, não só a reparação civil."
  },
  "exemplo": "Jovens excluídos da escola formam um grupo que valoriza ousadia e rebeldia como forma de prestígio.",
  "dicaProva": "Valores próprios e status de grupo contra o convencional: subcultura (Cohen)."
},

"autoral:11:8.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Na teoria de Cohen, a experiência de dif",
  "gabarito": "A",
  "ideiaCentral": "A frustração de status ajuda a explicar a formação de subculturas com critérios alternativos de aprovação.",
  "aprofundada": "Na teoria de Cohen, a dificuldade de obter reconhecimento pelos critérios convencionais pode contribuir para a formação de uma subcultura que oferece critérios alternativos de status entre pares. Trata-se de hipótese social, não de diagnóstico nem de destino individual.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Frustração de status",
    "itens": [
      "Dificuldade de reconhecimento pelos critérios convencionais",
      "Frustração",
      "Busca de aprovação entre pares",
      "Subcultura com critérios alternativos de status"
    ]
  },
  "porQueGabarito": "Porque a frustração pode levar à formação de uma subcultura com critérios alternativos de status.",
  "alternativas": {
    "A": "Correta. Subcultura que oferece critérios alternativos de status e aprovação entre pares.",
    "B": "Errada. Não é prova de responsabilidade penal individual.",
    "C": "Errada. Não tem relação com incapacidade civil.",
    "D": "Errada. Não é causa biológica inevitável.",
    "E": "Errada. Não é decisão judicial de absolvição."
  },
  "exemplo": "Quem nunca recebe reconhecimento na escola passa a buscar prestígio em um grupo que valoriza outras coisas.",
  "dicaProva": "Hipótese social ≠ destino individual: evite alternativas absolutas."
},

"autoral:11:8.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Cloward e Ohlin destacam que o acesso de",
  "gabarito": "A",
  "ideiaCentral": "A teoria das oportunidades diferenciais, de Cloward e Ohlin, trata do acesso desigual a oportunidades legítimas e ilegítimas.",
  "aprofundada": "Cloward e Ohlin destacam que o acesso desigual a oportunidades legítimas e ilegítimas influencia as formas de adaptação disponíveis. A teoria não autoriza presumir criminalidade a partir da posição social. As demais alternativas são teorias de outros temas: tempo do crime, lugar do crime, domínio do fato e causalidade.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Oportunidades legítimas e ilegítimas",
    "colunas": [
      "Legítimas",
      "Ilegítimas"
    ],
    "itens": [
      {
        "titulo": "Exemplo",
        "valores": [
          "Escola, emprego formal",
          "Redes criminosas organizadas"
        ]
      },
      {
        "titulo": "Acesso",
        "valores": [
          "Desigual",
          "Desigual"
        ]
      },
      {
        "titulo": "Efeito",
        "valores": [
          "Define as adaptações possíveis",
          "Define as adaptações possíveis"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o acesso desigual a oportunidades legítimas e ilegítimas é o núcleo da teoria das oportunidades diferenciais.",
  "alternativas": {
    "A": "Correta. É a teoria das oportunidades diferenciais.",
    "B": "Errada. A teoria da atividade é do direito penal e trata do tempo do crime.",
    "C": "Errada. A teoria da ubiquidade trata do lugar do crime.",
    "D": "Errada. O domínio do fato trata de autoria.",
    "E": "Errada. A equivalência dos antecedentes trata de causalidade."
  },
  "exemplo": "Em um bairro com poucas oportunidades legítimas e redes ilícitas presentes, as alternativas disponíveis são diferentes das de outro bairro.",
  "dicaProva": "Duplas de autores ajudam: Cloward e Ohlin = oportunidades diferenciais."
},

"autoral:11:8.6#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "O labeling approach desloca o foco da ex",
  "gabarito": "A",
  "ideiaCentral": "O labeling approach desloca o foco do crime como atributo do indivíduo para a reação social e a rotulação.",
  "aprofundada": "O enfoque do etiquetamento analisa como a reação social e institucional participa da definição do desvio e da construção de identidades desviantes. Isso não significa negar fatos nem concluir que a rotulação seja a única causa de toda conduta.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Etiquetamento",
    "itens": [
      "Conduta é definida socialmente como desviante",
      "Instituições selecionam pessoas",
      "A pessoa recebe um rótulo",
      "O rótulo influencia a identidade e a trajetória"
    ]
  },
  "porQueGabarito": "Porque o labeling approach examina os processos de definição, seleção e rotulação de condutas e pessoas.",
  "alternativas": {
    "A": "Correta. Processos de definição, seleção e rotulação social.",
    "B": "Errada. Não propõe aplicar penas segundo a personalidade biológica.",
    "C": "Errada. Não afirma que normas penais não influenciam comportamentos.",
    "D": "Errada. Não identifica exclusivamente causas genéticas.",
    "E": "Errada. Não mede a capacidade civil do investigado."
  },
  "exemplo": "Duas pessoas cometem o mesmo ato; só uma é rotulada de «criminosa» pelo sistema.",
  "dicaProva": "Etiquetamento = reação social, seleção e rótulo."
},

"autoral:11:8.6#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa pratica uma infração inicial;",
  "gabarito": "A",
  "ideiaCentral": "Desvio secundário é a reorganização da identidade e da conduta em torno do rótulo recebido.",
  "aprofundada": "Depois de uma infração inicial (desvio primário), o rótulo estigmatizante pode levar a pessoa a reorganizar sua identidade e conduta em torno dele, o que se chama desvio secundário. Isso não é automático nem inevitável para toda pessoa rotulada.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Do primário ao secundário",
    "itens": [
      "Infração inicial: desvio primário",
      "Reação social e rótulo estigmatizante",
      "Reorganização da identidade em torno do rótulo",
      "Desvio secundário"
    ]
  },
  "porQueGabarito": "Porque a reorganização da conduta após o rótulo é o conceito de desvio secundário.",
  "alternativas": {
    "A": "Correta. Desvio secundário.",
    "B": "Errada. O primário é a infração inicial, e não a reorganização posterior.",
    "C": "Errada. Anomia, de Durkheim, é outro conceito.",
    "D": "Errada. Crime impossível é instituto penal sobre a tentativa.",
    "E": "Errada. O enunciado fala de reorganização em torno do rótulo, e não de conformidade."
  },
  "exemplo": "Um jovem rotulado de «bandido» passa a se ver e a agir como tal.",
  "dicaProva": "Rótulo que reorganiza identidade e conduta: desvio secundário."
},

"autoral:11:8.6#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma análise crítica pergunta quais inter",
  "gabarito": "A",
  "ideiaCentral": "A criminologia crítica examina poder, criminalização e seletividade do sistema penal.",
  "aprofundada": "A análise que pergunta quais interesses e relações de poder influenciam a definição legal dos crimes e a seleção de quem é submetido ao sistema penal é a criminologia crítica. Ela não elimina a necessidade de apurar fatos e aplicar garantias e normas jurídicas no caso concreto.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Visão crítica",
    "colunas": [
      "Investiga",
      "Rejeita"
    ],
    "itens": [
      {
        "titulo": "Definição de crime",
        "valores": [
          "Processos de criminalização",
          "Crime como categoria neutra e imutável"
        ]
      },
      {
        "titulo": "Aplicação da lei",
        "valores": [
          "Seletividade",
          "Aplicação igual a todos, sempre"
        ]
      },
      {
        "titulo": "Prova e garantias",
        "valores": [
          "Continuam necessárias",
          "Substituí-las por diagnóstico"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque investiga processos de criminalização e seletividade, em vez de tratar o crime como categoria neutra.",
  "alternativas": {
    "A": "Correta. Investiga criminalização e seletividade.",
    "B": "Errada. Não afirma que toda pessoa processada é inocente.",
    "C": "Errada. Não substitui a análise empírica por diagnóstico clínico.",
    "D": "Errada. Questiona, e não afirma, a aplicação sempre igual da lei penal.",
    "E": "Errada. Não define criminalidade por características físicas."
  },
  "exemplo": "Perguntar por que certos crimes são tipificados e outros não, e por que alguns grupos são mais processados.",
  "dicaProva": "Poder, interesses e seletividade: criminologia crítica."
},

"autoral:11:8.7#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A criação, pelo legislador, de normas qu",
  "gabarito": "A",
  "ideiaCentral": "Criminalização primária é a seleção legislativa das condutas que serão crimes.",
  "aprofundada": "A criação, pelo legislador, de normas que definem condutas como crimes e cominam sanções é a criminalização primária. A criminalização secundária é a aplicação concreta das normas por polícia, Ministério Público e Judiciário.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Primária e secundária",
    "colunas": [
      "Primária",
      "Secundária"
    ],
    "itens": [
      {
        "titulo": "Quem atua",
        "valores": [
          "Legislador",
          "Polícia, MP, Judiciário"
        ]
      },
      {
        "titulo": "Ato",
        "valores": [
          "Define crimes e penas",
          "Aplica a casos concretos"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque definir condutas como crime e cominar sanções é ato legislativo, isto é, criminalização primária.",
  "alternativas": {
    "A": "Correta. Criminalização primária.",
    "B": "Errada. A secundária é a aplicação concreta das normas.",
    "C": "Errada. Vitimização terciária refere-se à vítima.",
    "D": "Errada. Desvio secundário é o conceito do etiquetamento.",
    "E": "Errada. A execução individual da pena é fase da aplicação."
  },
  "exemplo": "O Congresso aprova uma lei que tipifica uma nova conduta: criminalização primária.",
  "dicaProva": "Legislador = primária; agências do sistema = secundária."
},

"autoral:11:8.7#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Duas pessoas praticam condutas semelhant",
  "gabarito": "A",
  "ideiaCentral": "A seletividade é a distribuição desigual da reação penal na aplicação concreta do sistema.",
  "aprofundada": "Quando duas pessoas praticam condutas semelhantes e apenas uma é identificada e processada, em contexto de desigualdade institucional, a criminologia crítica vê possível seletividade. Essa análise estrutural não substitui a avaliação individual das provas nem presume culpa ou inocência.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Seletividade",
    "itens": [
      "Duas condutas semelhantes",
      "Só uma é detectada e processada",
      "Fatores institucionais e sociais influenciam a seleção",
      "Análise estrutural, sem presumir culpa ou inocência"
    ]
  },
  "porQueGabarito": "Porque a diferença no tratamento de condutas parecidas expressa seletividade na aplicação do sistema penal.",
  "alternativas": {
    "A": "Correta. Seletividade na aplicação concreta do sistema penal.",
    "B": "Errada. Ser processado não prova automaticamente o fato.",
    "C": "Errada. A criminalização primária é legislativa, e o caso trata da aplicação concreta.",
    "D": "Errada. A criminologia crítica examina justamente a influência institucional.",
    "E": "Errada. Desigualdade social não é inimputabilidade."
  },
  "exemplo": "O mesmo furto é investigado em um bairro e ignorado em outro.",
  "dicaProva": "Aplicação desigual do sistema: seletividade (secundária)."
},

"autoral:11:8.7#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Polícia, acusação, Judiciário e institui",
  "gabarito": "A",
  "ideiaCentral": "As agências que aplicam concretamente as normas realizam a criminalização secundária.",
  "aprofundada": "Polícia, acusação, Judiciário e instituições penitenciárias detectam, selecionam e processam casos concretos. Essa atuação é a criminalização secundária. O modo de funcionamento dessas instituições pode ser analisado em termos de seletividade e reprodução social.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Agências da criminalização secundária",
    "itens": [
      {
        "rotulo": "Polícia",
        "texto": "Detecta e investiga"
      },
      {
        "rotulo": "Ministério Público",
        "texto": "Acusa"
      },
      {
        "rotulo": "Judiciário",
        "texto": "Julga"
      },
      {
        "rotulo": "Sistema penitenciário",
        "texto": "Executa a pena"
      }
    ]
  },
  "porQueGabarito": "Porque a atuação concreta de polícia, MP, Judiciário e prisões é criminalização secundária.",
  "alternativas": {
    "A": "Correta. Criminalização secundária e funcionamento do sistema penal.",
    "B": "Errada. A criminalização primária é legislativa, não é a atuação concreta dessas instituições.",
    "C": "Errada. Objeto material do delito é conceito de dogmática.",
    "D": "Errada. Capacidade civil não é o tema.",
    "E": "Errada. Crime formal ou material é classificação dogmática."
  },
  "exemplo": "Uma prisão em flagrante, a denúncia e a sentença são atos da criminalização secundária.",
  "dicaProva": "Atores que aplicam a lei ao caso concreto = secundária."
},

"autoral:11:8.8#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma análise criminológica investiga como",
  "gabarito": "A",
  "ideiaCentral": "O cárcere pode ampliar o estigma e a marginalidade, e a criminologia analisa esses efeitos sociais.",
  "aprofundada": "A análise criminológica considera como o encarceramento pode ampliar estigma, romper vínculos e dificultar a reinserção. Isso não pressupõe que toda pessoa presa reincidirá. A Lei de Execução Penal, art. 1º, prevê proporcionar condições para a integração social do condenado e do internado.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Efeitos sociais do cárcere",
    "itens": [
      "Encarceramento",
      "Estigma e rompimento de vínculos",
      "Obstáculos à reinserção",
      "Possível reprodução da marginalidade"
    ]
  },
  "porQueGabarito": "Porque a criminologia analisa os efeitos sociais do cárcere e sua possível relação com a reprodução da marginalidade.",
  "alternativas": {
    "A": "Correta. Considera efeitos sociais do cárcere e a reprodução da marginalidade.",
    "B": "Errada. A prisão tem efeitos além da contenção física.",
    "C": "Errada. A marginalidade não prova propensão criminal individual.",
    "D": "Errada. Estigmatização não é requisito legal da pena.",
    "E": "Errada. A reincidência não é consequência inevitável de toda prisão."
  },
  "exemplo": "Quem sai da prisão perde o emprego e o convívio e enfrenta barreiras para recomeçar.",
  "dicaProva": "Evite alternativas que tratam efeito social como destino inevitável."
},

"autoral:11:8.8#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A Lei de Execução Penal estabelece como ",
  "gabarito": "A",
  "ideiaCentral": "A execução penal efetiva a sentença e deve proporcionar condições para a integração social.",
  "aprofundada": "O art. 1º da Lei nº 7.210/1984 (LEP) dispõe que a execução penal tem por objetivo efetivar as disposições da sentença ou decisão criminal e proporcionar condições para a harmônica integração social do condenado e do internado.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Objetivos do art. 1º da LEP",
    "itens": [
      {
        "rotulo": "1",
        "texto": "Efetivar as disposições da sentença ou decisão criminal"
      },
      {
        "rotulo": "2",
        "texto": "Proporcionar condições para a integração social do condenado e do internado"
      }
    ]
  },
  "porQueGabarito": "Porque o art. 1º da LEP traz esses dois objetivos para a execução penal.",
  "alternativas": {
    "A": "Correta. Efetivar a sentença e proporcionar condições de integração social.",
    "B": "Errada. Agravar a marginalização não é finalidade da lei.",
    "C": "Errada. Decisão administrativa não substitui a sentença.",
    "D": "Errada. A lei não impede vínculos familiares como regra de execução.",
    "E": "Errada. A lei não presume reincidência."
  },
  "exemplo": "A execução da pena inclui trabalho, estudo e assistência, voltados à reintegração.",
  "dicaProva": "Duas ideias: cumprir a sentença e favorecer a integração social."
},

"autoral:11:8.8#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após cumprir pena, uma pessoa enfrenta b",
  "gabarito": "A",
  "ideiaCentral": "O estigma posterior ao cárcere dificulta a reinserção, mas não prova reincidência.",
  "aprofundada": "As barreiras de moradia e trabalho após a pena mostram como a reação social e a exclusão podem dificultar a reinserção. Isso não prova que a pessoa voltará a delinquir, nem elimina a finalidade de integração social prevista no art. 1º da LEP.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Estigma e reinserção",
    "itens": [
      "Pena cumprida",
      "Estigma de ter sido preso",
      "Barreiras de moradia e trabalho",
      "Reinserção dificultada, sem presumir reincidência"
    ]
  },
  "porQueGabarito": "Porque o cenário revela como exclusão e reação social dificultam a reinserção, sem provar nova prática delitiva.",
  "alternativas": {
    "A": "Correta. Dificulta a reinserção sem provar que a pessoa voltará a delinquir.",
    "B": "Errada. A reincidência não é inevitável.",
    "C": "Errada. O estigma não é elemento do tipo penal.",
    "D": "Errada. A finalidade de integração continua prevista na LEP.",
    "E": "Errada. Não se presume culpa em novos fatos sem prova."
  },
  "exemplo": "Um ex-detento recusado em vagas de emprego por causa dos antecedentes.",
  "dicaProva": "Efeito social não é prova de reincidência."
},

"autoral:11:8.9#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em uma prática restaurativa relacionada ",
  "gabarito": "A",
  "ideiaCentral": "Práticas restaurativas dependem de participação voluntária e informada.",
  "aprofundada": "Em uma prática restaurativa, a vítima ou o autor que não deseja participar não pode ser forçado. A voluntariedade deve ser respeitada, sem impor participação ou acordo como condição automática de acesso à Justiça. A Resolução CNJ nº 225/2016 disciplina a política de Justiça Restaurativa.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Justiça restaurativa e consenso",
    "colunas": [
      "Pode",
      "Não pode"
    ],
    "itens": [
      {
        "titulo": "Participação",
        "valores": [
          "Voluntária e informada",
          "Imposta"
        ]
      },
      {
        "titulo": "Recusa",
        "valores": [
          "Respeitada",
          "Presumida como culpa"
        ]
      },
      {
        "titulo": "Garantias",
        "valores": [
          "Mantidas",
          "Dispensadas"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a lógica consensual exige voluntariedade, com respeito aos direitos e garantias.",
  "alternativas": {
    "A": "Correta. Respeitar a voluntariedade e não impor participação ou acordo.",
    "B": "Errada. Obrigar a vítima ao encontro viola a voluntariedade.",
    "C": "Errada. A prática não substitui automaticamente a investigação.",
    "D": "Errada. A recusa não comprova culpa ou falta de arrependimento.",
    "E": "Errada. O consenso não dispensa as garantias processuais."
  },
  "exemplo": "A vítima diz que não quer participar do círculo restaurativo: o caso segue pelas vias ordinárias, sem prejuízo.",
  "dicaProva": "Restaurativa = voluntária. Alternativas com «obrigar» estão erradas."
},

"autoral:11:8.9#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma prática restaurativa busca compreend",
  "gabarito": "A",
  "ideiaCentral": "Justiça restaurativa não é impunidade: busca responsabilização e reparação dentro da lei.",
  "aprofundada": "A prática restaurativa procura compreender danos, necessidades e responsabilidades, com participação segura das pessoas. Ela pode promover responsabilização e reparação sem afastar os limites legais e as garantias aplicáveis, conforme a política da Resolução CNJ nº 225/2016.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Responsabilização restaurativa",
    "itens": [
      "Compreender o dano",
      "Ouvir necessidades das pessoas",
      "Definir responsabilidades e reparação",
      "Tudo dentro dos limites legais e das garantias"
    ]
  },
  "porQueGabarito": "Porque a prática restaurativa promove responsabilização e reparação sem afastar a lei.",
  "alternativas": {
    "A": "Correta. Promove responsabilização e reparação, observando limites legais e garantias.",
    "B": "Errada. Não impede o reconhecimento de dano ou consequência.",
    "C": "Errada. Não obriga a vítima a perdoar.",
    "D": "Errada. Não declara inocência independentemente dos fatos.",
    "E": "Errada. Não permite sanção sem previsão legal."
  },
  "exemplo": "O autor reconhece o dano, ouve a vítima e se compromete com a reparação, sem perder as garantias legais.",
  "dicaProva": "Restaurativa ≠ impunidade: há responsabilização."
},

"autoral:11:8.9#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Qual característica é indispensável para",
  "gabarito": "A",
  "ideiaCentral": "Solução consensual legítima exige informação, voluntariedade e respeito às garantias.",
  "aprofundada": "Para que uma solução consensual em matéria criminal seja legítima, é preciso informação adequada, participação voluntária e respeito ao regime legal. Ela não autoriza coagir a vítima, eliminar garantias nem substituir o processo em situações não previstas.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Requisitos do consenso legítimo",
    "itens": [
      {
        "rotulo": "1",
        "texto": "Informação adequada"
      },
      {
        "rotulo": "2",
        "texto": "Participação voluntária"
      },
      {
        "rotulo": "3",
        "texto": "Respeito às garantias legais"
      }
    ]
  },
  "porQueGabarito": "Porque informação, voluntariedade e garantias são as condições da legitimidade do consenso.",
  "alternativas": {
    "A": "Correta. Informação adequada, voluntariedade e garantias legais.",
    "B": "Errada. Não se renuncia ao contraditório em toda hipótese.",
    "C": "Errada. Controle de legalidade, quando exigido, é mantido.",
    "D": "Errada. A vítima não é obrigada a aceitar reparação proposta.",
    "E": "Errada. A negociação não substitui universalmente a jurisdição."
  },
  "exemplo": "Antes de aceitar um acordo, o investigado é informado de seus direitos e conta com defensor.",
  "dicaProva": "Consenso legítimo: informado, livre e dentro da lei."
},

"autoral:11:8.10#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa investigada é exposta publica",
  "gabarito": "A",
  "ideiaCentral": "A suspeita não retira a dignidade nem os direitos da pessoa investigada.",
  "aprofundada": "A dignidade da pessoa humana é fundamento da República (CF, art. 1º, III) e a igualdade é assegurada pelo art. 5º, caput. A investigação não transforma suspeita em culpa nem autoriza tratamento degradante ou exposição pública como se houvesse condenação.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Dignidade na investigação",
    "itens": [
      "Pessoa é investigada",
      "Continua titular de dignidade e direitos",
      "Exposição como culpada é indevida",
      "Investigação segue por prova e lei"
    ]
  },
  "porQueGabarito": "Porque a condição de investigado não elimina a dignidade e os direitos constitucionais.",
  "alternativas": {
    "A": "Correta. A suspeita não retira a dignidade e os direitos assegurados pela Constituição.",
    "B": "Errada. Investigação formal não torna legítima a exposição como culpada.",
    "C": "Errada. A dignidade não depende de aprovação social.",
    "D": "Errada. O reconhecimento não exige impedir a investigação.",
    "E": "Errada. A presunção de culpa não substitui a prova."
  },
  "exemplo": "Divulgar o nome do investigado como «criminoso» antes do julgamento fere sua dignidade.",
  "dicaProva": "Suspeito continua sendo sujeito de direitos."
},

"autoral:11:8.10#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma unidade policial apura um crime e, a",
  "gabarito": "A",
  "ideiaCentral": "Respeitar a vítima e investigar com base em prova e lei são compatíveis.",
  "aprofundada": "Fornecer informação compreensível, proteção contra exposição indevida e tratamento respeitoso à vítima não impede a apuração regular. Os direitos do investigado também permanecem protegidos. A dignidade e a igualdade constitucionais não dependem da posição processual da pessoa.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Vítima e investigado",
    "colunas": [
      "Vítima",
      "Investigado"
    ],
    "itens": [
      {
        "titulo": "Tratamento",
        "valores": [
          "Respeitoso e protegido",
          "Digno e com garantias"
        ]
      },
      {
        "titulo": "Apuração",
        "valores": [
          "Não deve ser abandonada",
          "Exige prova e lei"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque reconhecimento da dignidade pode coexistir com investigação e responsabilização baseadas em prova.",
  "alternativas": {
    "A": "Correta. Reconhecimento da dignidade coexiste com investigação baseada em prova e lei.",
    "B": "Errada. Respeitar a vítima não exige abandonar a apuração.",
    "C": "Errada. A proteção não permite presumir a culpa do investigado.",
    "D": "Errada. A dignidade se aplica também a quem é investigado.",
    "E": "Errada. Tratamento respeitoso não substitui o devido processo."
  },
  "exemplo": "A delegacia acolhe a vítima com cuidado e, ao mesmo tempo, apura o fato com regularidade.",
  "dicaProva": "Dignidade e apuração andam juntas; desconfie de alternativas que as opõem."
},

"autoral:11:8.10#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma política institucional trata determi",
  "gabarito": "A",
  "ideiaCentral": "Tratar um grupo como suspeito pela origem social substitui fatos por estigma.",
  "aprofundada": "A criminologia do reconhecimento examina desumanização, estigma e exclusão. A atuação estatal deve observar igualdade e dignidade (CF, arts. 1º, III, e 5º) e avaliar fatos individualizados, em vez de atribuir culpa por pertencimento social.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Estigma coletivo",
    "itens": [
      "Grupo é tratado como suspeito",
      "Origem social substitui fatos individualizados",
      "Falta de reconhecimento e tratamento desigual",
      "Contrário à igualdade e à dignidade"
    ]
  },
  "porQueGabarito": "Porque a prática troca análise de fatos por estigma e pode reproduzir falta de reconhecimento e desigualdade.",
  "alternativas": {
    "A": "Correta. Substitui análise de fatos por estigma e reproduz desigualdade.",
    "B": "Errada. Grupos sociais não determinam o comportamento individual.",
    "C": "Errada. Pertencer ao grupo não prova que cada integrante praticou delito.",
    "D": "Errada. A dignidade humana não exige essa prática.",
    "E": "Errada. N��o se dispensam critérios legais de abordagem."
  },
  "exemplo": "Abordar pessoas só por serem de determinado bairro, sem nenhum fato concreto.",
  "dicaProva": "Fato concreto individualizado, sempre: não basta o pertencimento a um grupo."
},

"autoral:11:8.11#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma comunidade relata episódios de violê",
  "gabarito": "A",
  "ideiaCentral": "A ausência de registro não prova a inexistência do fenômeno.",
  "aprofundada": "Quando a comunidade relata violência que não aparece nos registros oficiais, a falta de registro pode decorrer de subnotificação, classificação inadequada ou barreiras institucionais. Essas hipóteses precisam ser investigadas. Nem a ausência de registro prova inexistência, nem relatos isolados dispensam verificação.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Diante da lacuna nos registros",
    "itens": [
      "Relatos sem registro oficial",
      "Hipóteses: subnotificação, classificação, barreiras",
      "Investigar fontes e limites",
      "Concluir de forma proporcional aos dados"
    ]
  },
  "porQueGabarito": "Porque a falta de registro não prova ausência do fenômeno e deve levar à investigação de suas causas.",
  "alternativas": {
    "A": "Correta. Investigar subnotificação, barreiras de acesso e limites das fontes.",
    "B": "Errada. A ausência de estatística não prova que a violência não existe.",
    "C": "Errada. Relato comunitário não é fato comprovado automaticamente.",
    "D": "Errada. A causa da diferença não está demonstrada sem pesquisa.",
    "E": "Errada. Registros oficiais não são sempre falsos."
  },
  "exemplo": "Pessoas deixam de registrar agressões por medo ou desconfiança: a estatística fica abaixo da realidade.",
  "dicaProva": "Nem «não existe» nem «está provado»: investigar."
},

"autoral:11:8.11#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao investigar fontes de violência em uma",
  "gabarito": "A",
  "ideiaCentral": "O pesquisador deve analisar contexto e qualidade das evidências, sem atribuir causa única nem determinismo de grupo.",
  "aprofundada": "Ao investigar fontes de violência, é preciso considerar contexto, relações de poder e experiências, além da qualidade das evidências. As conclusões devem ser proporcionais aos dados e não podem converter pertencimento a um grupo em explicação determinista.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Boa e má pesquisa",
    "colunas": [
      "Boa prática",
      "Evitar"
    ],
    "itens": [
      {
        "titulo": "Causa",
        "valores": [
          "Considerar vários fatores",
          "Causa única sem suporte"
        ]
      },
      {
        "titulo": "Fontes",
        "valores": [
          "Várias e avaliadas",
          "Só números policiais"
        ]
      },
      {
        "titulo": "Grupos",
        "valores": [
          "Contextualizar",
          "Característica fixa do grupo"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a análise criminológica exige contexto e evidências, evitando causa única e determinismo.",
  "alternativas": {
    "A": "Correta. Analisar contexto, relações de poder, experiências e evidências.",
    "B": "Errada. Não se presume característica fixa do grupo.",
    "C": "Errada. Números policiais não retratam todo o fenômeno.",
    "D": "Errada. Correlação temporal não é prova causal definitiva.",
    "E": "Errada. Ignorar as pessoas afetadas não evita viés."
  },
  "exemplo": "Combinar boletins de ocorrência, dados de saúde e entrevistas para entender a violência em um bairro.",
  "dicaProva": "Palavras como «apenas», «único» e «definitivo» indicam armadilha."
},

"autoral:11:8.11#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma instituição revê seus canais de aten",
  "gabarito": "A",
  "ideiaCentral": "Rever canais de atendimento reduz barreiras de reconhecimento sem presumir que todo relato está comprovado.",
  "aprofundada": "Quando uma instituição identifica obstáculos que certos grupos enfrentam para registrar agressões, rever os canais melhora o acesso e a qualidade dos dados. A resposta deve combinar acolhimento, registro adequado, proteção e apuração, distinguindo relato, confirmação e conclusão.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Do relato à conclusão",
    "itens": [
      "Barreiras identificadas",
      "Canais de atendimento revistos",
      "Registro adequado e proteção",
      "Apuração: relato, confirmação, conclusão"
    ]
  },
  "porQueGabarito": "Porque a medida busca reduzir barreiras e melhorar dados, mantendo a verificação das ocorrências.",
  "alternativas": {
    "A": "Correta. Reduz barreiras de reconhecimento e melhora dados, sem presumir comprovação.",
    "B": "Errada. Estatística de atendimento não substitui a investigação.",
    "C": "Errada. A medida não impede a verificação das denúncias.",
    "D": "Errada. Não se trata de estimar autoria sem evidência.",
    "E": "Errada. Não elimina a proteção de dados pessoais."
  },
  "exemplo": "Uma delegacia cria canal de atendimento acessível para um grupo que não registrava ocorrências.",
  "dicaProva": "Acolher e registrar não é o mesmo que provar: a apuração continua."
},

"autoral:11:8.12#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pesquisa examina como discursos de o",
  "gabarito": "A",
  "ideiaCentral": "O método genealógico reconstrói historicamente como discursos e instituições punitivas se formaram e se legitimaram.",
  "aprofundada": "Uma abordagem genealógica vai além da cronologia. Investiga como discursos, práticas e instituições punitivas se formaram e foram legitimados, bem como continuidades e rupturas no exercício do controle.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Genealogia da punição",
    "itens": [
      "Discursos sobre ordem e punição",
      "Instituições e práticas",
      "Condições e relações de poder",
      "Legitimação e mudanças ao longo do tempo"
    ]
  },
  "porQueGabarito": "Porque a genealogia reconstrói as condições e relações de poder que constituíram o imaginário punitivo.",
  "alternativas": {
    "A": "Correta. Reconstrói historicamente as condições e relações de poder.",
    "B": "Errada. Não se limita a ordenar datas de leis.",
    "C": "Errada. Não prova culpa individual pela origem social.",
    "D": "Errada. Não define pena sem consultar a legislação.",
    "E": "Errada. Não trata toda prática atual como idêntica às do passado."
  },
  "exemplo": "Estudar como a prisão se tornou a pena principal e como essa escolha foi justificada em cada época.",
  "dicaProva": "Genealogia = história crítica de discursos, instituições e poder."
},

"autoral:11:8.12#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao analisar a tensão entre regulação e e",
  "gabarito": "A",
  "ideiaCentral": "A tensão entre regulação e emancipação exige examinar efeitos desiguais das práticas de ordem e proteção.",
  "aprofundada": "Ao analisar essa tensão no pensamento punitivo moderno, o pesquisador deve demonstrar vínculos históricos e efeitos observados, examinando como práticas justificadas como ordem ou proteção também podem organizar controle social e afetar grupos de modo desigual. Conclusões absolutas ou causais sem suporte devem ser evitadas.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Regulação e emancipação",
    "colunas": [
      "Pode",
      "Não deve"
    ],
    "itens": [
      {
        "titulo": "Leitura",
        "valores": [
          "Examinar efeitos desiguais",
          "Presumir que toda regulação emancipa"
        ]
      },
      {
        "titulo": "Proteção",
        "valores": [
          "Avaliar caso a caso",
          "Tratar toda proteção como punitiva"
        ]
      },
      {
        "titulo": "Causa",
        "valores": [
          "Exigir evidências",
          "Causa única para tudo"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a análise deve evitar conclusões absolutas e examinar efeitos e contextos históricos.",
  "alternativas": {
    "A": "Correta. Examinar como a ordem e a proteção também organizam controle e afetam grupos desigualmente.",
    "B": "Errada. Nem toda regulação é emancipatória.",
    "C": "Errada. Nem toda política de proteção é necessariamente punitiva.",
    "D": "Errada. O contexto histórico e os sujeitos afetados não podem ser ignorados.",
    "E": "Errada. Não há causa única para toda transformação institucional."
  },
  "exemplo": "Uma política «de proteção» pode, na prática, aumentar a vigilância sobre grupos específicos.",
  "dicaProva": "Em tópicos críticos, desconfie de respostas absolutas (toda, nenhuma, única)."
},

"autoral:11:8.12#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Qual questão é própria de uma investigaç",
  "gabarito": "A",
  "ideiaCentral": "A pergunta genealógica é como ideias sobre perigo, ordem e punição foram construídas e institucionalizadas.",
  "aprofundada": "A genealogia do imaginário punitivo pergunta como categorias, discursos e práticas punitivas foram constituídos e legitimados historicamente. Ela não substitui a prova ou o julgamento individual nem autoriza punição baseada em origem social.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Pergunta genealógica",
    "itens": [
      "Como surgiu a ideia de perigo?",
      "Como se institucionalizou a punição?",
      "Que discursos a legitimaram?",
      "Como mudou ao longo do tempo?"
    ]
  },
  "porQueGabarito": "Porque a pergunta sobre a construção histórica das ideias punitivas é a própria da genealogia.",
  "alternativas": {
    "A": "Correta. Como ideias sobre perigo, ordem e punição foram construídas e institucionalizadas.",
    "B": "Errada. Condenação por classe social não é pergunta de pesquisa legítima.",
    "C": "Errada. Dispensar prova individual não é objetivo da genealogia.",
    "D": "Errada. Aplicar a mesma sanção a todos os períodos ignora a mudança histórica.",
    "E": "Errada. Opinião moral não substitui análise institucional."
  },
  "exemplo": "Como o «delinquente perigoso» virou categoria de política pública?",
  "dicaProva": "Genealogia pergunta «como se construiu?», não «quem deve ser punido?»."
},

"autoral:11:8.13#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Para estudar um dano possivelmente invis",
  "gabarito": "A",
  "ideiaCentral": "A triangulação de fontes compara registros diferentes e explicita limites de cada um.",
  "aprofundada": "Comparar registros policiais, dados de saúde e entrevistas comunitárias, explicitando as limitações de cada fonte, é triangulação. Permite identificar lacunas e comparar perspectivas sem presumir que uma base isolada seja completa, e sem tornar cada relato prova conclusiva.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Triangulação",
    "itens": [
      "Fonte 1: registros policiais",
      "Fonte 2: dados de saúde",
      "Fonte 3: entrevistas comunitárias",
      "Comparar, apontar lacunas e limites de cada uma"
    ]
  },
  "porQueGabarito": "Porque a comparação de fontes diferentes, explicitando limites, é a triangulação.",
  "alternativas": {
    "A": "Correta. Triangulação de fontes, útil para examinar lacunas.",
    "B": "Errada. As fontes não medem exatamente o mesmo fenômeno.",
    "C": "Errada. Não substitui a análise por opinião.",
    "D": "Errada. Não serve para atribuir autoria sem investigação.",
    "E": "Errada. Não garante que não haverá subnotificação."
  },
  "exemplo": "Cruzar BO, atendimentos hospitalares e entrevistas para estimar a violência doméstica.",
  "dicaProva": "Várias fontes, limites explícitos: triangulação."
},

"autoral:11:8.13#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma estatística oficial registra poucos ",
  "gabarito": "A",
  "ideiaCentral": "Diferença entre estatística oficial e relatos exige investigar barreiras de registro e metodologia.",
  "aprofundada": "Fontes diferentes podem captar populações, definições e períodos distintos. A comparação pode revelar invisibilidade ou subnotificação, mas exige examinar metodologia, cobertura e confiabilidade antes de concluir sobre a dimensão do fenômeno.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Duas leituras",
    "colunas": [
      "Prudente",
      "Precipitada"
    ],
    "itens": [
      {
        "titulo": "Estatística baixa",
        "valores": [
          "Pode indicar subnotificação",
          "Prova que o dano inexiste"
        ]
      },
      {
        "titulo": "Relatos",
        "valores": [
          "Verificar",
          "Tratar como comprovados"
        ]
      },
      {
        "titulo": "Conclusão",
        "valores": [
          "Após examinar método",
          "Imediata"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque é preciso examinar barreiras de registro e diferenças metodológicas antes de concluir.",
  "alternativas": {
    "A": "Correta. Investigar barreiras e diferenças metodológicas antes de concluir.",
    "B": "Errada. Não se declara falsa a estatística automaticamente.",
    "C": "Errada. Relato sem verificação não é comprovado.",
    "D": "Errada. Baixa notificação policial não prova inexistência.",
    "E": "Errada. Não se atribui o fenômeno a característica essencial do grupo."
  },
  "exemplo": "Os hospitais registram muito mais agressões do que a polícia: vale investigar por que.",
  "dicaProva": "Quando duas fontes divergem, investigue a metodologia antes de concluir."
},

"autoral:11:8.13#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma política busca dar visibilidade a ex",
  "gabarito": "A",
  "ideiaCentral": "Dar visibilidade a grupos exige escuta, proteção dos participantes e cuidado com generalizações.",
  "aprofundada": "Reconhecimento exige escuta e visibilidade com proteção e rigor metodológico. Os resultados devem distinguir experiências individuais de padrões coletivos e não reforçar estigmas nem inferir culpa sem prova.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Política responsável de visibilidade",
    "itens": [
      {
        "rotulo": "Escuta",
        "texto": "Ampliar canais de escuta e coleta"
      },
      {
        "rotulo": "Proteção",
        "texto": "Resguardar os participantes"
      },
      {
        "rotulo": "Rigor",
        "texto": "Distinguir caso individual de padrão coletivo"
      },
      {
        "rotulo": "Cuidado",
        "texto": "Evitar estereótipos e inferência de culpa"
      }
    ]
  },
  "porQueGabarito": "Porque a política deve ampliar escuta e coleta, proteger participantes e evitar generalizações.",
  "alternativas": {
    "A": "Correta. Ampliar canais, proteger participantes e evitar generalizações.",
    "B": "Errada. Estereótipos não substituem dados.",
    "C": "Errada. A experiência de uma pessoa não representa todo o grupo.",
    "D": "Errada. Publicar identificadores pessoais expõe os participantes.",
    "E": "Errada. Relatos não são prova automática de culpa de terceiros."
  },
  "exemplo": "Pesquisa com entrevistas anônimas sobre experiências de um grupo pouco representado nos registros.",
  "dicaProva": "Visibilidade com proteção: sem expor pessoas e sem generalizar."
},

"autoral:11:8.14#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma gestão divulga o aumento do número d",
  "gabarito": "A",
  "ideiaCentral": "Número de operações mede atividade, não resultado.",
  "aprofundada": "Divulgar mais operações e afirmar redução da violência sem comparar taxas, períodos ou mudanças na notificação não avalia a política. É preciso definir indicadores de resultado, considerar contexto e verificar efeitos sobre direitos.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Atividade e resultado",
    "colunas": [
      "Atividade",
      "Resultado"
    ],
    "itens": [
      {
        "titulo": "Exemplo",
        "valores": [
          "Número de operações",
          "Taxa de violência comparável"
        ]
      },
      {
        "titulo": "O que mostra",
        "valores": [
          "Quanto se fez",
          "Se houve mudança"
        ]
      },
      {
        "titulo": "Cuidado",
        "valores": [
          "Não prova impacto",
          "Considerar notificação e contexto"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque contar operações mede atividade; a avaliação exige indicadores de resultado e contexto.",
  "alternativas": {
    "A": "Correta. Definir indicadores de resultado e considerar contexto; operações medem atividade.",
    "B": "Errada. O número de operações, sozinho, não comprova redução da violência.",
    "C": "Errada. A avaliação deve considerar alterações na notificação.",
    "D": "Errada. A divulgação institucional não substitui dados comparáveis.",
    "E": "Errada. Mais atividade policial não demonstra, por si, maior segurança."
  },
  "exemplo": "Fazer 500 operações não mostra se a violência caiu: é preciso comparar taxas ao longo do tempo.",
  "dicaProva": "Atividade ≠ resultado."
},

"autoral:11:8.14#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma política de segurança pública busca ",
  "gabarito": "A",
  "ideiaCentral": "Segurança pública e direitos podem ser perseguidos juntos, com legalidade, transparência e avaliação.",
  "aprofundada": "A criminologia contemporânea examina efetividade, legitimidade e impactos da política. A segurança pública é dever do Estado e responsabilidade de todos (CF, art. 144), exercida com respeito aos direitos e garantias constitucionais.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Segurança com direitos",
    "itens": [
      "Desenho da política",
      "Legalidade e controle do uso da força",
      "Transparência",
      "Avaliação de resultados e impactos"
    ]
  },
  "porQueGabarito": "Porque segurança e direitos são compatíveis quando há legalidade, transparência e avaliação.",
  "alternativas": {
    "A": "Correta. Podem ser perseguidos conjuntamente por desenho, legalidade, transparência e avaliação.",
    "B": "Errada. Proteger direitos não impede toda atividade policial.",
    "C": "Errada. Prevenção não autoriza afastar garantias constitucionais.",
    "D": "Errada. A legitimidade não depende apenas do número de prisões.",
    "E": "Errada. Controle do uso da força não é incompatível com segurança."
  },
  "exemplo": "Câmeras corporais e relatórios públicos ajudam a controlar o uso da força e a avaliar resultados.",
  "dicaProva": "Se a alternativa opõe segurança e direitos, desconfie."
},

"autoral:11:8.14#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Antes de ampliar uma estratégia de polic",
  "gabarito": "A",
  "ideiaCentral": "Policiamento baseado em evidências liga diagnóstico, indicadores e avaliação dos efeitos.",
  "aprofundada": "Identificar o problema, definir indicadores e acompanhar efeitos em diferentes comunidades favorece decisão baseada em evidências e revisão da política conforme os resultados. As comparações devem considerar mudanças de contexto e possíveis impactos sobre direitos.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Ciclo baseado em evidências",
    "itens": [
      "Diagnóstico do problema",
      "Objetivos e indicadores",
      "Implementação",
      "Avaliação de resultados e efeitos; revisão da política"
    ]
  },
  "porQueGabarito": "Porque o método descrito permite decidir com base em evidências e rever a política conforme os resultados.",
  "alternativas": {
    "A": "Correta. Decisão baseada em evidências e revisão conforme resultados e efeitos.",
    "B": "Errada. Mais abordagens não tornam a intervenção eficaz por si.",
    "C": "Errada. Direitos não são substituídos por metas quantitativas.",
    "D": "Errada. Indicador único, sem comparação temporal, não basta.",
    "E": "Errada. Não se conclui causalidade ignorando mudanças de contexto."
  },
  "exemplo": "A polícia testa uma estratégia em um bairro, compara com antes e depois e com outras áreas, e ajusta o plano.",
  "dicaProva": "Evidência = diagnóstico + indicadores + avaliação + revisão."
},

"autoral:6:3.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma conduta socialmente reprovável não e",
  "gabarito": "A",
  "ideiaCentral": "Não há crime nem pena sem lei anterior que os defina: legalidade e anterioridade.",
  "aprofundada": "A conduta não era crime quando praticada, e a lei posterior só pode valer para fatos futuros. O art. 5º, XXXIX, da CF e o art. 1º do CP consagram legalidade e anterioridade. Costume e analogia prejudicial não podem criar crime nem agravar sanção.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Legalidade e anterioridade",
    "itens": [
      "Conduta praticada em um momento",
      "Não havia lei definindo o crime",
      "Lei posterior criminaliza",
      "Não retroage: não há crime sem lei anterior"
    ]
  },
  "porQueGabarito": "Porque a Constituição e o Código Penal exigem lei anterior que defina o crime e a pena.",
  "alternativas": {
    "A": "Correta. Não há crime nem pena sem lei anterior (CF, art. 5º, XXXIX; CP, art. 1º).",
    "B": "Errada. O costume não cria crime.",
    "C": "Errada. Lei posterior mais gravosa não retroage.",
    "D": "Errada. A analogia em prejuízo do acusado não pode criar tipo penal.",
    "E": "Errada. A legalidade vale também para a definição do crime, e não só para a execução da pena."
  },
  "exemplo": "Se em 2020 uma conduta não era crime e uma lei de 2024 a criminalizou, ela não alcança o fato de 2020.",
  "dicaProva": "Palavras como «sempre retroage» e «costume cria crime» denunciam alternativa errada em legalidade."
},

"autoral:6:3.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após condenação definitiva, lei nova red",
  "gabarito": "A",
  "ideiaCentral": "A lei penal não retroage, salvo para beneficiar o réu, mesmo após o trânsito em julgado.",
  "aprofundada": "O art. 5º, XL, da CF e o art. 2º, parágrafo único, do CP permitem a retroatividade da lei que beneficia o réu, inclusive para condenações já transitadas em julgado. Lei mais gravosa não retroage, e a regra não depende de concordância do Ministério Público.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Retroatividade penal",
    "colunas": [
      "Lei mais benéfica",
      "Lei mais gravosa"
    ],
    "itens": [
      {
        "titulo": "Fato anterior",
        "valores": [
          "Retroage",
          "Não retroage"
        ]
      },
      {
        "titulo": "Condenação definitiva",
        "valores": [
          "Alcança",
          "Não alcança"
        ]
      },
      {
        "titulo": "Base",
        "valores": [
          "CF, art. 5º, XL; CP, art. 2º, parágrafo único",
          "Legalidade e anterioridade"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a lei nova mais benéfica retroage para beneficiar o condenado, conforme CF, art. 5º, XL.",
  "alternativas": {
    "A": "Correta. Pode retroagir para beneficiar o condenado.",
    "B": "Errada. A lei benéfica alcança fatos anteriores.",
    "C": "Errada. Não depende de concordância do Ministério Público.",
    "D": "Errada. Alcança também condenação transitada em julgado, e não só a fase anterior à denúncia.",
    "E": "Errada. A lei que agrava a pena não retroage."
  },
  "exemplo": "Uma lei nova reduz a pena de um crime: o condenado definitivo pode pedir a revisão da pena.",
  "dicaProva": "Lei benéfica retroage; lei gravosa não."
},

"autoral:6:3.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um condenado falece e a acusação pretend",
  "gabarito": "A",
  "ideiaCentral": "Nenhuma pena passará da pessoa do condenado (princípio da pessoalidade ou intranscendência).",
  "aprofundada": "O art. 5º, XLV, da CF veda transmitir a pena criminal aos herdeiros. A obrigação de reparar o dano e o perdimento de bens podem alcançar os sucessores, nos termos da lei, até o limite do patrimônio transferido, sem transmitir a pena criminal.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "O que passa e o que não passa aos herdeiros",
    "colunas": [
      "Pode passar",
      "Não passa"
    ],
    "itens": [
      {
        "titulo": "Pena privativa de liberdade",
        "valores": [
          "—",
          "Não passa"
        ]
      },
      {
        "titulo": "Reparação do dano",
        "valores": [
          "Até o limite do patrimônio",
          "—"
        ]
      },
      {
        "titulo": "Perdimento de bens",
        "valores": [
          "Até o limite do patrimônio",
          "—"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a pena criminal é pessoal e não se transmite aos herdeiros, sem prejuízo da reparação civil.",
  "alternativas": {
    "A": "Correta. Nenhuma pena passará da pessoa do condenado (art. 5º, XLV).",
    "B": "Errada. A reparação do dano pode alcançar sucessores nos limites da lei.",
    "C": "Errada. Herdeiros não assumem pena privativa de liberdade.",
    "D": "Errada. A pena criminal não se converte em sanção contra a família.",
    "E": "Errada. A pessoalidade vale também após a sentença."
  },
  "exemplo": "Quando o condenado morre, ninguém cumpre sua pena de prisão, mas os herdeiros podem responder pela reparação civil até o valor da herança.",
  "dicaProva": "Pena = pessoal. Reparação civil = pode alcançar herdeiros, até o limite da herança."
},

"autoral:6:3.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um agente pratica a ação no dia anterior",
  "gabarito": "A",
  "ideiaCentral": "Tempo do crime: teoria da atividade, momento da ação ou omissão (CP, art. 4º).",
  "aprofundada": "O crime considera-se praticado no momento da ação ou omissão, ainda que outro seja o do resultado. No exemplo, a ação ocorreu antes dos 18 anos, então o agente era inimputável por idade mesmo que o resultado venha depois. A ubiquidade vale para o lugar do crime.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Tempo do crime",
    "itens": [
      "Ação ocorre aos 17 anos e 364 dias",
      "Resultado vem depois dos 18",
      "Vale o momento da ação (art. 4º)",
      "Aplica-se o regime de menor de 18 anos"
    ]
  },
  "porQueGabarito": "Porque o art. 4º do CP adota a teoria da atividade para fixar o tempo do crime.",
  "alternativas": {
    "A": "Correta. Teoria da atividade (CP, art. 4º).",
    "B": "Errada. A teoria do resultado não é a adotada para o tempo.",
    "C": "Errada. A ubiquidade é adotada para o lugar do crime.",
    "D": "Errada. O registro do boletim de ocorrência não define o tempo do crime.",
    "E": "Errada. A instauração do inquérito também não."
  },
  "exemplo": "Disparo hoje e a vítima morre no mês que vem: o crime considera-se praticado hoje.",
  "dicaProva": "Tempo = atividade (art. 4º). Lugar = ubiquidade (art. 6º)."
},

"autoral:6:3.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A ação criminosa ocorre em um Estado e o",
  "gabarito": "A",
  "ideiaCentral": "Lugar do crime: teoria da ubiquidade (CP, art. 6º).",
  "aprofundada": "O crime considera-se praticado onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado. É a teoria da ubiquidade, distinta da teoria da atividade, que vale para o tempo.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Teorias do lugar do crime",
    "colunas": [
      "Local da conduta",
      "Local do resultado"
    ],
    "itens": [
      {
        "titulo": "Atividade",
        "valores": [
          "Só ele conta",
          "Não conta"
        ]
      },
      {
        "titulo": "Resultado",
        "valores": [
          "Não conta",
          "Só ele conta"
        ]
      },
      {
        "titulo": "Ubiquidade (art. 6º)",
        "valores": [
          "Conta",
          "Conta"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 6º do CP considera o lugar da conduta e do resultado, o que é a ubiquidade.",
  "alternativas": {
    "A": "Correta. Ubiquidade: lugar da ação ou omissão e do resultado.",
    "B": "Errada. A atividade considera só o local da conduta e não é a do art. 6º.",
    "C": "Errada. A teoria do resultado considera só o local do dano.",
    "D": "Errada. O local da prisão não define o lugar do crime.",
    "E": "Errada. O domicílio da vítima não é critério do art. 6º."
  },
  "exemplo": "Disparo em um Estado e morte em outro: o crime se considera praticado em ambos.",
  "dicaProva": "Ubiquidade = ação e resultado, no todo ou em parte."
},

"autoral:6:3.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em caso de crime à distância, o candidat",
  "gabarito": "A",
  "ideiaCentral": "O CP usa teorias diferentes: atividade para o tempo (art. 4º) e ubiquidade para o lugar (art. 6º).",
  "aprofundada": "Em crime à distância, o candidato deve separar os critérios. O art. 4º adota a teoria da atividade para o tempo do crime, e o art. 6º adota a teoria da ubiquidade para o lugar. Confundi-los pode alterar a análise da lei aplicável e da competência.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Tempo e lugar",
    "colunas": [
      "Art. 4º",
      "Art. 6º"
    ],
    "itens": [
      {
        "titulo": "Assunto",
        "valores": [
          "Tempo do crime",
          "Lugar do crime"
        ]
      },
      {
        "titulo": "Teoria",
        "valores": [
          "Atividade",
          "Ubiquidade"
        ]
      },
      {
        "titulo": "Critério",
        "valores": [
          "Momento da ação ou omissão",
          "Ação, omissão ou resultado"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a combinação correta é tempo pela atividade (art. 4º) e lugar pela ubiquidade (art. 6º).",
  "alternativas": {
    "A": "Correta. Tempo: atividade (art. 4º); lugar: ubiquidade (art. 6º).",
    "B": "Errada. Inverte tempo e lugar e atribui ao tempo a teoria do resultado.",
    "C": "Errada. A atividade não é adotada para o lugar.",
    "D": "Errada. O resultado não é a teoria adotada em nenhum dos dois.",
    "E": "Errada. A ubiquidade não é a do tempo, e o resultado não é a do lugar."
  },
  "exemplo": "Memorize: «4º = atividade (tempo), 6º = ubiquidade (lugar)».",
  "dicaProva": "Troque a ordem na cabeça e erre de propósito: tempo ≠ ubiquidade."
},

"autoral:6:3.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pena começa a ser cumprida em 10 de ",
  "gabarito": "A",
  "ideiaCentral": "Prazo penal: o dia do começo inclui-se, contando-se pelo calendário comum (CP, art. 10).",
  "aprofundada": "Na contagem do prazo penal, inclui-se o dia do começo e excluem-se o do vencimento. Dias, meses e anos são contados pelo calendário comum. Não se aplica automaticamente a regra processual de excluir o dia inicial.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Prazo penal e prazo processual",
    "colunas": [
      "Penal (art. 10 CP)",
      "Processual"
    ],
    "itens": [
      {
        "titulo": "Dia do começo",
        "valores": [
          "Inclui",
          "Em regra, exclui"
        ]
      },
      {
        "titulo": "Calendário",
        "valores": [
          "Comum",
          "Conforme a regra processual"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 10 do CP manda incluir o dia do começo e contar pelo calendário comum.",
  "alternativas": {
    "A": "Correta. Inclui-se o dia do começo, pelo calendário comum.",
    "B": "Errada. O dia inicial não é excluído e não se contam só dias úteis.",
    "C": "Errada. Não se aplica a regra processual civil.",
    "D": "Errada. Mês não é sempre período fixo de trinta dias.",
    "E": "Errada. Há regra legal, e não decisão judicial caso a caso."
  },
  "exemplo": "Pena iniciada em 10 de março: o dia 10 de março já conta como o primeiro dia.",
  "dicaProva": "Prazo penal inclui o dia do começo, ao contrário do prazo processual."
},

"autoral:6:3.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "No cálculo de uma pena, a operação aritm",
  "gabarito": "A",
  "ideiaCentral": "Frações de dia são desprezadas nas penas; na multa, desprezam-se as frações da unidade monetária (CP, art. 11).",
  "aprofundada": "O art. 11 do CP manda desprezar as frações de dia nas penas privativas de liberdade e restritivas de direitos e as frações da unidade monetária na pena de multa. Não há arredondamento discricionário para agravar a sanção.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Art. 11 do CP",
    "colunas": [
      "Penas de prisão e restritivas",
      "Pena de multa"
    ],
    "itens": [
      {
        "titulo": "O que se despreza",
        "valores": [
          "Frações de dia",
          "Frações da unidade monetária"
        ]
      },
      {
        "titulo": "Arredondar para cima?",
        "valores": [
          "Não",
          "Não"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 11 do CP determina o desprezo dessas frações.",
  "alternativas": {
    "A": "Correta. Despreza-se fração de dia nas privativas e restritivas e fração monetária na multa.",
    "B": "Errada. As frações não são arredondadas para cima.",
    "C": "Errada. Fração de dia não vira multa.",
    "D": "Errada. O art. 11 trata das privativas e restritivas e também da multa, no que diz respeito à unidade monetária.",
    "E": "Errada. O juiz não escolhe livremente arredondar."
  },
  "exemplo": "Uma pena calculada em 10 meses e 15,7 dias: despreza-se a fração de dia.",
  "dicaProva": "Art. 11: fração desprezada, jamais arredondada para agravar."
},

"autoral:6:3.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao contar prazo penal em meses, a secret",
  "gabarito": "A",
  "ideiaCentral": "Meses se contam pelo calendário comum, sem converter tudo em trinta dias.",
  "aprofundada": "O art. 10 do CP manda contar dias, meses e anos pelo calendário comum. Assim, um prazo em meses não é convertido em períodos uniformes de trinta dias. Também não se excluem fins de semana e feriados, nem se adota calendário fiscal.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Como contar um mês",
    "colunas": [
      "Calendário comum",
      "Conversão em trinta dias"
    ],
    "itens": [
      {
        "titulo": "Fevereiro",
        "valores": [
          "Mês com 28 ou 29 dias",
          "Trataria como 30"
        ]
      },
      {
        "titulo": "Resultado",
        "valores": [
          "Conforme o calendário",
          "Distorce o prazo"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a regra exige o calendário comum, sem conversão automática de cada mês em trinta dias.",
  "alternativas": {
    "A": "Correta. Contagem pelo calendário comum.",
    "B": "Errada. Não há conversão obrigatória em trinta dias.",
    "C": "Errada. Não se contam só dias úteis.",
    "D": "Errada. Fins de semana e feriados não são excluídos.",
    "E": "Errada. O calendário fiscal não é adotado."
  },
  "exemplo": "Dois meses a partir de 15 de janeiro vão até 14 de março, e não 60 dias fixos.",
  "dicaProva": "Calendário comum = meses reais, não bloco de 30 dias."
},

"autoral:6:3.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma análise penal verifica se a conduta ",
  "gabarito": "A",
  "ideiaCentral": "Na concepção analítica tripartida, crime é fato típico, ilícito e culpável.",
  "aprofundada": "A análise que verifica se a conduta é típica, ilícita e culpável corresponde à concepção analítica tripartida. A verificação do fato típico inclui conduta, resultado quando exigido, nexo causal e tipicidade; depois se analisam as justificantes e a culpabilidade.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Crime em três camadas",
    "itens": [
      "Fato típico: conduta, resultado, nexo, tipicidade",
      "Ilicitude: ausência de justificantes",
      "Culpabilidade: reprovabilidade do agente",
      "Crime, na concepção analítica tripartida"
    ]
  },
  "porQueGabarito": "Porque examinar fato típico, ilicitude e culpabilidade é a concepção analítica tripartida.",
  "alternativas": {
    "A": "Correta. Analítica tripartida de crime.",
    "B": "Errada. A visão naturalística só considera o resultado material.",
    "C": "Errada. Não é a denúncia, instrução e sentença que formam o crime.",
    "D": "Errada. Infração funcional administrativa não é o conceito de crime.",
    "E": "Errada. Conduta e culpabilidade não são dispensadas."
  },
  "exemplo": "Para saber se há crime, primeiro vê-se se o fato é típico, depois se é ilícito e por fim se é culpável.",
  "dicaProva": "Três palavras: típico, ilícito, culpável."
},

"autoral:6:3.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em delito material, o resultado ocorreu,",
  "gabarito": "A",
  "ideiaCentral": "A atribuição do resultado exige nexo causal entre a ação ou omissão e o resultado (CP, art. 13).",
  "aprofundada": "O art. 13, caput, considera causa a ação ou omissão sem a qual o resultado não teria ocorrido. Se a perícia mostra que a conduta não contribuiu, não há nexo causal. Proximidade no tempo ou presença no local não substituem o nexo, e não existe responsabilidade penal objetiva.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Nexo causal",
    "itens": [
      "Ação ou omissão",
      "Contribuição causal para o resultado",
      "Resultado atribuído ao agente",
      "Sem nexo, sem atribuição do resultado"
    ]
  },
  "porQueGabarito": "Porque o art. 13 exige que a conduta tenha contribuído para o resultado.",
  "alternativas": {
    "A": "Correta. Exige nexo causal entre ação ou omissão e resultado.",
    "B": "Errada. A proximidade de tempo não basta.",
    "C": "Errada. Estar no local não basta.",
    "D": "Errada. Não há responsabilidade objetiva no direito penal.",
    "E": "Errada. A confissão não dispensa o nexo causal."
  },
  "exemplo": "Se a morte teria ocorrido do mesmo jeito sem o ato do acusado, não há nexo causal.",
  "dicaProva": "«Sem o qual o resultado não teria ocorrido»: esse é o teste do art. 13."
},

"autoral:6:3.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "O agente produz resultado por negligênci",
  "gabarito": "A",
  "ideiaCentral": "Crime culposo só existe quando a lei o prevê expressamente (CP, art. 18, parágrafo único).",
  "aprofundada": "O art. 18, parágrafo único, estabelece que, salvo os casos expressos em lei, ninguém pode ser punido por fato previsto como crime senão quando o pratica dolosamente. Se o tipo não prevê a modalidade culposa, a negligência não é punida, e a analogia não pode criar forma penal prejudicial.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Dolo e culpa",
    "colunas": [
      "Dolo",
      "Culpa"
    ],
    "itens": [
      {
        "titulo": "Regra",
        "valores": [
          "Punível quando previsto como crime",
          "Só quando a lei prevê expressamente"
        ]
      },
      {
        "titulo": "Se o tipo não prevê culpa",
        "valores": [
          "Aplica-se o dolo",
          "Não há crime"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o crime culposo é excepcional e depende de previsão expressa em lei.",
  "alternativas": {
    "A": "Correta. Não se pune a culpa se a lei não a prevê expressamente.",
    "B": "Errada. Culpa não se presume só pelo resultado lesivo.",
    "C": "Errada. Negligência não vira dolo eventual automaticamente.",
    "D": "Errada. O juiz não cria forma culposa por analogia.",
    "E": "Errada. A gravidade do dano não supre a falta de previsão."
  },
  "exemplo": "Dano culposo ao patrimônio alheio é, em regra, atípico no direito penal comum, porque a lei só pune o dano doloso.",
  "dicaProva": "Culpa é exceção: precisa estar escrita no tipo."
},

"autoral:6:3.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Duas pessoas, de forma consciente e com ",
  "gabarito": "A",
  "ideiaCentral": "Quem concorre para o crime responde na medida de sua culpabilidade (CP, art. 29).",
  "aprofundada": "No concurso de pessoas, quem concorre para o crime incide nas penas a ele cominadas, na medida de sua culpabilidade. A contribuição pode ser material ou moral, mas exige vínculo subjetivo e relevância: a presença passiva não basta, e as penas não são necessariamente idênticas.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Quem responde",
    "colunas": [
      "Responde",
      "Não responde só por isso"
    ],
    "itens": [
      {
        "titulo": "Contribuição consciente",
        "valores": [
          "Sim, na medida da culpabilidade",
          "—"
        ]
      },
      {
        "titulo": "Presença no local",
        "valores": [
          "—",
          "Não basta"
        ]
      },
      {
        "titulo": "Penas",
        "valores": [
          "Individualizadas",
          "Não precisam ser idênticas"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 29 pune quem concorre para o crime na medida de sua culpabilidade.",
  "alternativas": {
    "A": "Correta. Responde na medida de sua culpabilidade, ainda que a contribuição seja participação.",
    "B": "Errada. Não só quem executa o verbo do tipo responde.",
    "C": "Errada. As penas não são necessariamente idênticas.",
    "D": "Errada. Presença sem vínculo subjetivo não basta.",
    "E": "Errada. Contribuição posterior ao crime não é, sempre, coautoria."
  },
  "exemplo": "Um motorista que, ciente do plano, leva os assaltantes ao local contribui para o roubo.",
  "dicaProva": "Concurso exige vínculo subjetivo e contribuição relevante."
},

"autoral:6:3.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "O juiz reconhece que um partícipe contri",
  "gabarito": "A",
  "ideiaCentral": "Participação de menor importância pode reduzir a pena de um sexto a um terço (CP, art. 29, § 1º).",
  "aprofundada": "O art. 29, § 1º, prevê que, se a participação for de menor importância, a pena pode ser diminuída de um sexto a um terço. A aplicação depende da relevância concreta da contribuição e não significa isenção automática de pena.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Participação de menor importância",
    "itens": [
      {
        "rotulo": "Fundamento",
        "texto": "CP, art. 29, § 1º"
      },
      {
        "rotulo": "Efeito",
        "texto": "Pena pode ser diminuída de 1/6 a 1/3"
      },
      {
        "rotulo": "Condição",
        "texto": "Contribuição realmente secundária"
      },
      {
        "rotulo": "Não é",
        "texto": "Absolvição automática"
      }
    ]
  },
  "porQueGabarito": "Porque o art. 29, § 1º, prevê diminuição de um sexto a um terço.",
  "alternativas": {
    "A": "Correta. Diminuição de um sexto a um terço.",
    "B": "Errada. Não há redução exata pela metade.",
    "C": "Errada. O partícipe não fica isento automaticamente.",
    "D": "Errada. A pena não é aumentada nessa hipótese.",
    "E": "Errada. A redução vale para quem teve participação de menor importância, e não só para o autor."
  },
  "exemplo": "Quem apenas emprestou uma ferramenta de uso comum pode ter participação de menor importância.",
  "dicaProva": "Fração do art. 29, § 1º: 1/6 a 1/3."
},

"autoral:6:3.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Duas pessoas combinam um crime, mas nenh",
  "gabarito": "A",
  "ideiaCentral": "Ajuste, determinação, instigação e auxílio não são puníveis se o crime nem chega a ser tentado (CP, art. 31).",
  "aprofundada": "O art. 31 do CP estabelece que essas condutas não são puníveis se o crime não chega, pelo menos, a ser tentado, salvo disposição expressa em contrário. O mero acordo não é início de execução, embora a lei possa criar tipos autônomos específicos.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Art. 31 do CP",
    "itens": [
      "Combinam o crime",
      "Ninguém inicia a execução",
      "Não há tentativa",
      "Ajuste, em regra, não punível (salvo tipo autônomo)"
    ]
  },
  "porQueGabarito": "Porque o ajuste não vira crime punível se a execução nem começa, salvo disposição expressa em contrário.",
  "alternativas": {
    "A": "Correta. Não são puníveis se o crime não chega pelo menos a ser tentado.",
    "B": "Errada. O mero acordo não configura tentativa.",
    "C": "Errada. Quem propôs o plano não responde por crime consumado.",
    "D": "Errada. O ajuste não é punido automaticamente como associação criminosa.",
    "E": "Errada. A desistência de um não torna os demais culpados automaticamente."
  },
  "exemplo": "Dois amigos combinam um roubo e desistem antes de qualquer ato de execução.",
  "dicaProva": "Cogitação e ajuste, sem início de execução, em regra não são puníveis."
},

"autoral:6:3.5.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante um roubo, dois agentes combinam ",
  "gabarito": "A",
  "ideiaCentral": "Divisão de tarefas consciente pode gerar coautoria, mas exige vínculo subjetivo e contribuição individual.",
  "aprofundada": "Quem vigia a via de fuga, de forma consciente, contribui para o roubo. O art. 29, caput, alcança quem concorre para o crime na medida de sua culpabilidade. A responsabilização não é automática: devem ser demonstrados o vínculo subjetivo e a contribuição individual de cada um.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Coautoria no roubo",
    "itens": [
      {
        "rotulo": "Quem aborda a vítima",
        "texto": "Executa o núcleo do tipo"
      },
      {
        "rotulo": "Quem vigia a fuga",
        "texto": "Contribui conscientemente"
      },
      {
        "rotulo": "Vínculo",
        "texto": "Subjetivo, previamente combinado"
      },
      {
        "rotulo": "Pena",
        "texto": "Individualizada pela culpabilidade"
      }
    ]
  },
  "porQueGabarito": "Porque ambos podem responder, desde que haja contribuição e vínculo subjetivo, com pena individualizada.",
  "alternativas": {
    "A": "Correta. A responsabilidade pode alcançar ambos, com pena individualizada segundo a culpabilidade.",
    "B": "Errada. Não só quem subtrai pessoalmente pode ser autor ou coautor.",
    "C": "Errada. Quem desconhecia o plano não responde automaticamente.",
    "D": "Errada. A divisão de tarefas não impõe penas idênticas.",
    "E": "Errada. Ser o primeiro a chegar não define a autoria."
  },
  "exemplo": "Um assaltante pega o celular e outro vigia: ambos podem responder pelo roubo.",
  "dicaProva": "Concurso = vínculo subjetivo + contribuição relevante, nunca automatismo."
},

"autoral:6:3.5.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em uma ação conjunta, um dos participant",
  "gabarito": "A",
  "ideiaCentral": "Cooperação dolosamente distinta: quem quis crime menos grave responde por ele (CP, art. 29, § 2º).",
  "aprofundada": "Se um dos participantes pratica, por decisão própria, delito mais grave que não estava abrangido pelo dolo dos demais, quem quis participar de crime menos grave responde por este. Se o resultado mais grave era previsível, a pena pode ser aumentada até a metade. Não há responsabilidade objetiva.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Cooperação dolosamente distinta",
    "colunas": [
      "Quem quis o crime menos grave",
      "Quem praticou o mais grave"
    ],
    "itens": [
      {
        "titulo": "Responde por",
        "valores": [
          "O crime menos grave",
          "O crime mais grave"
        ]
      },
      {
        "titulo": "Aumento",
        "valores": [
          "Até 1/2, se o resultado era previsível",
          "—"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 29, § 2º, limita a responsabilidade ao que o agente quis, com aumento se o resultado mais grave era previsível.",
  "alternativas": {
    "A": "Correta. Responde pelo crime menos grave; se o mais grave era previsível, a pena aumenta até metade.",
    "B": "Errada. Não há responsabilidade por todo resultado imprevisível e alheio ao plano.",
    "C": "Errada. Não ficam sempre isentos se o resultado era previsível.",
    "D": "Errada. Quem executou o mais grave responde por ele.",
    "E": "Errada. A pena do crime menos grave não é obrigatoriamente reduzida."
  },
  "exemplo": "Combinam um furto, mas um dos agentes usa violência e comete roubo: os demais respondem pelo furto, com aumento se o roubo era previsível.",
  "dicaProva": "Art. 29, § 2º: responde pelo que quis; aumento até metade se previsível."
},

"autoral:6:3.5.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Dois agentes concorrem para um delito. A",
  "gabarito": "A",
  "ideiaCentral": "Circunstâncias pessoais não se comunicam, salvo as elementares do crime (CP, art. 30).",
  "aprofundada": "O art. 30 determina que circunstâncias e condições de caráter pessoal não se comunicam entre os concorrentes, salvo quando elementares do crime. A atuação conjunta, por si só, não transfere a qualidade pessoal de um agente aos demais.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Comunicação de circunstâncias",
    "colunas": [
      "Comunica",
      "Não comunica"
    ],
    "itens": [
      {
        "titulo": "Elementar do crime",
        "valores": [
          "Sim (art. 30)",
          "—"
        ]
      },
      {
        "titulo": "Circunstância pessoal que só agrava",
        "valores": [
          "—",
          "Não"
        ]
      },
      {
        "titulo": "Atuar em conjunto",
        "valores": [
          "—",
          "Não basta"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a qualidade pessoal não é elementar do crime e, por isso, não se comunica aos demais.",
  "alternativas": {
    "A": "Correta. Não se comunica, salvo quando for elementar do crime.",
    "B": "Errada. Nem toda circunstância pessoal se comunica.",
    "C": "Errada. A atuação conjunta não faz comunicar.",
    "D": "Errada. As elementares do tipo se comunicam.",
    "E": "Errada. A comunicação não depende de quem executou o verbo."
  },
  "exemplo": "A reincidência de um agente não se estende ao comparsa primário.",
  "dicaProva": "Art. 30: circunstância pessoal não se comunica; elementar se comunica."
},

"autoral:6:3.5.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Sem executar o núcleo do tipo, uma pesso",
  "gabarito": "A",
  "ideiaCentral": "Participação moral é induzir ou instigar alguém, e se pune pelo art. 29 se houver causalidade e vínculo subjetivo.",
  "aprofundada": "Quem convence conscientemente outra pessoa a praticar o crime, sem executar o núcleo do tipo, pode ser partícipe por induzimento ou instigação, desde que a execução se inicie e haja contribuição causal e vínculo subjetivo. A participação pode ser material ou moral.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Participação moral e material",
    "colunas": [
      "Moral",
      "Material"
    ],
    "itens": [
      {
        "titulo": "Forma",
        "valores": [
          "Induzir ou instigar",
          "Prestar auxílio concreto"
        ]
      },
      {
        "titulo": "Executa o núcleo do tipo?",
        "valores": [
          "Não",
          "Não"
        ]
      },
      {
        "titulo": "Base",
        "valores": [
          "CP, art. 29",
          "CP, art. 29"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque induzir ou instigar quem então pratica o crime é participação punível pelo art. 29.",
  "alternativas": {
    "A": "Correta. Participação por induzimento ou instigação.",
    "B": "Errada. Após o crime ser tentado, o ajuste não fica impune em qualquer hipótese.",
    "C": "Errada. Participação moral não equivale a execução material.",
    "D": "Errada. O favorecimento posterior ocorre depois do crime; aqui a atuação foi antes.",
    "E": "Errada. Quem não pratica o verbo principal pode concorrer como partícipe."
  },
  "exemplo": "O mandante que convence o executor a cometer um crime é partícipe por induzimento.",
  "dicaProva": "Induzir, instigar ou auxiliar, com execução iniciada: participação."
},

"autoral:6:3.5.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "No julgamento, fica demonstrado que a co",
  "gabarito": "A",
  "ideiaCentral": "Participação de menor importância: diminuição de um sexto a um terço (CP, art. 29, § 1º).",
  "aprofundada": "Se a contribuição de um partícipe é secundária, mas consciente e relevante, o juiz pode reconhecer a participação de menor importância e diminuir a pena de um sexto a um terço. Não é absolvição automática e depende do caso concreto.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Participação de menor importância",
    "itens": [
      {
        "rotulo": "Quem",
        "texto": "Partícipe com contribuição secundária"
      },
      {
        "rotulo": "Efeito",
        "texto": "Diminuição de 1/6 a 1/3"
      },
      {
        "rotulo": "Condição",
        "texto": "Avaliação concreta da contribuição"
      },
      {
        "rotulo": "Não é",
        "texto": "Absolvição ou aumento"
      }
    ]
  },
  "porQueGabarito": "Porque o art. 29, § 1º, autoriza reduzir a pena de um sexto a um terço.",
  "alternativas": {
    "A": "Correta. Diminuir a pena de um sexto a um terço.",
    "B": "Errada. Não há absolvição obrigatória por falta de execução direta.",
    "C": "Errada. Não há aumento por ser contribuição secundária.",
    "D": "Errada. Não é redução fixa pela metade.",
    "E": "Errada. A redução vale para o partícipe de menor importância."
  },
  "exemplo": "Quem apenas avisou o horário em que o local estaria vazio pode ter participação de menor importância.",
  "dicaProva": "Fração: 1/6 a 1/3."
},

"autoral:6:3.5.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Duas pessoas combinam a prática de um cr",
  "gabarito": "A",
  "ideiaCentral": "O ajuste sem início de execução, em regra, não é punível (CP, art. 31).",
  "aprofundada": "O art. 31 do CP estabelece a impunibilidade do ajuste, da determinação, da instigação e do auxílio quando o crime não chega ao menos a ser tentado, ressalvada disposição expressa em contrário. O início de execução e a existência de tipo autônomo devem ser analisados separadamente.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Aplicação do art. 31",
    "itens": [
      "Combinam o crime",
      "Nenhum ato de execução",
      "Não há tipo autônomo aplicável",
      "Em regra, não punível"
    ]
  },
  "porQueGabarito": "Porque o crime não chegou nem a ser tentado, e a regra do art. 31 afasta a punição do ajuste.",
  "alternativas": {
    "A": "Correta. Não são puníveis se o crime não chega pelo menos a ser tentado.",
    "B": "Errada. O plano detalhado, por si, não configura tentativa.",
    "C": "Errada. A proposta do crime não gera responsabilidade pelo delito consumado.",
    "D": "Errada. O art. 31 não pune o ajuste como associação criminosa.",
    "E": "Errada. A desistência não transforma o acordo em crime impossível."
  },
  "exemplo": "Dois colegas planejam um furto e abandonam a ideia sem iniciar nada: não há crime punível.",
  "dicaProva": "Art. 31: sem tentativa, sem punição do ajuste, salvo tipo autônomo."
},

"autoral:6:3.6#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Recebidos elementos sobre crime de ação ",
  "gabarito": "A",
  "ideiaCentral": "O titular da ação penal pública é o Ministério Público, que a promove por denúncia.",
  "aprofundada": "A ação penal pública é promovida pelo Ministério Público mediante denúncia (CF, art. 129, I; CPP, art. 24). A polícia investiga e reúne elementos, mas não é titular da ação. A vítima só atua nas hipóteses legais de ação privada ou subsidiária.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Quem faz o quê",
    "colunas": [
      "Polícia",
      "Ministério Público",
      "Juiz"
    ],
    "itens": [
      {
        "titulo": "Papel",
        "valores": [
          "Investiga",
          "Promove a ação pública",
          "Julga"
        ]
      },
      {
        "titulo": "Peça",
        "valores": [
          "Inquérito",
          "Denúncia",
          "Sentença"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a titularidade da ação penal pública é do Ministério Público (CF, art. 129, I; CPP, art. 24).",
  "alternativas": {
    "A": "Correta. Ministério Público.",
    "B": "Errada. A autoridade policial investiga, mas não é titular da ação.",
    "C": "Errada. O juiz não oferece a denúncia.",
    "D": "Errada. A vítima não apresenta denúncia em nome próprio.",
    "E": "Errada. O perito não é titular da ação."
  },
  "exemplo": "O delegado conclui o inquérito e o encaminha ao promotor, que decide se denuncia.",
  "dicaProva": "Titular da ação pública = MP; peça inicial = denúncia."
},

"autoral:6:3.6#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em crime de ação penal pública, o Minist",
  "gabarito": "A",
  "ideiaCentral": "Ação privada subsidiária da pública: possível quando o MP não age no prazo legal.",
  "aprofundada": "A ação privada subsidiária é admitida quando a ação pública não é intentada no prazo legal (CF, art. 5º, LIX; CPP, art. 29). O Ministério Público conserva as faculdades legais de aditar a queixa, repudiá-la e oferecer denúncia substitutiva, além de retomar a ação em caso de negligência do querelante.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Subsidiária",
    "itens": [
      "Crime de ação pública",
      "MP não age no prazo legal",
      "Ofendido ajuíza queixa subsidiária",
      "MP pode aditar, repudiar, denunciar ou retomar"
    ]
  },
  "porQueGabarito": "Porque a inércia do MP no prazo legal autoriza a ação privada subsidiária (CF, art. 5º, LIX; CPP, art. 29).",
  "alternativas": {
    "A": "Correta. Cabe ação privada subsidiária da pública.",
    "B": "Errada. A vítima não substitui o MP definitivamente e sem fiscalização.",
    "C": "Errada. O juiz não oferece denúncia de ofício.",
    "D": "Errada. A ação pública não se converte automaticamente em exclusivamente privada.",
    "E": "Errada. A autoridade policial não apresenta queixa-crime."
  },
  "exemplo": "O promotor deixa o prazo passar sem denunciar nem pedir arquivamento: a vítima pode ajuizar queixa subsidiária.",
  "dicaProva": "Subsidiária só surge da inércia do MP, que continua com suas faculdades."
},

"autoral:6:3.6#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em hipótese legal de ação penal privada ",
  "gabarito": "A",
  "ideiaCentral": "Na ação privada personalíssima, só o próprio ofendido pode exercer o direito de queixa.",
  "aprofundada": "A ação privada personalíssima somente pode ser exercida pelo próprio ofendido, e não se aplica a sucessão do art. 31 do CPP, prevista para a ação privada comum. A consequência da morte do ofendido deve observar o tipo penal e sua disciplina específica, sem conversão automática em ação pública.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Ação privada comum e personalíssima",
    "colunas": [
      "Comum",
      "Personalíssima"
    ],
    "itens": [
      {
        "titulo": "Quem exerce",
        "valores": [
          "Ofendido ou sucessores (art. 31 CPP)",
          "Só o ofendido"
        ]
      },
      {
        "titulo": "Morte do ofendido",
        "valores": [
          "Sucessão prevista",
          "Sucessão não se aplica automaticamente"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o exercício é reservado ao próprio ofendido e a sucessão da ação comum não se aplica automaticamente.",
  "alternativas": {
    "A": "Correta. Não se aplica automaticamente à personalíssima.",
    "B": "Errada. Nem qualquer familiar pode oferecer queixa no prazo de seis meses.",
    "C": "Errada. A titularidade não passa ao MP sem previsão legal.",
    "D": "Errada. A polícia não ajuíza a queixa.",
    "E": "Errada. A ação não vira pública incondicionada após a morte."
  },
  "exemplo": "Em crime de ação privada personalíssima, se o ofendido morre antes da queixa, em regra ninguém a oferece por ele.",
  "dicaProva": "Personalíssima = só o ofendido, sem sucessão automática."
},

"autoral:6:3.6.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A lei não exige representação da vítima ",
  "gabarito": "A",
  "ideiaCentral": "Sem condição legal, a ação penal é pública incondicionada (CP, art. 100).",
  "aprofundada": "Segundo o art. 100 do CP, a ação penal é pública, salvo quando a lei a declara privativa do ofendido. Se a lei não exige representação nem requisição, a ação é pública incondicionada, promovida pelo Ministério Público.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Qual é a ação?",
    "itens": [
      "A lei diz que só se procede mediante queixa? Então é privada",
      "A lei exige representação ou requisição? Então é pública condicionada",
      "Nenhuma exigência? Pública incondicionada",
      "Regra do art. 100 do CP: a ação é pública"
    ]
  },
  "porQueGabarito": "Porque, sem exigência de representação ou requisição, a ação segue a regra do art. 100: pública incondicionada.",
  "alternativas": {
    "A": "Correta. Pública incondicionada, promovida pelo MP (art. 100 do CP).",
    "B": "Errada. A privada exige que a lei a declare privativa do ofendido.",
    "C": "Errada. Não existe condicionamento à autorização judicial.",
    "D": "Errada. A personalíssima também depende de previsão legal.",
    "E": "Errada. A subsidiária só cabe com inércia do MP."
  },
  "exemplo": "Em regra, o homicídio é de ação pública incondicionada: o MP denuncia independentemente de vontade da vítima.",
  "dicaProva": "Regra do art. 100 do CP: ação pública, salvo se a lei disser o contrário."
},

"autoral:6:3.6.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Para determinado delito, a lei exige rep",
  "gabarito": "A",
  "ideiaCentral": "Na ação pública condicionada, a representação é condição de procedibilidade, e o MP continua titular.",
  "aprofundada": "A representação da vítima condiciona o oferecimento da denúncia, mas a titularidade permanece do Ministério Público (CP, art. 100; CPP, art. 24). A manifestação da vítima não transforma a ação em privada.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Condicionada e privada",
    "colunas": [
      "Pública condicionada",
      "Privada"
    ],
    "itens": [
      {
        "titulo": "Titular",
        "valores": [
          "Ministério Público",
          "Ofendido"
        ]
      },
      {
        "titulo": "Peça inicial",
        "valores": [
          "Denúncia",
          "Queixa"
        ]
      },
      {
        "titulo": "Condição",
        "valores": [
          "Representação ou requisição",
          "Não aplicável"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a representação é só uma condição para o MP agir, que continua titular da ação.",
  "alternativas": {
    "A": "Correta. Pública condicionada à representação, com titularidade do MP.",
    "B": "Errada. A participação da vítima não torna a ação privada.",
    "C": "Errada. Se a lei exige representação, a ação não é incondicionada.",
    "D": "Errada. Subsidiária depende de inércia do MP.",
    "E": "Errada. Personalíssima é espécie de ação privada, e não pública."
  },
  "exemplo": "Em ameaça, a vítima precisa representar; depois, o MP oferece a denúncia.",
  "dicaProva": "Representação = condição de procedibilidade. Titular continua o MP."
},

"autoral:6:3.6.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "A lei declara que determinado crime some",
  "gabarito": "A",
  "ideiaCentral": "Quando o crime só se procede mediante queixa, a ação é privada.",
  "aprofundada": "Se a lei declara que o crime somente se procede mediante queixa, a ação é privativa do ofendido (CP, art. 100). A iniciativa cabe ao querelante, por queixa-crime, observados os arts. 30 e seguintes do CPP. Denúncia é peça inicial da ação pública.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Peça inicial",
    "colunas": [
      "Denúncia",
      "Queixa-crime"
    ],
    "itens": [
      {
        "titulo": "Ação",
        "valores": [
          "Pública",
          "Privada"
        ]
      },
      {
        "titulo": "Quem oferece",
        "valores": [
          "Ministério Público",
          "Ofendido ou representante legal"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque «somente se procede mediante queixa» indica ação privada, iniciada por queixa-crime.",
  "alternativas": {
    "A": "Correta. Ação privada, iniciada por queixa-crime.",
    "B": "Errada. A ação pública é iniciada por denúncia do MP, e não da autoridade policial.",
    "C": "Errada. Não existe condicionamento à autorização do juiz.",
    "D": "Errada. A subsidiária exige inércia do MP.",
    "E": "Errada. A ação privada não é iniciada por denúncia do MP."
  },
  "exemplo": "«Somente se procede mediante queixa» aparece na lei quando o crime é de ação privada.",
  "dicaProva": "Expressão «mediante queixa» = ação privada."
},

"autoral:6:3.6.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em crime de ação pública condicionada, a",
  "gabarito": "A",
  "ideiaCentral": "A representação não exige forma especial, mas deve revelar vontade inequívoca de que haja persecução.",
  "aprofundada": "A vítima pode comunicar à autoridade, sem formalismo, o desejo de ver o fato apurado. Se a manifestação é inequívoca e observa o prazo e os requisitos legais, pode constituir representação (CPP, arts. 24 e 39). A representação é condição para a atuação do MP e não substitui a denúncia.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Representação válida",
    "itens": [
      "Vítima comunica o fato",
      "Manifesta de modo inequívoco o desejo de apuração",
      "Observa o prazo legal",
      "MP pode oferecer a denúncia"
    ]
  },
  "porQueGabarito": "Porque a lei não exige forma sacramental, e sim manifestação inequívoca de vontade, no prazo.",
  "alternativas": {
    "A": "Correta. Pode constituir representação se for vontade inequívoca, observados prazo e requisitos.",
    "B": "Errada. Não exige petição judicial assinada por advogado.",
    "C": "Errada. Não substitui a denúncia nem torna a vítima titular.",
    "D": "Errada. Não precisa esperar o recebimento da denúncia.",
    "E": "Errada. A manifestação deve identificar o fato e a autoridade."
  },
  "exemplo": "A vítima vai à delegacia e diz que quer que o autor seja processado: isso pode ser representação.",
  "dicaProva": "Representação: sem formalismo, mas com vontade inequívoca."
},

"autoral:6:3.6.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A vítima conhece a autoria de crime de a",
  "gabarito": "A",
  "ideiaCentral": "Prazo decadencial geral: seis meses, a partir do dia em que se sabe quem é o autor (CP, art. 103; CPP, art. 38).",
  "aprofundada": "O direito de queixa ou de representação decai em seis meses, contados do dia em que o ofendido vem a saber quem é o autor do crime, ressalvadas disposições específicas (CP, art. 103; CPP, art. 38). Não conta da data do fato se a autoria é desconhecida.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Início do prazo",
    "colunas": [
      "Regra",
      "Não é"
    ],
    "itens": [
      {
        "titulo": "Marco inicial",
        "valores": [
          "Dia em que sabe quem é o autor",
          "Data do fato com autoria desconhecida"
        ]
      },
      {
        "titulo": "Prazo",
        "valores": [
          "Seis meses",
          "Um ano, trinta dias ou dois anos"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o prazo geral é de seis meses, a partir do conhecimento da autoria.",
  "alternativas": {
    "A": "Correta. Seis meses, a partir de saber quem é o autor.",
    "B": "Errada. A contagem não é sempre da data do fato, se a autoria é desconhecida.",
    "C": "Errada. Não é um ano do recebimento do inquérito pelo MP.",
    "D": "Errada. Não são trinta dias.",
    "E": "Errada. Não são dois anos do trânsito em julgado."
  },
  "exemplo": "A vítima descobre a identidade do autor em 1º de março: o prazo vai até 1º de setembro.",
  "dicaProva": "Decadência: 6 meses, a contar da ciência da autoria."
},

"autoral:6:3.6.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em hipótese de ação penal pública condic",
  "gabarito": "A",
  "ideiaCentral": "A requisição do Ministro da Justiça é condição para o MP agir, não é a denúncia.",
  "aprofundada": "Nas hipóteses legais, a requisição do Ministro da Justiça condiciona a promoção da ação pública. A denúncia continua sendo oferecida pelo Ministério Público (CP, art. 100; CPP, art. 24). A requisição não é denúncia nem decisão sobre culpa.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Requisição e denúncia",
    "colunas": [
      "Requisição",
      "Denúncia"
    ],
    "itens": [
      {
        "titulo": "Quem faz",
        "valores": [
          "Ministro da Justiça",
          "Ministério Público"
        ]
      },
      {
        "titulo": "Natureza",
        "valores": [
          "Condição de procedibilidade",
          "Peça que inicia a ação"
        ]
      },
      {
        "titulo": "Decide culpa?",
        "valores": [
          "Não",
          "Não"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a requisição apenas condiciona a atuação do MP, que continua titular da denúncia.",
  "alternativas": {
    "A": "Correta. Condição legal para o MP promover a ação, sem transferir a titularidade.",
    "B": "Errada. A requisição não é a denúncia.",
    "C": "Errada. Não é ordem ao juiz para condenar.",
    "D": "Errada. Não autoriza a polícia a substituir o MP.",
    "E": "Errada. Não é exigida em toda ação pública."
  },
  "exemplo": "Em certos crimes, o MP só denuncia se houver requisição do Ministro da Justiça.",
  "dicaProva": "Requisição é só condição; quem denuncia é o MP."
},

"autoral:6:3.7#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma questão pede que se relacione cada t",
  "gabarito": "A",
  "ideiaCentral": "Cada crime protege um bem jurídico, e os títulos do Código Penal ajudam a identificá-lo.",
  "aprofundada": "Homicídio (art. 121) está entre os crimes contra a vida; furto (art. 155), entre os crimes contra o patrimônio; estupro (art. 213), entre os crimes contra a dignidade sexual. A associação decorre dos títulos do Código Penal.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Tipo e bem jurídico",
    "colunas": [
      "Tipo",
      "Bem jurídico"
    ],
    "itens": [
      {
        "titulo": "Homicídio (art. 121)",
        "valores": [
          "Crime contra a pessoa",
          "Vida"
        ]
      },
      {
        "titulo": "Furto (art. 155)",
        "valores": [
          "Crime contra o patrimônio",
          "Patrimônio"
        ]
      },
      {
        "titulo": "Estupro (art. 213)",
        "valores": [
          "Crime contra a dignidade sexual",
          "Dignidade sexual"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a associação segue o título em que cada crime está no Código Penal.",
  "alternativas": {
    "A": "Correta. Homicídio: vida; furto: patrimônio; estupro: dignidade sexual.",
    "B": "Errada. Inverte homicídio, furto e estupro.",
    "C": "Errada. Nenhum desses três tipos protege a Administração Pública.",
    "D": "Errada. Troca os bens jurídicos dos três crimes.",
    "E": "Errada. Os três tipos não protegem exclusivamente a Administração Pública."
  },
  "exemplo": "Quem subtrai um relógio ofende o patrimônio; quem mata ofende a vida.",
  "dicaProva": "Memorize o título do CP onde cada crime está."
},

"autoral:6:3.7#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao analisar um fato concreto, o investig",
  "gabarito": "A",
  "ideiaCentral": "Sem tipo penal definido em lei anterior, a reprovação social não basta para condenar.",
  "aprofundada": "A legalidade (CF, art. 5º, XXXIX; CP, art. 1º) exige lei anterior que defina a conduta e a pena. Reprovação social, costume, gravidade do resultado ou analogia prejudicial não substituem a tipicidade legal.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Legalidade na prática",
    "itens": [
      "Conduta socialmente reprovável",
      "Existe tipo penal definindo-a?",
      "Se não: não há crime",
      "Costume, analogia e gravidade não criam tipo"
    ]
  },
  "porQueGabarito": "Porque a reprovação social, por si só, não autoriza condenação sem tipo penal definido em lei.",
  "alternativas": {
    "A": "Correta. Sem correspondência a tipo definido em lei, não há condenação.",
    "B": "Errada. A analogia não cria tipo penal em prejuízo do acusado.",
    "C": "Errada. O costume não define crime e pena.",
    "D": "Errada. A autoridade policial não amplia o tipo por interpretação em prejuízo do investigado.",
    "E": "Errada. A gravidade do resultado não dispensa a análise dos elementos legais."
  },
  "exemplo": "Uma conduta imoral, mas sem lei que a tipifique, não permite condenação.",
  "dicaProva": "Sem tipo legal, não há crime."
},

"autoral:6:3.7#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em uma apuração patrimonial, a equipe de",
  "gabarito": "A",
  "ideiaCentral": "Furto não tem violência nem grave ameaça; roubo tem (CP, arts. 155 e 157).",
  "aprofundada": "O roubo do art. 157 envolve subtração mediante violência ou grave ameaça, ou após reduzir a vítima à impossibilidade de resistência. O furto do art. 155 não contém esse elemento. Valor do bem, horário, testemunhas e recuperação do objeto não distinguem os dois.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Furto e roubo",
    "colunas": [
      "Furto (art. 155)",
      "Roubo (art. 157)"
    ],
    "itens": [
      {
        "titulo": "Violência ou grave ameaça",
        "valores": [
          "Não há",
          "Há (ou impossibilidade de resistência)"
        ]
      },
      {
        "titulo": "Valor do bem",
        "valores": [
          "Irrelevante para a distinção",
          "Irrelevante para a distinção"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a violência ou a grave ameaça à pessoa distingue o roubo do furto.",
  "alternativas": {
    "A": "Correta. Violência ou grave ameaça caracteriza o roubo, e o furto não a contém.",
    "B": "Errada. O valor do bem não transforma furto em roubo.",
    "C": "Errada. O horário noturno não converte furto em roubo.",
    "D": "Errada. Testemunha não é elemento do roubo.",
    "E": "Errada. A recuperação do bem não define o crime."
  },
  "exemplo": "Subtrair uma bolsa sem violência é furto; arrancá-la ameaçando a vítima é roubo.",
  "dicaProva": "Violência ou grave ameaça = roubo. Sem isso, furto."
},

"autoral:6:3.7.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante uma discussão, o agente desfere ",
  "gabarito": "A",
  "ideiaCentral": "Matar alguém com intenção é homicídio doloso (CP, art. 121).",
  "aprofundada": "O art. 121 do CP tipifica matar alguém. Demonstrada a intenção de matar e a relação causal com o resultado, a hipótese é de homicídio doloso. A classificação final depende da prova e das circunstâncias.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Homicídio doloso",
    "itens": [
      "Conduta: golpe contra a vítima",
      "Dolo: intenção de matar",
      "Nexo causal com a morte",
      "Art. 121: homicídio doloso"
    ]
  },
  "porQueGabarito": "Porque o golpe com intenção de matar, seguido de morte, corresponde ao art. 121.",
  "alternativas": {
    "A": "Correta. Homicídio doloso, art. 121 do CP.",
    "B": "Errada. Lesão corporal seguida de morte exige que não houvesse dolo de matar.",
    "C": "Errada. Com intenção de matar, não é lesão culposa.",
    "D": "Errada. Omissão de socorro é outro crime.",
    "E": "Errada. Não é crime contra o patrimônio."
  },
  "exemplo": "Quem, com intenção de matar, golpeia e causa a morte comete homicídio doloso.",
  "dicaProva": "Intenção de matar + morte = homicídio doloso."
},

"autoral:6:3.7.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "O agente agride a vítima com intenção de",
  "gabarito": "A",
  "ideiaCentral": "Lesão corporal seguida de morte é preterdolosa: dolo na lesão, sem dolo na morte (CP, art. 129, § 3º).",
  "aprofundada": "No art. 129, § 3º, a lesão é dolosa, mas a morte resulta sem ser querida nem assumida. A morte, por si só, não prova dolo homicida. Se houvesse intenção de matar ou assunção do risco, o crime seria homicídio.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Preterdolo",
    "itens": [
      "Dolo na agressão (lesão)",
      "Sem querer nem assumir a morte",
      "Morte sobrevém",
      "Art. 129, § 3º: lesão corporal seguida de morte"
    ]
  },
  "porQueGabarito": "Porque a lesão foi dolosa, e o resultado morte, não querido nem assumido, é preterdoloso.",
  "alternativas": {
    "A": "Correta. Lesão corporal seguida de morte, forma preterdolosa.",
    "B": "Errada. A morte não torna o fato automaticamente homicídio doloso.",
    "C": "Errada. A lesão inicial foi intencional, não culposa.",
    "D": "Errada. Houve resultado morte, e não só lesão leve.",
    "E": "Errada. Houve resultado morte, e não tentativa."
  },
  "exemplo": "Alguém dá um soco apenas para machucar; a vítima cai, bate a cabeça e morre.",
  "dicaProva": "Dolo na lesão + culpa na morte = preterdolo."
},

"autoral:6:3.7.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em exame de um caso de agressão, a vítim",
  "gabarito": "A",
  "ideiaCentral": "Lesão corporal (CP, art. 129) tem formas distintas conforme as consequências da ofensa.",
  "aprofundada": "O art. 129 tipifica ofender a integridade corporal ou a saúde de outrem e prevê formas distintas conforme as consequências. A diferença para a tentativa de homicídio depende do dolo e dos fatos, e não apenas da ausência de morte ou da fratura.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Lesão corporal e tentativa de homicídio",
    "colunas": [
      "Lesão corporal",
      "Tentativa de homicídio"
    ],
    "itens": [
      {
        "titulo": "Dolo",
        "valores": [
          "Ofender a integridade corporal",
          "Intenção de matar"
        ]
      },
      {
        "titulo": "Classificação",
        "valores": [
          "Pela natureza e consequências da ofensa",
          "Pelo dolo e pelos fatos"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 129 tipifica a ofensa à integridade corporal, e a classificação considera natureza e consequências.",
  "alternativas": {
    "A": "Correta. Lesão corporal prevista no art. 129, com classificação conforme as consequências.",
    "B": "Errada. Nem toda agressão sem morte é tentativa de homicídio.",
    "C": "Errada. O art. 129 não exige incapacidade permanente.",
    "D": "Errada. A ausência de morte não torna o fato atípico.",
    "E": "Errada. O tipo não depende exclusivamente de fratura."
  },
  "exemplo": "Uma agressão que causa hematomas é lesão corporal, ainda que não tenha havido morte.",
  "dicaProva": "Lesão ≠ tentativa de homicídio: o que decide é o dolo."
},

"autoral:6:3.7.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um agente retira para si o celular de ou",
  "gabarito": "A",
  "ideiaCentral": "Subtrair coisa alheia móvel sem violência ou grave ameaça é furto (CP, art. 155).",
  "aprofundada": "O art. 155 do CP tipifica subtrair coisa alheia móvel para si ou para outrem. Sem violência, grave ameaça ou redução da vítima à impossibilidade de resistência, a descrição corresponde ao furto. O roubo exige os elementos do art. 157.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Qual crime?",
    "itens": [
      "Subtração de coisa alheia móvel",
      "Houve violência ou grave ameaça?",
      "Não: furto (art. 155)",
      "Sim: roubo (art. 157)"
    ]
  },
  "porQueGabarito": "Porque o agente subtraiu o celular sem violência nem grave ameaça, o que caracteriza furto.",
  "alternativas": {
    "A": "Correta. Furto, art. 155 do CP.",
    "B": "Errada. Qualquer subtração não exige violência presumida.",
    "C": "Errada. Extorsão exige constrangimento da vítima.",
    "D": "Errada. Não houve fraude nem indução em erro.",
    "E": "Errada. O bem nunca esteve na posse legítima do agente, o que afasta a apropriação indébita."
  },
  "exemplo": "Pegar o celular de cima da mesa sem ninguém notar é furto.",
  "dicaProva": "Sem violência ou ameaça e sem fraude: furto."
},

"autoral:6:3.7.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Para obter a bolsa da vítima, o agente a",
  "gabarito": "A",
  "ideiaCentral": "A grave ameaça no roubo não exige exibição de arma nem lesão física.",
  "aprofundada": "Anunciar que está armado e forçar a entrega da bolsa pode configurar grave ameaça, mesmo sem exibir arma. A grave ameaça não depende necessariamente da exibição de arma nem de lesão física; sua existência deve ser apreciada pelo contexto probatório.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Grave ameaça no art. 157",
    "itens": [
      {
        "rotulo": "Meio",
        "texto": "Anúncio de que está armado"
      },
      {
        "rotulo": "Efeito",
        "texto": "Vítima entrega o bem por medo"
      },
      {
        "rotulo": "Prova",
        "texto": "Apreciação das circunstâncias concretas"
      },
      {
        "rotulo": "Não exige",
        "texto": "Exibir arma nem lesionar"
      }
    ]
  },
  "porQueGabarito": "Porque a grave ameaça empregada para viabilizar a subtração é a elementar relevante, apreciada no caso concreto.",
  "alternativas": {
    "A": "Correta. Grave ameaça, avaliada pelas circunstâncias concretas.",
    "B": "Errada. A exibição de arma não é obrigatória.",
    "C": "Errada. A lesão corporal não é necessária.",
    "D": "Errada. A entrega sob grave ameaça não é estelionato.",
    "E": "Errada. A recuperação do objeto não exclui a tipicidade."
  },
  "exemplo": "Dizer «estou armado, passa a bolsa» já pode ser roubo, ainda que a arma não apareça.",
  "dicaProva": "Roubo exige grave ameaça, não necessariamente arma à mostra."
},

"autoral:6:3.7.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um vendedor apresenta documento falso e ",
  "gabarito": "A",
  "ideiaCentral": "Estelionato: vantagem ilícita mediante fraude que induz ou mantém alguém em erro (CP, art. 171).",
  "aprofundada": "O art. 171 descreve obter, para si ou para outrem, vantagem ilícita, em prejuízo alheio, mantendo ou induzindo alguém em erro, mediante artifício, ardil ou qualquer outro meio fraudulento. A entrega provocada por fraude distingue o estelionato da subtração clandestina do furto.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Estelionato",
    "itens": [
      "Fraude (por exemplo, documento falso)",
      "Vítima é induzida em erro",
      "Vítima entrega o bem ou o dinheiro",
      "Vantagem ilícita em prejuízo alheio"
    ]
  },
  "porQueGabarito": "Porque há fraude que induz em erro e gera vantagem ilícita em prejuízo da vítima, como no art. 171.",
  "alternativas": {
    "A": "Correta. Vantagem ilícita mediante meio fraudulento que induz ou mantém em erro.",
    "B": "Errada. A subtração clandestina sem interação é característica do furto.",
    "C": "Errada. Violência física não é requisito do art. 171.",
    "D": "Errada. Apropriação de coisa já na posse legítima é apropriação indébita, não estelionato.",
    "E": "Errada. O estelionato não exige função pública."
  },
  "exemplo": "O vendedor mostra um documento falso e a vítima transfere o dinheiro acreditando na venda.",
  "dicaProva": "Fraude + erro da vítima + vantagem ilícita = estelionato."
},

"autoral:6:3.7.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Mediante grave ameaça, o agente constran",
  "gabarito": "A",
  "ideiaCentral": "Estupro: constranger mediante violência ou grave ameaça a conjunção carnal ou outro ato libidinoso (CP, art. 213).",
  "aprofundada": "O art. 213 tipifica constranger alguém, mediante violência ou grave ameaça, a ter conjunção carnal ou a praticar ou permitir que com ele se pratique outro ato libidinoso. O tipo não exige casamento nem lesão corporal visível.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Estupro",
    "itens": [
      "Constrangimento da vítima",
      "Meio: violência ou grave ameaça",
      "Finalidade: conjunção carnal ou outro ato libidinoso",
      "Art. 213 do CP"
    ]
  },
  "porQueGabarito": "Porque o tipo exige constrangimento mediante violência ou grave ameaça para conjunção carnal ou ato libidinoso.",
  "alternativas": {
    "A": "Correta. Constrangimento mediante violência ou grave ameaça para conjunção carnal ou outro ato libidinoso.",
    "B": "Errada. Outros atos libidinosos também configuram o crime.",
    "C": "Errada. Importunação verbal não é estupro.",
    "D": "Errada. Não é exigido casamento entre autor e vítima.",
    "E": "Errada. Não é exigida lesão corporal visível."
  },
  "exemplo": "Forçar alguém, sob ameaça, a um ato libidinoso configura estupro.",
  "dicaProva": "Estupro exige violência ou grave ameaça; sem elas, pense em importunação sexual."
},

"autoral:6:3.7.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em transporte público lotado, uma pessoa",
  "gabarito": "A",
  "ideiaCentral": "Importunação sexual: ato libidinoso sem anuência, para satisfazer a lascívia, sem crime mais grave (CP, art. 215-A).",
  "aprofundada": "O art. 215-A tipifica praticar contra alguém, sem sua anuência, ato libidinoso para satisfazer a própria lascívia ou a de terceiro, desde que o ato não constitua crime mais grave. Violência ou grave ameaça não são elementos necessários desse tipo.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Importunação e estupro",
    "colunas": [
      "Importunação (215-A)",
      "Estupro (213)"
    ],
    "itens": [
      {
        "titulo": "Violência ou grave ameaça",
        "valores": [
          "Não exigida",
          "Exigida"
        ]
      },
      {
        "titulo": "Anuência da vítima",
        "valores": [
          "Ausente",
          "Ausente"
        ]
      },
      {
        "titulo": "Subsidiariedade",
        "valores": [
          "Só se não houver crime mais grave",
          "—"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o ato libidinoso sem anuência e sem violência ou grave ameaça se enquadra no art. 215-A.",
  "alternativas": {
    "A": "Correta. Ato libidinoso sem anuência, para satisfazer lascívia, se não for crime mais grave.",
    "B": "Errada. Violência ou grave ameaça é elemento do art. 213, não do 215-A.",
    "C": "Errada. Apenas palavras sem ato libidinoso não bastam.",
    "D": "Errada. Parentesco não é exigido.",
    "E": "Errada. Finalidade patrimonial não faz parte do tipo."
  },
  "exemplo": "Em um ônibus lotado, alguém se esfrega em uma passageira sem consentimento: importunação sexual.",
  "dicaProva": "Sem violência nem ameaça, mas com ato libidinoso não consentido: 215-A."
},

"autoral:6:3.7.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "A vítima tem 13 anos e consente com a pr",
  "gabarito": "A",
  "ideiaCentral": "Menor de 14 anos: o consentimento não afasta o estupro de vulnerável (CP, art. 217-A).",
  "aprofundada": "O art. 217-A, caput, tipifica ter conjunção carnal ou praticar outro ato libidinoso com menor de 14 anos. O § 5º estabelece que as penas se aplicam independentemente do consentimento da vítima, de sua experiência sexual anterior ou do fato de ela ter mantido relacionamento sexual com o agente.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Vulnerável",
    "itens": [
      "Vítima com 13 anos",
      "Ato libidinoso ou conjunção carnal",
      "Consentimento é irrelevante (art. 217-A, § 5º)",
      "Incide o estupro de vulnerável"
    ]
  },
  "porQueGabarito": "Porque a lei tipifica o ato com menor de 14 anos e o consentimento não afasta o crime.",
  "alternativas": {
    "A": "Correta. O consentimento não afasta a tipicidade.",
    "B": "Errada. A ausência de violência física não afasta o crime.",
    "C": "Errada. O relacionamento afetivo não torna o fato atípico.",
    "D": "Errada. A idade legal não é substituída por avaliação de maturidade.",
    "E": "Errada. O art. 217-A não exige ameaça."
  },
  "exemplo": "Ato libidinoso com uma criança de 13 anos, ainda que ela concorde, é estupro de vulnerável.",
  "dicaProva": "Menor de 14: consentimento não conta."
},

"autoral:6:3.7.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Servidor público, valendo-se do cargo, a",
  "gabarito": "A",
  "ideiaCentral": "Peculato-apropriação: o funcionário público se apropria de bem que tem em razão do cargo (CP, art. 312).",
  "aprofundada": "O art. 312, caput, inclui a apropriação, pelo funcionário público, de dinheiro, valor ou outro bem móvel de que tem a posse em razão do cargo, em proveito próprio ou alheio. A posse funcional distingue essa modalidade da subtração sem posse prévia.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Peculato e outros crimes",
    "colunas": [
      "Peculato-apropriação",
      "Outros"
    ],
    "itens": [
      {
        "titulo": "Posse em razão do cargo",
        "valores": [
          "Sim",
          "—"
        ]
      },
      {
        "titulo": "Concussão",
        "valores": [
          "—",
          "Exigir vantagem"
        ]
      },
      {
        "titulo": "Corrupção passiva",
        "valores": [
          "—",
          "Solicitar, receber ou aceitar promessa"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a apropriação de valor que está na posse do servidor em razão do cargo é peculato-apropriação.",
  "alternativas": {
    "A": "Correta. Peculato-apropriação, art. 312, caput.",
    "B": "Errada. A concussão exige que o agente exija vantagem.",
    "C": "Errada. A corrupção passiva exige solicitar, receber ou aceitar promessa de vantagem.",
    "D": "Errada. A prevaricação é retardar ou deixar de praticar ato de ofício.",
    "E": "Errada. Havia posse funcional prévia, o que afasta o furto simples."
  },
  "exemplo": "O servidor responsável pelo caixa fica com o dinheiro que guardava em razão da função.",
  "dicaProva": "Posse em razão do cargo + apropriação = peculato."
},

"autoral:6:3.7.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um funcionário público exige vantagem in",
  "gabarito": "A",
  "ideiaCentral": "Concussão é exigir vantagem indevida; corrupção passiva é solicitar, receber ou aceitar promessa.",
  "aprofundada": "O art. 316 tipifica exigir vantagem indevida em razão da função. O art. 317 prevê solicitar ou receber vantagem indevida, ou aceitar promessa dela. A diferença entre exigir e solicitar ou receber é central para a classificação.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Concussão e corrupção passiva",
    "colunas": [
      "Concussão (art. 316)",
      "Corrupção passiva (art. 317)"
    ],
    "itens": [
      {
        "titulo": "Verbo",
        "valores": [
          "Exigir",
          "Solicitar, receber ou aceitar promessa"
        ]
      },
      {
        "titulo": "Autor",
        "valores": [
          "Funcionário público",
          "Funcionário público"
        ]
      },
      {
        "titulo": "Ligação com a função",
        "valores": [
          "Em razão da função",
          "Em razão da função"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o núcleo da concussão é exigir, enquanto a corrupção passiva envolve solicitar, receber ou aceitar promessa.",
  "alternativas": {
    "A": "Correta. Concussão: exigir vantagem (art. 316); corrupção passiva: solicitar, receber ou aceitar promessa (art. 317).",
    "B": "Errada. A concussão não exige que o funcionário receba o valor.",
    "C": "Errada. A concussão é praticada por funcionário público, e não por particular sem vínculo.",
    "D": "Errada. Exige relação entre a vantagem e a função.",
    "E": "Errada. Apropriar-se de bem sob posse funcional é o peculato do art. 312."
  },
  "exemplo": "Exigir dinheiro para praticar o ato é concussão; pedir ou receber é corrupção passiva.",
  "dicaProva": "Exigir = concussão. Solicitar, receber ou aceitar promessa = corrupção passiva."
},

"autoral:6:3.7.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um servidor, sem exigir a vantagem, soli",
  "gabarito": "A",
  "ideiaCentral": "Corrupção passiva inclui o verbo solicitar, ainda que o servidor não exija (CP, art. 317).",
  "aprofundada": "O art. 317 prevê solicitar ou receber, para si ou para outrem, vantagem indevida, ou aceitar promessa de tal vantagem, em razão da função. A exigência é núcleo da concussão (art. 316), e a apropriação de bem sob posse funcional é peculato (art. 312).",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Verbos do art. 317",
    "itens": [
      {
        "rotulo": "1",
        "texto": "Solicitar vantagem indevida"
      },
      {
        "rotulo": "2",
        "texto": "Receber vantagem indevida"
      },
      {
        "rotulo": "3",
        "texto": "Aceitar promessa de vantagem indevida"
      },
      {
        "rotulo": "Fora",
        "texto": "Exigir (concussão) e apropriar-se (peculato)"
      }
    ]
  },
  "porQueGabarito": "Porque solicitar vantagem indevida em razão da função é conduta do art. 317, ainda que não haja exigência.",
  "alternativas": {
    "A": "Correta. Solicitar vantagem indevida em razão da função.",
    "B": "Errada. Exigir é núcleo da concussão, não do art. 317.",
    "C": "Errada. Subtrair coisa móvel sem violência é o furto, do art. 155.",
    "D": "Errada. Apropriar-se de bem sob posse funcional é peculato, e não única modalidade do art. 317.",
    "E": "Errada. Retardar ato de ofício por sentimento pessoal é prevaricação."
  },
  "exemplo": "O servidor pede dinheiro a um particular para agilizar um processo: corrupção passiva.",
  "dicaProva": "Pediu, recebeu ou aceitou promessa: corrupção passiva. Exigiu: concussão."
},

"autoral:10:7.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em local de crime que deixou vestígios, ",
  "gabarito": "A",
  "ideiaCentral": "Quando a infração deixa vestígios, o exame de corpo de delito é indispensável e a confissão não o supre (CPP, art. 158).",
  "aprofundada": "O art. 158 do CPP exige o exame de corpo de delito, direto ou indireto, quando a infração deixa vestígios. A confissão do investigado não pode suprir a falta do exame, e a autoridade não pode dispensá-lo por conveniência.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Art. 158 do CPP",
    "itens": [
      "A infração deixa vestígios",
      "Exame de corpo de delito, direto ou indireto, é indispensável",
      "Confissão não substitui o exame",
      "Perícia é feita antes da sentença"
    ]
  },
  "porQueGabarito": "Porque o art. 158 do CPP torna indispensável o exame de corpo de delito e veda que a confissão o substitua.",
  "alternativas": {
    "A": "Correta. O exame é indispensável e a confissão não o supre (art. 158).",
    "B": "Errada. A confissão não substitui o exame pericial.",
    "C": "Errada. A perícia não se limita ao momento posterior à sentença.",
    "D": "Errada. A testemunha presencial não torna o exame facultativo.",
    "E": "Errada. A autoridade não pode dispensar o exame por conveniência."
  },
  "exemplo": "Em um homicídio, o laudo cadavérico é feito mesmo que o autor confesse.",
  "dicaProva": "Vestígio + infração = exame de corpo de delito obrigatório, confissão não vale."
},

"autoral:10:7.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A autoridade requisita exame pericial em",
  "gabarito": "A",
  "ideiaCentral": "A perícia é feita por perito oficial com curso superior; na falta, por duas pessoas idôneas com diploma e habilitação técnica (CPP, art. 159).",
  "aprofundada": "O art. 159, caput e § 1º, do CPP prevê perícia por perito oficial, portador de diploma de curso superior. Na falta dele, o exame será realizado por duas pessoas idôneas com diploma de curso superior e habilitação técnica relacionada à natureza do exame.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Quem faz a perícia",
    "itens": [
      "Regra: perito oficial com diploma superior",
      "Se não houver perito oficial",
      "Duas pessoas idôneas com diploma superior",
      "Habilitação técnica ligada ao exame"
    ]
  },
  "porQueGabarito": "Porque o art. 159 estabelece essa ordem de preferência e esses requisitos.",
  "alternativas": {
    "A": "Correta. Perito oficial com curso superior ou, na falta, duas pessoas idôneas com diploma e habilitação técnica.",
    "B": "Errada. A vítima não escolhe livremente o médico.",
    "C": "Errada. Testemunha sem conhecimento técnico não faz perícia.",
    "D": "Errada. Três policiais sem formação superior não atendem à lei.",
    "E": "Errada. O investigado não indica o perito."
  },
  "exemplo": "Na comarca sem perito oficial, o juiz nomeia dois profissionais idôneos com curso superior na área do exame.",
  "dicaProva": "Oficial primeiro; na falta, dois idôneos com diploma superior."
},

"autoral:10:7.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Concluído o exame médico-legal, o perito",
  "gabarito": "A",
  "ideiaCentral": "O laudo pericial descreve minuciosamente o exame e responde aos quesitos (CPP, art. 160).",
  "aprofundada": "O art. 160 do CPP determina que os peritos elaborem laudo pericial minucioso, descrevendo o que examinaram e respondendo aos quesitos formulados. Boletim de ocorrência, mandado de prisão, depoimento e termo de audiência não cumprem essa função.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Laudo (art. 160)",
    "itens": [
      {
        "rotulo": "1",
        "texto": "Descrever minuciosamente o que foi examinado"
      },
      {
        "rotulo": "2",
        "texto": "Responder aos quesitos"
      },
      {
        "rotulo": "3",
        "texto": "Documentar a conclusão técnica"
      }
    ]
  },
  "porQueGabarito": "Porque a descrição minuciosa e a resposta aos quesitos são o conteúdo do laudo pericial.",
  "alternativas": {
    "A": "Correta. Laudo pericial, art. 160 do CPP.",
    "B": "Errada. O boletim de ocorrência não substitui a análise técnica.",
    "C": "Errada. Mandado de prisão não registra conclusão científica.",
    "D": "Errada. O depoimento do investigado não vincula o perito.",
    "E": "Errada. O termo de audiência não dispensa a documentação da perícia."
  },
  "exemplo": "O perito descreve a lesão, o método usado e responde se o instrumento era perfurocortante: isso é o laudo.",
  "dicaProva": "Descrever e responder quesitos: laudo."
},

"autoral:10:7.1.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após exame de lesão corporal, o perito o",
  "gabarito": "A",
  "ideiaCentral": "Laudo pericial é o documento técnico próprio da perícia criminal.",
  "aprofundada": "Após o exame, o perito registra método, achados, conclusão e respostas aos quesitos no laudo pericial, na forma do art. 160 do CPP. Atestado, receita médica, boletim de ocorrência e parecer administrativo têm finalidades diferentes.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Documentos e funções",
    "colunas": [
      "Documento",
      "Função"
    ],
    "itens": [
      {
        "titulo": "Laudo pericial",
        "valores": [
          "Exame técnico e conclusões",
          "Prova técnica em procedimento criminal"
        ]
      },
      {
        "titulo": "Atestado",
        "valores": [
          "Certifica informação delimitada",
          "Não substitui o laudo"
        ]
      },
      {
        "titulo": "Receita",
        "valores": [
          "Prescrição médica",
          "Não tipifica crime"
        ]
      },
      {
        "titulo": "Boletim de ocorrência",
        "valores": [
          "Registro do fato",
          "Não tem conclusão técnica obrigatória"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o laudo descreve o exame e suas conclusões de forma técnica.",
  "alternativas": {
    "A": "Correta. Laudo pericial, na forma do art. 160.",
    "B": "Errada. O atestado de comparecimento não substitui a análise pericial.",
    "C": "Errada. A receita não determina a tipificação penal.",
    "D": "Errada. O BO não contém conclusão técnica obrigatória.",
    "E": "Errada. Parecer administrativo não dispensa o exame do vestígio."
  },
  "exemplo": "Lesão corporal: o perito descreve as lesões e responde aos quesitos no laudo.",
  "dicaProva": "Laudo = exame + conclusão + quesitos."
},

"autoral:10:7.1.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um documento certifica que determinada p",
  "gabarito": "A",
  "ideiaCentral": "Atestado ou declaração de comparecimento certifica uma informação delimitada e não equivale ao laudo de corpo de delito.",
  "aprofundada": "Um documento que apenas certifica comparecimento a atendimento, sem exame técnico de vestígio nem nexo causal, tem finalidade limitada. Não substitui o laudo de corpo de delito, que exige exame e descrição técnica (CPP, arts. 158 e 160).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Atestado e laudo",
    "colunas": [
      "Atestado ou declaração",
      "Laudo de corpo de delito"
    ],
    "itens": [
      {
        "titulo": "Conteúdo",
        "valores": [
          "Informação delimitada (por exemplo, comparecimento)",
          "Exame e descrição técnica"
        ]
      },
      {
        "titulo": "Nexo causal",
        "valores": [
          "Não analisa",
          "Pode analisar"
        ]
      },
      {
        "titulo": "Prova pericial?",
        "valores": [
          "Não, por si só",
          "Sim"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o documento só certifica comparecimento e não traz análise técnica de vestígio.",
  "alternativas": {
    "A": "Correta. Atestado ou declaração de comparecimento, sem equivaler a laudo.",
    "B": "Errada. Sem exame e descrição técnica, não é laudo de corpo de delito.",
    "C": "Errada. Não é parecer judicial vinculante.",
    "D": "Errada. Não é auto de prisão em flagrante.",
    "E": "Errada. Não é sentença condenatória."
  },
  "exemplo": "A clínica declara que o paciente esteve lá das 10h às 11h: isso não é laudo.",
  "dicaProva": "Atestado certifica; laudo examina e conclui."
},

"autoral:10:7.1.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma parte solicita a profissional habili",
  "gabarito": "A",
  "ideiaCentral": "Parecer técnico é uma opinião fundamentada sobre questão técnica e não substitui a perícia oficial.",
  "aprofundada": "Quando uma parte pede a um profissional habilitado que analise criticamente um laudo, o resultado é um parecer técnico. É uma manifestação opinativa e fundamentada, que não se confunde com o laudo do exame oficial (CPP, arts. 159 e 160) nem o substitui automaticamente.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Laudo e parecer",
    "colunas": [
      "Laudo pericial",
      "Parecer técnico"
    ],
    "itens": [
      {
        "titulo": "Natureza",
        "valores": [
          "Resultado de exame oficial",
          "Opinião fundamentada"
        ]
      },
      {
        "titulo": "Quem produz",
        "valores": [
          "Perito oficial ou idôneos",
          "Profissional habilitado"
        ]
      },
      {
        "titulo": "Substitui o outro?",
        "valores": [
          "—",
          "Não, automaticamente"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o documento é uma opinião técnica fundamentada, e não o exame oficial.",
  "alternativas": {
    "A": "Correta. Parecer técnico, distinto do laudo oficial.",
    "B": "Errada. Atestado de óbito é outro documento.",
    "C": "Errada. Auto de corpo de delito não é lavrado por particular.",
    "D": "Errada. Certidão de antecedentes não analisa método pericial.",
    "E": "Errada. Denúncia é peça acusatória do MP."
  },
  "exemplo": "A defesa contrata um perito para criticar o laudo oficial: o resultado é um parecer técnico.",
  "dicaProva": "Opina e critica: parecer. Examina o vestígio: laudo."
},

"autoral:10:7.1.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante exame pericial, a autoridade e a",
  "gabarito": "A",
  "ideiaCentral": "A autoridade e as partes podem formular quesitos até o ato da diligência (CPP, art. 176).",
  "aprofundada": "O art. 176 do CPP permite que a autoridade e as partes formulem quesitos até o ato da diligência. O art. 160 determina que os peritos respondam aos quesitos formulados.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Quesitos",
    "itens": [
      "Perícia determinada",
      "Autoridade e partes formulam quesitos até o ato da diligência",
      "Perito responde no laudo",
      "Conclusão jurídica fica com o juízo"
    ]
  },
  "porQueGabarito": "Porque o art. 176 prevê expressamente o momento e quem pode apresentar quesitos.",
  "alternativas": {
    "A": "Correta. Autoridade e partes formulam quesitos até o ato da diligência.",
    "B": "Errada. O quesito não é formulado só pelo perito depois de concluir.",
    "C": "Errada. As partes não esperam o trânsito em julgado.",
    "D": "Errada. O investigado não é impedido, em qualquer hipótese, de apresentar quesitos.",
    "E": "Errada. Os quesitos devem ter relação com o objeto pericial."
  },
  "exemplo": "A defesa pergunta ao perito se a trajetória do projétil é compatível com a versão do réu.",
  "dicaProva": "Quesito: até o ato da diligência (art. 176)."
},

"autoral:10:7.1.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A defesa indica profissional habilitado ",
  "gabarito": "A",
  "ideiaCentral": "As partes podem indicar assistente técnico e formular quesitos, sem substituir o perito oficial (CPP, art. 159, § 3º).",
  "aprofundada": "O art. 159, § 3º, permite às partes formular quesitos e indicar assistente técnico. O assistente acompanha o exame, mas não substitui o perito oficial nem pode impor a conclusão do laudo.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Perito oficial e assistente técnico",
    "colunas": [
      "Perito oficial",
      "Assistente técnico"
    ],
    "itens": [
      {
        "titulo": "Quem indica",
        "valores": [
          "O Estado",
          "A parte"
        ]
      },
      {
        "titulo": "Papel",
        "valores": [
          "Realiza o exame e o laudo",
          "Acompanha e pode oferecer parecer"
        ]
      },
      {
        "titulo": "Impõe conclusão?",
        "valores": [
          "—",
          "Não"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 159, § 3º, autoriza assistente técnico e quesitos, sem transferir o papel do perito.",
  "alternativas": {
    "A": "Correta. Podem indicar assistente técnico e formular quesitos, sem substituir o perito oficial.",
    "B": "Errada. Não há substituição unilateral do perito oficial.",
    "C": "Errada. A parte não determina a conclusão do laudo.",
    "D": "Errada. O assistente não impede o exame obrigatório.",
    "E": "Errada. Não se dispensa a documentação dos procedimentos técnicos."
  },
  "exemplo": "A defesa indica um médico para acompanhar a necropsia e oferecer parecer depois.",
  "dicaProva": "Assistente técnico acompanha; quem faz o exame é o perito oficial."
},

"autoral:10:7.1.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "A defesa apresenta quesito sobre a traje",
  "gabarito": "A",
  "ideiaCentral": "O quesito deve ser pertinente ao objeto da perícia e passível de análise técnica.",
  "aprofundada": "Um quesito sobre a trajetória de um projétil em exame balístico é técnico e pertinente. Os arts. 160 e 176 do CPP permitem formular quesitos para orientar e esclarecer o exame, mas a conclusão jurídica sobre culpa cabe ao juízo, não ao perito.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Quesito adequado",
    "itens": [
      "Pertinente ao objeto do exame",
      "Passível de resposta técnica",
      "Sem impor a conclusão",
      "Conclusão jurídica fica com o juiz"
    ]
  },
  "porQueGabarito": "Porque o quesito precisa ter pertinência com o objeto e permitir resposta técnica.",
  "alternativas": {
    "A": "Correta. Pertinência com o objeto da perícia e passível de análise técnica.",
    "B": "Errada. O perito não declara a culpa jurídica do acusado.",
    "C": "Errada. O quesito não determina a conclusão a ser adotada.",
    "D": "Errada. Quesito sem relação com os vestígios não é pertinente.",
    "E": "Errada. O quesito não substitui a decisão judicial."
  },
  "exemplo": "«A trajetória é compatível com disparo à curta distância?» é um quesito técnico pertinente.",
  "dicaProva": "Pergunta técnica: sim. Pergunta jurídica sobre culpa: não."
},

"autoral:10:7.1.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A vítima apresenta lesão recente e os ve",
  "gabarito": "A",
  "ideiaCentral": "Exame direto é o que recai sobre os próprios vestígios ainda disponíveis (CPP, art. 158).",
  "aprofundada": "Se a lesão é recente e os vestígios podem ser examinados pelo perito, trata-se de exame de corpo de delito direto. O art. 158 exige o exame de corpo de delito, direto ou indireto, quando a infração deixa vestígios.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Direto e indireto",
    "colunas": [
      "Direto",
      "Indireto"
    ],
    "itens": [
      {
        "titulo": "Objeto",
        "valores": [
          "Os próprios vestígios",
          "Dados e documentos, quando o direto é impossível"
        ]
      },
      {
        "titulo": "Quando",
        "valores": [
          "Vestígios disponíveis",
          "Vestígios indisponíveis"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o perito examina diretamente a lesão ainda existente.",
  "alternativas": {
    "A": "Correta. Exame direto, realizado sobre os próprios vestígios.",
    "B": "Errada. O indireto não se baseia necessariamente apenas em testemunhas.",
    "C": "Errada. O exame documental não dispensa o físico quando os vestígios existem.",
    "D": "Errada. Não existe exame «presumido» sem vestígios.",
    "E": "Errada. Não é complementar antes do primeiro exame."
  },
  "exemplo": "Exame médico de uma lesão recente, feito pelo perito na própria vítima, é direto.",
  "dicaProva": "Direto = no próprio vestígio."
},

"autoral:10:7.1.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Os vestígios materiais desapareceram ant",
  "gabarito": "A",
  "ideiaCentral": "Se os vestígios desaparecem, a prova testemunhal pode suprir a falta do exame (CPP, art. 167).",
  "aprofundada": "O art. 167 do CPP admite que a prova testemunhal supra a falta do exame de corpo de delito quando os vestígios tiverem desaparecido. A regra não torna a confissão nem a prisão substitutas automáticas da perícia.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Art. 167",
    "itens": [
      "Vestígios desapareceram",
      "Exame direto impossível",
      "Prova testemunhal pode suprir",
      "Confissão e prisão não substituem a perícia automaticamente"
    ]
  },
  "porQueGabarito": "Porque o art. 167 permite a prova testemunhal quando os vestígios desapareceram.",
  "alternativas": {
    "A": "Correta. A prova testemunhal pode suprir a falta do exame.",
    "B": "Errada. A confissão não é suficiente em qualquer caso.",
    "C": "Errada. O desaparecimento não torna o fato inexistente.",
    "D": "Errada. A materialidade continua a ser apurada.",
    "E": "Errada. A prisão cautelar não substitui o exame."
  },
  "exemplo": "Passados anos, a lesão cicatrizou: testemunhas podem comprovar a materialidade.",
  "dicaProva": "Vestígios sumiram? Testemunhas suprem, e a confissão sozinha não."
},

"autoral:10:7.1.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "O juiz analisa laudo pericial produzido ",
  "gabarito": "A",
  "ideiaCentral": "O juiz não fica adstrito ao laudo: aceita ou rejeita, no todo ou em parte, de forma fundamentada (CPP, art. 182).",
  "aprofundada": "O art. 182 estabelece que o juiz não fica adstrito ao laudo, podendo aceitá-lo ou rejeitá-lo, no todo ou em parte. A decisão deve ser fundamentada e considerar o conjunto probatório.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Valoração do laudo",
    "itens": [
      "Laudo regular é produzido",
      "Juiz avalia com as demais provas",
      "Aceita ou rejeita, no todo ou em parte",
      "Fundamenta a decisão"
    ]
  },
  "porQueGabarito": "Porque o art. 182 afasta a vinculação do juiz ao laudo.",
  "alternativas": {
    "A": "Correta. Não fica adstrito e pode aceitar ou rejeitar, fundamentando.",
    "B": "Errada. Não é sempre obrigado a seguir o laudo.",
    "C": "Errada. Não deve rejeitar todo laudo de perito oficial.",
    "D": "Errada. Não pode substituir o laudo por opinião sem razões.",
    "E": "Errada. Pode considerar a prova técnica."
  },
  "exemplo": "O juiz acolhe parte do laudo e afasta uma conclusão que contraria outras provas, explicando os motivos.",
  "dicaProva": "Laudo não vincula o juiz, mas ele precisa fundamentar."
},

"autoral:10:7.1.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um perito recebe pressão para alterar co",
  "gabarito": "A",
  "ideiaCentral": "O perito mantém independência técnica e não falseia documento por pressão externa.",
  "aprofundada": "A perícia deve ser técnica e fundamentada. O CPP, art. 160, exige laudo minucioso, e o Código de Ética Médica (Resolução CFM nº 2.217/2018) veda o documento médico falso ou tendencioso (art. 80). A pressão para alterar a conclusão não justifica a conduta.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Diante da pressão",
    "itens": [
      "Pressão para alterar a conclusão",
      "Manter método e achados",
      "Registrar o que foi constatado",
      "Sem falsear nem omitir"
    ]
  },
  "porQueGabarito": "Porque o laudo deve refletir método e achados, e não o interesse de quem pressiona.",
  "alternativas": {
    "A": "Correta. Manter independência e registrar a conclusão baseada em método e achados.",
    "B": "Errada. Não se altera o laudo por determinação da autoridade.",
    "C": "Errada. Não se omitem achados desfavoráveis.",
    "D": "Errada. Opinião pessoal não fundamentada não substitui evidência técnica.",
    "E": "Errada. Não se promete resultado antes de examinar."
  },
  "exemplo": "O perito resiste à pressão e documenta o que de fato encontrou.",
  "dicaProva": "Independência técnica: laudo conforme o achado, nunca conforme o interesse."
},

"autoral:10:7.1.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um profissional pretende divulgar em red",
  "gabarito": "A",
  "ideiaCentral": "O sigilo profissional proíbe revelar fato conhecido em razão da profissão, salvo justa causa, dever legal ou consentimento (CEM, art. 73).",
  "aprofundada": "O art. 73 do Código de Ética Médica (Resolução CFM nº 2.217/2018) veda revelar fato conhecido em razão do exercício profissional, salvo motivo justo, dever legal ou consentimento escrito do paciente. A requisição por autoridade não elimina o dever, e a divulgação em redes sociais não se justifica.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Sigilo",
    "colunas": [
      "Permitido",
      "Vedado"
    ],
    "itens": [
      {
        "titulo": "Revelar",
        "valores": [
          "Com motivo justo, dever legal ou consentimento",
          "Por curiosidade ou nas redes sociais"
        ]
      },
      {
        "titulo": "Dados identificáveis",
        "valores": [
          "Com autorização ou base legal",
          "Sem anonimização e sem justa causa"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a revelação de fato obtido na profissão é vedada, salvo as hipóteses éticas e legais.",
  "alternativas": {
    "A": "Correta. É vedada, ressalvadas as hipóteses éticas e legais (art. 73).",
    "B": "Errada. A informação obtida em perícia não é pública.",
    "C": "Errada. O dever de sigilo não desaparece com a requisição.",
    "D": "Errada. A divulgação em redes não é obrigatória.",
    "E": "Errada. Curiosidade acadêmica não autoriza revelar dados identificáveis."
  },
  "exemplo": "Postar fotos do exame com dados do periciado quebra o sigilo.",
  "dicaProva": "Sigilo: regra. Exceção só com justa causa, dever legal ou consentimento."
},

"autoral:10:7.1.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao responder quesitos, o perito descreve",
  "gabarito": "A",
  "ideiaCentral": "O perito analisa a matéria técnica; a responsabilidade penal é decisão judicial.",
  "aprofundada": "Ao responder quesitos, o perito descreve lesões e compatibilidade médico-legal. A conclusão jurídica sobre autoria, culpabilidade e sanção pertence ao juízo, que aprecia o conjunto probatório (CPP, arts. 159 e 160).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Divisão de papéis",
    "itens": [
      "Perito: análise técnico-científica",
      "Acusação e defesa: argumentos",
      "Juiz: aprecia as provas",
      "Culpa e pena: decisão judicial"
    ]
  },
  "porQueGabarito": "Porque o perito se limita à sua área técnica, e a responsabilidade penal é matéria jurisdicional.",
  "alternativas": {
    "A": "Correta. O perito limita-se à análise técnica.",
    "B": "Errada. O perito não declara culpa.",
    "C": "Errada. O laudo não substitui a sentença nem vincula o juiz.",
    "D": "Errada. O perito não decide a pena.",
    "E": "Errada. A conclusão jurídica não é da autoridade policial."
  },
  "exemplo": "O perito diz que a lesão é compatível com golpe de faca; quem decide se houve crime é o juiz.",
  "dicaProva": "Perito responde técnica; juiz decide culpa."
},

"autoral:10:7.1.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma infração deixa vestígios materiais e",
  "gabarito": "A",
  "ideiaCentral": "A confissão não supre o exame de corpo de delito quando há vestígios (CPP, art. 158).",
  "aprofundada": "Mesmo que o suspeito tenha confessado, se a infração deixou vestígios o exame de corpo de delito, direto ou indireto, é indispensável. O art. 158 do CPP impede que a confissão supra a falta do exame.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Confissão e exame",
    "itens": [
      "Infração deixa vestígios",
      "Suspeito confessa",
      "Exame ainda é indispensável",
      "Confissão não supre o exame"
    ]
  },
  "porQueGabarito": "Porque o art. 158 impõe o exame e proíbe a substituição pela confissão.",
  "alternativas": {
    "A": "Correta. O exame é indispensável e a confissão não o supre.",
    "B": "Errada. A confissão por escrito não substitui o exame.",
    "C": "Errada. O exame não depende da denúncia.",
    "D": "Errada. A autoridade não dispensa vestígios sem motivação.",
    "E": "Errada. A perícia não é facultativa só porque há suspeito."
  },
  "exemplo": "Mesmo com confissão em delegacia, o laudo de lesão corporal continua necessário.",
  "dicaProva": "Confissão nunca supre corpo de delito."
},

"autoral:10:7.1.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Na comarca não há perito oficial disponí",
  "gabarito": "A",
  "ideiaCentral": "Na falta de perito oficial, o exame é feito por duas pessoas idôneas com diploma superior e habilitação técnica (CPP, art. 159, § 1º).",
  "aprofundada": "Quando não há perito oficial disponível, o art. 159, § 1º, prevê o exame por duas pessoas idôneas, portadoras de diploma de curso superior e com habilitação técnica relacionada à natureza do exame.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Perito não oficial",
    "itens": [
      {
        "rotulo": "Quantidade",
        "texto": "Duas pessoas"
      },
      {
        "rotulo": "Idoneidade",
        "texto": "Pessoas idôneas"
      },
      {
        "rotulo": "Formação",
        "texto": "Diploma de curso superior"
      },
      {
        "rotulo": "Habilitação",
        "texto": "Relacionada à natureza do exame"
      }
    ]
  },
  "porQueGabarito": "Porque o art. 159, § 1º, exige duas pessoas idôneas com diploma e habilitação técnica.",
  "alternativas": {
    "A": "Correta. Duas pessoas idôneas, com diploma superior e habilitação técnica.",
    "B": "Errada. Testemunha sem requisito de formação não pode peritar.",
    "C": "Errada. Agente público sem conhecimento técnico não serve.",
    "D": "Errada. O delegado não emite laudo médico.",
    "E": "Errada. Perito particular sem habilitação não atende à lei."
  },
  "exemplo": "Na cidade sem perito oficial, o juiz nomeia dois engenheiros idôneos para um exame de engenharia.",
  "dicaProva": "Duas pessoas, idôneas, com diploma superior e habilitação técnica."
},

"autoral:10:7.1.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um vestígio biológico é recolhido e tran",
  "gabarito": "A",
  "ideiaCentral": "Cadeia de custódia documenta a trajetória do vestígio (CPP, arts. 158-A a 158-F).",
  "aprofundada": "A cadeia de custódia documenta a história cronológica do vestígio e permite rastrear posse e manuseio. Isso preserva a confiança na origem e na integridade do material. Ela não substitui o exame pericial, e o registro das transferências não é facultativo.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Por que rastrear",
    "itens": [
      "Vestígio é recolhido",
      "Transferido entre unidades",
      "Cada manuseio é registrado",
      "Permite avaliar origem e integridade"
    ]
  },
  "porQueGabarito": "Porque os arts. 158-A a 158-F exigem documentação para preservar e rastrear a trajetória do vestígio.",
  "alternativas": {
    "A": "Correta. Documenta a história cronológica e permite rastrear posse e manuseio.",
    "B": "Errada. Ser recolhido por agente público não valida a prova por si.",
    "C": "Errada. O registro da transferência não é facultativo.",
    "D": "Errada. A cadeia de custódia não substitui o exame pericial.",
    "E": "Errada. A rastreabilidade não serve apenas para o prazo do inquérito."
  },
  "exemplo": "Um frasco com sangue é lacrado, etiquetado e registrado a cada passagem entre unidades.",
  "dicaProva": "Cadeia de custódia = rastreabilidade do vestígio."
},

"autoral:10:7.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em perícia antropológica, a equipe compa",
  "gabarito": "A",
  "ideiaCentral": "Identidade é o conjunto de características que individualiza a pessoa; identificação é o processo técnico de estabelecê-la.",
  "aprofundada": "Em perícia antropológica, a equipe compara características dos remanescentes com dados de uma pessoa desaparecida. A identidade é o conjunto de características individualizadoras, e a identificação é o processo técnico para reconhecê-la. A Lei nº 12.037/2009 disciplina a identificação criminal, e o CPP, art. 6º, VIII, prevê providência de identificação do indiciado.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Identidade e identificação",
    "colunas": [
      "Identidade",
      "Identificação"
    ],
    "itens": [
      {
        "titulo": "O que é",
        "valores": [
          "Conjunto de características que individualiza",
          "Processo técnico de reconhecer a identidade"
        ]
      },
      {
        "titulo": "Natureza",
        "valores": [
          "Qualidade da pessoa",
          "Procedimento pericial"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque identidade é o conjunto individualizador, e identificação é o processo técnico de estabelecê-lo.",
  "alternativas": {
    "A": "Correta. Identidade individualiza; identificação é o processo técnico.",
    "B": "Errada. Inverte os conceitos.",
    "C": "Errada. Há distinção entre os termos.",
    "D": "Errada. A identidade não depende só de documento civil.",
    "E": "Errada. Identificação não atribui culpabilidade."
  },
  "exemplo": "Comparar a arcada dentária de um esqueleto com a ficha odontológica de um desaparecido é identificar.",
  "dicaProva": "Identidade = o que a pessoa é. Identificação = processo para reconhecê-la."
},

"autoral:10:7.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "O exame de restos mortais produz estimat",
  "gabarito": "A",
  "ideiaCentral": "Estimativas de sexo, idade e estatura ajudam, mas podem não bastar para identificação individual positiva.",
  "aprofundada": "Esses dados formam o perfil biológico e restringem o universo de busca, mas não equivalem necessariamente a identificação individual. A conclusão deve ser compatível com a força discriminatória dos métodos e dos dados comparativos disponíveis.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Do perfil à identificação",
    "itens": [
      "Estimativa de sexo, idade e estatura",
      "Perfil biológico restringe a busca",
      "Comparação com dados individuais",
      "Só então, identificação individual positiva"
    ]
  },
  "porQueGabarito": "Porque o perfil biológico não é, por si só, individualizador.",
  "alternativas": {
    "A": "Correta. Auxiliam, mas isoladamente podem não bastar.",
    "B": "Errada. A estimativa de sexo não comprova identidade individual.",
    "C": "Errada. A estatura não substitui os demais métodos.",
    "D": "Errada. A falta de documento não torna impossível a identificação científica.",
    "E": "Errada. O perfil biológico não determina autoria de crime."
  },
  "exemplo": "Saber que os restos são de um homem adulto de 1,75 m não diz quem ele era.",
  "dicaProva": "Perfil biológico restringe; só dados individualizadores identificam."
},

"autoral:10:7.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma autoridade avalia método de identifi",
  "gabarito": "A",
  "ideiaCentral": "A identificação criminal tem lei própria e pode ser datiloscópica e fotográfica (Lei nº 12.037/2009).",
  "aprofundada": "A Lei nº 12.037/2009 disciplina a identificação criminal e prevê os processos datiloscópico e fotográfico, nas hipóteses e com as garantias legais. Esses procedimentos não substituem a apuração do fato nem se aplicam a qualquer pessoa sem previsão legal.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Identificação criminal",
    "colunas": [
      "Pode",
      "Não pode"
    ],
    "itens": [
      {
        "titulo": "Processos",
        "valores": [
          "Datiloscópico e fotográfico",
          "Método invasivo sem previsão legal"
        ]
      },
      {
        "titulo": "Quando",
        "valores": [
          "Nas hipóteses legais",
          "Para toda pessoa com documento civil"
        ]
      },
      {
        "titulo": "Finalidade",
        "valores": [
          "Individualizar",
          "Substituir a investigação"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a lei própria prevê esses processos dentro das hipóteses e garantias legais.",
  "alternativas": {
    "A": "Correta. Disciplinada em lei própria, com processos datiloscópico e fotográfico.",
    "B": "Errada. Não é obrigatória para todo portador de documento civil.",
    "C": "Errada. Não pode ser feita por método invasivo sem previsão.",
    "D": "Errada. Não substitui a investigação de autoria e materialidade.",
    "E": "Errada. Não consiste só em colher declarações."
  },
  "exemplo": "Colheita de impressões digitais e fotografia do investigado nas hipóteses legais.",
  "dicaProva": "Identificação criminal: lei própria, hipóteses taxativas, garantias."
},

"autoral:10:7.2.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa apresenta documento civil vál",
  "gabarito": "A",
  "ideiaCentral": "Quem é civilmente identificado, em regra, não se submete à identificação criminal (Lei nº 12.037/2009, art. 1º).",
  "aprofundada": "O art. 1º da Lei nº 12.037/2009 prevê que o civilmente identificado não será submetido a identificação criminal, salvo nas hipóteses legais do art. 3º. Identificação não se confunde com indiciamento.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Regra e exceção",
    "itens": [
      "Documento civil válido apresentado",
      "Regra: sem identificação criminal",
      "Exceções: art. 3º",
      "Identificação não é indiciamento"
    ]
  },
  "porQueGabarito": "Porque a regra do art. 1º protege quem tem identificação civil, ressalvadas as exceções do art. 3º.",
  "alternativas": {
    "A": "Correta. Não será submetida, ressalvadas as hipóteses do art. 3º.",
    "B": "Errada. Nem todo investigado deve ser fotografado e datiloscopado.",
    "C": "Errada. A identificação civil, em regra, afasta a criminal.",
    "D": "Errada. A autoridade não ignora documento válido sem fundamento.",
    "E": "Errada. Identificação criminal não é sinônimo de indiciamento."
  },
  "exemplo": "Quem apresenta RG válido, em regra, não precisa fazer identificação criminal.",
  "dicaProva": "Civilmente identificado: regra é não identificar criminalmente."
},

"autoral:10:7.2.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Embora o investigado apresente documento",
  "gabarito": "A",
  "ideiaCentral": "O art. 3º lista as hipóteses em que cabe identificação criminal mesmo com documento civil.",
  "aprofundada": "Fundada suspeita de falsificação ou de uso de documentos distintos por diferentes pessoas é hipótese que o art. 3º da Lei nº 12.037/2009 admite para identificação criminal, mesmo com documento civil. Cada hipótese deve observar seus requisitos legais.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Exceção do art. 3º",
    "itens": [
      "Documento civil apresentado",
      "Há fundada suspeita de falsificação ou de documentos distintos",
      "Hipótese legal do art. 3º",
      "Identificação criminal com observância dos requisitos"
    ]
  },
  "porQueGabarito": "Porque a exceção só é válida dentro das hipóteses e requisitos do art. 3º.",
  "alternativas": {
    "A": "Correta. Nas hipóteses do art. 3º, observados os requisitos.",
    "B": "Errada. Não ocorre automaticamente em qualquer abordagem.",
    "C": "Errada. Não depende de condenação definitiva.",
    "D": "Errada. Diante de hipótese legal, não depende só do consentimento.",
    "E": "Errada. Não é consequência necessária de toda notícia-crime."
  },
  "exemplo": "Dois documentos com o mesmo nome e fotos diferentes justificam a identificação criminal.",
  "dicaProva": "Exceção do art. 3º: só nas hipóteses legais."
},

"autoral:10:7.2.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "No procedimento de identificação crimina",
  "gabarito": "A",
  "ideiaCentral": "Os processos de identificação criminal são o datiloscópico e o fotográfico (Lei nº 12.037/2009, art. 5º).",
  "aprofundada": "O art. 5º da Lei nº 12.037/2009 prevê os processos datiloscópico e fotográfico, observadas as normas e hipóteses legais. Não determina coleta indiscriminada de dados biométricos nem DNA obrigatório de todos os investigados.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Meios de identificação criminal",
    "colunas": [
      "Previstos no art. 5º",
      "Não previstos como regra"
    ],
    "itens": [
      {
        "titulo": "Processos",
        "valores": [
          "Datiloscópico e fotográfico",
          "DNA obrigatório de todos"
        ]
      },
      {
        "titulo": "Coleta",
        "valores": [
          "Com hipótese e finalidade legal",
          "Irrestrita"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 5º prevê esses dois processos.",
  "alternativas": {
    "A": "Correta. Identificação datiloscópica e fotográfica (art. 5º).",
    "B": "Errada. Confissão e reconhecimento informal não são os únicos métodos.",
    "C": "Errada. O DNA não é obrigatório para todos os investigados.",
    "D": "Errada. Declaração de antecedentes sem conferência não identifica.",
    "E": "Errada. Não se coletam dados biométricos sem hipótese e finalidade."
  },
  "exemplo": "Impressões digitais e fotografia do investigado nas hipóteses do art. 3º.",
  "dicaProva": "Art. 5º: datiloscopia e fotografia."
},

"autoral:10:7.2.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A identificação judiciária busca individ",
  "gabarito": "A",
  "ideiaCentral": "A identificação criminal de quem já tem documento civil é exceção e só cabe nas hipóteses do art. 3º.",
  "aprofundada": "A Lei nº 12.037/2009 protege a pessoa civilmente identificada contra a identificação criminal indiscriminada (art. 1º) e admite exceções taxativas no art. 3º. A medida serve para identificar e não comprova culpabilidade.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Identificação judiciária",
    "itens": [
      "Pessoa civilmente identificada",
      "Regra: sem identificação criminal",
      "Exceção: hipóteses do art. 3º",
      "Identificar não é provar culpa"
    ]
  },
  "porQueGabarito": "Porque a identificação criminal do civilmente identificado é excepcional e limitada às hipóteses do art. 3º.",
  "alternativas": {
    "A": "Correta. É excepcional e deve se enquadrar nas hipóteses do art. 3º.",
    "B": "Errada. Não é obrigatória para todos os cidadãos em qualquer procedimento.",
    "C": "Errada. O documento civil válido é relevante e, em regra, evita a identificação criminal.",
    "D": "Errada. A identificação não equivale a prova de culpa.",
    "E": "Errada. A coleta deve ter finalidade identificadora."
  },
  "exemplo": "Quem tem RG válido normalmente não é fotografado e datiloscopado no procedimento, salvo hipótese legal.",
  "dicaProva": "Identificação criminal ≠ prova de culpa; é exceção."
},

"autoral:10:7.2.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A autoridade considera a identificação c",
  "gabarito": "A",
  "ideiaCentral": "A identificação criminal por ser essencial às investigações depende de despacho da autoridade judiciária (art. 3º, IV).",
  "aprofundada": "O art. 3º, IV, da Lei nº 12.037/2009 admite a identificação quando for essencial às investigações policiais, mediante despacho da autoridade judiciária competente, que pode decidir de ofício ou mediante representação nos termos legais. Não é automática nem decidida só pela equipe pericial.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Art. 3º, IV",
    "itens": [
      "Identificação é essencial às investigações",
      "Representação da autoridade policial, do MP ou da defesa, ou ofício",
      "Despacho do juiz competente",
      "Identificação criminal autorizada"
    ]
  },
  "porQueGabarito": "Porque a exceção do inciso IV exige despacho da autoridade judiciária competente.",
  "alternativas": {
    "A": "Correta. Depende de despacho da autoridade judiciária competente.",
    "B": "Errada. Não é obrigatória para todo investigado sem hipótese legal.",
    "C": "Errada. Não depende exclusivamente da vontade da equipe pericial.",
    "D": "Errada. Não pode ser usada como punição antecipada.",
    "E": "Errada. Não substitui a demonstração dos fatos investigados."
  },
  "exemplo": "A polícia considera a identificação criminal necessária e a representa ao juiz, que decide.",
  "dicaProva": "Inciso IV: essencial às investigações + despacho judicial."
},

"autoral:10:7.2.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após arquivamento definitivo do inquérit",
  "gabarito": "A",
  "ideiaCentral": "Após arquivamento ou trânsito em julgado, o indiciado ou réu pode pedir a retirada da identificação fotográfica (art. 7º).",
  "aprofundada": "O art. 7º da Lei nº 12.037/2009 faculta ao indiciado ou réu, nos casos legais e após o arquivamento definitivo ou o trânsito em julgado, requerer a retirada da identificação fotográfica dos autos, apresentando prova de sua identificação civil.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Retirada da foto",
    "itens": [
      "Inquérito arquivado definitivamente",
      "Pessoa civilmente identificada",
      "Requerimento com prova da identificação civil",
      "Retirada da identificação fotográfica dos autos"
    ]
  },
  "porQueGabarito": "Porque o art. 7º garante esse direito após o arquivamento ou a decisão final.",
  "alternativas": {
    "A": "Correta. Pode requerer a retirada da identificação fotográfica, com prova de identificação civil.",
    "B": "Errada. A identificação não torna pública a vida privada.",
    "C": "Errada. Os registros não podem ser divulgados para constranger.",
    "D": "Errada. A coleta não elimina a presunção de inocência.",
    "E": "Errada. A lei limita a manutenção dos dados."
  },
  "exemplo": "Arquivado o inquérito, o investigado pede que sua foto saia dos autos.",
  "dicaProva": "Art. 7º: retirada da foto após arquivamento ou trânsito em julgado."
},

"autoral:10:7.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A traumatologia médico-legal examina les",
  "gabarito": "A",
  "ideiaCentral": "A lesão corporal (CP, art. 129) ofende a integridade corporal ou a saúde de outrem.",
  "aprofundada": "A traumatologia médico-legal estuda lesões produzidas por agentes externos e suas repercussões jurídicas. Quando há ofensa à integridade corporal ou à saúde, o tipo de referência é a lesão corporal, e a classificação depende dos elementos e das consequências demonstrados.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Traumatologia e tipo penal",
    "colunas": [
      "Perícia",
      "Tipo penal"
    ],
    "itens": [
      {
        "titulo": "Papel",
        "valores": [
          "Documenta lesão e consequências",
          "Define a ofensa à integridade ou à saúde"
        ]
      },
      {
        "titulo": "Base",
        "valores": [
          "CPP, arts. 158 a 160",
          "CP, art. 129"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 129 tipifica a ofensa à integridade corporal ou à saúde.",
  "alternativas": {
    "A": "Correta. Lesão corporal, art. 129 do CP.",
    "B": "Errada. Furto é crime contra o patrimônio.",
    "C": "Errada. Falsidade documental exige documento.",
    "D": "Errada. Perigo comum não é a regra para lesão individual.",
    "E": "Errada. Homicídio consumado exige morte."
  },
  "exemplo": "Um corte no braço é ofensa à integridade corporal e pode ser classificado como lesão corporal.",
  "dicaProva": "Ofensa ao corpo ou à saúde: art. 129."
},

"autoral:10:7.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma perícia médico-legal descreve incapa",
  "gabarito": "A",
  "ideiaCentral": "Incapacidade para as ocupações habituais por mais de 30 dias é lesão grave (CP, art. 129, § 1º, I).",
  "aprofundada": "O art. 129, § 1º, I, qualifica como lesão corporal grave a incapacidade para as ocupações habituais por mais de trinta dias. A conclusão médico-legal deve ser documentada e compatibilizada com os elementos legais.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Lesão grave e gravíssima",
    "colunas": [
      "Grave (§ 1º)",
      "Gravíssima (§ 2º)"
    ],
    "itens": [
      {
        "titulo": "Incapacidade para ocupações habituais",
        "valores": [
          "Por mais de 30 dias",
          "—"
        ]
      },
      {
        "titulo": "Perda ou inutilização de membro, sentido ou função",
        "valores": [
          "—",
          "Sim (inciso III)"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a incapacidade por mais de trinta dias está prevista no art. 129, § 1º, I.",
  "alternativas": {
    "A": "Correta. Incapacidade para as ocupações habituais por mais de trinta dias.",
    "B": "Errada. Dor passageira, sem repercussão funcional, não é lesão grave.",
    "C": "Errada. Não exige morte instantânea.",
    "D": "Errada. Não exige incapacidade permanente para todo trabalho.",
    "E": "Errada. Não é dano material ao patrimônio."
  },
  "exemplo": "Vítima que fica 35 dias sem conseguir trabalhar tem lesão grave.",
  "dicaProva": "§ 1º, I: mais de trinta dias de incapacidade."
},

"autoral:10:7.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "A perícia constata lesão, mas a investig",
  "gabarito": "A",
  "ideiaCentral": "Constatar a lesão não prova automaticamente quem a causou.",
  "aprofundada": "O laudo documenta achados e aspectos técnicos (CPP, art. 160). A análise deve descrever os achados, o mecanismo compatível e as limitações, sem confundir a constatação da lesão com prova de autoria. Autoria e nexo jurídico são apreciados no conjunto probatório, e a condenação cabe ao juiz.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Do achado à autoria",
    "itens": [
      "Perícia constata a lesão",
      "Descreve mecanismo compatível e limitações",
      "Conjunto probatório avalia autoria e nexo",
      "Juiz decide"
    ]
  },
  "porQueGabarito": "Porque o laudo indica o que foi constatado, mas não identifica o autor.",
  "alternativas": {
    "A": "Correta. Descrever achados, mecanismo e limitações, sem presumir autoria.",
    "B": "Errada. Não se presume autoria de quem estava próximo.",
    "C": "Errada. O tipo de lesão não prova a culpabilidade.",
    "D": "Errada. O nexo causal não é dispensado.",
    "E": "Errada. O perito não decide a condenação."
  },
  "exemplo": "A lesão é compatível com golpe de barra de ferro, mas isso não diz quem a empunhava.",
  "dicaProva": "Lesão ≠ autoria."
},

"autoral:10:7.3.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após agressão, a vítima fica incapaz de ",
  "gabarito": "A",
  "ideiaCentral": "Incapacidade para ocupações habituais por 35 dias é lesão grave (art. 129, § 1º, I).",
  "aprofundada": "O art. 129, § 1º, I, do CP prevê como grave a lesão que gera incapacidade para as ocupações habituais por mais de trinta dias. Trinta e cinco dias superam esse limite. A duração e o nexo devem ser demonstrados tecnicamente.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Contando dias",
    "itens": [
      "Agressão",
      "Incapacidade por 35 dias",
      "Mais de 30: lesão grave",
      "Art. 129, § 1º, I"
    ]
  },
  "porQueGabarito": "Porque 35 dias superam o limite de trinta fixado pelo inciso I do § 1º.",
  "alternativas": {
    "A": "Correta. Art. 129, § 1º, I.",
    "B": "Errada. O § 2º trata de lesões gravíssimas, como deformidade permanente.",
    "C": "Errada. O art. 121 é homicídio, que exige morte.",
    "D": "Errada. O § 3º trata de lesão seguida de morte.",
    "E": "Errada. O art. 155 é furto."
  },
  "exemplo": "Vítima agredida não consegue exercer sua profissão por 35 dias.",
  "dicaProva": "Mais de 30 dias = grave. Até 30, em regra, lesão leve."
},

"autoral:10:7.3.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A agressão causa perda permanente da fun",
  "gabarito": "A",
  "ideiaCentral": "Perda ou inutilização de membro, sentido ou função é lesão gravíssima (CP, art. 129, § 2º, III).",
  "aprofundada": "A perda permanente da função de um membro, sem morte da vítima, enquadra-se na lesão gravíssima do art. 129, § 2º, III. A perícia documenta a consequência, e o enquadramento jurídico considera a prova e o dispositivo legal.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Graus de lesão",
    "colunas": [
      "Grave (§ 1º)",
      "Gravíssima (§ 2º)"
    ],
    "itens": [
      {
        "titulo": "Exemplo",
        "valores": [
          "Incapacidade por mais de 30 dias; perigo de vida",
          "Perda ou inutilização de membro, sentido ou função"
        ]
      },
      {
        "titulo": "Gravidade",
        "valores": [
          "Média",
          "Maior"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a perda ou inutilização de membro, sentido ou função é hipótese do § 2º, III.",
  "alternativas": {
    "A": "Correta. Perda ou inutilização de membro, sentido ou função.",
    "B": "Errada. Incapacidade temporária por poucos dias não é gravíssima.",
    "C": "Errada. Dor sem alteração funcional não se enquadra.",
    "D": "Errada. A incapacidade por mais de trinta dias é lesão grave, e não a única hipótese de gravíssima.",
    "E": "Errada. A morte sem dolo homicida é lesão seguida de morte."
  },
  "exemplo": "Um acidente doloso deixa a vítima sem o movimento de um braço de forma permanente.",
  "dicaProva": "Perda de membro, sentido ou função: gravíssima."
},

"autoral:10:7.3.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "O laudo médico-legal descreve situação c",
  "gabarito": "A",
  "ideiaCentral": "Perigo de vida é lesão grave (CP, art. 129, § 1º, II).",
  "aprofundada": "O art. 129, § 1º, II, prevê como grave a lesão que resulta em perigo de vida. A conclusão depende de achados clínicos e periciais concretos, descritos no laudo conforme o art. 160 do CPP, ainda que a vítima se recupere.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Perigo de vida",
    "itens": [
      "Lesão com risco concreto de morte",
      "Achados clínicos e periciais descrevem o perigo",
      "Vítima pode se recuperar",
      "Art. 129, § 1º, II: lesão grave"
    ]
  },
  "porQueGabarito": "Porque o perigo concreto de vida é hipótese expressa do § 1º, II.",
  "alternativas": {
    "A": "Correta. Art. 129, § 1º, II.",
    "B": "Errada. O § 2º, IV, trata de deformidade permanente.",
    "C": "Errada. O § 3º trata de lesão seguida de morte.",
    "D": "Errada. O art. 121 não é aplicável automaticamente a toda lesão grave.",
    "E": "Errada. O art. 155 é furto."
  },
  "exemplo": "A lesão no tórax coloca a vítima em risco real de morte, mas ela sobrevive.",
  "dicaProva": "Perigo de vida = § 1º, II (grave)."
},

"autoral:10:7.3.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma lesão apresenta equimose e edema apó",
  "gabarito": "A",
  "ideiaCentral": "Instrumento contundente age por impacto ou compressão e produz contusão e equimose.",
  "aprofundada": "A equimose e o edema após impacto por superfície romba indicam ação contundente. O instrumento contundente atua por impacto ou compressão e pode produzir contusão, equimose e outras lesões sem gume cortante. O perito descreve a morfologia e os achados (CPP, art. 160).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Energias mecânicas",
    "colunas": [
      "Contundente",
      "Cortante",
      "Perfurante"
    ],
    "itens": [
      {
        "titulo": "Atuação",
        "valores": [
          "Impacto ou compressão",
          "Deslizamento do gume",
          "Ponta"
        ]
      },
      {
        "titulo": "Lesão típica",
        "valores": [
          "Contusão, equimose",
          "Ferida de bordas regulares",
          "Orifício com trajeto profundo"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque equimose e edema após impacto por superfície romba são típicos da ação contundente.",
  "alternativas": {
    "A": "Correta. Contundente.",
    "B": "Errada. O cortante produz ferida de gume e bordas regulares.",
    "C": "Errada. O perfurante atua por ponta estreita.",
    "D": "Errada. O cáustico decorre de contato corrosivo.",
    "E": "Errada. Radiante seria energia eletromagnética."
  },
  "exemplo": "Um soco ou uma pedrada deixam equimose sem corte.",
  "dicaProva": "Superfície romba = contundente."
},

"autoral:10:7.3.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "O exame observa ferida linear, com borda",
  "gabarito": "A",
  "ideiaCentral": "Ferida linear com bordas nítidas indica ação cortante.",
  "aprofundada": "A ação cortante decorre do gume que desliza sobre os tecidos e tende a produzir ferida linear de bordas regulares. A classificação médico-legal deve se fundamentar na descrição objetiva do exame (CPP, art. 160).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Ação cortante",
    "itens": [
      "Instrumento com gume",
      "Deslizamento sobre os tecidos",
      "Ferida linear, bordas nítidas",
      "Classificação: ação cortante"
    ]
  },
  "porQueGabarito": "Porque a ferida linear de bordas nítidas é a assinatura do gume.",
  "alternativas": {
    "A": "Correta. Cortante, pelo deslizamento do gume sobre os tecidos.",
    "B": "Errada. A contundente não é «sem solução de continuidade» necessariamente, e aqui há gume.",
    "C": "Errada. Perfurante atua por ponta, sem gume predominante.",
    "D": "Errada. Asfixiante é impedimento da ventilação.",
    "E": "Errada. Térmica é calor."
  },
  "exemplo": "Um corte de bisturi ou de faca de lâmina afiada.",
  "dicaProva": "Gume + bordas nítidas = cortante."
},

"autoral:10:7.3.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma ferida apresenta pequeno orifício de",
  "gabarito": "A",
  "ideiaCentral": "Pequeno orifício com trajeto profundo indica ação perfurante.",
  "aprofundada": "O instrumento perfurante atua principalmente por ponta e pode produzir orifício pequeno com trajeto profundo. A perícia descreve o padrão e suas limitações, sem atribuir autoria apenas pelo formato da lesão (CPP, art. 160).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Ação perfurante",
    "itens": [
      "Instrumento de ponta estreita",
      "Orifício de entrada pequeno",
      "Trajeto profundo",
      "Classificação: ação perfurante"
    ]
  },
  "porQueGabarito": "Porque orifício pequeno e trajeto profundo são típicos de objeto de ponta.",
  "alternativas": {
    "A": "Correta. Perfuração por instrumento perfurante, avaliada pelo trajeto.",
    "B": "Errada. Nem toda lesão com orifício tem gume.",
    "C": "Errada. Contusão simples não tem solução de continuidade.",
    "D": "Errada. A profundidade do trajeto não indica queimadura elétrica.",
    "E": "Errada. Nada indica substância química."
  },
  "exemplo": "Uma punhalada com objeto de ponta fina, sem gume.",
  "dicaProva": "Ponta = perfurante; gume = cortante; impacto = contundente."
},

"autoral:10:7.3.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após contato com substância corrosiva, a",
  "gabarito": "A",
  "ideiaCentral": "Destruição tecidual após contato com substância corrosiva sugere agente químico cáustico.",
  "aprofundada": "Os agentes cáusticos causam lesões químicas por contato corrosivo ou irritante. O exame deve documentar a substância, a via de contato, a extensão e a evolução. A classificação jurídica pode considerar o art. 129 do CP.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Lesão cáustica",
    "itens": [
      "Contato com substância corrosiva",
      "Destruição tecidual localizada",
      "Documentar substância, via, extensão e evolução",
      "Classificação jurídica no art. 129"
    ]
  },
  "porQueGabarito": "Porque a destruição por substância corrosiva deve ser investigada como ação química cáustica.",
  "alternativas": {
    "A": "Correta. Agente químico cáustico, com documentação de substância, via, extensão e evolução.",
    "B": "Errada. Instrumento cortante não se aplica a lesão corrosiva.",
    "C": "Errada. Energia contundente exigiria impacto.",
    "D": "Errada. Asfixia por constrição cervical não é o caso.",
    "E": "Errada. Nem toda necrose decorre de corrente elétrica."
  },
  "exemplo": "Ácido derramado na pele provoca destruição do tecido.",
  "dicaProva": "Corrosão = cáustico (energia química)."
},

"autoral:10:7.3.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Há suspeita de exposição a substância tó",
  "gabarito": "A",
  "ideiaCentral": "Sintomas isolados não identificam agente nem dose: integre história, exame clínico e laboratório.",
  "aprofundada": "Em suspeita de exposição a substância tóxica, a avaliação toxicológica correlaciona exposição, achados clínicos e exames analíticos. Sinais isolados não identificam necessariamente agente ou dose. A rastreabilidade do material segue o art. 160 e os arts. 158-A a 158-F do CPP.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Avaliação toxicológica",
    "itens": [
      "História de exposição",
      "Exame clínico",
      "Exames laboratoriais",
      "Limites de interpretação e cadeia de custódia"
    ]
  },
  "porQueGabarito": "Porque a conclusão exige integrar exposição, clínica e laboratório, com custódia das amostras.",
  "alternativas": {
    "A": "Correta. Integrar história, exame clínico e laboratório, registrando limites e a cadeia de custódia.",
    "B": "Errada. Náusea isolada não define o envenenamento específico.",
    "C": "Errada. A análise laboratorial não é descartada.",
    "D": "Errada. O quadro clínico isolado não atribui autoria.",
    "E": "Errada. Cada substância tem efeitos e evolução próprios."
  },
  "exemplo": "Coletar sangue e urina, descrever o quadro clínico e relacionar com a história de exposição.",
  "dicaProva": "Toxicologia = clínica + laboratório + contexto."
},

"autoral:10:7.3.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "A perícia constata lesão produzida por s",
  "gabarito": "A",
  "ideiaCentral": "Perito descreve a lesão química e suas consequências; o enquadramento é decisão judicial.",
  "aprofundada": "O art. 129 do CP exige avaliar a ofensa e suas consequências para a classificação legal. O perito documenta achados e mecanismo com método técnico (CPP, art. 160). A autoria e o enquadramento final cabem à autoridade julgadora.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Quem faz o quê",
    "colunas": [
      "Perito",
      "Autoridade julgadora"
    ],
    "itens": [
      {
        "titulo": "Papel",
        "valores": [
          "Descreve lesão, mecanismo e consequências",
          "Enquadra e decide"
        ]
      },
      {
        "titulo": "Base",
        "valores": [
          "CPP, art. 160",
          "CP, art. 129"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o laudo subsidia a classificação do art. 129 sem substituir a decisão judicial.",
  "alternativas": {
    "A": "Correta. Descrever lesão, mecanismo e consequências, para confronto com o art. 129.",
    "B": "Errada. Nem todo contato químico é lesão gravíssima.",
    "C": "Errada. As consequências funcionais são relevantes.",
    "D": "Errada. A presença da substância não prova culpa penal.",
    "E": "Errada. O laudo não é dispensado por ser corrosiva."
  },
  "exemplo": "O perito descreve queimadura química e suas sequelas; o juiz decide a classificação penal.",
  "dicaProva": "Perito descreve; juiz classifica."
},

"autoral:10:7.3.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma vítima apresenta lesões compatíveis ",
  "gabarito": "A",
  "ideiaCentral": "Lesões por calor intenso são de energia térmica.",
  "aprofundada": "O calor é energia física capaz de produzir queimaduras. A perícia descreve a extensão, a profundidade, a distribuição e as repercussões, para relacioná-las ao art. 129 do CP quando pertinente, documentando o exame conforme o art. 160 do CPP.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Queimadura térmica",
    "itens": [
      "Exposição a calor intenso",
      "Descrever extensão e profundidade",
      "Descrever distribuição e repercussões",
      "Relacionar ao art. 129 se pertinente"
    ]
  },
  "porQueGabarito": "Porque o calor é energia térmica, e a investigação deve descrever a queimadura.",
  "alternativas": {
    "A": "Correta. Térmica, descrevendo extensão, profundidade e repercussões.",
    "B": "Errada. Energia mecânica perfurante não explica queimadura por calor.",
    "C": "Errada. Nem toda queimadura é química cáustica.",
    "D": "Errada. Barométrica exigiria variação de pressão.",
    "E": "Errada. Energia sonora não é a única capaz de causar lesão."
  },
  "exemplo": "Queimadura por vapor ou chama é térmica.",
  "dicaProva": "Calor = energia térmica."
},

"autoral:10:7.3.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após contato com corrente elétrica, a pe",
  "gabarito": "A",
  "ideiaCentral": "Marca cutânea discreta não exclui efeitos elétricos sistêmicos graves.",
  "aprofundada": "A eletricidade pode produzir efeitos sistêmicos além das marcas externas, como alteração cardíaca. A avaliação deve correlacionar história, exame clínico e dados técnicos. O laudo descreve o método e os achados, sem inferir intenção automaticamente.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Eletricidade e aparência",
    "colunas": [
      "Pele",
      "Corpo"
    ],
    "itens": [
      {
        "titulo": "Marca externa",
        "valores": [
          "Pode ser discreta",
          "—"
        ]
      },
      {
        "titulo": "Efeitos internos",
        "valores": [
          "—",
          "Podem ser graves (por exemplo, cardíacos)"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a gravidade não depende só da aparência da pele.",
  "alternativas": {
    "A": "Correta. A gravidade pode envolver efeitos sistêmicos e não depende só da aparência externa.",
    "B": "Errada. Marca discreta não exclui efeito relevante.",
    "C": "Errada. A eletricidade pode lesar sem queimadura extensa visível.",
    "D": "Errada. O exame da vítima continua necessário.",
    "E": "Errada. A corrente, por si só, não prova intenção."
  },
  "exemplo": "Descarga que deixa pouca marca na pele, mas provoca arritmia grave.",
  "dicaProva": "Eletricidade: marca pequena pode esconder dano grande."
},

"autoral:10:7.3.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um trabalhador apresenta barotrauma após",
  "gabarito": "A",
  "ideiaCentral": "Barotrauma é lesão por energia física de variação de pressão.",
  "aprofundada": "Variações de pressão ambiental, como em mergulho, podem produzir barotrauma. A perícia avalia a exposição e os achados clínicos e os registra tecnicamente (CPP, art. 160).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Barotrauma",
    "itens": [
      "Mudança rápida de pressão (mergulho)",
      "Energia física: variação de pressão",
      "Achados clínicos (por exemplo, ouvido)",
      "Registro técnico no laudo"
    ]
  },
  "porQueGabarito": "Porque a lesão decorre da variação de pressão atmosférica ou ambiental.",
  "alternativas": {
    "A": "Correta. Energia física por variação de pressão.",
    "B": "Errada. Nem toda dor de ouvido é cortante.",
    "C": "Errada. Não houve exposição química.",
    "D": "Errada. Energia sonora não é necessariamente a causa.",
    "E": "Errada. Não há constrição cervical."
  },
  "exemplo": "O mergulhador sobe rápido e sente dor e lesão no ouvido.",
  "dicaProva": "Pressão = barotrauma."
},

"autoral:10:7.3.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em exame necroscópico, há sulco cervical",
  "gabarito": "A",
  "ideiaCentral": "Enforcamento: o laço é tracionado pelo peso do corpo. Estrangulamento: força externa diversa do peso.",
  "aprofundada": "A distinção médico-legal central é o mecanismo da constrição. No enforcamento, o laço é tracionado pelo peso do corpo. No estrangulamento, a constrição decorre de força externa. O diagnóstico exige análise conjunta de achados e circunstâncias, documentada no laudo (CPP, art. 160).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Enforcamento e estrangulamento",
    "colunas": [
      "Enforcamento",
      "Estrangulamento"
    ],
    "itens": [
      {
        "titulo": "Força",
        "valores": [
          "Peso do corpo",
          "Força externa"
        ]
      },
      {
        "titulo": "Laço",
        "valores": [
          "Tracionado pelo peso",
          "Apertado por outra pessoa ou meio"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o mecanismo de constrição é o critério central.",
  "alternativas": {
    "A": "Correta. O mecanismo da força: peso do corpo ou força externa.",
    "B": "Errada. A cor da roupa não define a modalidade.",
    "C": "Errada. A presença de qualquer sulco não prova enforcamento.",
    "D": "Errada. A ausência de testemunhas não caracteriza estrangulamento.",
    "E": "Errada. A posição do cadáver, sozinha, não basta."
  },
  "exemplo": "Sulco ascendente e interrompido sugere enforcamento; sulco horizontal e contínuo sugere estrangulamento, avaliados com os demais achados.",
  "dicaProva": "Peso do corpo = enforcamento; força externa = estrangulamento."
},

"autoral:10:7.3.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um corpo é encontrado em meio líquido e ",
  "gabarito": "A",
  "ideiaCentral": "Achar o corpo na água não prova, por si só, que a morte foi afogamento.",
  "aprofundada": "A presença do cadáver em meio líquido não demonstra que o afogamento causou a morte. A conclusão exige correlacionar achados necroscópicos e circunstanciais, documentados em exame pericial (CPP, arts. 158 e 160). Pode ter havido morte anterior à submersão.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Afogamento: como concluir",
    "itens": [
      "Corpo encontrado na água",
      "Necropsia e achados",
      "Circunstâncias do local",
      "Só então, causa da morte"
    ]
  },
  "porQueGabarito": "Porque o achado na água, isoladamente, não estabelece a causa da morte.",
  "alternativas": {
    "A": "Correta. Não basta; é preciso correlacionar necropsia, circunstâncias e outros elementos.",
    "B": "Errada. Não prova necessariamente afogamento.",
    "C": "Errada. Não exclui morte anterior à submersão.",
    "D": "Errada. Não dispensa necropsia nem investigação do local.",
    "E": "Errada. Não permite determinar autoria sozinho."
  },
  "exemplo": "Alguém morto por outra causa pode ser jogado na água depois.",
  "dicaProva": "Corpo na água ≠ afogamento. Veja a necropsia."
},

"autoral:10:7.3.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em ambiente fechado, há suspeita de into",
  "gabarito": "A",
  "ideiaCentral": "O monóxido de carbono se liga à hemoglobina e compromete o transporte de oxigênio.",
  "aprofundada": "O monóxido de carbono forma carboxiemoglobina e compromete o transporte de oxigênio, podendo causar hipóxia. A conclusão depende de exames e do contexto, documentados conforme o art. 160 do CPP. O mecanismo isolado não determina a modalidade jurídica da morte.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Intoxicação por CO",
    "itens": [
      "CO inalado em ambiente fechado",
      "Liga-se à hemoglobina",
      "Formação de carboxiemoglobina",
      "Hipóxia: transporte de oxigênio comprometido"
    ]
  },
  "porQueGabarito": "Porque o CO compromete o transporte de oxigênio ao se ligar à hemoglobina.",
  "alternativas": {
    "A": "Correta. Pode comprometer o transporte de oxigênio e deve ser correlacionado com exames e circunstâncias.",
    "B": "Errada. Não é cáustico e não causa queimaduras cutâneas necessariamente.",
    "C": "Errada. Não atua por obstrução mecânica da traqueia.",
    "D": "Errada. Pode causar hipóxia em ambiente fechado.",
    "E": "Errada. Não permite confirmar suicídio ou homicídio sozinho."
  },
  "exemplo": "Vazamento de gás em um quarto fechado leva à intoxicação pelo CO.",
  "dicaProva": "CO + hemoglobina = menos oxigênio no sangue."
},

"autoral:10:7.3.6#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma lesão inicial desencadeia complicaçõ",
  "gabarito": "A",
  "ideiaCentral": "A análise dos efeitos do trauma considera a resposta orgânica e as complicações, ligadas ao trauma e às causas concorrentes.",
  "aprofundada": "Quando uma lesão inicial desencadeia complicações sistêmicas, a perícia deve considerar a resposta orgânica e as complicações fisiopatológicas, correlacionando-as ao trauma e a possíveis causas concorrentes. O laudo descreve método, evolução e limites causais (CPP, art. 160), sem concluir autoria só pela complicação.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Do trauma à complicação",
    "itens": [
      "Lesão inicial",
      "Resposta orgânica e complicações",
      "Correlação com o trauma",
      "Consideração de causas concorrentes e limites causais"
    ]
  },
  "porQueGabarito": "Porque a perícia deve ligar as complicações ao trauma sem ignorar causas concorrentes.",
  "alternativas": {
    "A": "Correta. Considerar resposta orgânica e complicações, correlacionando-as ao trauma e às causas concorrentes.",
    "B": "Errada. Não se limita à aparência externa.",
    "C": "Errada. A complicação posterior não rompe automaticamente o nexo.",
    "D": "Errada. Quem primeiro atendeu a vítima não responde automaticamente.",
    "E": "Errada. O histórico clínico e a evolução não são ignorados."
  },
  "exemplo": "Uma lesão abdominal leva a infecção generalizada: a perícia liga a infecção ao trauma.",
  "dicaProva": "Complicação posterior não rompe automaticamente o nexo."
},

"autoral:10:7.3.6#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma explosão produz, no mesmo evento, le",
  "gabarito": "A",
  "ideiaCentral": "Energias mistas atuam quando mais de uma modalidade de energia contribui para as lesões.",
  "aprofundada": "Numa explosão, o impacto mecânico e o calor atuam no mesmo evento. A análise pode reconhecer energias mistas e o laudo deve individualizar achados e mecanismos compatíveis (CPP, art. 160).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Explosão",
    "colunas": [
      "Impacto",
      "Calor"
    ],
    "itens": [
      {
        "titulo": "Energia",
        "valores": [
          "Mecânica",
          "Térmica"
        ]
      },
      {
        "titulo": "Lesão",
        "valores": [
          "Fraturas, contusões",
          "Queimaduras"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque duas modalidades de energia (impacto e calor) contribuíram para as lesões.",
  "alternativas": {
    "A": "Correta. Energias mistas.",
    "B": "Errada. A explosão não produz só ação cortante.",
    "C": "Errada. Não é exclusivamente química.",
    "D": "Errada. A falta de lesão dominante não significa ausência de energia traumática.",
    "E": "Errada. Não é natural: há energia traumática."
  },
  "exemplo": "Em explosão, a vítima tem fraturas por impacto e queimaduras por calor.",
  "dicaProva": "Mais de uma energia no mesmo evento: energias mistas."
},

"autoral:10:7.3.6#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após trauma, a vítima tinha doença preex",
  "gabarito": "A",
  "ideiaCentral": "Com doença preexistente, a perícia analisa a contribuição do trauma e da doença, explicando o nexo e as incertezas.",
  "aprofundada": "A perícia deve avaliar causas concorrentes e a relação entre trauma, condição preexistente e resultado, expondo fundamentos e limites no laudo (CPP, art. 160). A doença não autoriza presunção automática em qualquer sentido.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Doença preexistente",
    "itens": [
      "Trauma ocorre",
      "Doença preexistente pode influenciar",
      "Analisar a contribuição de cada fator",
      "Explicar nexo e incertezas"
    ]
  },
  "porQueGabarito": "Porque a conclusão deve ponderar trauma e doença, e não excluir nenhum dos dois por presunção.",
  "alternativas": {
    "A": "Correta. Analisar a contribuição do trauma e da condição preexistente e explicar nexo e incertezas.",
    "B": "Errada. Não se atribui tudo ao trauma sem examinar a doença.",
    "C": "Errada. Não se atribui tudo à doença sem considerar o evento.",
    "D": "Errada. Não se presume culpa do agente.",
    "E": "Errada. A existência de mais de um fator não impede conclusão fundamentada."
  },
  "exemplo": "Vítima cardiopata sofre agressão e morre: o laudo pondera o papel do trauma e da doença.",
  "dicaProva": "Causas concorrentes: ponderar, não presumir."
},

"autoral:10:7.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma perícia examina o cadáver, fenômenos",
  "gabarito": "A",
  "ideiaCentral": "Tanatologia médico-legal estuda a morte e os fenômenos cadavéricos com relevância pericial.",
  "aprofundada": "O exame do cadáver, dos fenômenos pós-morte e das circunstâncias relevantes para esclarecer a morte é objeto da tanatologia médico-legal. O exame de corpo de delito e a documentação seguem o CPP, arts. 158 e 160 a 164.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Ramos da medicina legal",
    "colunas": [
      "Ramo",
      "Objeto"
    ],
    "itens": [
      {
        "titulo": "Tanatologia",
        "valores": [
          "Morte e cadáver"
        ]
      },
      {
        "titulo": "Traumatologia",
        "valores": [
          "Lesões por agentes externos"
        ]
      },
      {
        "titulo": "Sexologia",
        "valores": [
          "Aspectos sexuais e reprodutivos"
        ]
      },
      {
        "titulo": "Psicopatologia forense",
        "valores": [
          "Saúde mental e capacidade"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o objeto descrito (cadáver, fenômenos pós-morte) é o da tanatologia.",
  "alternativas": {
    "A": "Correta. Tanatologia médico-legal.",
    "B": "Errada. A antropologia cultural não é o campo descrito.",
    "C": "Errada. A sexologia examina outros temas.",
    "D": "Errada. A psicopatologia avalia saúde mental.",
    "E": "Errada. A toxicologia industrial não exclui o exame de cadáveres, mas não é o campo geral descrito."
  },
  "exemplo": "Estudar rigidez, livores e causa da morte de um corpo encontrado.",
  "dicaProva": "Morte e cadáver: tanatologia."
},

"autoral:10:7.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em contexto de possível doação de órgãos",
  "gabarito": "A",
  "ideiaCentral": "Retirada de órgãos exige morte encefálica constatada por médicos fora das equipes de transplante (Lei nº 9.434/1997, art. 3º).",
  "aprofundada": "O art. 3º da Lei nº 9.434/1997 exige que o diagnóstico de morte encefálica seja constatado e registrado por dois médicos não participantes das equipes de remoção e transplante, mediante critérios clínicos e tecnológicos definidos em regulamento do Conselho Federal de Medicina.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Morte encefálica e doação",
    "itens": [
      "Suspeita de morte encefálica",
      "Dois médicos fora das equipes de transplante constatam e registram",
      "Critérios clínicos e tecnológicos regulamentados",
      "Só então, retirada post mortem"
    ]
  },
  "porQueGabarito": "Porque a lei exige constatação e registro por médicos que não integrem as equipes de remoção e transplante.",
  "alternativas": {
    "A": "Correta. Diagnóstico constatado e registrado por médicos não participantes das equipes, conforme critérios técnicos.",
    "B": "Errada. Familiar não declara a morte encefálica.",
    "C": "Errada. A equipe do transplante não faz o diagnóstico sozinha, sem registro.",
    "D": "Errada. Os critérios clínicos e regulamentares não são dispensados.",
    "E": "Errada. A retirada não começa antes da confirmação legal da morte."
  },
  "exemplo": "Dois médicos independentes confirmam a morte encefálica antes de qualquer retirada de órgãos.",
  "dicaProva": "Quem diagnostica morte encefálica não pode integrar a equipe de transplante."
},

"autoral:10:7.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "A necropsia descreve lesões e alterações",
  "gabarito": "A",
  "ideiaCentral": "A causa da morte se funda na necropsia, em exames e nas circunstâncias; causa e autoria são questões distintas.",
  "aprofundada": "A conclusão tanatológica adequada integra achados necroscópicos, exames complementares e circunstâncias, expondo limites e hipóteses alternativas. O laudo documenta o exame (CPP, art. 160). A causa médica não identifica automaticamente o autor.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Da necropsia à causa",
    "itens": [
      "Achados necroscópicos",
      "Exames complementares",
      "Circunstâncias do local e histórico",
      "Conclusão com limites e hipóteses alternativas"
    ]
  },
  "porQueGabarito": "Porque a conclusão deve integrar achados, exames e circunstâncias, sem presumir modalidade ou autoria.",
  "alternativas": {
    "A": "Correta. Integrar achados, exames e circunstâncias, expondo limites e hipóteses alternativas.",
    "B": "Errada. A posição do corpo, sozinha, não determina a modalidade da morte.",
    "C": "Errada. Lesão externa não implica homicídio sempre.",
    "D": "Errada. A documentação não é dispensada.",
    "E": "Errada. A causa médica não identifica o autor."
  },
  "exemplo": "O corpo de uma pessoa com ferida é examinado em conjunto com o local para avaliar se a morte foi acidental, suicida ou homicida.",
  "dicaProva": "Causa médica ≠ autoria."
},

"autoral:10:7.4.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "O exame busca estabelecer se ocorreu mor",
  "gabarito": "A",
  "ideiaCentral": "Tanatognose é o diagnóstico da morte.",
  "aprofundada": "Tanatognose é o diagnóstico médico-legal da morte. Busca estabelecer se ocorreu a morte e distinguir seus sinais de condições que podem simular a ausência de vida. A conclusão se baseia em sinais e exame técnico, documentados no laudo (CPP, art. 160).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Tanatognose e cronotanatognose",
    "colunas": [
      "Tanatognose",
      "Cronotanatognose"
    ],
    "itens": [
      {
        "titulo": "Pergunta",
        "valores": [
          "Houve morte?",
          "Há quanto tempo?"
        ]
      },
      {
        "titulo": "Objeto",
        "valores": [
          "Diagnóstico da morte",
          "Estimativa do intervalo pós-morte"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a investigação sobre a existência da morte é a tanatognose.",
  "alternativas": {
    "A": "Correta. Tanatognose, o diagnóstico da morte.",
    "B": "Errada. A cronotanatognose estima o tempo desde a morte.",
    "C": "Errada. Antropometria mede corpos de pessoas vivas.",
    "D": "Errada. A traumatologia estuda lesões.",
    "E": "Errada. A sexologia não determina a causa de toda morte violenta."
  },
  "exemplo": "O médico confirma a morte por sinais e exame, descartando condições que simulam ausência de vida.",
  "dicaProva": "Tanato (morte) + gnose (diagnóstico) = diagnóstico da morte."
},

"autoral:10:7.4.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em uma investigação, o perito avalia fen",
  "gabarito": "A",
  "ideiaCentral": "Cronotanatognose estima o tempo desde a morte, sempre com margem de incerteza.",
  "aprofundada": "Ao avaliar fenômenos cadavéricos, temperatura, ambiente e outras variáveis para estimar o intervalo pós-morte, o perito pratica a cronotanatognose. Ela não fornece necessariamente o horário exato: o perito explicita variáveis e limites no laudo (CPP, art. 160).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Cronotanatognose",
    "itens": [
      "Observar fenômenos cadavéricos",
      "Considerar temperatura e ambiente",
      "Estimar o intervalo desde a morte",
      "Declarar a margem de incerteza"
    ]
  },
  "porQueGabarito": "Porque a estimativa do intervalo pós-morte é o objeto da cronotanatognose.",
  "alternativas": {
    "A": "Correta. Cronotanatognose, com margem de incerteza.",
    "B": "Errada. A tanatognose diagnostica a morte, e não identifica civilmente.",
    "C": "Errada. A traumatologia estuda lesões e não estabelece a hora exata.",
    "D": "Errada. A identificação judiciária não calcula a hora da morte.",
    "E": "Errada. A antropologia cultural não determina causa jurídica."
  },
  "exemplo": "O perito estima que a morte ocorreu entre 12 e 24 horas antes do exame.",
  "dicaProva": "Cronotanatognose = tempo da morte, estimado."
},

"autoral:10:7.4.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Dois cadáveres apresentam fenômenos pós-",
  "gabarito": "A",
  "ideiaCentral": "A estimativa do intervalo pós-morte deve considerar variáveis ambientais e ser apresentada como estimativa técnica.",
  "aprofundada": "Os fenômenos usados na cronotanatognose sofrem influência ambiental e individual. A estimativa deve considerar essas variáveis e seus limites, com método descrito no laudo (CPP, art. 160). Corpos em ambientes diferentes não recebem o mesmo horário preciso.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Fatores de variação",
    "colunas": [
      "Ambiente",
      "Corpo"
    ],
    "itens": [
      {
        "titulo": "Exemplos",
        "valores": [
          "Temperatura, umidade",
          "Condições individuais"
        ]
      },
      {
        "titulo": "Efeito",
        "valores": [
          "Acelera ou retarda os fenômenos",
          "Altera a evolução"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o resultado é uma estimativa condicionada ao ambiente, e não um horário exato infalível.",
  "alternativas": {
    "A": "Correta. Considerar as variáveis ambientais e apresentar como estimativa técnica.",
    "B": "Errada. Não se ignora o ambiente.",
    "C": "Errada. Idade presumida não é critério único.",
    "D": "Errada. A autoridade policial não define sem exame.",
    "E": "Errada. O método e a incerteza devem ser expostos."
  },
  "exemplo": "Um corpo no frio se conserva diferente de um corpo no calor.",
  "dicaProva": "Estimativa, nunca hora exata infalível."
},

"autoral:10:7.4.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após a morte, surgem áreas de coloração ",
  "gabarito": "A",
  "ideiaCentral": "Livores cadavéricos são a hipóstase: sedimentação do sangue pela gravidade nas regiões declivosas.",
  "aprofundada": "Os livores, ou hipóstase cadavérica, são áreas violáceas nas regiões declivosas, decorrentes da sedimentação sanguínea após a morte. Sua distribuição e fixação podem auxiliar a análise da posição do corpo e do intervalo pós-morte, mas devem ser interpretadas com outros dados.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Livores",
    "itens": [
      "Parada da circulação",
      "Sangue sedimenta pela gravidade",
      "Manchas violáceas nas regiões declivosas",
      "Auxiliam estimar posição e tempo"
    ]
  },
  "porQueGabarito": "Porque a coloração violácea declive por sedimentação é o livor mortis.",
  "alternativas": {
    "A": "Correta. Livor mortis ou hipóstase cadavérica.",
    "B": "Errada. A rigidez é contração muscular, e não coloração.",
    "C": "Errada. A putrefação é decomposição tardia.",
    "D": "Errada. A saponificação não ocorre em todo cadáver.",
    "E": "Errada. A mumificação não é causada exclusivamente por água."
  },
  "exemplo": "Manchas arroxeadas nas costas de quem foi encontrado deitado de costas.",
  "dicaProva": "Livor = sangue que desce pela gravidade."
},

"autoral:10:7.4.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A rigidez cadavérica aparece após a mort",
  "gabarito": "A",
  "ideiaCentral": "A rigidez cadavérica auxilia a estimativa temporal, mas varia com o ambiente e o indivíduo.",
  "aprofundada": "A rigidez cadavérica é um fenômeno pós-morte que aparece, evolui e depois desaparece com a decomposição. Auxilia a estimar o tempo, mas sua evolução varia com condições ambientais e individuais. Não determina isoladamente horário exato nem causa jurídica.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Evolução da rigidez",
    "itens": [
      "Aparece após a morte",
      "Evolui",
      "Desaparece com a decomposição",
      "Variável conforme o ambiente e o indivíduo"
    ]
  },
  "porQueGabarito": "Porque o fenômeno é útil, mas variável, e não dá hora exata.",
  "alternativas": {
    "A": "Correta. Auxilia a estimativa, mas varia conforme condições ambientais e individuais.",
    "B": "Errada. Não indica hora exata sem margem de erro.",
    "C": "Errada. Não é prova isolada de homicídio.",
    "D": "Errada. Surge antes da putrefação avançada.",
    "E": "Errada. Sofre influência de temperatura e condição física."
  },
  "exemplo": "A rigidez de um corpo no calor evolui mais rápido que a de um corpo no frio.",
  "dicaProva": "Rigidez: evolutiva e variável."
},

"autoral:10:7.4.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "O cadáver apresenta alterações decorrent",
  "gabarito": "A",
  "ideiaCentral": "Putrefação é a decomposição cadavérica, de velocidade variável.",
  "aprofundada": "A putrefação é o processo de decomposição cadavérica, cuja velocidade varia com a temperatura, a umidade, o ambiente e as condições do corpo. Não fixa horário exato nem causa jurídica sem correlação pericial (CPP, art. 160).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Putrefação",
    "itens": [
      "Fase final dos fenômenos cadavéricos",
      "Decomposição progressiva dos tecidos",
      "Velocidade depende do ambiente e do corpo",
      "Não define sozinha hora ou causa da morte"
    ]
  },
  "porQueGabarito": "Porque a putrefação é um fenômeno destrutivo pós-morte de evolução variável.",
  "alternativas": {
    "A": "Correta. Fenômeno destrutivo pós-morte, de evolução variável.",
    "B": "Errada. Não permite determinar o minuto exato da morte.",
    "C": "Errada. Não é causada só por trauma mecânico.",
    "D": "Errada. Não prova morte violenta.",
    "E": "Errada. Não precede os sinais cadavéricos iniciais em todos os casos."
  },
  "exemplo": "Em clima quente e úmido a putrefação avança mais depressa.",
  "dicaProva": "Putrefação: tardia, variável, sem hora exata."
},

"autoral:10:7.4.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em morte violenta com vestígios, a necro",
  "gabarito": "A",
  "ideiaCentral": "O art. 162 do CPP regula a necropsia: exame interno e externo e regra de seis horas.",
  "aprofundada": "O art. 162 do CPP estabelece que a autópsia será feita pelo menos seis horas depois do óbito, salvo se os peritos, pela evidência dos sinais de morte, julgarem que possa ser feita antes, declarando-o no auto. Prevê também os exames interno e externo.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Art. 162",
    "itens": [
      "Morte violenta com vestígios",
      "Necropsia, com exame interno e externo",
      "Regra: pelo menos seis horas após o óbito",
      "Antecipação se os sinais de morte forem evidentes, declarada no auto"
    ]
  },
  "porQueGabarito": "Porque o art. 162 disciplina a necropsia e o prazo de seis horas.",
  "alternativas": {
    "A": "Correta. Art. 162, que prevê exame interno e externo e regra temporal.",
    "B": "Errada. O art. 302 trata de flagrante.",
    "C": "Errada. O art. 41 trata da denúncia.",
    "D": "Errada. O art. 129 do CP é lesão corporal.",
    "E": "Errada. O art. 5º da Lei nº 12.037/2009 trata da identificação criminal."
  },
  "exemplo": "Autópsia feita seis horas depois do óbito, regra geral.",
  "dicaProva": "Autópsia: art. 162, seis horas, salvo sinais evidentes."
},

"autoral:10:7.4.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Os peritos avaliam autópsia antes de tra",
  "gabarito": "A",
  "ideiaCentral": "A autópsia pode ser antecipada se os peritos, vendo sinais evidentes de morte, julgarem possível e declararem no auto.",
  "aprofundada": "A regra do art. 162 é a autópsia pelo menos seis horas depois do óbito. A exceção depende de três coisas: evidência dos sinais de morte, avaliação dos peritos e declaração dessa circunstância no auto.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Autópsia antecipada",
    "itens": [
      {
        "rotulo": "1",
        "texto": "Sinais de morte evidentes"
      },
      {
        "rotulo": "2",
        "texto": "Peritos julgam possível antecipar"
      },
      {
        "rotulo": "3",
        "texto": "Circunstância declarada no auto"
      }
    ]
  },
  "porQueGabarito": "Porque o art. 162 exige a avaliação dos peritos e a declaração no auto.",
  "alternativas": {
    "A": "Correta. Peritos, diante da evidência dos sinais de morte, julgam possível e declaram no auto.",
    "B": "Errada. A dispensa da família não altera a regra.",
    "C": "Errada. A autoridade policial não determina sem avaliação dos peritos.",
    "D": "Errada. A confissão não permite antecipar.",
    "E": "Errada. O local público não basta, independentemente dos sinais."
  },
  "exemplo": "Corpo com decapitação: a morte é evidente e os peritos podem antecipar a autópsia, declarando no auto.",
  "dicaProva": "Antecipação: sinais evidentes + peritos + declaração no auto."
},

"autoral:10:7.4.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em morte violenta, as lesões externas pe",
  "gabarito": "A",
  "ideiaCentral": "O exame externo pode bastar, nas hipóteses legais, quando não há necessidade de exame interno (CPP, art. 162, parágrafo único).",
  "aprofundada": "O art. 162, parágrafo único, admite que, em morte violenta, baste o simples exame externo quando não houver infração penal a apurar ou quando as lesões externas permitirem precisar a causa da morte e não for necessário o exame interno para verificar circunstância relevante.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Exame externo e interno",
    "colunas": [
      "Externo suficiente",
      "Interno necessário"
    ],
    "itens": [
      {
        "titulo": "Quando",
        "valores": [
          "Lesões externas precisam a causa e nada exige exame interno",
          "Há circunstância relevante a verificar"
        ]
      },
      {
        "titulo": "Laudo",
        "valores": [
          "Necessário",
          "Necessário"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o parágrafo único prevê o exame externo suficiente nessas hipóteses.",
  "alternativas": {
    "A": "Correta. Admite exame externo suficiente nas hipóteses legais.",
    "B": "Errada. Não é proibida em morte violenta.",
    "C": "Errada. Não substitui obrigatoriamente todo exame interno.",
    "D": "Errada. Não depende de sepultamento.",
    "E": "Errada. Não dispensa o laudo."
  },
  "exemplo": "Lesão por arma de fogo evidente, sem dúvida sobre a causa e sem necessidade de exame interno.",
  "dicaProva": "Exame externo só basta se não houver circunstância relevante a verificar internamente."
},

"autoral:10:7.4.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após sepultamento, surge necessidade de ",
  "gabarito": "A",
  "ideiaCentral": "A exumação tem dia e hora previamente marcados e é registrada em auto circunstanciado (CPP, art. 163).",
  "aprofundada": "O art. 163 do CPP prevê que a exumação para exame cadavérico seja feita em dia e hora previamente marcados e que se lavre auto circunstanciado da diligência.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Exumação",
    "itens": [
      "Necessidade de exame cadavérico complementar",
      "Dia e hora previamente marcados",
      "Diligência realizada",
      "Auto circunstanciado lavrado"
    ]
  },
  "porQueGabarito": "Porque o art. 163 exige agendamento prévio e auto circunstanciado.",
  "alternativas": {
    "A": "Correta. Dia e hora previamente marcados e diligência registrada em auto circunstanciado.",
    "B": "Errada. Não ocorre sem comunicação ou registro.",
    "C": "Errada. Não dispensa a identificação da sepultura.",
    "D": "Errada. Não é feita só por familiares.",
    "E": "Errada. Não substitui os exames já feitos."
  },
  "exemplo": "A autoridade marca a exumação, notifica e documenta tudo em auto.",
  "dicaProva": "Exumação: data marcada + auto circunstanciado."
},

"autoral:10:7.4.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A autoridade não consegue localizar com ",
  "gabarito": "A",
  "ideiaCentral": "Se o túmulo não é localizado, a autoridade providencia a indicação do local antes da diligência (CPP, art. 163, parágrafo único).",
  "aprofundada": "O art. 163, parágrafo único, determina que, havendo dúvida sobre o local da sepultura, a autoridade proceda à indicação prevista na lei, por exemplo por responsável pelo cemitério ou meio idôneo, antes da diligência, documentando a exumação.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Localizar a sepultura",
    "itens": [
      "Dúvida sobre o local",
      "Autoridade providencia a indicação",
      "Responsável pelo cemitério ou meio idôneo",
      "Diligência com auto"
    ]
  },
  "porQueGabarito": "Porque a lei manda indicar o local por meio idôneo antes de exumar.",
  "alternativas": {
    "A": "Correta. A autoridade providencia a indicação do local.",
    "B": "Errada. Não se abrem túmulos aleatoriamente.",
    "C": "Errada. A exumação não é cancelada sem nova diligência.",
    "D": "Errada. O local não é escolhido sem registro.",
    "E": "Errada. A busca não cabe só à família."
  },
  "exemplo": "O administrador do cemitério indica a quadra e a sepultura antes da exumação.",
  "dicaProva": "Dúvida sobre a sepultura: indicação idônea antes da diligência."
},

"autoral:10:7.4.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante exumação, a equipe deve registra",
  "gabarito": "A",
  "ideiaCentral": "O auto circunstanciado documenta a exumação e permite rastrear o que foi feito, mas não substitui o laudo.",
  "aprofundada": "O auto exigido pelo art. 163 registra as condições do local, a identificação do cadáver e os procedimentos executados. Ele permite compreender a diligência e os achados, mas não substitui o laudo necroscópico nem a análise pericial.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Auto e laudo",
    "colunas": [
      "Auto circunstanciado",
      "Laudo"
    ],
    "itens": [
      {
        "titulo": "Função",
        "valores": [
          "Documenta a diligência",
          "Documenta a análise técnica e a conclusão"
        ]
      },
      {
        "titulo": "Substitui o outro?",
        "valores": [
          "Não",
          "Não"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o auto garante rastreabilidade da diligência, e não substitui a perícia.",
  "alternativas": {
    "A": "Correta. Permite rastrear e compreender a diligência e os achados.",
    "B": "Errada. Não substitui o laudo necroscópico.",
    "C": "Errada. Não dispensa a identificação do cadáver.",
    "D": "Errada. Não serve só para honorários funerários.",
    "E": "Errada. Não impede o contraditório."
  },
  "exemplo": "O auto descreve a abertura da sepultura, o estado do caixão e os procedimentos adotados.",
  "dicaProva": "Auto ≠ laudo: um documenta a diligência, o outro a perícia."
},

"autoral:10:7.4.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "No laudo, a equipe precisa distinguir a ",
  "gabarito": "A",
  "ideiaCentral": "O laudo distingue causa básica, causas intermediárias e mecanismo fisiológico final.",
  "aprofundada": "O laudo médico-legal descreve achados e fundamenta a causa da morte, distinguindo a lesão ou doença causal do mecanismo fisiológico terminal. Autoria e modalidade jurídica são questões distintas (CPP, art. 160).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Cadeia causal",
    "itens": [
      "Causa básica (lesão ou doença inicial)",
      "Causas intermediárias",
      "Mecanismo fisiológico terminal",
      "Descrição da cadeia no laudo"
    ]
  },
  "porQueGabarito": "Porque a causa deve ser explicada em cadeia, e não reduzida ao mecanismo final.",
  "alternativas": {
    "A": "Correta. Diferenciar causa básica, intermediárias e mecanismo fisiológico.",
    "B": "Errada. Registrar só a parada cardiorrespiratória não explica a causa.",
    "C": "Errada. Mecanismo terminal não é autoria.",
    "D": "Errada. Nem toda necropsia indica causa criminosa.",
    "E": "Errada. Causas concorrentes identificadas não se omitem."
  },
  "exemplo": "Facada causa hemorragia e a hemorragia causa parada cardíaca: a causa básica é a facada.",
  "dicaProva": "Causa básica ≠ mecanismo terminal."
},

"autoral:10:7.4.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma necropsia identifica hemorragia agud",
  "gabarito": "A",
  "ideiaCentral": "A causa médico-legal relaciona o mecanismo terminal à lesão causal.",
  "aprofundada": "A hemorragia aguda pode ser o mecanismo fisiológico terminal, e a lesão traumática, a causa que a provocou. O perito explica a cadeia entre lesão e mecanismo com base nos achados. A causa médica não determina, sozinha, homicídio ou autoria.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Da lesão à hemorragia",
    "itens": [
      "Lesão traumática",
      "Hemorragia aguda",
      "Mecanismo terminal da morte",
      "Causa médico-legal explicada em cadeia"
    ]
  },
  "porQueGabarito": "Porque a hemorragia, isolada, não é explicação completa.",
  "alternativas": {
    "A": "Correta. Relacionar o mecanismo terminal à lesão causal e aos achados.",
    "B": "Errada. Hemorragia não prova homicídio em qualquer circunstância.",
    "C": "Errada. A lesão não é ignorada por ser anterior ao mecanismo.",
    "D": "Errada. A causa não é atribuída automaticamente a doença natural.",
    "E": "Errada. Opinião de testemunha não substitui análise técnica."
  },
  "exemplo": "O laudo descreve a lesão no vaso sanguíneo e a hemorragia que levou à morte.",
  "dicaProva": "Hemorragia é mecanismo; a lesão é a causa."
},

"autoral:10:7.4.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Os exames não permitem definir uma causa",
  "gabarito": "A",
  "ideiaCentral": "Sem certeza, o laudo indica o grau de certeza e expõe limitações e hipóteses alternativas.",
  "aprofundada": "O art. 160 do CPP exige laudo minucioso. A conclusão deve corresponder aos achados e explicitar limites. A incerteza técnica não autoriza afirmar causa ou autoria sem suporte.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Laudo honesto",
    "itens": [
      "Dados descritos",
      "Grau de certeza informado",
      "Limitações e hipóteses alternativas expostas",
      "Sem afirmar o que não tem suporte"
    ]
  },
  "porQueGabarito": "Porque o laudo não pode afirmar certeza sem suporte nos achados.",
  "alternativas": {
    "A": "Correta. Descrever os dados, indicar o grau de certeza e expor limitações ou hipóteses alternativas.",
    "B": "Errada. Não se escolhe causa por conveniência investigativa.",
    "C": "Errada. Não se omitem resultados incompatíveis.",
    "D": "Errada. Não se atribui a causa ao suspeito mais próximo.",
    "E": "Errada. Incerteza não vira presunção de homicídio."
  },
  "exemplo": "O perito escreve: «a causa mais provável é X, não sendo possível excluir Y».",
  "dicaProva": "Laudo bom: honesto sobre os limites."
},

"autoral:10:7.4.6#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A necropsia demonstra que a morte decorr",
  "gabarito": "A",
  "ideiaCentral": "Morte natural decorre de doença ou processo patológico interno, sem causa externa.",
  "aprofundada": "Quando a necropsia mostra que a morte resultou de processo patológico interno, sem evidência de trauma externo, a classificação compatível é morte natural. A classificação resulta da análise dos achados e das circunstâncias, e não impede a investigação adicional se surgirem elementos de outra causa.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Morte natural e violenta",
    "colunas": [
      "Natural",
      "Violenta"
    ],
    "itens": [
      {
        "titulo": "Origem",
        "valores": [
          "Doença ou processo interno",
          "Causa externa"
        ]
      },
      {
        "titulo": "Exemplos",
        "valores": [
          "Infarto, doenças",
          "Acidente, suicídio, ação de terceiro"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque os achados mostram processo patológico interno, sem causa externa.",
  "alternativas": {
    "A": "Correta. Morte natural, sem prejuízo de investigação adicional.",
    "B": "Errada. Nem toda morte examinada em necropsia é violenta.",
    "C": "Errada. Falta de testemunhas não presume homicídio.",
    "D": "Errada. Não é, necessariamente, acidental.",
    "E": "Errada. A causa natural está demonstrada, logo não é indeterminada."
  },
  "exemplo": "Infarto do miocárdio, comprovado na necropsia, sem sinais de trauma.",
  "dicaProva": "Doença interna = natural. Causa externa = violenta."
},

"autoral:10:7.4.6#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma morte decorre de fator externo, como",
  "gabarito": "A",
  "ideiaCentral": "Morte violenta tem causa externa, mas sua modalidade não se presume só pelo trauma.",
  "aprofundada": "A morte violenta decorre de causa externa e pode ser acidente, suicídio ou ação de terceiro. A necropsia e a investigação esclarecem causa e circunstâncias (CPP, arts. 158, 160 e 162), sem presumir modalidade criminosa.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Morte violenta",
    "itens": [
      "Causa externa (trauma, intoxicação, asfixia)",
      "Modalidade possível: acidente, suicídio ou terceiro",
      "Necropsia e circunstâncias",
      "Modalidade investigada, não presumida"
    ]
  },
  "porQueGabarito": "Porque a causa externa caracteriza a morte violenta, mas a modalidade exige investigação.",
  "alternativas": {
    "A": "Correta. Morte violenta, com modalidade e causa a investigar.",
    "B": "Errada. Não é morte natural.",
    "C": "Errada. Não é necessariamente homicida.",
    "D": "Errada. Está sujeita a exame pericial.",
    "E": "Errada. Não é acidental em qualquer hipótese."
  },
  "exemplo": "Queda de altura pode ser acidente, suicídio ou empurrão: o trauma sozinho não diz qual.",
  "dicaProva": "Violenta ≠ homicida."
},

"autoral:10:7.4.6#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Os achados confirmam causa externa da mo",
  "gabarito": "A",
  "ideiaCentral": "Se os achados não distinguem acidente de ação intencional, o laudo registra a modalidade como indeterminada.",
  "aprofundada": "Causa médica e modalidade jurídico-circunstancial são planos diferentes. Se os elementos não distinguem acidente, suicídio ou ação de terceiro, o laudo deve explicitar a incerteza e fundamentar o que foi possível estabelecer (CPP, art. 160).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Causa externa, modalidade incerta",
    "itens": [
      "Causa externa comprovada",
      "Dados não distinguem acidente de ação intencional",
      "Laudo indica a causa",
      "Modalidade registrada como indeterminada"
    ]
  },
  "porQueGabarito": "Porque o perito não deve inventar uma modalidade sem suporte nos dados.",
  "alternativas": {
    "A": "Correta. Indicar a causa e registrar a modalidade como indeterminada.",
    "B": "Errada. Não se classifica como homicídio por falta de esclarecimento.",
    "C": "Errada. Não se conclui suicídio por exclusão automática.",
    "D": "Errada. A causa demonstrada não se omite.",
    "E": "Errada. Não se declara morte natural diante de causa externa comprovada."
  },
  "exemplo": "Afogamento sem testemunhas e sem vestígios que indiquem como a pessoa caiu na água.",
  "dicaProva": "Sem dados suficientes: modalidade indeterminada."
},

"autoral:10:7.4.7#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa declara, em vida, que deseja ",
  "gabarito": "A",
  "ideiaCentral": "O Código Civil permite dispor gratuitamente do próprio corpo para depois da morte, com fins científicos ou altruísticos, e o ato é revogável (art. 14).",
  "aprofundada": "O art. 14 do Código Civil permite a disposição gratuita do próprio corpo, no todo ou em parte, para depois da morte, com objetivo científico ou altruístico. O ato pode ser livremente revogado a qualquer tempo.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Art. 14 do Código Civil",
    "itens": [
      "Pessoa declara em vida",
      "Disposição gratuita do corpo para depois da morte",
      "Fim científico ou altruístico",
      "Pode ser revogada a qualquer tempo"
    ]
  },
  "porQueGabarito": "Porque o art. 14 admite essa disposição e prevê a revogabilidade.",
  "alternativas": {
    "A": "Correta. Válida para fins científicos ou altruísticos e livremente revogável.",
    "B": "Errada. Não é proibida em qualquer circunstância.",
    "C": "Errada. Não depende de pagamento aos herdeiros.",
    "D": "Errada. Não transfere propriedade comercial irrestrita.",
    "E": "Errada. Dignidade e legislação sanitária continuam a ser observadas."
  },
  "exemplo": "Uma pessoa registra a doação do corpo para uma faculdade de medicina, podendo mudar de ideia.",
  "dicaProva": "Art. 14 CC: gratuita, científica ou altruística, revogável."
},

"autoral:10:7.4.7#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após diagnóstico de morte encefálica con",
  "gabarito": "A",
  "ideiaCentral": "A retirada de órgãos exige diagnóstico de morte encefálica (art. 3º) e autorização familiar (art. 4º) da Lei nº 9.434/1997.",
  "aprofundada": "Além do diagnóstico de morte encefálica conforme o art. 3º, a Lei nº 9.434/1997, no art. 4º, prevê a autorização do cônjuge ou familiar adulto, observada a ordem legal e a documentação exigida, para a retirada post mortem.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Doação post mortem",
    "itens": [
      "Morte encefálica diagnosticada (art. 3º)",
      "Consentimento familiar (art. 4º)",
      "Documentação exigida",
      "Retirada de órgãos para transplante"
    ]
  },
  "porQueGabarito": "Porque a lei exige o diagnóstico e a autorização familiar nos termos dos arts. 3º e 4º.",
  "alternativas": {
    "A": "Correta. Consentimento familiar do art. 4º, além do diagnóstico e dos requisitos do art. 3º.",
    "B": "Errada. Autorização verbal de qualquer presente não basta.",
    "C": "Errada. A retirada não é automática.",
    "D": "Errada. Não basta autorização da equipe transplantadora.",
    "E": "Errada. Não há pagamento aos herdeiros como condição geral."
  },
  "exemplo": "A equipe pede e registra a autorização do cônjuge antes de retirar os órgãos.",
  "dicaProva": "Morte encefálica + autorização familiar."
},

"autoral:10:7.4.7#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma unidade pretende realizar exame cada",
  "gabarito": "A",
  "ideiaCentral": "O cadáver mantém proteção da dignidade, e exame e destinação seguem regras legais.",
  "aprofundada": "A dignidade humana (CF, art. 1º, III) e as regras de exame e destinação continuam relevantes após a morte. O CPP disciplina o exame cadavérico, e o art. 14 do Código Civil só admite a disposição gratuita para fins científicos ou altruísticos.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Cuidados com o corpo",
    "itens": [
      "Exame cadavérico com finalidade pericial",
      "Guarda e destinação conforme a lei",
      "Sem divulgação irrestrita de imagens",
      "Sem uso comercial sem base legal"
    ]
  },
  "porQueGabarito": "Porque a dignidade e as regras legais persistem após a morte.",
  "alternativas": {
    "A": "Correta. Respeitar dignidade, finalidade pericial e regras legais de exame, guarda e destinação.",
    "B": "Errada. O cadáver não é objeto sem proteção jurídica.",
    "C": "Errada. A divulgação irrestrita de imagens não tem base legal.",
    "D": "Errada. A documentação não é dispensada.",
    "E": "Errada. O uso comercial sem base legal é vedado."
  },
  "exemplo": "Não se divulgam fotos identificáveis de um cadáver sem finalidade legal.",
  "dicaProva": "Dignidade vale também depois da morte."
},

"autoral:10:7.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma perícia analisa aspectos médicos rel",
  "gabarito": "A",
  "ideiaCentral": "Sexologia médico-legal aplica conhecimento médico a questões sexuais e reprodutivas de relevância jurídica.",
  "aprofundada": "A perícia que analisa aspectos médicos relacionados à sexualidade e à reprodução, com respeito à pessoa examinada, é a sexologia médico-legal. A coleta e documentação de vestígios seguem as regras periciais do CPP, arts. 158 a 160, e a dignidade (CF, arts. 1º, III, e 5º).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Ramos",
    "colunas": [
      "Sexologia",
      "Outros"
    ],
    "itens": [
      {
        "titulo": "Objeto",
        "valores": [
          "Sexualidade e reprodução com relevância jurídica",
          "Cadáver (tanatologia), lesões (traumatologia)"
        ]
      },
      {
        "titulo": "Cuidado",
        "valores": [
          "Dignidade e intimidade",
          "—"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o campo descrito é o da sexologia médico-legal.",
  "alternativas": {
    "A": "Correta. Sexologia médico-legal.",
    "B": "Errada. A tanatologia estuda cadáveres.",
    "C": "Errada. Antropologia não se limita a documentos civis.",
    "D": "Errada. A traumatologia estuda lesões.",
    "E": "Errada. A criminologia não substitui o exame médico."
  },
  "exemplo": "Exame de vítima de violência sexual, respeitando a intimidade.",
  "dicaProva": "Sexo e reprodução com relevância jurídica: sexologia."
},

"autoral:10:7.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em exame médico-legal de pessoa viva, a ",
  "gabarito": "A",
  "ideiaCentral": "O exame de pessoa viva respeita dignidade, intimidade e integridade, e se limita ao que é pertinente.",
  "aprofundada": "A equipe deve explicar o procedimento, preservar a intimidade e evitar intervenções sem pertinência. A dignidade e os direitos fundamentais permanecem protegidos (CF, arts. 1º, III, e 5º), e a perícia documenta seus procedimentos (CPP, arts. 159 e 160).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Exame respeitoso",
    "itens": [
      "Explicar o procedimento",
      "Preservar a intimidade",
      "Limitar-se ao objeto pertinente",
      "Documentar o que foi feito"
    ]
  },
  "porQueGabarito": "Porque a pessoa examinada conserva seus direitos durante a perícia.",
  "alternativas": {
    "A": "Correta. Dignidade, integridade e garantias, com exame pertinente e documentado.",
    "B": "Errada. O exame não é irrestrito.",
    "C": "Errada. A pessoa não perde direitos durante a perícia.",
    "D": "Errada. Não se divulgam imagens sem finalidade probatória.",
    "E": "Errada. A requisição de autoridade não dispensa cuidados."
  },
  "exemplo": "O perito explica cada etapa e só examina o necessário.",
  "dicaProva": "Perícia em pessoa viva: dignidade e pertinência."
},

"autoral:10:7.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um exame médico-legal não encontra lesão",
  "gabarito": "A",
  "ideiaCentral": "Achado negativo tem alcance limitado: ausência de lesão visível não exclui o fato.",
  "aprofundada": "A ausência de lesão genital visível não prova consentimento nem exclui automaticamente a ocorrência de violência sexual. O laudo descreve método e achados (CPP, art. 160) e é avaliado em conjunto com as demais provas.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Interpretação do achado negativo",
    "colunas": [
      "Permitido",
      "Indevido"
    ],
    "itens": [
      {
        "titulo": "Concluir",
        "valores": [
          "Que o laudo deve ser lido com as demais provas",
          "Que o fato não ocorreu"
        ]
      },
      {
        "titulo": "Ausência de lesão",
        "valores": [
          "Não exclui",
          "Não prova consentimento"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o achado negativo não permite concluir automaticamente que o fato não ocorreu.",
  "alternativas": {
    "A": "Correta. Não: a ausência de lesão visível não exclui o fato.",
    "B": "Errada. Nem toda violência sexual produz lesão visível.",
    "C": "Errada. O resultado negativo não prova consentimento.",
    "D": "Errada. A ausência de lesão também não prova a ocorrência.",
    "E": "Errada. O exame não substitui depoimentos e demais provas."
  },
  "exemplo": "Violência por grave ameaça pode não deixar marca física.",
  "dicaProva": "Sem lesão visível ≠ sem violência."
},

"autoral:10:7.5.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa relata constrangimento para p",
  "gabarito": "A",
  "ideiaCentral": "No estupro, a lesão corporal visível não é requisito do tipo (CP, art. 213).",
  "aprofundada": "O art. 213 exige constrangimento mediante violência ou grave ameaça para conjunção carnal ou outro ato libidinoso, e não exige lesão visível. O laudo segue os arts. 158 a 160 do CPP e é avaliado junto às demais provas.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Estupro e prova pericial",
    "itens": [
      "Relato de constrangimento mediante grave ameaça",
      "Exame sem lesão visível",
      "Laudo documenta achados",
      "Avaliação com os demais elementos"
    ]
  },
  "porQueGabarito": "Porque lesão visível não é elemento do tipo, e a ausência dela não exclui o crime.",
  "alternativas": {
    "A": "Correta. Não exclui automaticamente o crime do art. 213.",
    "B": "Errada. Não prova consentimento.",
    "C": "Errada. Não torna o relato impossível.",
    "D": "Errada. A perícia não substitui a investigação por conclusão de inocência.",
    "E": "Errada. Não converte o fato em crime patrimonial."
  },
  "exemplo": "Ameaça com arma pode não deixar nenhuma lesão corporal.",
  "dicaProva": "Estupro não exige lesão corporal."
},

"autoral:10:7.5.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A vítima tem 13 anos e houve ato libidin",
  "gabarito": "A",
  "ideiaCentral": "Menor de 14 anos: consentimento, experiência sexual anterior e relacionamento não afastam o art. 217-A (§ 5º).",
  "aprofundada": "O art. 217-A, caput, abrange ato libidinoso com menor de 14 anos. O § 5º estabelece que as penas se aplicam independentemente do consentimento da vítima, da sua experiência sexual anterior ou de ela ter mantido relacionamento com o agente.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Vulnerável",
    "itens": [
      "Vítima com 13 anos",
      "Ato libidinoso",
      "Consentimento é irrelevante (§ 5º)",
      "Incide o art. 217-A"
    ]
  },
  "porQueGabarito": "Porque o § 5º torna irrelevantes consentimento, experiência anterior e relacionamento.",
  "alternativas": {
    "A": "Correta. O consentimento e as demais circunstâncias não afastam o tipo.",
    "B": "Errada. O consentimento não afasta o crime por falta de lesão.",
    "C": "Errada. Não depende de grave ameaça nem de lesão.",
    "D": "Errada. A idade não é irrelevante.",
    "E": "Errada. A perícia não substitui a verificação da idade."
  },
  "exemplo": "Mesmo com namoro e concordância, ato libidinoso com menor de 14 anos é crime.",
  "dicaProva": "Menor de 14: consentimento não afasta."
},

"autoral:10:7.5.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em exame pericial relacionado a possível",
  "gabarito": "A",
  "ideiaCentral": "Vestígios biológicos exigem coleta, acondicionamento e transferência documentados (CPP, arts. 158-A a 158-F).",
  "aprofundada": "Os arts. 158-A a 158-F exigem a documentação da trajetória e do manuseio do vestígio. A coleta deve preservar a integridade e a rastreabilidade, e o resultado precisa ser interpretado: não prova, isoladamente, autoria ou consentimento.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Cadeia de custódia na violência sexual",
    "itens": [
      "Coleta do vestígio biológico",
      "Acondicionamento identificado",
      "Transferências registradas",
      "Análise e interpretação do resultado"
    ]
  },
  "porQueGabarito": "Porque o vestígio só é confiável se sua trajetória estiver documentada.",
  "alternativas": {
    "A": "Correta. Documentar coleta, acondicionamento e transferências.",
    "B": "Errada. A identificação das amostras não é dispensada.",
    "C": "Errada. Não se misturam amostras.",
    "D": "Errada. Não se permite manuseio sem registro.",
    "E": "Errada. A coleta não prova autoria independentemente da análise."
  },
  "exemplo": "Amostra lacrada, etiquetada e com registro de quem a recebeu.",
  "dicaProva": "Vestígio biológico: cadeia de custódia completa."
},

"autoral:10:7.5.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A mãe, sob influência do estado puerpera",
  "gabarito": "A",
  "ideiaCentral": "Infanticídio: matar o próprio filho, sob influência do estado puerperal, durante o parto ou logo após (CP, art. 123).",
  "aprofundada": "O art. 123 tipifica matar, sob a influência do estado puerperal, o próprio filho, durante o parto ou logo após. A prova da condição e do nexo exige avaliação médico-legal e demais elementos do caso.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Elementos do infanticídio",
    "itens": [
      "Autora: a mãe",
      "Vítima: o próprio filho",
      "Estado puerperal",
      "Durante o parto ou logo após: art. 123"
    ]
  },
  "porQueGabarito": "Porque os elementos descritos correspondem ao art. 123 do CP.",
  "alternativas": {
    "A": "Correta. Infanticídio, art. 123.",
    "B": "Errada. Aborto consentido não é o caso.",
    "C": "Errada. Homicídio culposo não se aplica se há intenção de matar.",
    "D": "Errada. Abandono de incapaz é outro crime.",
    "E": "Errada. Não é lesão corporal leve."
  },
  "exemplo": "Mãe, sob estado puerperal, mata o recém-nascido logo após o parto.",
  "dicaProva": "Estado puerperal + filho + parto ou logo após = infanticídio."
},

"autoral:10:7.5.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "O Código Penal prevê hipóteses em que o ",
  "gabarito": "A",
  "ideiaCentral": "O aborto não é punido quando necessário para salvar a vida da gestante ou quando a gravidez resulta de estupro (CP, art. 128).",
  "aprofundada": "O art. 128, I, trata do aborto necessário para salvar a vida da gestante, quando não há outro meio. O inciso II trata da gravidez resultante de estupro, com consentimento da gestante ou, se incapaz, de seu representante legal. O aborto é praticado por médico.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Art. 128 do CP",
    "colunas": [
      "Inciso I",
      "Inciso II"
    ],
    "itens": [
      {
        "titulo": "Hipótese",
        "valores": [
          "Salvar a vida da gestante (sem outro meio)",
          "Gravidez resultante de estupro"
        ]
      },
      {
        "titulo": "Consentimento",
        "valores": [
          "—",
          "Da gestante ou do representante legal"
        ]
      },
      {
        "titulo": "Quem pratica",
        "valores": [
          "Médico",
          "Médico"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque essas são as duas hipóteses do art. 128.",
  "alternativas": {
    "A": "Correta. Salvar a vida da gestante ou gravidez resultante de estupro, com o consentimento exigido.",
    "B": "Errada. Gestação indesejada, por si só, não é hipótese legal.",
    "C": "Errada. Autorização informal de terceiro não basta.",
    "D": "Errada. A menoridade, sozinha, não autoriza o aborto.",
    "E": "Errada. O prazo de descoberta não é critério legal."
  },
  "exemplo": "Médico realiza aborto porque a gestação coloca a vida da mulher em risco e não há outro meio.",
  "dicaProva": "Art. 128: necessário (vida) e sentimental (estupro)."
},

"autoral:10:7.5.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Na apuração de evento relacionado a part",
  "gabarito": "A",
  "ideiaCentral": "O laudo é minucioso e responde aos quesitos (CPP, art. 160), sem extrapolar os achados.",
  "aprofundada": "Em evento relacionado a parto ou puerpério, o perito documenta sinais clínicos e responde aos quesitos, conforme o art. 160 do CPP. A perícia esclarece os fatos médicos, e a tipificação e a responsabilidade são decididas pelo juízo.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Perícia puerperal",
    "itens": [
      "Descrever sinais clínicos",
      "Responder aos quesitos",
      "Não extrapolar os achados",
      "Tipificação fica com o juízo"
    ]
  },
  "porQueGabarito": "Porque o dever de laudo minucioso decorre do art. 160 do CPP.",
  "alternativas": {
    "A": "Correta. Dever de elaborar laudo minucioso e responder aos quesitos, art. 160.",
    "B": "Errada. O perito não decide a tipificação e a pena.",
    "C": "Errada. O art. 302 trata de flagrante.",
    "D": "Errada. O art. 155 do CP trata de furto.",
    "E": "Errada. O laudo precisa ser fundamentado."
  },
  "exemplo": "O perito descreve sinais de parto recente e responde se são compatíveis com a data informada.",
  "dicaProva": "Perito descreve e responde. Juiz tipifica."
},

"autoral:10:7.5.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "O Código Civil estabelece presunção de f",
  "gabarito": "A",
  "ideiaCentral": "A fecundação artificial homóloga, mesmo após a morte do marido, gera presunção de filiação (CC, art. 1.597, III).",
  "aprofundada": "O art. 1.597, III, do Código Civil presume concebidos na constância do casamento os filhos havidos por fecundação artificial homóloga, mesmo que falecido o marido.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Art. 1.597 do Código Civil",
    "colunas": [
      "Inciso",
      "Hipótese"
    ],
    "itens": [
      {
        "titulo": "III",
        "valores": [
          "Fecundação artificial homóloga, mesmo após a morte do marido"
        ]
      },
      {
        "titulo": "IV",
        "valores": [
          "Embriões excedentários da concepção artificial homóloga"
        ]
      },
      {
        "titulo": "V",
        "valores": [
          "Inseminação artificial heteróloga, com autorização prévia do marido"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o inciso III prevê expressamente essa presunção.",
  "alternativas": {
    "A": "Correta. Art. 1.597, III, do Código Civil.",
    "B": "Errada. O inciso I trata de nascimento após 180 dias do casamento e não de concepção heteróloga.",
    "C": "Errada. O art. 123 do CP é infanticídio.",
    "D": "Errada. O art. 162 do CPP trata de necropsia.",
    "E": "Errada. O art. 5º da Lei nº 12.037/2009 trata de identificação."
  },
  "exemplo": "Sêmen do marido, congelado, usado após sua morte: filho presume-se do casamento.",
  "dicaProva": "Homóloga = material do próprio casal: inciso III."
},

"autoral:10:7.5.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em reprodução assistida homóloga, são ut",
  "gabarito": "A",
  "ideiaCentral": "Os embriões excedentários da concepção artificial homóloga geram presunção de filiação (CC, art. 1.597, IV).",
  "aprofundada": "O art. 1.597, IV, prevê a presunção de filiação para os filhos havidos, a qualquer tempo, quando se tratar de embriões excedentários decorrentes de concepção artificial homóloga.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Embriões excedentários",
    "itens": [
      "Concepção artificial homóloga",
      "Embriões não utilizados são conservados",
      "Nascimento a qualquer tempo",
      "Presunção de filiação (art. 1.597, IV)"
    ]
  },
  "porQueGabarito": "Porque o inciso IV trata de embriões excedentários da concepção homóloga.",
  "alternativas": {
    "A": "Correta. Art. 1.597, IV.",
    "B": "Errada. O inciso V trata da inseminação heteróloga, com autorização do marido.",
    "C": "Errada. O inciso II trata de nascimento durante 300 dias após a dissolução do casamento.",
    "D": "Errada. O inciso I não trata de morte encefálica.",
    "E": "Errada. O inciso III trata da fecundação homóloga, e não só de embriões heterólogos."
  },
  "exemplo": "Embriões congelados do casal usados anos depois.",
  "dicaProva": "Inciso IV = embriões excedentários homólogos."
},

"autoral:10:7.5.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Para fins da presunção de filiação previ",
  "gabarito": "A",
  "ideiaCentral": "A inseminação heteróloga exige prévia autorização do marido (CC, art. 1.597, V).",
  "aprofundada": "O art. 1.597, V, prevê a presunção de filiação para os filhos havidos por inseminação artificial heteróloga, desde que tenha havido prévia autorização do marido.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Heteróloga",
    "itens": [
      "Material genético de terceiro (doador)",
      "Prévia autorização do marido",
      "Presunção de filiação",
      "Art. 1.597, V"
    ]
  },
  "porQueGabarito": "Porque o inciso V condiciona a presunção à prévia autorização do marido.",
  "alternativas": {
    "A": "Correta. Prévia autorização do marido, art. 1.597, V.",
    "B": "Errada. O inciso III trata da homóloga, sem autorização do doador.",
    "C": "Errada. A autoridade policial não decide filiação.",
    "D": "Errada. A necropsia não tem relação com a presunção.",
    "E": "Errada. O consentimento de terceiro sem relação com o casal não basta."
  },
  "exemplo": "O casal decide usar sêmen de doador e o marido assina a autorização antes.",
  "dicaProva": "Heteróloga = doador + autorização prévia do marido."
},

"autoral:10:7.5.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma avaliação médico-legal considera ori",
  "gabarito": "A",
  "ideiaCentral": "Orientação sexual ou identidade de gênero, por si só, não demonstram transtorno mental nem incapacidade.",
  "aprofundada": "A dignidade e a igualdade são garantidas pela CF, arts. 1º, III, e 5º, caput. Orientação sexual e identidade de gênero, isoladamente, não demonstram doença mental ou incapacidade. A avaliação deve ser individual, técnica e fundamentada (CPP, art. 160).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Avaliação médico-legal",
    "colunas": [
      "Adequada",
      "Inadequada"
    ],
    "itens": [
      {
        "titulo": "Base",
        "valores": [
          "Critérios clínicos e avaliação individual",
          "Identidade de gênero ou orientação como prova de doença"
        ]
      },
      {
        "titulo": "Diagnóstico",
        "valores": [
          "Fundamentado",
          "Presumido pela aparência"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque identidade ou orientação não são, por si só, prova de transtorno mental.",
  "alternativas": {
    "A": "Correta. Não demonstram transtorno nem incapacidade; a avaliação é individual e clínica.",
    "B": "Errada. Nenhuma identidade de gênero é doença mental nos termos do art. 26 do CP.",
    "C": "Errada. Orientação sexual não determina inimputabilidade.",
    "D": "Errada. O diagnóstico não se presume pela aparência.",
    "E": "Errada. A avaliação clínica não é dispensada."
  },
  "exemplo": "Dizer que uma pessoa tem transtorno só porque é homossexual é conclusão inadequada.",
  "dicaProva": "Identidade ou orientação ≠ doença mental."
},

"autoral:10:7.5.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa apresenta sofrimento psíquico",
  "gabarito": "A",
  "ideiaCentral": "A conclusão médico-legal parte de avaliação individual: história, sintomas, funcionamento e critérios clínicos.",
  "aprofundada": "A conclusão deve ser técnica e fundamentada (CPP, art. 160), baseada em avaliação individual. A dignidade e a igualdade decorrem da CF, arts. 1º, III, e 5º, caput. Um diagnóstico não implica automaticamente incapacidade ou inimputabilidade.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Avaliação individual",
    "itens": [
      "História do paciente",
      "Sintomas e funcionamento",
      "Critérios clínicos",
      "Conclusão fundamentada"
    ]
  },
  "porQueGabarito": "Porque o diagnóstico exige avaliação clínica completa, sem estereótipos.",
  "alternativas": {
    "A": "Correta. Avaliar história, sintomas, funcionamento e critérios clínicos.",
    "B": "Errada. Orientação sexual não basta para concluir por transtorno.",
    "C": "Errada. Diagnóstico não presume incapacidade civil.",
    "D": "Errada. A imputabilidade exige avaliar o momento do fato.",
    "E": "Errada. Opinião moral não substitui entrevista e registros clínicos."
  },
  "exemplo": "O profissional entrevista, revisa registros e aplica critérios antes de concluir.",
  "dicaProva": "Diagnóstico não é automático nem estereotipado."
},

"autoral:10:7.5.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma perícia identifica condição clínica,",
  "gabarito": "A",
  "ideiaCentral": "A inimputabilidade exige relação entre a condição mental e a capacidade ao tempo do fato (CP, art. 26).",
  "aprofundada": "O art. 26 exige avaliar, ao tempo da ação ou omissão, se doença mental ou desenvolvimento mental incompleto ou retardado tornou o agente inteiramente incapaz de entender a ilicitude ou de determinar-se conforme esse entendimento. Diagnóstico isolado não basta.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Art. 26 do CP",
    "itens": [
      "Condição mental identificada",
      "Ao tempo do fato",
      "Era incapaz de entender a ilicitude ou de determinar-se?",
      "Se sim, inimputável"
    ]
  },
  "porQueGabarito": "Porque o art. 26 liga a condição mental à capacidade no momento da conduta.",
  "alternativas": {
    "A": "Correta. Critérios do art. 26 e relação entre condição mental e capacidade ao tempo do fato.",
    "B": "Errada. Diagnóstico sem relação com o fato não basta.",
    "C": "Errada. A identidade de gênero não é critério.",
    "D": "Errada. A conclusão do perito não é absolvição automática.",
    "E": "Errada. A gravidade do crime não define inimputabilidade."
  },
  "exemplo": "Um diagnóstico de esquizofrenia só importa se, no momento do crime, impedia a compreensão da ilicitude.",
  "dicaProva": "Inimputabilidade: condição mental + capacidade ao tempo do fato."
},

"autoral:10:7.6#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma avaliação psiquiátrico-forense exami",
  "gabarito": "A",
  "ideiaCentral": "A psicopatologia médico-legal relaciona dados clínicos a questões jurídicas, sem confundir diagnóstico com conclusão sobre culpa ou capacidade.",
  "aprofundada": "Uma avaliação psiquiátrico-forense examina sintomas, funcionamento mental e repercussões jurídicas. O laudo deve ser fundamentado (CPP, art. 160), e a conclusão jurídica depende dos critérios legais e das demais provas.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Psicopatologia forense",
    "itens": [
      "Dados clínicos (sintomas, funcionamento)",
      "Repercussões jurídicas relevantes",
      "Laudo fundamentado",
      "Conclusão jurídica: critérios legais e demais provas"
    ]
  },
  "porQueGabarito": "Porque a psicopatologia forense não decide sozinha sobre culpa ou capacidade.",
  "alternativas": {
    "A": "Correta. Relaciona dados clínicos a questões jurídicas, sem conclusão automática.",
    "B": "Errada. Não substitui o juiz na decisão de autoria e pena.",
    "C": "Errada. Comportamento incomum não é prova de doença mental.",
    "D": "Errada. Não dispensa a avaliação do momento e do contexto do fato.",
    "E": "Errada. Não aplica a mesma conclusão a todos com o mesmo rótulo."
  },
  "exemplo": "O psiquiatra descreve os sintomas e o juiz decide a imputabilidade.",
  "dicaProva": "Diagnóstico não é conclusão jurídica."
},

"autoral:10:7.6#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um diagnóstico psiquiátrico é apresentad",
  "gabarito": "A",
  "ideiaCentral": "Diagnóstico isolado não basta para inimputabilidade: é preciso avaliar a incapacidade ao tempo do fato (CP, art. 26).",
  "aprofundada": "O art. 26 adota critério biopsicológico: é necessário relacionar a condição mental à incapacidade de entender a ilicitude ou de determinar-se conforme esse entendimento no momento do fato. O diagnóstico, por si só, não decide a imputabilidade.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Critério biopsicológico",
    "itens": [
      "Condição mental (doença ou desenvolvimento incompleto)",
      "Incapacidade de entender ou de determinar-se",
      "Ao tempo da ação ou omissão",
      "Resultado: inimputável ou não"
    ]
  },
  "porQueGabarito": "Porque o art. 26 exige a avaliação da capacidade no momento do fato.",
  "alternativas": {
    "A": "Correta. O diagnóstico isolado não basta; é preciso avaliar a incapacidade ao tempo da ação ou omissão.",
    "B": "Errada. Nem todo diagnóstico exclui a culpabilidade.",
    "C": "Errada. A inimputabilidade não depende da gravidade do delito.",
    "D": "Errada. A condição atual não prova incapacidade passada.",
    "E": "Errada. O juiz não aceita o rótulo sem fundamentação."
  },
  "exemplo": "Um paciente com esquizofrenia pode ter praticado o crime em momento de lucidez; a avaliação é do momento do fato.",
  "dicaProva": "Inimputabilidade exige análise do momento do fato."
},

"autoral:10:7.6#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante o processo, há dúvida sobre a in",
  "gabarito": "A",
  "ideiaCentral": "O incidente de insanidade mental está no art. 149 do CPP.",
  "aprofundada": "Havendo dúvida sobre a integridade mental do acusado, o art. 149 do CPP determina que o juiz ordene exame médico-legal, de ofício ou a requerimento de legitimado, com as consequências processuais previstas, como a suspensão do processo nos termos legais.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Incidente de insanidade mental",
    "itens": [
      "Dúvida sobre a integridade mental do acusado",
      "Juiz ordena exame médico-legal",
      "Perícia e laudo fundamentado",
      "Consequências processuais do art. 149"
    ]
  },
  "porQueGabarito": "Porque o art. 149 do CPP disciplina o incidente.",
  "alternativas": {
    "A": "Correta. Art. 149, com exame por perito e consequências legais.",
    "B": "Errada. O art. 302 trata de flagrante.",
    "C": "Errada. O art. 162 trata de necropsia.",
    "D": "Errada. O art. 41 trata dos requisitos da denúncia.",
    "E": "Errada. O art. 171 do CP trata de estelionato."
  },
  "exemplo": "O juiz determina exame psiquiátrico porque a defesa levantou dúvida sobre a sanidade do acusado.",
  "dicaProva": "Art. 149 CPP = incidente de insanidade mental."
},

"autoral:10:7.6.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "No momento da conduta, doença mental tor",
  "gabarito": "A",
  "ideiaCentral": "Inimputabilidade exige doença mental e incapacidade de entender o ilícito ao tempo da ação ou omissão (art. 26, caput).",
  "aprofundada": "O art. 26, caput, isenta de pena quem, por doença mental ou desenvolvimento mental incompleto ou retardado, era inteiramente incapaz, ao tempo da ação ou omissão, de entender a ilicitude ou de determinar-se conforme esse entendimento. O diagnóstico isolado não satisfaz o critério.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Inimputabilidade",
    "itens": [
      "Doença ou desenvolvimento mental incompleto ou retardado",
      "Inteiramente incapaz de entender ou de determinar-se",
      "Ao tempo da ação ou omissão",
      "Isento de pena"
    ]
  },
  "porQueGabarito": "Porque os requisitos do art. 26, caput, devem estar comprovados.",
  "alternativas": {
    "A": "Correta. Inimputabilidade, desde que comprovados os requisitos legais.",
    "B": "Errada. Nem todo diagnóstico torna o agente inimputável.",
    "C": "Errada. Há repercussão penal.",
    "D": "Errada. O estado mental é avaliado ao tempo do fato, não só na sentença.",
    "E": "Errada. Pode excluir a culpabilidade, e não é só atenuante."
  },
  "exemplo": "Surto psicótico que impedia o agente de entender a ilicitude no momento do fato.",
  "dicaProva": "Inimputável: incapaz de entender ou determinar-se, ao tempo do fato."
},

"autoral:10:7.6.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A perícia conclui que, ao tempo do fato,",
  "gabarito": "A",
  "ideiaCentral": "Semi-imputabilidade: redução de pena de um a dois terços (art. 26, parágrafo único).",
  "aprofundada": "Quando, ao tempo do fato, o agente não era inteiramente incapaz, mas tinha capacidade reduzida de entender a ilicitude ou de determinar-se, o parágrafo único do art. 26 prevê redução de um a dois terços da pena.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Art. 26",
    "colunas": [
      "Caput",
      "Parágrafo único"
    ],
    "itens": [
      {
        "titulo": "Capacidade",
        "valores": [
          "Inteiramente incapaz",
          "Não inteiramente capaz"
        ]
      },
      {
        "titulo": "Consequência",
        "valores": [
          "Isenção de pena",
          "Redução de pena de 1/3 a 2/3"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a capacidade reduzida leva à redução de um a dois terços.",
  "alternativas": {
    "A": "Correta. Redução da pena de um a dois terços.",
    "B": "Errada. Não há absolvição automática com medida de segurança em qualquer caso.",
    "C": "Errada. Não há aumento de pena.",
    "D": "Errada. Não exclui automaticamente a tipicidade.",
    "E": "Errada. A condição mental pode ser considerada na sentença."
  },
  "exemplo": "Transtorno que reduz a compreensão, sem eliminá-la, leva à redução da pena.",
  "dicaProva": "Semi-imputável: pena reduzida de 1/3 a 2/3."
},

"autoral:10:7.6.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa adulta com deficiência intele",
  "gabarito": "A",
  "ideiaCentral": "A deficiência não afeta, por si só, a plena capacidade civil; a curatela é extraordinária (Lei nº 13.146/2015, arts. 6º e 84).",
  "aprofundada": "A Lei nº 13.146/2015, arts. 6º e 84, estabelece que a deficiência não afeta a plena capacidade civil e que a curatela, quando necessária, é extraordinária, proporcional e pelo menor tempo possível. O diagnóstico não produz incapacidade automática.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Deficiência e capacidade",
    "colunas": [
      "Regra",
      "Exceção"
    ],
    "itens": [
      {
        "titulo": "Capacidade civil",
        "valores": [
          "Plena",
          "—"
        ]
      },
      {
        "titulo": "Curatela",
        "valores": [
          "—",
          "Extraordinária e proporcional"
        ]
      },
      {
        "titulo": "Diagnóstico",
        "valores": [
          "Não gera incapacidade automática",
          "—"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a lei afirma a capacidade plena e restringe a curatela.",
  "alternativas": {
    "A": "Correta. A conclusão é incorreta; a curatela é extraordinária e proporcional.",
    "B": "Errada. Nem toda deficiência gera incapacidade absoluta.",
    "C": "Errada. Não há essa exceção para atos familiares.",
    "D": "Errada. Adultos podem estar sujeitos à curatela, em caráter excepcional.",
    "E": "Errada. O diagnóstico não dispensa decisão judicial."
  },
  "exemplo": "Pessoa adulta com deficiência intelectual contrata, casa e vota, com apoio se necessário.",
  "dicaProva": "Deficiência ≠ incapacidade."
},

"autoral:10:7.6.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa, por vontade própria, consome",
  "gabarito": "A",
  "ideiaCentral": "A embriaguez voluntária ou culposa não exclui a imputabilidade (CP, art. 28, II).",
  "aprofundada": "O art. 28, II, determina que a embriaguez, voluntária ou culposa, pelo álcool ou substância de efeitos análogos, não exclui a imputabilidade penal. A regra não impede o exame das circunstâncias específicas previstas no próprio artigo.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Embriaguez",
    "itens": [
      "Consumo voluntário do álcool",
      "Crime praticado embriagado",
      "Art. 28, II",
      "Imputabilidade mantida"
    ]
  },
  "porQueGabarito": "Porque o art. 28, II, mantém a imputabilidade nesse caso.",
  "alternativas": {
    "A": "Correta. Não exclui a imputabilidade penal.",
    "B": "Errada. Não exclui sempre a culpabilidade.",
    "C": "Errada. Não transforma o crime doloso em culposo.",
    "D": "Errada. Não gera redução obrigatória de pena.",
    "E": "Errada. Não impede a investigação sobre o estado mental."
  },
  "exemplo": "Quem bebe por vontade própria e comete crime responde normalmente.",
  "dicaProva": "Embriaguez voluntária não isenta."
},

"autoral:10:7.6.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa adulta, por causa transitória",
  "gabarito": "A",
  "ideiaCentral": "Quem, por causa transitória ou permanente, não consegue exprimir sua vontade é relativamente incapaz (CC, art. 4º, III).",
  "aprofundada": "O art. 4º, III, do Código Civil inclui entre os relativamente incapazes aqueles que, por causa transitória ou permanente, não puderem exprimir sua vontade. Após a Lei nº 13.146/2015, a incapacidade absoluta por idade restringe-se aos menores de 16 anos (art. 3º).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Capacidade civil",
    "colunas": [
      "Absolutamente incapaz (art. 3º)",
      "Relativamente incapaz (art. 4º)"
    ],
    "itens": [
      {
        "titulo": "Quem",
        "valores": [
          "Menores de 16 anos",
          "Entre outros, quem não pode exprimir a vontade"
        ]
      },
      {
        "titulo": "Consequência",
        "valores": [
          "Representação",
          "Assistência"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 4º, III, trata da pessoa que não pode exprimir sua vontade.",
  "alternativas": {
    "A": "Correta. Incapacidade relativa, conforme art. 4º, III.",
    "B": "Errada. Não é absoluta em qualquer circunstância.",
    "C": "Errada. Tem relevância para a capacidade civil.",
    "D": "Errada. Não equivale automaticamente à inimputabilidade penal.",
    "E": "Errada. Não elimina todos os direitos civis."
  },
  "exemplo": "Pessoa em coma induzido temporariamente, que não consegue manifestar vontade.",
  "dicaProva": "Art. 3º = menores de 16 anos. Art. 4º, III = não exprimir vontade."
},

"autoral:10:7.6.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma autoridade presume incapacidade civi",
  "gabarito": "A",
  "ideiaCentral": "Presumir incapacidade civil só pela deficiência contraria o art. 6º da Lei nº 13.146/2015.",
  "aprofundada": "O art. 6º da Lei nº 13.146/2015 afirma que a deficiência não afeta a plena capacidade civil, inclusive para direitos existenciais. Medidas de apoio ou curatela dependem de necessidade concreta e dos requisitos legais, e não decorrem automaticamente do diagnóstico.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Presunção indevida",
    "itens": [
      "Autoridade encontra uma pessoa com deficiência",
      "Presume incapacidade civil",
      "Contraria o art. 6º do Estatuto",
      "Capacidade é plena, salvo decisão em contrário"
    ]
  },
  "porQueGabarito": "Porque a deficiência, por si só, não afeta a plena capacidade civil.",
  "alternativas": {
    "A": "Correta. A deficiência não afeta, por si só, a plena capacidade civil.",
    "B": "Errada. Toda deficiência não implica incapacidade absoluta.",
    "C": "Errada. A capacidade não depende exclusivamente de laudo médico.",
    "D": "Errada. A curatela não é obrigatória para todo ato patrimonial.",
    "E": "Errada. A pessoa com deficiência exerce direitos reprodutivos."
  },
  "exemplo": "Negar a uma pessoa com deficiência o direito de casar só por causa do diagnóstico é indevido.",
  "dicaProva": "Deficiência ≠ incapacidade presumida."
},

"autoral:10:7.6.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A perícia identifica transtorno mental, ",
  "gabarito": "A",
  "ideiaCentral": "Para aplicar o art. 26, é preciso analisar a repercussão funcional da condição mental ao tempo do fato.",
  "aprofundada": "O art. 26 exige relação entre a condição mental e a incapacidade de entender a ilicitude ou de determinar-se conforme esse entendimento ao tempo do fato. O nome do diagnóstico, isoladamente, não responde a essa questão.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Do diagnóstico ao art. 26",
    "itens": [
      "Diagnóstico de transtorno mental",
      "Efeito funcional no momento do fato",
      "Incapacidade de entender ou de determinar-se?",
      "Aplicação do art. 26"
    ]
  },
  "porQueGabarito": "Porque o diagnóstico sozinho não prova incapacidade ao tempo do fato.",
  "alternativas": {
    "A": "Correta. É necessário analisar a repercussão funcional ao tempo da ação ou omissão.",
    "B": "Errada. O diagnóstico, sozinho, não determina inimputabilidade.",
    "C": "Errada. A condição atual não prova incapacidade passada.",
    "D": "Errada. A gravidade do transtorno não substitui o critério legal.",
    "E": "Errada. A conclusão pericial não dispensa a análise judicial das provas."
  },
  "exemplo": "O laudo precisa explicar como o transtorno afetou a compreensão do acusado naquele dia.",
  "dicaProva": "Repercussão funcional no momento do fato."
},

"autoral:10:7.6.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa adulta apresenta diagnóstico ",
  "gabarito": "A",
  "ideiaCentral": "O diagnóstico psiquiátrico, por si só, não torna a pessoa absolutamente incapaz.",
  "aprofundada": "O Código Civil limita a incapacidade absoluta, por idade, aos menores de 16 anos (art. 3º), e as hipóteses de incapacidade relativa constam do art. 4º. A Lei nº 13.146/2015, arts. 6º e 84, afasta a presunção de incapacidade decorrente somente da deficiência e prevê a curatela excepcional.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Diagnóstico e capacidade",
    "colunas": [
      "Pode",
      "Não pode"
    ],
    "itens": [
      {
        "titulo": "Efeito automático",
        "valores": [
          "—",
          "Incapacidade absoluta"
        ]
      },
      {
        "titulo": "Análise",
        "valores": [
          "Capacidade concreta, arts. 3º e 4º do CC",
          "Substituir a avaliação"
        ]
      },
      {
        "titulo": "Curatela",
        "valores": [
          "Excepcional",
          "Integral e permanente por padrão"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a capacidade se avalia no caso concreto, e não pelo diagnóstico.",
  "alternativas": {
    "A": "Correta. Não a torna absolutamente incapaz; a análise segue os arts. 3º e 4º do CC e a Lei nº 13.146/2015.",
    "B": "Errada. Não a torna absolutamente incapaz em todos os atos.",
    "C": "Errada. Não impõe curatela integral e permanente.",
    "D": "Errada. Não retira automaticamente a capacidade para casar.",
    "E": "Errada. Não substitui a avaliação da capacidade concreta."
  },
  "exemplo": "Alguém com depressão que conduz normalmente suas finanças e sua vida civil.",
  "dicaProva": "Capacidade civil: avaliação concreta, não rótulo."
},

"autoral:10:7.6.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Há dúvida fundada sobre a integridade me",
  "gabarito": "A",
  "ideiaCentral": "Dúvida fundada sobre a integridade mental do acusado leva ao incidente de insanidade mental (CPP, art. 149).",
  "aprofundada": "O art. 149 do CPP prevê exame médico-legal quando houver dúvida sobre a integridade mental do acusado. A perícia fornece elementos técnicos, e o laudo deve ser fundamentado e responder aos quesitos (art. 160).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Incidente do art. 149",
    "itens": [
      "Dúvida fundada sobre a integridade mental",
      "Instauração do incidente",
      "Exame pericial",
      "Laudo fundamentado com respostas aos quesitos"
    ]
  },
  "porQueGabarito": "Porque o art. 149 do CPP prevê a perícia nesses casos.",
  "alternativas": {
    "A": "Correta. Instaurar incidente de insanidade mental, art. 149 do CPP.",
    "B": "Errada. Não se considera inimputável sem exame.",
    "C": "Errada. A ação penal não se encerra sem decisão judicial.",
    "D": "Errada. Testemunhas não substituem a perícia.",
    "E": "Errada. Não se presume capacidade plena nem se impede o exame."
  },
  "exemplo": "A defesa levanta dúvida sobre a sanidade e o juiz determina o exame.",
  "dicaProva": "Dúvida sobre a mente do réu: art. 149 CPP."
},

"autoral:10:7.6.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante avaliação pericial, uma pessoa a",
  "gabarito": "A",
  "ideiaCentral": "Simulação é a produção ou alegação intencional de sintomas inexistentes.",
  "aprofundada": "Quando a pessoa afirma ter sintomas que não correspondem aos achados e que não existem, para parecer doente, trata-se de simulação. A conclusão exige avaliação técnica, dados observáveis e análise de hipóteses alternativas, e não se presume apenas por inconsistências.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Simulação, dissimulação e supersimulação",
    "colunas": [
      "Simulação",
      "Dissimulação",
      "Supersimulação"
    ],
    "itens": [
      {
        "titulo": "O que é",
        "valores": [
          "Alegar sintomas inexistentes",
          "Ocultar sintomas reais",
          "Exagerar sintomas existentes"
        ]
      },
      {
        "titulo": "Sintomas reais?",
        "valores": [
          "Não",
          "Sim",
          "Sim"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a pessoa alega sintomas que não existem, com o objetivo de aparentar doença.",
  "alternativas": {
    "A": "Correta. Simulação.",
    "B": "Errada. Dissimulação é ocultar sintomas reais.",
    "C": "Errada. Supersimulação é exagerar sintomas existentes.",
    "D": "Errada. A contradição do relato não confirma sozinha o diagnóstico.",
    "E": "Errada. Não há incapacidade penal automática."
  },
  "exemplo": "Alguém finge ter paralisia sem que haja qualquer achado clínico.",
  "dicaProva": "Simula = inventa. Dissimula = esconde. Supersimula = exagera."
},

"autoral:10:7.6.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa com sintomas reais procura oc",
  "gabarito": "A",
  "ideiaCentral": "Dissimulação é ocultar ou minimizar sintomas existentes.",
  "aprofundada": "A pessoa com sintomas reais que procura ocultá-los ou minimizá-los durante o exame pratica dissimulação. Distingue-se da simulação, que apresenta sintomas inexistentes. A classificação deve ser sustentada pelos dados periciais e descrita com cautela.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Dissimulação",
    "itens": [
      "Sintomas reais existem",
      "Pessoa tenta ocultá-los ou minimizá-los",
      "Exame pericial confronta os dados",
      "Classificação: dissimulação"
    ]
  },
  "porQueGabarito": "Porque ocultar sintomas reais é o conceito de dissimulação.",
  "alternativas": {
    "A": "Correta. Dissimulação.",
    "B": "Errada. Simulação é alegar sintomas inexistentes.",
    "C": "Errada. Supersimulação é exagerar sintomas existentes.",
    "D": "Errada. Inimputabilidade é conceito penal, não comportamento do examinado.",
    "E": "Errada. Embriaguez culposa não se relaciona."
  },
  "exemplo": "Quem tem alucinações, mas nega qualquer sintoma para evitar um diagnóstico.",
  "dicaProva": "Dissimula = esconde o que existe."
},

"autoral:10:7.6.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um examinado apresenta condição clínica ",
  "gabarito": "A",
  "ideiaCentral": "Supersimulação é o exagero intencional de sintomas ou limitações existentes.",
  "aprofundada": "Quando o examinado tem uma condição real, mas a descreve de modo intencionalmente exagerado, trata-se de supersimulação. A perícia não deve concluir pela intenção por um único sinal e deve explicar método, dados e limitações no laudo (CPP, art. 160).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Supersimulação",
    "itens": [
      "Condição clínica real",
      "Descrição intencionalmente exagerada",
      "Perícia confronta com os achados",
      "Classificação: supersimulação"
    ]
  },
  "porQueGabarito": "Porque há condição real exagerada de propósito.",
  "alternativas": {
    "A": "Correta. Supersimulação.",
    "B": "Errada. Nem todo exagero é ocultação.",
    "C": "Errada. Simulação pura exige que não haja condição real.",
    "D": "Errada. Não há presunção de inimputabilidade.",
    "E": "Errada. Não há incapacidade civil absoluta automática."
  },
  "exemplo": "Quem tem uma dor leve e a relata como insuportável para ter mais benefício.",
  "dicaProva": "Supersimula = exagera o que existe."
},

"autoral:10:7.6.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após ingerir voluntariamente bebida alco",
  "gabarito": "A",
  "ideiaCentral": "A embriaguez voluntária não exclui a imputabilidade (CP, art. 28, II).",
  "aprofundada": "O art. 28, II, estabelece que a embriaguez voluntária ou culposa pelo álcool ou substância de efeitos análogos não exclui a imputabilidade. A amnésia posterior, isoladamente, também não altera a regra.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Embriaguez voluntária",
    "itens": [
      "Consumo voluntário de álcool",
      "Prática de infração penal",
      "Regra do art. 28, II",
      "Imputabilidade mantida"
    ]
  },
  "porQueGabarito": "Porque a lei mantém a imputabilidade na embriaguez voluntária.",
  "alternativas": {
    "A": "Correta. Não exclui a imputabilidade, conforme o art. 28, II.",
    "B": "Errada. A intoxicação intensa voluntária não exclui a imputabilidade.",
    "C": "Errada. A falta de memória não gera inimputabilidade.",
    "D": "Errada. Não converte o dolo em culpa.",
    "E": "Errada. Não há redução obrigatória de um a dois terços."
  },
  "exemplo": "Quem bebe por vontade própria e depois comete crime responde pelo fato.",
  "dicaProva": "Voluntária ou culposa: imputável."
},

"autoral:10:7.6.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Por força maior, uma pessoa ingere álcoo",
  "gabarito": "A",
  "ideiaCentral": "A embriaguez completa por caso fortuito ou força maior pode isentar de pena (CP, art. 28, § 1º).",
  "aprofundada": "O art. 28, § 1º, prevê a isenção de pena quando, por embriaguez completa proveniente de caso fortuito ou força maior, o agente era inteiramente incapaz de entender a ilicitude ou de determinar-se conforme esse entendimento.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Embriaguez e consequência",
    "colunas": [
      "Voluntária ou culposa",
      "Acidental completa"
    ],
    "itens": [
      {
        "titulo": "Imputabilidade",
        "valores": [
          "Mantida",
          "Pode ser afastada"
        ]
      },
      {
        "titulo": "Base",
        "valores": [
          "Art. 28, II",
          "Art. 28, § 1º"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a embriaguez completa acidental, se retira a capacidade, isenta de pena.",
  "alternativas": {
    "A": "Correta. Pode isentar de pena, se presentes os requisitos legais.",
    "B": "Errada. A embriaguez acidental e completa não é irrelevante.",
    "C": "Errada. A pena não é aumentada por esse estado.",
    "D": "Errada. Não há medida de segurança automática.",
    "E": "Errada. Não equivale à embriaguez voluntária."
  },
  "exemplo": "Alguém é forçado a beber e fica inteiramente incapaz de entender o que faz.",
  "dicaProva": "Acidental e completa: isenção (§ 1º)."
},

"autoral:10:7.6.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "A embriaguez decorre de caso fortuito, m",
  "gabarito": "A",
  "ideiaCentral": "A embriaguez acidental incompleta pode reduzir a pena de um a dois terços (CP, art. 28, § 2º).",
  "aprofundada": "Pelo art. 28, § 2º, a embriaguez decorrente de caso fortuito ou força maior que não retire inteiramente a capacidade pode reduzir a pena de um a dois terços. A redução depende da avaliação das condições previstas no dispositivo.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Embriaguez acidental",
    "colunas": [
      "Completa (§ 1º)",
      "Incompleta (§ 2º)"
    ],
    "itens": [
      {
        "titulo": "Capacidade",
        "valores": [
          "Inteiramente incapaz",
          "Reduzida, sem ser inteira"
        ]
      },
      {
        "titulo": "Consequência",
        "valores": [
          "Isenção de pena",
          "Redução de 1/3 a 2/3"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o § 2º prevê redução da pena quando a incapacidade não é total.",
  "alternativas": {
    "A": "Correta. Redução de pena de um a dois terços.",
    "B": "Errada. Não há isenção automática sem incapacidade total.",
    "C": "Errada. Não há aumento de pena.",
    "D": "Errada. Não há absolvição por inexistência do fato.",
    "E": "Errada. Não se aplica o art. 26 sem considerar a causa da embriaguez."
  },
  "exemplo": "Embriaguez provocada por caso fortuito que reduz, mas não elimina, a compreensão.",
  "dicaProva": "Incompleta + acidental = redução (§ 2º)."
},

"autoral:10:7.6.6#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa apresenta quadro crônico de d",
  "gabarito": "A",
  "ideiaCentral": "A dependência alcoólica, por si só, não gera inimputabilidade; examina-se a capacidade ao tempo do fato.",
  "aprofundada": "A dependência alcoólica não determina automaticamente a inimputabilidade. O art. 26 do CP exige avaliar a capacidade de entendimento ou autodeterminação ao tempo da ação ou omissão. Havendo dúvida fundada, pode ser instaurado o incidente do art. 149 do CPP.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Dependência e imputabilidade",
    "itens": [
      "Quadro de dependência alcoólica",
      "Avaliar a capacidade ao tempo da conduta",
      "Requisitos do art. 26",
      "Se houver dúvida: incidente do art. 149 CPP"
    ]
  },
  "porQueGabarito": "Porque o diagnóstico não substitui a análise da capacidade no momento do fato.",
  "alternativas": {
    "A": "Correta. Não determina automaticamente inimputabilidade; examina-se o art. 26 e a capacidade ao tempo do fato.",
    "B": "Errada. Não torna imputável ou inimputável em qualquer infração.",
    "C": "Errada. Não equivale sempre à embriaguez completa por força maior.",
    "D": "Errada. Não elimina a necessidade de perícia ou prova.",
    "E": "Errada. Não impõe absolvição sem análise."
  },
  "exemplo": "Um dependente de álcool que, no dia do fato, entendia o que fazia continua imputável.",
  "dicaProva": "Dependência ≠ inimputabilidade automática."
},

"autoral:10:7.6.6#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um dependente de álcool consome voluntar",
  "gabarito": "A",
  "ideiaCentral": "Intoxicação aguda voluntária do dependente segue o art. 28, II: não exclui a imputabilidade.",
  "aprofundada": "O art. 28, II, estabelece que a embriaguez voluntária ou culposa não exclui a imputabilidade. Dependência e intoxicação aguda são questões distintas, e a aplicação de outra regra exige prova dos respectivos requisitos.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Dependência e intoxicação",
    "colunas": [
      "Dependência",
      "Intoxicação aguda voluntária"
    ],
    "itens": [
      {
        "titulo": "Regra",
        "valores": [
          "Art. 26 se houver incapacidade ao tempo do fato",
          "Art. 28, II: imputável"
        ]
      },
      {
        "titulo": "Prova",
        "valores": [
          "Avaliação clínica e temporal",
          "Consumo voluntário"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o consumo voluntário, ainda que por dependente, segue a regra do art. 28, II.",
  "alternativas": {
    "A": "Correta. Art. 28, II: a embriaguez voluntária ou culposa não exclui a imputabilidade.",
    "B": "Errada. O § 1º não isenta sempre qualquer dependente.",
    "C": "Errada. O art. 26 não exclui a imputabilidade por qualquer consumo.",
    "D": "Errada. O art. 149 do CPP não determina absolvição imediata.",
    "E": "Errada. Nem todo dependente pratica o fato sem dolo."
  },
  "exemplo": "Dependente que decide beber e comete crime durante a intoxicação responde pelo fato.",
  "dicaProva": "Embriaguez voluntária: mesmo para dependente, em regra, não exclui a imputabilidade."
},

"autoral:10:7.6.6#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Na avaliação de possível dependência alc",
  "gabarito": "A",
  "ideiaCentral": "A perícia de dependência analisa histórico, clínica e repercussão funcional no período relevante.",
  "aprofundada": "A perícia deve ser fundamentada e responder aos quesitos descrevendo os dados examinados (CPP, art. 160). A relação entre dependência e capacidade penal depende de avaliação clínica e temporal, e a decisão jurídica cabe ao juízo.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Avaliação de dependência",
    "itens": [
      "Histórico de consumo",
      "Sinais clínicos e registros",
      "Repercussão funcional no período relevante",
      "Conclusão fundamentada, com limites"
    ]
  },
  "porQueGabarito": "Porque a conclusão exige avaliação clínica e temporal, e não só o relato de consumo.",
  "alternativas": {
    "A": "Correta. Analisar histórico, sinais clínicos, registros e repercussão funcional, fundamentando os limites.",
    "B": "Errada. O relato de consumo, sozinho, não basta para inimputabilidade.",
    "C": "Errada. Um exame isolado não prova a capacidade no momento do fato.",
    "D": "Errada. Dependência crônica não se confunde com embriaguez voluntária em toda situação.",
    "E": "Errada. O perito não define autoria e culpabilidade."
  },
  "exemplo": "O perito analisa o histórico clínico e os registros antes de opinar.",
  "dicaProva": "Perícia: clínica + tempo + fundamentação."
},

"autoral:10:7.6.7#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em processo penal, o laudo psiquiátrico ",
  "gabarito": "A",
  "ideiaCentral": "O perito fornece subsídio técnico, e a decisão jurídica compete ao juiz (CPP, arts. 160 e 182).",
  "aprofundada": "O perito descreve tecnicamente os achados e responde aos quesitos (CPP, art. 160). O juiz aprecia a prova e pode aceitar ou rejeitar o laudo, no todo ou em parte (art. 182). A imputabilidade segue os critérios do art. 26 do CP.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Perito e juiz",
    "colunas": [
      "Perito",
      "Juiz"
    ],
    "itens": [
      {
        "titulo": "Papel",
        "valores": [
          "Subsídio técnico",
          "Decisão jurídica"
        ]
      },
      {
        "titulo": "Vinculação",
        "valores": [
          "—",
          "Não fica adstrito ao laudo (art. 182)"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a decisão sobre culpa e imputabilidade pertence ao juízo.",
  "alternativas": {
    "A": "Correta. O perito dá subsídio técnico e o juiz decide.",
    "B": "Errada. O perito não tem competência exclusiva para condenar ou absolver.",
    "C": "Errada. O diagnóstico não substitui os elementos do crime.",
    "D": "Errada. A conclusão pericial não vincula sempre o juiz.",
    "E": "Errada. O médico assistente não decide a responsabilidade penal."
  },
  "exemplo": "O laudo diz que o acusado tinha transtorno; o juiz decide se ele era inimputável.",
  "dicaProva": "Perito descreve; juiz decide."
},

"autoral:10:7.6.7#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Surge dúvida sobre a integridade mental ",
  "gabarito": "A",
  "ideiaCentral": "Dúvida sobre a integridade mental do acusado: o juiz ordena exame médico-legal (CPP, art. 149).",
  "aprofundada": "O art. 149 do CPP prevê a instauração de exame médico-legal quando houver dúvida sobre a integridade mental do acusado. A perícia esclarece questão técnica, mas não substitui a decisão judicial sobre os efeitos jurídicos.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Art. 149",
    "itens": [
      "Dúvida sobre a integridade mental",
      "Juiz ordena exame médico-legal",
      "De ofício ou a requerimento de legitimado",
      "Decisão judicial sobre os efeitos"
    ]
  },
  "porQueGabarito": "Porque o art. 149 impõe o exame diante da dúvida.",
  "alternativas": {
    "A": "Correta. Ordenar exame médico-legal, de ofício ou a requerimento legitimado.",
    "B": "Errada. Não se presume inimputabilidade sem avaliação.",
    "C": "Errada. O processo não se encerra sem exame ou decisão.",
    "D": "Errada. O perito não decide a pena.",
    "E": "Errada. A perícia não é impedida após a denúncia."
  },
  "exemplo": "Defesa requer o incidente, o juiz o determina e a perícia é realizada.",
  "dicaProva": "Dúvida sobre sanidade: exame (art. 149)."
},

"autoral:10:7.6.7#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao avaliar repercussões civis de condiçã",
  "gabarito": "A",
  "ideiaCentral": "A curatela é medida extraordinária, proporcional e limitada aos atos patrimoniais e negociais (Lei nº 13.146/2015, art. 84).",
  "aprofundada": "O art. 84 da Lei nº 13.146/2015 reconhece a capacidade legal em igualdade de condições e prevê a curatela como medida protetiva extraordinária, proporcional e pelo menor tempo possível, limitada aos atos patrimoniais e negociais nos termos legais.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Curatela",
    "colunas": [
      "É",
      "Não é"
    ],
    "itens": [
      {
        "titulo": "Natureza",
        "valores": [
          "Extraordinária e proporcional",
          "Consequência automática de diagnóstico"
        ]
      },
      {
        "titulo": "Alcance",
        "valores": [
          "Atos patrimoniais e negociais",
          "Eliminação de direitos pessoais"
        ]
      },
      {
        "titulo": "Quem decide",
        "valores": [
          "O juiz",
          "O perito"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a lei trata a curatela como medida excepcional e restrita.",
  "alternativas": {
    "A": "Correta. Medida extraordinária, proporcional e limitada aos atos patrimoniais e negociais.",
    "B": "Errada. Não é consequência automática de diagnóstico.",
    "C": "Errada. Não elimina todos os direitos pessoais.",
    "D": "Errada. O perito não a impõe sem apreciação judicial.",
    "E": "Errada. Não é obrigatória para toda pessoa adulta com deficiência."
  },
  "exemplo": "Pessoa com deficiência que precisa de apoio para atos patrimoniais mantém autonomia nas decisões pessoais.",
  "dicaProva": "Curatela: excepcional, proporcional, patrimonial e negocial."
},

"autoral:10:7.6.8#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A pessoa acusada apresenta dependência d",
  "gabarito": "A",
  "ideiaCentral": "Na Lei de Drogas, a dependência não basta: o art. 45 exige incapacidade total ao tempo do fato.",
  "aprofundada": "O art. 45 da Lei nº 11.343/2006 exige que, em razão da dependência ou sob efeito de droga proveniente de caso fortuito ou força maior, o agente fosse inteiramente incapaz de entender a ilicitude ou de determinar-se conforme esse entendimento ao tempo do fato.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Art. 45 da Lei de Drogas",
    "itens": [
      "Dependência ou efeito de droga por caso fortuito ou força maior",
      "Inteiramente incapaz de entender ou de determinar-se",
      "Ao tempo da ação ou omissão",
      "Isenção de pena"
    ]
  },
  "porQueGabarito": "Porque a lei exige incapacidade total no momento do fato.",
  "alternativas": {
    "A": "Correta. A dependência não basta; exige-se incapacidade total ao tempo da ação ou omissão.",
    "B": "Errada. Qualquer uso de droga não isenta automaticamente.",
    "C": "Errada. A dependência não equivale sempre à embriaguez voluntária do art. 28 do CP.",
    "D": "Errada. A capacidade no momento do fato continua relevante.",
    "E": "Errada. A perícia não é proibida."
  },
  "exemplo": "Dependente que, no momento do fato, estava inteiramente incapaz de entender o que fazia.",
  "dicaProva": "Art. 45: dependência + incapacidade total ao tempo do fato."
},

"autoral:10:7.6.8#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Por efeito de droga proveniente de caso ",
  "gabarito": "A",
  "ideiaCentral": "Incapacidade total por droga proveniente de caso fortuito pode se enquadrar no art. 45 da Lei nº 11.343/2006.",
  "aprofundada": "O art. 45 prevê a isenção de pena na hipótese de incapacidade inteiramente impeditiva causada por dependência ou por efeito de droga decorrente de caso fortuito ou força maior, desde que presente o nexo e o requisito temporal previstos no dispositivo.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Arts. 45 e 46",
    "colunas": [
      "Art. 45",
      "Art. 46"
    ],
    "itens": [
      {
        "titulo": "Capacidade",
        "valores": [
          "Inteiramente incapaz",
          "Não plenamente capaz"
        ]
      },
      {
        "titulo": "Consequência",
        "valores": [
          "Isenção de pena",
          "Redução de 1/3 a 2/3"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 45 trata da incapacidade total por efeito de droga acidental.",
  "alternativas": {
    "A": "Correta. Art. 45, se comprovados os demais requisitos.",
    "B": "Errada. O art. 46 trata de capacidade reduzida e prevê redução, não aumento.",
    "C": "Errada. Não se trata de embriaguez voluntária por álcool.",
    "D": "Errada. Não há isenção automática para qualquer usuário.",
    "E": "Errada. Não é causa de exclusão da tipicidade."
  },
  "exemplo": "Droga ministrada sem conhecimento do agente que o deixou totalmente incapaz.",
  "dicaProva": "Art. 45 = isenção (incapacidade total)."
},

"autoral:10:7.6.8#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em razão de circunstância prevista no ar",
  "gabarito": "A",
  "ideiaCentral": "Capacidade reduzida pelo art. 45 permite reduzir as penas de um terço a dois terços (Lei nº 11.343/2006, art. 46).",
  "aprofundada": "O art. 46 autoriza reduzir as penas de um terço a dois terços quando, por circunstâncias previstas no art. 45, o agente não possuía plena capacidade de entender a ilicitude ou de determinar-se conforme esse entendimento ao tempo da ação ou omissão.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Art. 45 e art. 46",
    "colunas": [
      "Art. 45",
      "Art. 46"
    ],
    "itens": [
      {
        "titulo": "Incapacidade",
        "valores": [
          "Total",
          "Parcial"
        ]
      },
      {
        "titulo": "Efeito",
        "valores": [
          "Isenção",
          "Redução de 1/3 a 2/3"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a capacidade parcial leva à redução prevista no art. 46.",
  "alternativas": {
    "A": "Correta. Redução das penas de um terço a dois terços.",
    "B": "Errada. Não há isenção obrigatória sem incapacidade demonstrada.",
    "C": "Errada. Não há aumento das penas.",
    "D": "Errada. Não há absolvição por inexistência do fato.",
    "E": "Errada. Não há curatela civil automática."
  },
  "exemplo": "Efeito de droga reduz a compreensão do agente, sem eliminá-la.",
  "dicaProva": "Total = isenção (art. 45). Parcial = redução (art. 46)."
},

"autoral:9:6.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um agente público sustenta que os direit",
  "gabarito": "A",
  "ideiaCentral": "Universalidade: os direitos humanos pertencem a todas as pessoas, sem discriminação arbitrária.",
  "aprofundada": "Os direitos humanos não dependem da nacionalidade. A DUDH, arts. 1º e 2º, e a CF, arts. 1º, III, e 5º, afirmam a dignidade e a igualdade de todos. Por isso o argumento de que estrangeiros ficam sem proteção contraria a universalidade.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Características dos direitos humanos",
    "colunas": [
      "Significado"
    ],
    "itens": [
      {
        "titulo": "Universalidade",
        "valores": [
          "Valem para todas as pessoas"
        ]
      },
      {
        "titulo": "Indivisibilidade",
        "valores": [
          "Direitos formam um conjunto"
        ]
      },
      {
        "titulo": "Historicidade",
        "valores": [
          "Evoluem no tempo"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a universalidade reconhece direitos a todos, nacionais ou estrangeiros.",
  "alternativas": {
    "A": "Correta. Universalidade.",
    "B": "Errada. «Relatividade absoluta» não permite afastar direitos de estrangeiros.",
    "C": "Errada. Renunciabilidade não retira proteção de quem não tem nacionalidade.",
    "D": "Errada. A territorialidade exclusiva não limita direitos fundamentais a nacionais.",
    "E": "Errada. A individualidade não impede a proteção de grupos vulneráveis."
  },
  "exemplo": "Um estrangeiro preso no Brasil tem direito a tratamento digno como qualquer pessoa.",
  "dicaProva": "Universal = para todos, sem discriminação arbitrária."
},

"autoral:9:6.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um programa público protege a liberdade ",
  "gabarito": "A",
  "ideiaCentral": "Os direitos são interdependentes e indivisíveis: liberdades civis não dispensam direitos sociais.",
  "aprofundada": "Um programa que protege a liberdade de expressão, mas nega saúde e educação a um grupo, trata os direitos de forma fragmentada. A Declaração e Programa de Ação de Viena (1993) afirma a indivisibilidade e a interdependência dos direitos civis, políticos, econômicos, sociais e culturais.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Indivisibilidade",
    "itens": [
      "Direitos civis e políticos",
      "Direitos econômicos, sociais e culturais",
      "Interdependentes entre si",
      "Devem ser promovidos em conjunto"
    ]
  },
  "porQueGabarito": "Porque nenhuma categoria de direitos dispensa as demais.",
  "alternativas": {
    "A": "Correta. Interdependentes e indivisíveis.",
    "B": "Errada. Não só os direitos civis e políticos são direitos humanos.",
    "C": "Errada. Direitos sociais não podem ser eliminados por já existirem liberdades.",
    "D": "Errada. As categorias são compatíveis e complementares.",
    "E": "Errada. Proteger um direito não autoriza suprimir os outros."
  },
  "exemplo": "Garantir voto, mas negar escola, enfraquece a própria participação política.",
  "dicaProva": "Indivisíveis e interdependentes."
},

"autoral:9:6.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Na abordagem de direitos humanos, a dign",
  "gabarito": "A",
  "ideiaCentral": "A dignidade da pessoa humana é fundamento que reconhece a pessoa como titular de direitos.",
  "aprofundada": "A dignidade é fundamento da República (CF, art. 1º, III) e base para tratar toda pessoa como titular de direitos. Não depende de nacionalidade, situação processual ou condição social e não elimina a responsabilização legal.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Dignidade humana",
    "itens": [
      "Fundamento da República (art. 1º, III)",
      "Toda pessoa é titular de direitos",
      "Sem discriminação ou tratamento degradante",
      "Compatível com responsabilização legal"
    ]
  },
  "porQueGabarito": "Porque a dignidade orienta o reconhecimento e a proteção da pessoa, sem discriminação.",
  "alternativas": {
    "A": "Correta. Fundamento que orienta o reconhecimento e a proteção da pessoa como titular de direitos.",
    "B": "Errada. Não é benefício exclusivo de quem não responde a processo.",
    "C": "Errada. Não é restrita a quem exerce direitos políticos.",
    "D": "Errada. Não autoriza afastar garantias por condição social.",
    "E": "Errada. Não impede a responsabilização legal."
  },
  "exemplo": "Mesmo um preso mantém sua dignidade e não pode sofrer tratamento degradante.",
  "dicaProva": "Dignidade: de todos, sem condição."
},

"autoral:9:6.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após a Segunda Guerra Mundial, a Assembl",
  "gabarito": "A",
  "ideiaCentral": "A Declaração Universal dos Direitos Humanos foi adotada pela ONU em 1948.",
  "aprofundada": "Após a Segunda Guerra Mundial, a Assembleia Geral da ONU adotou, em 10 de dezembro de 1948, a DUDH, proclamando um padrão comum de direitos e liberdades.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Marcos históricos",
    "itens": [
      {
        "rotulo": "1215",
        "texto": "Magna Carta inglesa"
      },
      {
        "rotulo": "1789",
        "texto": "Declaração dos Direitos do Homem e do Cidadão"
      },
      {
        "rotulo": "1948",
        "texto": "Declaração Universal dos Direitos Humanos (ONU)"
      }
    ]
  },
  "porQueGabarito": "Porque a DUDH é de 1948, no pós-guerra.",
  "alternativas": {
    "A": "Correta. DUDH, 1948.",
    "B": "Errada. A Magna Carta é de 1215.",
    "C": "Errada. A Convenção Americana não é de 1789.",
    "D": "Errada. A Declaração de Independência dos EUA é de 1776.",
    "E": "Errada. A OIT não foi criada em 1215."
  },
  "exemplo": "10 de dezembro, Dia dos Direitos Humanos, lembra a DUDH.",
  "dicaProva": "DUDH = 1948."
},

"autoral:9:6.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma aula compara a Declaração dos Direit",
  "gabarito": "A",
  "ideiaCentral": "Declaração francesa: 1789. Declaração Universal da ONU: 1948.",
  "aprofundada": "A Declaração dos Direitos do Homem e do Cidadão marca a Revolução Francesa, de 1789. A DUDH foi adotada pela ONU em 1948. São documentos distintos e de contextos diferentes.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Duas declarações",
    "colunas": [
      "Declaração francesa",
      "DUDH"
    ],
    "itens": [
      {
        "titulo": "Ano",
        "valores": [
          "1789",
          "1948"
        ]
      },
      {
        "titulo": "Contexto",
        "valores": [
          "Revolução Francesa",
          "Pós-guerra, ONU"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a associação cronológica correta é 1789 e 1948.",
  "alternativas": {
    "A": "Correta. Francesa: 1789; DUDH: 1948.",
    "B": "Errada. Inverte as datas.",
    "C": "Errada. Nenhuma é de 1215.",
    "D": "Errada. As datas 1945 e 1776 não correspondem.",
    "E": "Errada. Nenhuma é tratado do século XXI."
  },
  "exemplo": "Revolução Francesa: 1789. Pós-Segunda Guerra: 1948.",
  "dicaProva": "1789 (França) e 1948 (ONU)."
},

"autoral:9:6.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "O reconhecimento de novos direitos ao lo",
  "gabarito": "A",
  "ideiaCentral": "Historicidade: os direitos humanos se formam e se ampliam em processos históricos.",
  "aprofundada": "O reconhecimento de novos direitos em resposta a mudanças sociais e políticas ilustra a historicidade. A DUDH, de 1948, é marco desse desenvolvimento. Isso não significa que direitos existentes desapareçam nem que dependam de concessão discricionária do Estado.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Historicidade",
    "itens": [
      "Mudanças sociais e políticas",
      "Novas demandas",
      "Novos direitos reconhecidos",
      "Direitos existentes continuam protegidos"
    ]
  },
  "porQueGabarito": "Porque o reconhecimento progressivo de direitos mostra o caráter histórico deles.",
  "alternativas": {
    "A": "Correta. Historicidade.",
    "B": "Errada. Os direitos não são imutáveis ao ponto de impedir novos.",
    "C": "Errada. Não há renúncia coletiva que extinga direitos anteriores.",
    "D": "Errada. A evolução internacional não é impedida por exclusividade nacional.",
    "E": "Errada. Direitos não são fungíveis por vantagem econômica."
  },
  "exemplo": "Direitos digitais e ambientais surgiram depois dos direitos civis clássicos.",
  "dicaProva": "Historicidade = direitos evoluem com o tempo."
},

"autoral:9:6.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "No sistema global de proteção dos direit",
  "gabarito": "A",
  "ideiaCentral": "No sistema global, comitês de tratados da ONU monitoram o cumprimento das obrigações.",
  "aprofundada": "Os órgãos criados por tratados, como o Comitê de Direitos Humanos do Pacto Internacional sobre Direitos Civis e Políticos (arts. 28 e seguintes), monitoram as obrigações assumidas pelos Estados. A competência depende do tratado e de seus protocolos.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Sistema global",
    "itens": [
      "Tratado da ONU",
      "Comitê especializado",
      "Monitora obrigações dos Estados",
      "Competência definida em cada instrumento"
    ]
  },
  "porQueGabarito": "Porque os comitês de tratados são os órgãos de monitoramento do sistema global.",
  "alternativas": {
    "A": "Correta. Comitês especializados vinculados a tratados.",
    "B": "Errada. Não são tribunais penais nacionais.",
    "C": "Errada. OEA e ONU são organizações distintas.",
    "D": "Errada. Não são comissões policiais sem base em tratados.",
    "E": "Errada. Não alteram diretamente constituições nacionais."
  },
  "exemplo": "O Comitê de Direitos Humanos examina relatórios dos Estados sobre o PIDCP.",
  "dicaProva": "Sistema global: comitês de tratados da ONU."
},

"autoral:9:6.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "No sistema interamericano, a Comissão In",
  "gabarito": "A",
  "ideiaCentral": "A Corte Interamericana exerce competência contenciosa e consultiva, distinta das funções da Comissão.",
  "aprofundada": "A Convenção Americana diferencia as funções da Comissão (arts. 41 e seguintes) e da Corte (arts. 61 e seguintes). A Corte exerce competência contenciosa e consultiva nas condições convencionais e não é tribunal criminal de indivíduos.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Comissão e Corte",
    "colunas": [
      "Comissão",
      "Corte"
    ],
    "itens": [
      {
        "titulo": "Papel",
        "valores": [
          "Promove direitos e processa petições",
          "Julga casos e emite opiniões consultivas"
        ]
      },
      {
        "titulo": "Base",
        "valores": [
          "Arts. 41 e ss.",
          "Arts. 61 e ss."
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a Corte exerce jurisdição contenciosa nos casos e condições da Convenção.",
  "alternativas": {
    "A": "Correta. Competência jurisdicional contenciosa, distinta das funções da Comissão.",
    "B": "Errada. A Corte não revoga leis nacionais sem processo.",
    "C": "Errada. Não substitui a Comissão em toda petição.",
    "D": "Errada. Não condena pessoas físicas por crimes comuns.",
    "E": "Errada. Não investiga infrações penais internas."
  },
  "exemplo": "A Comissão examina a petição e, se for o caso, submete o caso à Corte.",
  "dicaProva": "Comissão filtra; Corte julga."
},

"autoral:9:6.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma vítima pretende levar ao sistema int",
  "gabarito": "A",
  "ideiaCentral": "A petição individual vai primeiro à Comissão Interamericana, observando a admissibilidade.",
  "aprofundada": "A Convenção Americana prevê petições dirigidas à Comissão (arts. 44 e seguintes), sujeitas a requisitos de admissibilidade. A pessoa não instaura diretamente processo contencioso perante a Corte.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Caminho da petição",
    "itens": [
      "Vítima apresenta petição",
      "Comissão Interamericana examina a admissibilidade",
      "Se for o caso, o caso segue à Corte",
      "Corte julga conforme a Convenção"
    ]
  },
  "porQueGabarito": "Porque o acesso individual começa na Comissão.",
  "alternativas": {
    "A": "Correta. Comissão Interamericana, observados os requisitos de admissibilidade.",
    "B": "Errada. Não se vai diretamente à Corte sem etapa na Comissão.",
    "C": "Errada. A Assembleia Geral da ONU não é tribunal de primeira instância.",
    "D": "Errada. A Secretaria-Geral da OEA não profere sentença penal.",
    "E": "Errada. A CIJ não julga ação individual contra agente público."
  },
  "exemplo": "Uma vítima de violação peticiona à CIDH em Washington.",
  "dicaProva": "Petição individual: primeiro a Comissão."
},

"autoral:9:6.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A Constituição de 1988 enumera direitos ",
  "gabarito": "A",
  "ideiaCentral": "O art. 5º, § 2º, da CF abre o catálogo de direitos a outros do regime, dos princípios e dos tratados.",
  "aprofundada": "O art. 5º, § 2º, estabelece que os direitos e garantias expressos não excluem outros decorrentes do regime, dos princípios constitucionais ou dos tratados internacionais de que o Brasil seja parte.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Cláusula de abertura",
    "itens": [
      "Direitos expressos na Constituição",
      "Outros do regime e dos princípios",
      "Direitos de tratados de que o Brasil faz parte",
      "Art. 5º, § 2º"
    ]
  },
  "porQueGabarito": "Porque essa abertura está expressa no art. 5º, § 2º.",
  "alternativas": {
    "A": "Correta. Art. 5º, § 2º, da CF.",
    "B": "Errada. O art. 1º do CP trata da legalidade penal.",
    "C": "Errada. O art. 302 do CPP trata de flagrante.",
    "D": "Errada. O art. 37, § 6º, trata da responsabilidade civil do Estado.",
    "E": "Errada. O art. 60, § 4º, trata de cláusulas pétreas."
  },
  "exemplo": "Tratados de direitos humanos ampliam o rol de direitos protegidos no Brasil.",
  "dicaProva": "Art. 5º, § 2º: abertura a tratados."
},

"autoral:9:6.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um tratado internacional sobre direitos ",
  "gabarito": "A",
  "ideiaCentral": "Tratado de direitos humanos aprovado por 3/5, em dois turnos, em cada Casa, equivale a emenda (art. 5º, § 3º).",
  "aprofundada": "O art. 5º, § 3º, da CF prevê equivalência às emendas constitucionais para tratados e convenções sobre direitos humanos aprovados em cada Casa do Congresso, em dois turnos, por três quintos dos votos dos respectivos membros.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Rito qualificado",
    "itens": [
      "Aprovação na Câmara, em dois turnos, por 3/5",
      "Aprovação no Senado, em dois turnos, por 3/5",
      "Tratado de direitos humanos",
      "Equivalente a emenda constitucional"
    ]
  },
  "porQueGabarito": "Porque o rito descrito é o do art. 5º, § 3º.",
  "alternativas": {
    "A": "Correta. Equivalente a emenda constitucional.",
    "B": "Errada. Não é lei ordinária estadual.",
    "C": "Errada. Não é inferior a decreto regulamentar.",
    "D": "Errada. Não depende de referendo municipal.",
    "E": "Errada. Tratados podem tratar de direitos humanos."
  },
  "exemplo": "A Convenção sobre os Direitos das Pessoas com Deficiência foi aprovada nesse rito.",
  "dicaProva": "3/5, dois turnos, duas Casas = emenda."
},

"autoral:9:6.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um tratado de direitos humanos é incorpo",
  "gabarito": "A",
  "ideiaCentral": "Sem o rito do § 3º, não há equivalência formal a emenda com base apenas nesse dispositivo.",
  "aprofundada": "A equivalência formal a emenda depende do rito qualificado do art. 5º, § 3º. Isso não significa que o tratado fique sem efeitos internos: sua posição hierárquica é analisada segundo a Constituição e a jurisprudência.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Tratado de direitos humanos",
    "colunas": [
      "Com o rito do § 3º",
      "Sem o rito do § 3º"
    ],
    "itens": [
      {
        "titulo": "Status",
        "valores": [
          "Equivalente a emenda",
          "Sem equivalência formal pelo § 3º"
        ]
      },
      {
        "titulo": "Efeitos internos",
        "valores": [
          "Sim",
          "Sim, conforme a jurisprudência"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o § 3º exige o rito para a equivalência formal.",
  "alternativas": {
    "A": "Correta. Não se atribui equivalência formal a emenda apenas com base no § 3º.",
    "B": "Errada. Não é automaticamente emenda por tratar de direitos humanos.",
    "C": "Errada. Não revoga necessariamente dispositivos constitucionais.",
    "D": "Errada. Pode produzir efeitos jurídicos internos.",
    "E": "Errada. Não passa a valer como lei municipal."
  },
  "exemplo": "Um tratado ratificado sem o quórum de 3/5 não equivale a emenda constitucional pelo § 3º.",
  "dicaProva": "Equivalência a emenda: só com o rito do § 3º."
},

"autoral:9:6.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em uma democracia constitucional, a cida",
  "gabarito": "A",
  "ideiaCentral": "A cidadania é fundamento da República (CF, art. 1º, II).",
  "aprofundada": "A cidadania envolve participação política e fruição de direitos, e não só a nacionalidade formal. A Constituição a destaca como fundamento da República no art. 1º, II. O art. 14 disciplina formas de exercício da soberania popular.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Cidadania",
    "itens": [
      "Participação política",
      "Fruição de direitos",
      "Vida democrática",
      "Fundamento da República (art. 1º, II)"
    ]
  },
  "porQueGabarito": "Porque o art. 1º, II, lista a cidadania entre os fundamentos.",
  "alternativas": {
    "A": "Correta. Fundamento da República, art. 1º, II.",
    "B": "Errada. Não é pena aplicada a quem participa de eleições.",
    "C": "Errada. Não é prerrogativa exclusiva de agentes públicos.",
    "D": "Errada. Não é sinônimo de nacionalidade estrangeira.",
    "E": "Errada. Não é suspensa para todos os investigados."
  },
  "exemplo": "Votar, fiscalizar e participar de conselhos é exercer cidadania.",
  "dicaProva": "Cidadania: art. 1º, II."
},

"autoral:9:6.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma maioria aprova medida que elimina a ",
  "gabarito": "A",
  "ideiaCentral": "A vontade da maioria deve respeitar direitos fundamentais e a participação das minorias.",
  "aprofundada": "A democracia constitucional combina a decisão majoritária com respeito à dignidade, à igualdade e aos direitos fundamentais. A DUDH, arts. 21 e 29, relaciona a participação política a uma ordem que respeite os direitos de todos.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Democracia constitucional",
    "colunas": [
      "Inclui",
      "Não inclui"
    ],
    "itens": [
      {
        "titulo": "Decisão majoritária",
        "valores": [
          "Com limites nos direitos fundamentais",
          "Sem qualquer limite"
        ]
      },
      {
        "titulo": "Minorias",
        "valores": [
          "Protegidas",
          "Silenciadas"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a maioria não pode suprimir os direitos de uma minoria.",
  "alternativas": {
    "A": "Correta. A maioria deve respeitar direitos fundamentais e garantias de participação e igualdade.",
    "B": "Errada. Nem toda decisão majoritária é válida.",
    "C": "Errada. Os direitos limitam também governos eleitos.",
    "D": "Errada. A minoria não perde direitos por discordar.",
    "E": "Errada. A democracia não exclui grupos vulneráveis."
  },
  "exemplo": "Mesmo com maioria, o Legislativo não pode abolir a liberdade de expressão de um grupo.",
  "dicaProva": "Maioria decide, mas dentro dos direitos fundamentais."
},

"autoral:9:6.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma comunidade participa de audiência pú",
  "gabarito": "A",
  "ideiaCentral": "Audiência pública e acompanhamento de políticas são exercício ativo de cidadania.",
  "aprofundada": "A participação social e política integra a cidadania e pode complementar as instituições representativas, observados os canais legais. A Constituição inclui cidadania e pluralismo entre os fundamentos (art. 1º, II e V).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Cidadania ativa",
    "itens": [
      "Comunidade participa de audiência pública",
      "Acompanha políticas",
      "Reivindica igualdade",
      "Exercício de cidadania e participação democrática"
    ]
  },
  "porQueGabarito": "Porque as práticas descritas são formas de participação democrática.",
  "alternativas": {
    "A": "Correta. Exercício ativo da cidadania e participação democrática.",
    "B": "Errada. Participar não é renunciar à cidadania.",
    "C": "Errada. Não substitui as instituições representativas.",
    "D": "Errada. Não viola automaticamente a separação de poderes.",
    "E": "Errada. Não é exclusiva de servidores públicos."
  },
  "exemplo": "Moradores acompanham o orçamento municipal em audiência pública.",
  "dicaProva": "Participação = cidadania ativa."
},

"autoral:9:6.6#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma decisão administrativa sobre atendim",
  "gabarito": "A",
  "ideiaCentral": "Proteção integral e melhor interesse da criança (CF, art. 227; CDC, art. 3º).",
  "aprofundada": "O art. 227 da CF impõe proteção prioritária à criança e ao adolescente. A Convenção sobre os Direitos da Criança, art. 3º, determina que seu melhor interesse seja consideração primordial em todas as medidas que os afetem.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Melhor interesse da criança",
    "itens": [
      "Decisão que envolve criança",
      "Proteção, desenvolvimento e segurança",
      "Melhor interesse como consideração primordial",
      "CF, art. 227; Convenção, art. 3º"
    ]
  },
  "porQueGabarito": "Porque a proteção integral e o melhor interesse orientam a decisão.",
  "alternativas": {
    "A": "Correta. Proteção integral e consideração primordial do melhor interesse.",
    "B": "Errada. A criança tem direitos antes dos 18 anos.",
    "C": "Errada. A conveniência administrativa não afasta garantias.",
    "D": "Errada. Interesses patrimoniais dos responsáveis não são prioridade exclusiva.",
    "E": "Errada. A criança pode participar das decisões que lhe dizem respeito."
  },
  "exemplo": "Ao decidir sobre acolhimento, prevalece o interesse da criança.",
  "dicaProva": "Criança: prioridade absoluta e melhor interesse."
},

"autoral:9:6.6#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um serviço público recusa atendimento a ",
  "gabarito": "A",
  "ideiaCentral": "A Lei Brasileira de Inclusão assegura igualdade de oportunidades e proíbe a discriminação (Lei nº 13.146/2015).",
  "aprofundada": "A Lei nº 13.146/2015, arts. 4º e 8º, assegura a igualdade de oportunidades, proíbe a discriminação e atribui ao Estado, à sociedade e à família o dever de efetivar os direitos da pessoa com deficiência. A acessibilidade não é facultativa.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Deveres do Estado",
    "colunas": [
      "Previsto",
      "Não permitido"
    ],
    "itens": [
      {
        "titulo": "Igualdade de oportunidades",
        "valores": [
          "Sim",
          "—"
        ]
      },
      {
        "titulo": "Discriminação",
        "valores": [
          "—",
          "Proibida"
        ]
      },
      {
        "titulo": "Acessibilidade",
        "valores": [
          "Dever",
          "Não é facultativa"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a lei assegura igualdade e condições de inclusão.",
  "alternativas": {
    "A": "Correta. Igualdade de oportunidades, sem discriminação, e dever do Estado de assegurar inclusão.",
    "B": "Errada. A deficiência não autoriza negar direitos civis sem avaliação individual.",
    "C": "Errada. A acessibilidade não é facultativa em serviço público.",
    "D": "Errada. A proteção não se limita à deficiência adquirida depois da maioridade.",
    "E": "Errada. Pedir apoio não retira a autonomia."
  },
  "exemplo": "Serviço público sem rampa ou intérprete de Libras viola o direito de acesso.",
  "dicaProva": "LBI: igualdade, não discriminação, acessibilidade."
},

"autoral:9:6.6#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa reconhecida como refugiada co",
  "gabarito": "A",
  "ideiaCentral": "Não devolução (non-refoulement): o refugiado não é devolvido onde sua vida ou liberdade estejam ameaçadas (Convenção de 1951, art. 33).",
  "aprofundada": "O art. 33 da Convenção de 1951 consagra o princípio da não devolução a territórios em que a vida ou a liberdade do refugiado sejam ameaçadas, observadas as exceções estritas previstas no próprio instrumento.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Non-refoulement",
    "itens": [
      "Pessoa reconhecida como refugiada",
      "Risco de perseguição no território de origem",
      "Proibição de devolução (art. 33)",
      "Exceções estritas previstas na Convenção"
    ]
  },
  "porQueGabarito": "Porque a devolução a local de risco é vedada.",
  "alternativas": {
    "A": "Correta. Não deve ser expulso ou devolvido a fronteiras onde sua vida ou liberdade estejam ameaçadas.",
    "B": "Errada. Não se devolve sem análise de risco individual.",
    "C": "Errada. A proteção independe de cidadania brasileira.",
    "D": "Errada. O refugiado deve respeitar as leis internas, mas a não devolução continua.",
    "E": "Errada. A regra não se aplica só a quem foi condenado."
  },
  "exemplo": "Refugiado perseguido não pode ser enviado de volta ao país onde corre risco.",
  "dicaProva": "Art. 33: não devolução."
},

"autoral:9:6.7#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um órgão público organiza ações de promo",
  "gabarito": "A",
  "ideiaCentral": "O PNDH-3 foi aprovado pelo Decreto nº 7.037/2009, atualizado pelo Decreto nº 7.177/2010.",
  "aprofundada": "O Programa Nacional de Direitos Humanos (PNDH-3) foi aprovado pelo Decreto nº 7.037/2009 e atualizado pelo Decreto nº 7.177/2010. O programa orienta ações e políticas públicas, sem substituir a Constituição nem criar tipos penais.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "PNDH-3",
    "colunas": [
      "Norma"
    ],
    "itens": [
      {
        "titulo": "Aprovação",
        "valores": [
          "Decreto nº 7.037/2009"
        ]
      },
      {
        "titulo": "Atualização",
        "valores": [
          "Decreto nº 7.177/2010"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque esses são os marcos federais do PNDH-3.",
  "alternativas": {
    "A": "Correta. Decreto nº 7.037/2009, atualizado pelo Decreto nº 7.177/2010.",
    "B": "Errada. Decreto não instituiu a Constituição de 1988.",
    "C": "Errada. Não é lei de 2020 nem criou a Convenção Americana.",
    "D": "Errada. Não adotou a DUDH, de 1948.",
    "E": "Errada. Não é resolução do Congresso que substitua tratados."
  },
  "exemplo": "O PNDH-3 organiza diretrizes de promoção de direitos humanos em eixos orientadores.",
  "dicaProva": "PNDH-3: Decreto 7.037/2009 (e 7.177/2010)."
},

"autoral:9:6.7#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma equipe avalia se diretrizes de direi",
  "gabarito": "A",
  "ideiaCentral": "Para aferir a implementação, verificam-se ações, responsáveis, recursos, indicadores e resultados.",
  "aprofundada": "O PNDH-3 estrutura diretrizes e ações. Sua implementação deve ser analisada por medidas realizadas e mecanismos de acompanhamento, e não apenas pela existência formal do programa ou do decreto.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Avaliar a implementação",
    "itens": [
      "Ações executadas",
      "Órgãos responsáveis e recursos",
      "Indicadores",
      "Resultados alcançados"
    ]
  },
  "porQueGabarito": "Porque implementação exige evidência de execução, e não apenas texto formal.",
  "alternativas": {
    "A": "Correta. Ações, responsáveis, recursos, indicadores e resultados.",
    "B": "Errada. A publicação do decreto não basta.",
    "C": "Errada. A intenção declarada não basta.",
    "D": "Errada. Campanha publicitária não prova execução.",
    "E": "Errada. Número de reuniões não substitui a avaliação."
  },
  "exemplo": "Um programa só avança se há orçamento, equipe e metas acompanhadas.",
  "dicaProva": "Política escrita ≠ política executada."
},

"autoral:9:6.7#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um estudante afirma que a simples public",
  "gabarito": "A",
  "ideiaCentral": "O PNDH-3 orienta políticas, mas crimes e penas dependem de lei penal anterior.",
  "aprofundada": "O PNDH-3 (Decreto nº 7.037/2009) orienta políticas e ações de direitos humanos e não substitui a reserva legal penal, conforme o art. 5º, XXXIX, da CF e o art. 1º do CP.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Programa e lei penal",
    "colunas": [
      "PNDH-3",
      "Lei penal"
    ],
    "itens": [
      {
        "titulo": "Função",
        "valores": [
          "Orienta políticas",
          "Define crimes e penas"
        ]
      },
      {
        "titulo": "Cria tipo penal?",
        "valores": [
          "Não",
          "Sim, se anterior"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque tipo penal exige lei anterior, e um programa não o cria.",
  "alternativas": {
    "A": "Correta. Incorreta: o programa orienta políticas; crimes dependem de lei penal anterior.",
    "B": "Errada. Decreto não pode criar crimes e penas.",
    "C": "Errada. A gravidade social não cria tipo penal.",
    "D": "Errada. Crimes não são criados por decisão administrativa.",
    "E": "Errada. Tratados e programas não dispensam legalidade penal."
  },
  "exemplo": "Um decreto não pode criar um crime novo, ainda que trate de direitos humanos.",
  "dicaProva": "Crime só por lei anterior."
},

"autoral:9:6.8#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma escola inclui estudo de direitos, re",
  "gabarito": "A",
  "ideiaCentral": "Educação em direitos humanos articula conhecimentos, valores, atitudes e práticas.",
  "aprofundada": "A Resolução CNE/CP nº 1/2012 estabelece as Diretrizes Nacionais para a Educação em Direitos Humanos, entendida como processo formativo que articula conhecimentos, valores, atitudes e práticas, e não só a memorização de normas.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Educação em direitos humanos",
    "itens": [
      "Conhecimentos",
      "Valores e atitudes",
      "Práticas cotidianas",
      "Promoção e proteção de direitos"
    ]
  },
  "porQueGabarito": "Porque a abordagem descrita integra conhecimento e prática.",
  "alternativas": {
    "A": "Correta. Articula conhecimentos, valores, atitudes e práticas.",
    "B": "Errada. Não se reduz à memorização de artigos.",
    "C": "Errada. Não exclui a participação dos estudantes.",
    "D": "Errada. Violações não são tema incompatível com a formação cidadã.",
    "E": "Errada. Não se aplica só a operadores do Direito."
  },
  "exemplo": "Debate, estudo de casos e práticas de respeito na escola.",
  "dicaProva": "EDH = saber + valor + prática."
},

"autoral:9:6.8#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma instituição pretende abordar direito",
  "gabarito": "A",
  "ideiaCentral": "A educação em direitos humanos deve ser integrada ao projeto pedagógico e à cultura institucional.",
  "aprofundada": "A Resolução CNE/CP nº 1/2012 prevê a inserção da educação em direitos humanos nos processos educativos, de forma articulada e integrada ao projeto pedagógico. Uma atividade isolada não demonstra por si só essa implementação.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Integração e isolamento",
    "colunas": [
      "Adequado",
      "Insuficiente"
    ],
    "itens": [
      {
        "titulo": "Formato",
        "valores": [
          "Integrado ao projeto pedagógico",
          "Palestra anual isolada"
        ]
      },
      {
        "titulo": "Resultado",
        "valores": [
          "Cultura de direitos",
          "Ação pontual"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a formação deve integrar conteúdos e práticas, e não ser uma ação isolada.",
  "alternativas": {
    "A": "Correta. Integrar conteúdos e práticas, considerando o projeto pedagógico e a cultura institucional.",
    "B": "Errada. Uma palestra isolada nem sempre satisfaz.",
    "C": "Errada. O tema não deve ser excluído das relações cotidianas.",
    "D": "Errada. Não exige disciplina jurídica exclusiva em todos os cursos.",
    "E": "Errada. Não se limita ao ambiente fora da escola."
  },
  "exemplo": "Direitos humanos presentes em currículo, regras e relações da escola.",
  "dicaProva": "Integração, não evento isolado."
},

"autoral:9:6.8#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma formação de servidores combina norma",
  "gabarito": "A",
  "ideiaCentral": "Formação com normas, casos, escuta e protocolos conecta conhecimento a práticas institucionais.",
  "aprofundada": "As Diretrizes da Resolução CNE/CP nº 1/2012 integram conhecimento e prática educativa para promover uma cultura de direitos humanos, respeito à diversidade e prevenção de violações. A iniciativa descrita combina norma, análise de casos, escuta e protocolos.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Formação completa",
    "itens": [
      "Normas",
      "Análise de casos",
      "Escuta de grupos afetados",
      "Protocolos de prevenção"
    ]
  },
  "porQueGabarito": "Porque a formação liga o conhecimento a práticas de promoção e proteção.",
  "alternativas": {
    "A": "Correta. Conecta conhecimento normativo a atitudes e práticas institucionais.",
    "B": "Errada. Não substitui garantias legais por orientação informal.",
    "C": "Errada. Não impede avaliação crítica.",
    "D": "Errada. Formação não é julgamento penal dos servidores.",
    "E": "Errada. Não dispensa participação e respeito à diversidade."
  },
  "exemplo": "Servidores estudam a norma, discutem casos reais e aplicam protocolos de atendimento.",
  "dicaProva": "EDH institucional: norma + caso + prática."
},

"autoral:9:6.9#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma política busca reduzir violência, am",
  "gabarito": "A",
  "ideiaCentral": "O ODS 16 trata de paz, justiça e instituições eficazes.",
  "aprofundada": "A Agenda 2030 (Resolução A/RES/70/1, ONU, 2015) inclui o ODS 16: promover sociedades pacíficas e inclusivas, acesso à justiça e instituições eficazes, responsáveis e inclusivas. Uma política que reduz violência e amplia acesso à justiça relaciona-se a ele.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "ODS citados",
    "colunas": [
      "Tema"
    ],
    "itens": [
      {
        "titulo": "ODS 16",
        "valores": [
          "Paz, justiça e instituições eficazes"
        ]
      },
      {
        "titulo": "ODS 2",
        "valores": [
          "Fome zero e agricultura sustentável"
        ]
      },
      {
        "titulo": "ODS 7",
        "valores": [
          "Energia limpa e acessível"
        ]
      },
      {
        "titulo": "ODS 14",
        "valores": [
          "Vida na água"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o ODS 16 trata de paz, justiça e instituições.",
  "alternativas": {
    "A": "Correta. ODS 16.",
    "B": "Errada. O ODS 2 trata de fome zero e agricultura sustentável, e não é exclusivamente de agricultura familiar.",
    "C": "Errada. O ODS 7 trata de energia.",
    "D": "Errada. O ODS 14 trata da vida marinha.",
    "E": "Errada. O ODS 17 trata de parcerias e meios de implementação, e não de patrimônio cultural."
  },
  "exemplo": "Redução da violência e acesso à justiça: ODS 16.",
  "dicaProva": "ODS 16 = paz, justiça e instituições."
},

"autoral:9:6.9#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao apresentar a Agenda 2030, um professo",
  "gabarito": "A",
  "ideiaCentral": "A Agenda 2030 reúne 17 ODS e metas interdependentes e universais.",
  "aprofundada": "A Resolução A/RES/70/1 (2015) adotou a Agenda 2030 com 17 ODS e metas integradas, de caráter universal. É uma agenda de desenvolvimento e cooperação, e não um código penal supranacional.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Agenda 2030",
    "itens": [
      "Adotada pela ONU em 2015",
      "17 ODS",
      "Metas integradas e universais",
      "Agenda de desenvolvimento, não código penal"
    ]
  },
  "porQueGabarito": "Porque a Agenda reúne 17 objetivos universais e interdependentes.",
  "alternativas": {
    "A": "Correta. 17 ODS e metas associadas, interdependentes e universais.",
    "B": "Errada. Não são tratados penais que criam crimes.",
    "C": "Errada. Não são 10 objetivos exclusivamente econômicos.",
    "D": "Errada. Não é código que substitui constituições.",
    "E": "Errada. As metas valem para todos os países, e não só os em desenvolvimento."
  },
  "exemplo": "A Agenda 2030 vai de erradicação da pobreza a clima, justiça e parcerias.",
  "dicaProva": "17 ODS, universais."
},

"autoral:9:6.9#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um gestor afirma que a menção a um ODS, ",
  "gabarito": "A",
  "ideiaCentral": "Citar um ODS indica alinhamento temático, mas não prova execução nem resultados.",
  "aprofundada": "A Agenda 2030 estabelece objetivos e metas. Aferir a implementação exige acompanhar ações e indicadores. A mera referência a um ODS não comprova resultado alcançado, nem substitui planejamento, orçamento ou prestação de contas.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Referência e resultado",
    "colunas": [
      "Referência a um ODS",
      "Evidência de resultado"
    ],
    "itens": [
      {
        "titulo": "O que mostra",
        "valores": [
          "Alinhamento temático",
          "Execução e impacto"
        ]
      },
      {
        "titulo": "Precisa de",
        "valores": [
          "—",
          "Indicadores e dados"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque execução e resultados exigem evidências próprias.",
  "alternativas": {
    "A": "Correta. A referência indica alinhamento, e a execução e os resultados exigem indicadores próprios.",
    "B": "Errada. A referência não comprova o cumprimento de metas.",
    "C": "Errada. Os ODS não dispensam planejamento, orçamento e monitoramento.",
    "D": "Errada. A Agenda 2030 não impede indicadores nacionais.",
    "E": "Errada. O ODS não substitui a prestação de contas."
  },
  "exemplo": "Dizer «alinhado ao ODS 16» não prova que a violência caiu.",
  "dicaProva": "ODS citado ≠ resultado entregue."
},

"autoral:9:6.10#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma operação policial busca proteger a p",
  "gabarito": "A",
  "ideiaCentral": "Segurança pública e direitos humanos caminham juntos: legalidade, dignidade e direitos fundamentais.",
  "aprofundada": "A segurança pública é dever do Estado (CF, art. 144) e deve ser exercida com respeito à igualdade e à dignidade (arts. 5º, caput, e 1º, III). O Código de Conduta da ONU para agentes da lei, art. 2º, exige respeito e proteção da dignidade humana.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Atuação policial legítima",
    "itens": [
      "Proteger a população",
      "Investigar crimes",
      "Respeitar a legalidade",
      "Respeitar a dignidade e os direitos fundamentais"
    ]
  },
  "porQueGabarito": "Porque a segurança deve ser promovida com respeito aos direitos fundamentais.",
  "alternativas": {
    "A": "Correta. Proteger a segurança e, ao mesmo tempo, respeitar a legalidade, a dignidade e os direitos.",
    "B": "Errada. A invocação de segurança não suspende todos os direitos.",
    "C": "Errada. Os direitos se aplicam durante a operação.",
    "D": "Errada. A proteção de direitos não impede ação policial legal.",
    "E": "Errada. O interesse público não autoriza tratamento degradante."
  },
  "exemplo": "Prender legalmente sem tortura nem humilhação.",
  "dicaProva": "Segurança com direitos, não contra eles."
},

"autoral:9:6.10#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em uma intervenção, a pessoa já está con",
  "gabarito": "A",
  "ideiaCentral": "Uso da força: meios não violentos sempre que possível, força só se estritamente necessária e proporcional.",
  "aprofundada": "Os Princípios Básicos da ONU sobre o Uso da Força e de Armas de Fogo (1990), princípios 4 e 5, orientam priorizar meios não violentos e limitar a força ao estritamente necessário, com proporcionalidade e prestação de contas. Contida a pessoa e sem ameaça, a força continuada não se justifica.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Princípios do uso da força",
    "itens": [
      "Priorizar meios não violentos",
      "Força só se estritamente necessária",
      "Proporcionalidade",
      "Registro e prestação de contas"
    ]
  },
  "porQueGabarito": "Porque a força deve cessar quando não há resistência nem ameaça.",
  "alternativas": {
    "A": "Correta. Meios não violentos quando possível; força só se estritamente necessária e na medida exigida.",
    "B": "Errada. A força não se mantém para obter confissão.",
    "C": "Errada. Força máxima em toda abordagem não é permitida.",
    "D": "Errada. O registro e a prestação de contas não são dispensados.",
    "E": "Errada. Tratamento degradante não é sanção informal."
  },
  "exemplo": "Pessoa algemada e imobilizada não pode ser agredida.",
  "dicaProva": "Necessidade e proporcionalidade."
},

"autoral:9:6.10#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um agente público toma conhecimento de p",
  "gabarito": "A",
  "ideiaCentral": "Agentes da lei devem respeitar e proteger a dignidade humana e defender os direitos de todos (Código de Conduta da ONU, art. 2º).",
  "aprofundada": "O art. 2º do Código de Conduta da ONU para Funcionários Responsáveis pela Aplicação da Lei (Resolução 34/169, 1979) exige que os agentes respeitem e protejam a dignidade humana e defendam os direitos fundamentais de todas as pessoas, inclusive as sob custódia.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Dever do agente",
    "itens": [
      "Pessoa sob custódia em risco",
      "Dever de proteger a dignidade",
      "Providência protetiva",
      "Omissão contraria o Código"
    ]
  },
  "porQueGabarito": "Porque o art. 2º impõe proteger a dignidade e os direitos de todas as pessoas.",
  "alternativas": {
    "A": "Correta. Respeitar e proteger a dignidade humana e defender os direitos fundamentais de todas as pessoas.",
    "B": "Errada. Não se protege só quem já foi absolvido.",
    "C": "Errada. Não se aguarda pedido escrito para agir.",
    "D": "Errada. A violência não é consequência automática da custódia.",
    "E": "Errada. Não depende de autorização de tribunal internacional."
  },
  "exemplo": "O agente que sabe do risco de violência a um preso deve agir para protegê-lo.",
  "dicaProva": "Custódia: dever de proteção reforçado."
},

"autoral:5:2.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma lei ordinária contraria regra expres",
  "gabarito": "A",
  "ideiaCentral": "A supremacia constitucional faz da Constituição o parâmetro de validade das demais normas.",
  "aprofundada": "A Constituição ocupa o ápice do ordenamento e condiciona a validade das normas inferiores. Lei ordinária incompatível com ela pode ser submetida ao controle de constitucionalidade, e não prevalece só por ser posterior.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Supremacia constitucional",
    "itens": [
      "Constituição no topo do ordenamento",
      "Parâmetro de validade das normas",
      "Lei ordinária incompatível",
      "Controle de constitucionalidade"
    ]
  },
  "porQueGabarito": "Porque a supremacia da Constituição torna inválida a lei que a contraria.",
  "alternativas": {
    "A": "Correta. Posição suprema e parâmetro de validade.",
    "B": "Errada. A Constituição não tem a hierarquia de lei federal comum, e conflito não se resolve pela data.",
    "C": "Errada. A Constituição vincula também o Legislativo.",
    "D": "Errada. Tem força normativa direta.",
    "E": "Errada. Não pode ser afastada por lei ordinária."
  },
  "exemplo": "Uma lei que cria pena de morte em tempo de paz seria inválida por contrariar a Constituição.",
  "dicaProva": "Constituição está acima da lei; lei contrária é inconstitucional."
},

"autoral:5:2.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Para alterar dispositivo constitucional,",
  "gabarito": "A",
  "ideiaCentral": "Constituição rígida exige procedimento de alteração mais solene que o das leis ordinárias.",
  "aprofundada": "A Constituição de 1988 é rígida: a emenda exige o procedimento do art. 60, com quórum qualificado e dois turnos em cada Casa. Rigidez não significa imutabilidade, embora existam limites formais, circunstanciais e materiais ao poder de reforma.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Classificação quanto à alterabilidade",
    "colunas": [
      "Rígida",
      "Flexível"
    ],
    "itens": [
      {
        "titulo": "Alteração",
        "valores": [
          "Procedimento mais rigoroso que o da lei",
          "Mesmo procedimento da lei"
        ]
      },
      {
        "titulo": "CF/88",
        "valores": [
          "É esta",
          "Não é"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a emenda exige procedimento mais solene que o da lei ordinária.",
  "alternativas": {
    "A": "Correta. Rígida.",
    "B": "Errada. Flexível seria alterável por lei comum.",
    "C": "Errada. Não é imutável; admite emendas.",
    "D": "Errada. Não é costumeira.",
    "E": "Errada. Não é semirrígida só por conter direitos fundamentais."
  },
  "exemplo": "Emenda: 3/5 dos membros, dois turnos em cada Casa; lei ordinária: maioria simples.",
  "dicaProva": "Rígida ≠ imutável."
},

"autoral:5:2.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um gestor sustenta que determinado direi",
  "gabarito": "A",
  "ideiaCentral": "As normas constitucionais têm força normativa; algumas dependem de integração para plena aplicabilidade.",
  "aprofundada": "A Constituição tem força normativa, e suas normas podem ter eficácia plena, contida ou limitada. O art. 5º, § 1º, determina a aplicação imediata das normas de direitos e garantias fundamentais, sem excluir a necessidade de regulamentação de certos aspectos.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Eficácia das normas",
    "colunas": [
      "Plena",
      "Contida",
      "Limitada"
    ],
    "itens": [
      {
        "titulo": "Produz efeitos",
        "valores": [
          "Desde logo",
          "Desde logo, mas pode ser restringida",
          "Depende de lei para plena eficácia"
        ]
      },
      {
        "titulo": "Exige regulamentação",
        "valores": [
          "Não",
          "Não, mas lei pode restringir",
          "Sim, para plena aplicabilidade"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a Constituição não é mera recomendação política.",
  "alternativas": {
    "A": "Correta. Incorreta como regra geral: as normas têm força normativa.",
    "B": "Errada. Não são meras recomendações.",
    "C": "Errada. Não depende de regulamentação integral para produzir efeitos.",
    "D": "Errada. O art. 5º tem aplicação imediata (§ 1º).",
    "E": "Errada. Dever para o Estado não suspende a eficácia."
  },
  "exemplo": "A liberdade de manifestação do pensamento vale desde logo, sem lei regulamentadora.",
  "dicaProva": "Direitos fundamentais: aplicação imediata (art. 5º, § 1º)."
},

"autoral:5:2.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em parecer sobre os fundamentos da Repúb",
  "gabarito": "A",
  "ideiaCentral": "Os fundamentos da República estão no art. 1º da CF.",
  "aprofundada": "O art. 1º enumera os fundamentos da República: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa e pluralismo político. Os objetivos fundamentais estão no art. 3º, e os princípios das relações internacionais, no art. 4º.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Artigos iniciais da CF",
    "itens": [
      {
        "rotulo": "Art. 1º",
        "texto": "Fundamentos da República"
      },
      {
        "rotulo": "Art. 2º",
        "texto": "Poderes da União"
      },
      {
        "rotulo": "Art. 3º",
        "texto": "Objetivos fundamentais"
      },
      {
        "rotulo": "Art. 4º",
        "texto": "Princípios das relações internacionais"
      }
    ]
  },
  "porQueGabarito": "Porque soberania, cidadania, dignidade, valores sociais do trabalho e pluralismo são do art. 1º.",
  "alternativas": {
    "A": "Correta. Art. 1º.",
    "B": "Errada. O art. 2º trata dos Poderes.",
    "C": "Errada. O art. 3º trata dos objetivos fundamentais, e não dos Poderes.",
    "D": "Errada. O art. 4º trata das relações internacionais.",
    "E": "Errada. O art. 5º trata de direitos e deveres individuais e coletivos."
  },
  "exemplo": "Mnemônico SO-CI-DI-VA-PLU: soberania, cidadania, dignidade, valores sociais, pluralismo.",
  "dicaProva": "Art. 1º = fundamentos; art. 3º = objetivos."
},

"autoral:5:2.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma autoridade afirma que o Poder Execut",
  "gabarito": "A",
  "ideiaCentral": "Os Poderes da União são Legislativo, Executivo e Judiciário, independentes e harmônicos (art. 2º).",
  "aprofundada": "O art. 2º estabelece os três Poderes como independentes e harmônicos entre si. A separação não impede controles recíprocos previstos na Constituição, mas não permite que um Poder assuma definitivamente a função típica de outro por decisão unilateral.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Separação de Poderes",
    "itens": [
      "Legislativo, Executivo e Judiciário",
      "Independentes e harmônicos",
      "Controles recíprocos previstos na Constituição",
      "Sem concentração unilateral de funções"
    ]
  },
  "porQueGabarito": "Porque o Executivo não pode assumir de forma definitiva a função de julgar.",
  "alternativas": {
    "A": "Correta. Independentes e harmônicos entre si, art. 2º.",
    "B": "Errada. Os dois não estão subordinados ao Judiciário.",
    "C": "Errada. Os Poderes não são esses.",
    "D": "Errada. A independência não vale apenas no estado de defesa.",
    "E": "Errada. Os Poderes não são hierárquicos nem um extingue os outros."
  },
  "exemplo": "O Executivo veta leis, o Legislativo fiscaliza e o Judiciário controla: freios e contrapesos.",
  "dicaProva": "Art. 2º: independentes e harmônicos."
},

"autoral:5:2.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma política pública busca reduzir desig",
  "gabarito": "A",
  "ideiaCentral": "Reduzir desigualdades e promover o bem de todos são objetivos fundamentais (art. 3º).",
  "aprofundada": "O art. 3º inclui, entre os objetivos fundamentais, construir uma sociedade livre, justa e solidária, garantir o desenvolvimento nacional, erradicar a pobreza, reduzir desigualdades sociais e regionais e promover o bem de todos sem preconceitos.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Art. 3º",
    "itens": [
      "Sociedade livre, justa e solidária",
      "Desenvolvimento nacional",
      "Erradicar pobreza e reduzir desigualdades",
      "Promover o bem de todos sem preconceitos"
    ]
  },
  "porQueGabarito": "Porque a redução de desigualdades é objetivo fundamental, previsto no art. 3º.",
  "alternativas": {
    "A": "Correta. Art. 3º.",
    "B": "Errada. O art. 1º traz fundamentos, e não só do Estado.",
    "C": "Errada. O art. 2º trata dos Poderes.",
    "D": "Errada. O art. 4º trata das relações internacionais.",
    "E": "Errada. O art. 5º trata de direitos individuais e coletivos, e não só políticos."
  },
  "exemplo": "Programas de transferência de renda se relacionam ao objetivo de reduzir desigualdades.",
  "dicaProva": "Art. 3º = objetivos (construir, garantir, erradicar, promover)."
},

"autoral:5:2.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um órgão público nega a aplicação de gar",
  "gabarito": "A",
  "ideiaCentral": "As normas de direitos e garantias fundamentais têm aplicação imediata (art. 5º, § 1º).",
  "aprofundada": "O art. 5º, § 1º, determina a aplicação imediata das normas definidoras dos direitos e garantias fundamentais. Alguns direitos podem exigir disciplina legal para aspectos específicos, mas não se pode negar genericamente a eficácia constitucional.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Aplicação imediata",
    "itens": [
      "Direito fundamental na Constituição",
      "Art. 5º, § 1º",
      "Aplicação imediata",
      "Não se nega eficácia por falta de regulamentação genérica"
    ]
  },
  "porQueGabarito": "Porque o § 1º impede condicionar o direito fundamental a lei regulamentadora como regra.",
  "alternativas": {
    "A": "Correta. Têm aplicação imediata.",
    "B": "Errada. Não exigem lei complementar para produzir efeitos.",
    "C": "Errada. Vale para todos os direitos e garantias fundamentais, e não só os políticos.",
    "D": "Errada. Vinculam todos os Poderes.",
    "E": "Errada. A Administração não pode suspender direitos por decisão interna."
  },
  "exemplo": "A Administração não pode negar o habeas data alegando falta de lei.",
  "dicaProva": "Art. 5º, § 1º = aplicação imediata."
},

"autoral:5:2.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Tratado internacional sobre direitos hum",
  "gabarito": "A",
  "ideiaCentral": "Tratado de direitos humanos aprovado por 3/5, em dois turnos, em cada Casa, equivale a emenda (art. 5º, § 3º).",
  "aprofundada": "O art. 5º, § 3º, atribui equivalência às emendas constitucionais aos tratados e convenções sobre direitos humanos aprovados em cada Casa do Congresso, em dois turnos, por três quintos dos votos.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Tratados de direitos humanos",
    "itens": [
      "Aprovação na Câmara: 2 turnos, 3/5",
      "Aprovação no Senado: 2 turnos, 3/5",
      "Tratado de direitos humanos",
      "Equivalência a emenda constitucional"
    ]
  },
  "porQueGabarito": "Porque o quórum e o rito descritos são os do § 3º.",
  "alternativas": {
    "A": "Correta. Equivalente às emendas constitucionais.",
    "B": "Errada. Não é lei ordinária federal.",
    "C": "Errada. Não é decreto regulamentar.",
    "D": "Errada. Não é lei estadual.",
    "E": "Errada. Tem posição diferenciada."
  },
  "exemplo": "A Convenção de Nova York sobre pessoas com deficiência foi incorporada com status de emenda.",
  "dicaProva": "3/5 + dois turnos + duas Casas = equivalência a emenda."
},

"autoral:5:2.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma proposta de emenda pretende abolir o",
  "gabarito": "A",
  "ideiaCentral": "O voto direto, secreto, universal e periódico é cláusula pétrea (art. 60, § 4º, II).",
  "aprofundada": "O art. 60, § 4º, II, veda a deliberação de proposta de emenda tendente a abolir o voto direto, secreto, universal e periódico. É limite material ao poder de reforma, sem tornar toda a Constituição imutável.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Cláusulas pétreas (art. 60, § 4º)",
    "itens": [
      {
        "rotulo": "I",
        "texto": "Forma federativa de Estado"
      },
      {
        "rotulo": "II",
        "texto": "Voto direto, secreto, universal e periódico"
      },
      {
        "rotulo": "III",
        "texto": "Separação dos Poderes"
      },
      {
        "rotulo": "IV",
        "texto": "Direitos e garantias individuais"
      }
    ]
  },
  "porQueGabarito": "Porque o voto com essas características é cláusula pétrea.",
  "alternativas": {
    "A": "Correta. Protegido como cláusula pétrea.",
    "B": "Errada. Não protege qualquer regra administrativa.",
    "C": "Errada. Não se limita a normas que não possam ser emendadas por decisão judicial.",
    "D": "Errada. Os direitos políticos estão protegidos no inciso II.",
    "E": "Errada. Não é só a forma republicana, e o inciso II é aplicável."
  },
  "exemplo": "Uma PEC que extinga o voto secreto seria inadmissível.",
  "dicaProva": "Cláusulas pétreas: Fe-Vo-Se-Di (federação, voto, separação, direitos)."
},

"autoral:5:2.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A Administração cria, por regulamento, o",
  "gabarito": "A",
  "ideiaCentral": "A legalidade e a igualdade (art. 5º, caput e II) são violadas por obrigação sem lei e discriminação arbitrária.",
  "aprofundada": "O art. 5º, caput, garante igualdade perante a lei, e o inciso II estabelece que ninguém será obrigado a fazer ou deixar de fazer algo senão em virtude de lei. Regulamento não cria obrigação primária sem base legal, nem justifica discriminação arbitrária.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Legalidade e igualdade",
    "colunas": [
      "Legalidade (art. 5º, II)",
      "Igualdade (art. 5º, caput)"
    ],
    "itens": [
      {
        "titulo": "Garantia",
        "valores": [
          "Só a lei obriga",
          "Igualdade perante a lei"
        ]
      },
      {
        "titulo": "Violação",
        "valores": [
          "Regulamento cria obrigação sem lei",
          "Discriminação sem critério justificável"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o regulamento criou obrigação sem lei e tratou desigualmente sem justificativa.",
  "alternativas": {
    "A": "Correta. Legalidade e igualdade, art. 5º, caput e II.",
    "B": "Errada. Não se trata só do direito de propriedade.",
    "C": "Errada. Não há tributo envolvido.",
    "D": "Errada. O inciso LXI trata da prisão, e não só do habeas corpus.",
    "E": "Errada. O caso não trata de inviolabilidade domiciliar."
  },
  "exemplo": "A Administração não pode criar multa por portaria sem previsão legal.",
  "dicaProva": "Obrigação só por lei."
},

"autoral:5:2.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Policiais ingressam em residência sem co",
  "gabarito": "A",
  "ideiaCentral": "A casa é asilo inviolável; as exceções estão no art. 5º, XI.",
  "aprofundada": "Sem consentimento do morador, o ingresso depende de flagrante delito, desastre, prestação de socorro ou, durante o dia, determinação judicial. Investigação ou suspeita genérica não são exceções autônomas.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Entrada em domicílio sem consentimento",
    "itens": [
      "Flagrante delito",
      "Desastre",
      "Prestar socorro",
      "Durante o dia, ordem judicial"
    ]
  },
  "porQueGabarito": "Porque a entrada sem essas hipóteses viola a inviolabilidade do domicílio.",
  "alternativas": {
    "A": "Correta. Inviolável, salvo as hipóteses do art. 5º, XI.",
    "B": "Errada. Inquérito não autoriza o ingresso a qualquer hora.",
    "C": "Errada. A suspeita genérica não substitui mandado nem flagrante.",
    "D": "Errada. Protege também o morador, e não só o proprietário.",
    "E": "Errada. O sigilo da investigação não cria hipótese de ingresso."
  },
  "exemplo": "Mandado judicial só vale de dia; à noite, só flagrante, desastre ou socorro.",
  "dicaProva": "Noite: sem mandado. Dia: com mandado."
},

"autoral:5:2.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em interrogatório policial, o investigad",
  "gabarito": "A",
  "ideiaCentral": "O silêncio é direito e não pode ser tratado como confissão (art. 5º, LXIII).",
  "aprofundada": "O art. 5º, LXIII, assegura ao preso o direito de permanecer calado e a assistência de advogado e de família. A garantia contra a autoincriminação impede tratar o silêncio como confissão ou presunção de culpa.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Direito ao silêncio",
    "itens": [
      "Investigado é interrogado",
      "Opta por permanecer calado",
      "Silêncio não é confissão",
      "Garantia contra a autoincriminação"
    ]
  },
  "porQueGabarito": "Porque advertir que o silêncio será usado como confissão viola o direito de não se autoincriminar.",
  "alternativas": {
    "A": "Correta. Direito de permanecer calado e de não se autoincriminar.",
    "B": "Errada. Reunião é o inciso XVI.",
    "C": "Errada. Propriedade intelectual é o inciso XXVII.",
    "D": "Errada. Juiz natural não é o ponto.",
    "E": "Errada. Associação é o inciso XVII."
  },
  "exemplo": "O réu que fica calado não pode ter o silêncio interpretado contra ele.",
  "dicaProva": "Silêncio ≠ confissão."
},

"autoral:5:2.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um grupo pretende realizar reunião pacíf",
  "gabarito": "A",
  "ideiaCentral": "A reunião pacífica independe de autorização, mas exige prévio aviso (art. 5º, XVI).",
  "aprofundada": "O art. 5º, XVI, assegura a reunião pacífica, sem armas, em locais abertos ao público, independentemente de autorização, desde que não frustre outra reunião anteriormente convocada para o mesmo local e haja prévio aviso à autoridade competente.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Direito de reunião",
    "itens": [
      "Pacífica, sem armas",
      "Local aberto ao público",
      "Prévio aviso à autoridade",
      "Sem necessidade de autorização"
    ]
  },
  "porQueGabarito": "Porque a Constituição dispensa autorização, mas exige aviso.",
  "alternativas": {
    "A": "Correta. Independe de autorização, mas exige prévio aviso.",
    "B": "Errada. Não depende de licença discricionária.",
    "C": "Errada. Não é proibida em local aberto.",
    "D": "Errada. O aviso não pode ser dispensado por autorização policial.",
    "E": "Errada. Não exige associação registrada."
  },
  "exemplo": "Uma passeata: avisa-se à autoridade, mas não se pede permissão.",
  "dicaProva": "Reunião: aviso sim, autorização não."
},

"autoral:5:2.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma associação civil é criada para fins ",
  "gabarito": "A",
  "ideiaCentral": "Ninguém pode ser compelido a associar-se ou a permanecer associado (art. 5º, XX).",
  "aprofundada": "O art. 5º, XX, garante que ninguém seja compelido a associar-se ou a permanecer associado. A criação de associações independe de autorização, e a dissolução compulsória exige decisão judicial (incisos XVIII e XIX).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Associação",
    "colunas": [
      "Regra",
      "Exceção"
    ],
    "itens": [
      {
        "titulo": "Criação",
        "valores": [
          "Independe de autorização",
          "—"
        ]
      },
      {
        "titulo": "Filiação",
        "valores": [
          "Livre; ninguém é compelido",
          "—"
        ]
      },
      {
        "titulo": "Dissolução compulsória",
        "valores": [
          "—",
          "Só por decisão judicial"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a filiação é livre, e o Estado não pode obrigar.",
  "alternativas": {
    "A": "Correta. Ninguém poderá ser compelido a associar-se ou permanecer associado.",
    "B": "Errada. A criação independe de autorização.",
    "C": "Errada. A finalidade social não torna a filiação obrigatória.",
    "D": "Errada. A dissolução exige decisão judicial.",
    "E": "Errada. A liberdade vale para entidades civis."
  },
  "exemplo": "Ninguém é obrigado a se filiar a uma associação para trabalhar.",
  "dicaProva": "Associação: criação livre, filiação livre."
},

"autoral:5:2.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma associação legalmente constituída pr",
  "gabarito": "A",
  "ideiaCentral": "Entidades associativas representam filiados quando expressamente autorizadas (art. 5º, XXI).",
  "aprofundada": "O art. 5º, XXI, prevê que as entidades associativas, quando expressamente autorizadas, têm legitimidade para representar seus filiados judicial ou extrajudicialmente. Não se presume a autorização individual para essa representação ordinária.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Representação de filiados",
    "itens": [
      "Associação legalmente constituída",
      "Autorização expressa",
      "Legitimidade para representar filiados",
      "Judicial ou extrajudicialmente"
    ]
  },
  "porQueGabarito": "Porque a representação exige autorização expressa dos filiados.",
  "alternativas": {
    "A": "Correta. Podem representar filiados quando expressamente autorizadas.",
    "B": "Errada. Não representa automaticamente qualquer pessoa que participou de evento.",
    "C": "Errada. A diretoria não substitui a autorização.",
    "D": "Errada. A representação não é vedada em todos os casos.",
    "E": "Errada. Não são só os sindicatos."
  },
  "exemplo": "A associação de moradores só representa os filiados que a autorizaram.",
  "dicaProva": "Art. 5º, XXI = autorização expressa."
},

"autoral:5:2.6#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma questão de concurso pede os direitos",
  "gabarito": "A",
  "ideiaCentral": "Os direitos sociais do art. 6º incluem educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência, proteção à maternidade e à infância e assistência aos desamparados.",
  "aprofundada": "O art. 6º enumera os direitos sociais. As demais opções correspondem a direitos individuais (propriedade, herança, reunião), políticos (nacionalidade, sufrágio), fundamentos da República (art. 1º) ou garantias processuais (art. 5º).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Grupos de direitos",
    "colunas": [
      "Exemplos"
    ],
    "itens": [
      {
        "titulo": "Sociais (art. 6º)",
        "valores": [
          "Educação, saúde, trabalho, moradia..."
        ]
      },
      {
        "titulo": "Individuais (art. 5º)",
        "valores": [
          "Propriedade, herança, reunião, associação"
        ]
      },
      {
        "titulo": "Políticos (arts. 14 a 17)",
        "valores": [
          "Nacionalidade, sufrágio, partidos"
        ]
      },
      {
        "titulo": "Fundamentos (art. 1º)",
        "valores": [
          "Soberania, cidadania, dignidade, pluralismo"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a lista da alternativa A é a do caput do art. 6º.",
  "alternativas": {
    "A": "Correta. Lista dos direitos sociais do art. 6º.",
    "B": "Errada. São direitos individuais.",
    "C": "Errada. São direitos políticos e de nacionalidade.",
    "D": "Errada. São fundamentos da República.",
    "E": "Errada. São garantias processuais."
  },
  "exemplo": "Moradia e transporte entraram no art. 6º por emendas constitucionais.",
  "dicaProva": "Art. 6º = direitos sociais."
},

"autoral:5:2.6#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma trabalhadora urbana pleiteia proteçã",
  "gabarito": "A",
  "ideiaCentral": "Duração normal do trabalho: oito horas diárias e quarenta e quatro semanais (art. 7º, XIII).",
  "aprofundada": "O art. 7º, XIII, fixa a duração normal do trabalho não superior a oito horas diárias e quarenta e quatro semanais, facultada a compensação de horários e a redução da jornada mediante acordo ou convenção coletiva.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Jornada normal",
    "colunas": [
      "Limite"
    ],
    "itens": [
      {
        "titulo": "Diário",
        "valores": [
          "8 horas"
        ]
      },
      {
        "titulo": "Semanal",
        "valores": [
          "44 horas"
        ]
      },
      {
        "titulo": "Compensação ou redução",
        "valores": [
          "Por acordo ou convenção coletiva"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 7º, XIII, fixa 8 horas diárias e 44 semanais.",
  "alternativas": {
    "A": "Correta. 8 diárias e 44 semanais, com compensação e redução por acordo ou convenção.",
    "B": "Errada. O limite não é de dez horas diárias.",
    "C": "Errada. A jornada de seis horas não vale para todo emprego.",
    "D": "Errada. O limite semanal não é de quarenta horas.",
    "E": "Errada. Há limite constitucional."
  },
  "exemplo": "Compensação de horas por banco de horas depende de acordo ou convenção.",
  "dicaProva": "8 / 44."
},

"autoral:5:2.6#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Servidores públicos civis deliberam sobr",
  "gabarito": "A",
  "ideiaCentral": "O direito de greve dos servidores será exercido nos termos e limites definidos em lei específica (art. 37, VII).",
  "aprofundada": "O art. 37, VII, assegura o direito de greve dos servidores públicos civis nos termos e limites definidos em lei específica. A norma não o proíbe genericamente nem o torna ilimitado.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Greve de servidores",
    "itens": [
      "Servidores civis",
      "Direito de greve (art. 37, VII)",
      "Termos e limites de lei específica",
      "Não é proibido nem ilimitado"
    ]
  },
  "porQueGabarito": "Porque o art. 37, VII, remete aos termos e limites definidos em lei específica.",
  "alternativas": {
    "A": "Correta. Nos termos e limites de lei específica.",
    "B": "Errada. Não é proibido a todos os servidores civis.",
    "C": "Errada. Não é sem limites.",
    "D": "Errada. Não depende de autorização judicial prévia a cada paralisação.",
    "E": "Errada. Não é exclusivo de empregados privados."
  },
  "exemplo": "Servidores públicos podem fazer greve, mas dentro de limites legais.",
  "dicaProva": "Servidor: greve existe, mas é regulada."
},

"autoral:5:2.7#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao estudar o Estado brasileiro, um candi",
  "gabarito": "A",
  "ideiaCentral": "A República Federativa do Brasil é a união indissolúvel de Estados, Municípios e Distrito Federal (art. 1º).",
  "aprofundada": "O art. 1º define a República Federativa do Brasil como união indissolúvel dos Estados, Municípios e Distrito Federal. A forma federativa é incompatível com o direito de secessão, e a Constituição reconhece autonomia aos entes.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Federação brasileira",
    "itens": [
      "União",
      "Estados",
      "Distrito Federal",
      "Municípios"
    ]
  },
  "porQueGabarito": "Porque a união é indissolúvel e abrange esses entes.",
  "alternativas": {
    "A": "Correta. União indissolúvel dos Estados, Municípios e Distrito Federal.",
    "B": "Errada. Não é união dissolúvel de províncias.",
    "C": "Errada. Não é Estado unitário.",
    "D": "Errada. Não é confederação com direito de secessão.",
    "E": "Errada. Não é monarquia parlamentar."
  },
  "exemplo": "Nenhum Estado pode se separar do Brasil.",
  "dicaProva": "Federação indissolúvel: sem secessão."
},

"autoral:5:2.7#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um Estado-membro pretende celebrar trata",
  "gabarito": "A",
  "ideiaCentral": "Soberania é da República; Estados têm autonomia, e não podem firmar tratado em nome próprio.",
  "aprofundada": "A República Federativa do Brasil é soberana no plano internacional. Estados, Municípios e Distrito Federal têm autonomia nos limites constitucionais. A união é indissolúvel (art. 1º), sem direito de secessão.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Soberania e autonomia",
    "colunas": [
      "Soberania",
      "Autonomia"
    ],
    "itens": [
      {
        "titulo": "Quem tem",
        "valores": [
          "República Federativa do Brasil",
          "Estados, DF e Municípios"
        ]
      },
      {
        "titulo": "Plano",
        "valores": [
          "Internacional",
          "Interno, nos limites constitucionais"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o Estado-membro tem autonomia, mas não soberania.",
  "alternativas": {
    "A": "Correta. Incompatível com a Federação.",
    "B": "Errada. O Estado-membro não é soberano.",
    "C": "Errada. A Assembleia Legislativa não altera isso.",
    "D": "Errada. Autonomia não inclui secessão.",
    "E": "Errada. Soberania não é compartilhada entre União e Estados."
  },
  "exemplo": "Quem celebra tratados é a República, representada pela União.",
  "dicaProva": "Soberania: Brasil. Autonomia: entes."
},

"autoral:5:2.7#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma lei municipal contraria a Constituiç",
  "gabarito": "A",
  "ideiaCentral": "O Município integra a Federação e está submetido à Constituição (arts. 1º e 18).",
  "aprofundada": "Os arts. 1º e 18 incluem os Municípios na organização político-administrativa federativa, com autonomia dentro das competências constitucionais. A legislação municipal deve respeitar a Constituição Federal.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Município na Federação",
    "itens": [
      "Entes da Federação: União, Estados, DF e Municípios",
      "Autonomia dentro das competências",
      "Submissão à Constituição",
      "Lei municipal inconstitucional pode ser invalidada"
    ]
  },
  "porQueGabarito": "Porque o Município é ente federativo e se submete à Constituição.",
  "alternativas": {
    "A": "Correta. O argumento é incorreto; o Município integra a organização político-administrativa.",
    "B": "Errada. A Federação não é só União e Estados.",
    "C": "Errada. Municípios não são órgãos subordinados aos Estados.",
    "D": "Errada. Não depende de a lei ser penal.",
    "E": "Errada. A Constituição vincula todos os entes."
  },
  "exemplo": "Lei municipal que viola a CF pode ser questionada no controle de constitucionalidade.",
  "dicaProva": "Município é ente federativo autônomo."
},

"autoral:5:2.7.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A Constituição distribui competências en",
  "gabarito": "A",
  "ideiaCentral": "Estado federal: união indissolúvel e entes autônomos.",
  "aprofundada": "A Constituição distribui competências entre União, Estados, DF e Municípios, reconhece autonomia e veda a secessão. Isso caracteriza o Estado federal (arts. 1º e 18). Diferentemente da confederação, não há direito de retirada, e autonomia não equivale a soberania.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Federação e confederação",
    "colunas": [
      "Federação",
      "Confederação"
    ],
    "itens": [
      {
        "titulo": "Secessão",
        "valores": [
          "Não",
          "Sim"
        ]
      },
      {
        "titulo": "Entes",
        "valores": [
          "Autônomos",
          "Soberanos"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o modelo combina unidade soberana e autonomia dos entes.",
  "alternativas": {
    "A": "Correta. Estado federal.",
    "B": "Errada. Confederação teria soberania plena e direito de retirada.",
    "C": "Errada. Estado unitário descentralizado não tem autonomia política dos entes.",
    "D": "Errada. A unidade estatal não depende de chefe hereditário.",
    "E": "Errada. Não é Estado regional."
  },
  "exemplo": "O Brasil é federação; já a União Europeia lembra uma confederação.",
  "dicaProva": "Federação: autonomia sem secessão."
},

"autoral:5:2.7.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em representação internacional, um Estad",
  "gabarito": "A",
  "ideiaCentral": "A soberania é da República Federativa do Brasil; os entes têm autonomia interna.",
  "aprofundada": "Soberania é atributo da República Federativa do Brasil, enquanto os entes possuem autonomia política, administrativa e financeira conforme a Constituição. O art. 1º consagra a união indissolúvel.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Soberania e autonomia",
    "itens": [
      "Representação internacional",
      "Soberania: República Federativa do Brasil",
      "Entes: autonomia interna",
      "Estado-membro não atua como sujeito soberano"
    ]
  },
  "porQueGabarito": "Porque o Estado-membro não é soberano.",
  "alternativas": {
    "A": "Correta. À República Federativa do Brasil.",
    "B": "Errada. Estados não celebram tratados nem se retiram.",
    "C": "Errada. Municípios têm autonomia, e não soberania.",
    "D": "Errada. Soberania não pertence a cada ente.",
    "E": "Errada. Não pertence exclusivamente ao Congresso."
  },
  "exemplo": "Estados podem legislar sobre o que lhes cabe, mas não têm política externa própria.",
  "dicaProva": "Soberania: uma só; autonomia: vários entes."
},

"autoral:5:2.7.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um Município organiza serviços locais e ",
  "gabarito": "A",
  "ideiaCentral": "A autonomia municipal decorre do art. 18 da CF, exercida dentro das competências constitucionais.",
  "aprofundada": "O art. 18 reconhece autonomia aos Municípios como entes da organização político-administrativa. Essa autonomia é exercida dentro das competências constitucionais e não se confunde com soberania ou secessão.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Autonomia municipal",
    "itens": [
      "Art. 18 da CF",
      "Reconhece o Município como ente autônomo",
      "Competências próprias",
      "Respeito à Constituição"
    ]
  },
  "porQueGabarito": "Porque o art. 18 reconhece a autonomia dos Municípios.",
  "alternativas": {
    "A": "Correta. Autonomia municipal, art. 18.",
    "B": "Errada. Município não tem soberania internacional.",
    "C": "Errada. Não é delegação precária revogável por decreto.",
    "D": "Errada. Não tem direito de secessão.",
    "E": "Errada. Não há subordinação hierárquica ao Judiciário estadual."
  },
  "exemplo": "O Município legisla sobre assuntos de interesse local.",
  "dicaProva": "Art. 18: autonomia dos entes."
},

"autoral:5:2.7.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em teoria geral do Estado, um pesquisado",
  "gabarito": "A",
  "ideiaCentral": "Elementos clássicos do Estado: povo, território e soberania.",
  "aprofundada": "Na formulação clássica, o Estado é associado a povo (população politicamente organizada), território (espaço) e poder soberano. Governo e Constituição são relevantes para sua organização, mas não substituem esses elementos fundamentais.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Elementos do Estado",
    "itens": [
      "Povo",
      "Território",
      "Soberania",
      "Estado"
    ]
  },
  "porQueGabarito": "Porque povo, território e soberania correspondem a população politicamente organizada, espaço territorial e poder soberano.",
  "alternativas": {
    "A": "Correta. Povo, território e soberania.",
    "B": "Errada. Governo, cidadania e município não são os elementos clássicos.",
    "C": "Errada. Governo e federação não correspondem à ordem pedida.",
    "D": "Errada. Nação, município e autonomia não são os elementos clássicos.",
    "E": "Errada. Administração e Constituição não são elementos do Estado."
  },
  "exemplo": "Sem território, sem povo ou sem soberania, não há Estado no sentido clássico.",
  "dicaProva": "Povo + território + soberania."
},

"autoral:5:2.7.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em relatório demográfico, são contadas t",
  "gabarito": "A",
  "ideiaCentral": "População é o conjunto de residentes; povo é o conjunto ligado ao Estado pela nacionalidade.",
  "aprofundada": "População é categoria demográfica que abrange as pessoas presentes ou residentes no território. Povo é conceito jurídico-político ligado ao vínculo de nacionalidade. Residência não torna alguém automaticamente nacional.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "População e povo",
    "colunas": [
      "População",
      "Povo"
    ],
    "itens": [
      {
        "titulo": "Conceito",
        "valores": [
          "Demográfico",
          "Jurídico-político"
        ]
      },
      {
        "titulo": "Inclui estrangeiros residentes?",
        "valores": [
          "Sim",
          "Não, depende da nacionalidade"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o relatório conta todos os residentes, inclusive estrangeiros.",
  "alternativas": {
    "A": "Correta. População, enquanto povo se liga à nacionalidade.",
    "B": "Errada. Nem todo residente é nacional.",
    "C": "Errada. Soberania não é contagem de pessoas.",
    "D": "Errada. Território é o espaço, e não vínculos de cidadania.",
    "E": "Errada. Residentes não exercem todos poder político."
  },
  "exemplo": "O censo conta a população; o povo vota e se liga ao Estado pela nacionalidade.",
  "dicaProva": "População ≥ povo."
},

"autoral:5:2.7.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um Estado exerce autoridade suprema dent",
  "gabarito": "A",
  "ideiaCentral": "Soberania é o poder supremo no plano interno e a independência no plano externo.",
  "aprofundada": "Soberania designa o poder supremo do Estado internamente e a independência nas relações externas, dentro dos limites do direito. No Brasil ela pertence à República Federativa; Estados e Municípios têm autonomia, e não soberania.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Soberania e autonomia",
    "colunas": [
      "Soberania",
      "Autonomia"
    ],
    "itens": [
      {
        "titulo": "Quem exerce",
        "valores": [
          "República Federativa do Brasil",
          "Estados, DF e Municípios"
        ]
      },
      {
        "titulo": "Alcance",
        "valores": [
          "Supremacia interna e independência externa",
          "Governo próprio nos limites da Constituição"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a autoridade suprema e a independência externa descrevem a soberania.",
  "alternativas": {
    "A": "Correta. Soberania, sem eliminar a autonomia dos entes federados.",
    "B": "Errada. A autonomia municipal não permite contrariar a CF.",
    "C": "Errada. A população não é o espaço geográfico.",
    "D": "Errada. Cidadania não é o poder soberano de cada residente.",
    "E": "Errada. A monarquia não é obrigatória em federações."
  },
  "exemplo": "O Brasil é soberano; seus Estados são apenas autônomos.",
  "dicaProva": "Soberania é do Estado; autonomia é dos entes."
},

"autoral:5:2.7.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma política estatal prioriza redução da",
  "gabarito": "A",
  "ideiaCentral": "Reduzir desigualdades e promover o bem de todos são objetivos fundamentais do art. 3º.",
  "aprofundada": "O art. 3º estabelece objetivos fundamentais, entre eles reduzir desigualdades sociais e regionais e promover o bem de todos sem preconceitos. As políticas públicas devem se orientar por eles e respeitar os demais limites constitucionais.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Finalidades estatais",
    "itens": [
      "Política de redução de desigualdades",
      "Promoção do bem de todos",
      "Objetivos do art. 3º",
      "Respeito aos limites constitucionais"
    ]
  },
  "porQueGabarito": "Porque o art. 3º traz esses objetivos fundamentais.",
  "alternativas": {
    "A": "Correta. Objetivos fundamentais, art. 3º.",
    "B": "Errada. O poder constituinte derivado não permite suspender direitos por decreto.",
    "C": "Errada. Municípios não têm competência para relações internacionais.",
    "D": "Errada. Estados-membros não são soberanos.",
    "E": "Errada. Não é finalidade limitar o desenvolvimento humano."
  },
  "exemplo": "Programas de inclusão regional atendem ao art. 3º.",
  "dicaProva": "Art. 3º: construir, garantir, erradicar, reduzir, promover."
},

"autoral:5:2.7.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao formular política econômica, o Estado",
  "gabarito": "A",
  "ideiaCentral": "A ordem econômica é fundada na valorização do trabalho humano e na livre iniciativa (CF, art. 170).",
  "aprofundada": "O art. 170 estabelece que a ordem econômica é fundada na valorização do trabalho humano e na livre iniciativa e tem por fim assegurar a todos existência digna, conforme os ditames da justiça social, observados seus princípios.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Ordem econômica",
    "itens": [
      "Art. 170 da CF",
      "Valorização do trabalho humano",
      "Livre iniciativa",
      "Existência digna, conforme a justiça social"
    ]
  },
  "porQueGabarito": "Porque essa é a redação do caput do art. 170.",
  "alternativas": {
    "A": "Correta. Art. 170.",
    "B": "Errada. O art. 2º trata dos Poderes.",
    "C": "Errada. O art. 5º não trata da política monetária.",
    "D": "Errada. O art. 144 trata da segurança pública.",
    "E": "Errada. O art. 18 trata da organização político-administrativa, e os direitos sociais estão no art. 6º."
  },
  "exemplo": "Livre concorrência e defesa do consumidor também são princípios do art. 170.",
  "dicaProva": "Art. 170 = ordem econômica."
},

"autoral:5:2.7.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um gestor invoca o interesse coletivo pa",
  "gabarito": "A",
  "ideiaCentral": "O interesse coletivo não autoriza suprimir direitos fundamentais fora dos limites constitucionais.",
  "aprofundada": "A atuação estatal deve buscar objetivos constitucionais, mas permanece vinculada aos direitos e garantias fundamentais e à dignidade da pessoa humana (arts. 1º, III, 3º e 5º). O interesse público não é autorização genérica para discriminar ou suprimir direitos.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Interesse público e direitos",
    "colunas": [
      "Pode",
      "Não pode"
    ],
    "itens": [
      {
        "titulo": "Perseguir objetivos públicos",
        "valores": [
          "Sim, respeitando a dignidade e a igualdade",
          "—"
        ]
      },
      {
        "titulo": "Suprimir direitos de minorias sem base legal",
        "valores": [
          "—",
          "Não"
        ]
      },
      {
        "titulo": "Escapar do controle judicial",
        "valores": [
          "—",
          "Não"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o interesse coletivo não afasta direitos fundamentais sem base constitucional.",
  "alternativas": {
    "A": "Correta. Não autoriza afastar direitos fundamentais fora dos limites constitucionais.",
    "B": "Errada. A conveniência não basta para suspender direitos.",
    "C": "Errada. O interesse público não prevalece sempre sobre a dignidade.",
    "D": "Errada. Discriminação não é autorizada por atingir a maioria.",
    "E": "Errada. Os atos estatais continuam sujeitos a controle judicial."
  },
  "exemplo": "Nenhum gestor pode retirar direitos de uma minoria só por conveniência.",
  "dicaProva": "Interesse público ≠ carta branca contra direitos."
},

"autoral:5:2.7.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A Constituição enumera os entes que comp",
  "gabarito": "A",
  "ideiaCentral": "Os entes da Federação são União, Estados, Distrito Federal e Municípios, todos autônomos (art. 18).",
  "aprofundada": "O art. 18 estabelece que a organização político-administrativa compreende União, Estados, Distrito Federal e Municípios, todos autônomos nos termos da Constituição. Autonomia não significa soberania nem subordinação hierárquica geral.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Art. 18",
    "itens": [
      "União",
      "Estados",
      "Distrito Federal",
      "Municípios"
    ]
  },
  "porQueGabarito": "Porque o art. 18 enumera esses quatro entes.",
  "alternativas": {
    "A": "Correta. União, Estados, DF e Municípios, todos autônomos.",
    "B": "Errada. Municípios fazem parte, e territórios não são soberanos.",
    "C": "Errada. Regiões metropolitanas e autarquias não são entes federativos.",
    "D": "Errada. Não há subordinação hierárquica entre eles.",
    "E": "Errada. Não há províncias com direito de secessão."
  },
  "exemplo": "Territórios federais, se existirem, integram a União.",
  "dicaProva": "Art. 18: União, Estados, DF, Municípios."
},

"autoral:5:2.7.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A União edita normas gerais sobre matéri",
  "gabarito": "A",
  "ideiaCentral": "Na competência concorrente, a União edita normas gerais e Estados e DF as suplementam (art. 24).",
  "aprofundada": "O art. 24 prevê a competência legislativa concorrente da União, Estados e Distrito Federal. À União cabe estabelecer normas gerais, e Estados e DF podem suplementá-las. Na ausência de norma federal geral, exercem competência plena para atender às suas peculiaridades.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Competência concorrente",
    "colunas": [
      "União",
      "Estados e DF"
    ],
    "itens": [
      {
        "titulo": "Papel",
        "valores": [
          "Normas gerais",
          "Suplementar e atender peculiaridades"
        ]
      },
      {
        "titulo": "Sem norma geral federal",
        "valores": [
          "—",
          "Competência plena"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 24 permite que Estados e DF suplementem as normas gerais.",
  "alternativas": {
    "A": "Correta. Podem suplementar a legislação federal, respeitadas as normas gerais.",
    "B": "Errada. Estados podem legislar em matéria concorrente.",
    "C": "Errada. Municípios não revogam normas gerais federais por lei local.",
    "D": "Errada. A competência concorrente não torna os entes soberanos.",
    "E": "Errada. A União não fica impedida de editar normas gerais."
  },
  "exemplo": "A União edita norma geral de proteção ao consumidor e o Estado a adapta à sua realidade.",
  "dicaProva": "Concorrente: União geral, Estados suplementam."
},

"autoral:5:2.7.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um Município edita norma sobre serviço e",
  "gabarito": "A",
  "ideiaCentral": "O Município legisla sobre interesse local e suplementa a legislação federal e estadual no que couber (art. 30, I e II).",
  "aprofundada": "O art. 30, I e II, atribui aos Municípios competência para legislar sobre assuntos de interesse local e suplementar a legislação federal e estadual no que couber. Essa competência deve respeitar as normas superiores e a repartição constitucional.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Competências",
    "colunas": [
      "Art. 30",
      "Outros"
    ],
    "itens": [
      {
        "titulo": "Interesse local",
        "valores": [
          "Município legisla",
          "—"
        ]
      },
      {
        "titulo": "Legislação federal e estadual",
        "valores": [
          "Suplementa, no que couber",
          "—"
        ]
      },
      {
        "titulo": "Política externa",
        "valores": [
          "—",
          "União, art. 21"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 30, I e II, é a base da competência municipal.",
  "alternativas": {
    "A": "Correta. Art. 30, I e II.",
    "B": "Errada. O art. 24 não atribui aos Municípios competência concorrente em todas as matérias.",
    "C": "Errada. O art. 21 trata da União, e não da política externa dos Municípios.",
    "D": "Errada. O art. 18 não autoriza contrariar a Constituição.",
    "E": "Errada. O art. 22 trata das competências privativas da União."
  },
  "exemplo": "Horário de funcionamento do comércio local é tema de interesse local.",
  "dicaProva": "Art. 30: interesse local e suplementar."
},

"autoral:5:2.8#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "O Ministério Público recebe notícia de v",
  "gabarito": "A",
  "ideiaCentral": "O Ministério Público defende a ordem jurídica, o regime democrático e os interesses sociais e individuais indisponíveis (art. 127).",
  "aprofundada": "O art. 127 define o Ministério Público como instituição permanente e essencial à função jurisdicional do Estado. A representação judicial dos entes cabe à advocacia pública.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Funções essenciais à Justiça",
    "itens": [
      {
        "rotulo": "Ministério Público",
        "texto": "Ordem jurídica, regime democrático, interesses sociais e individuais indisponíveis"
      },
      {
        "rotulo": "Advocacia pública",
        "texto": "Representa e assessora os entes"
      },
      {
        "rotulo": "Defensoria Pública",
        "texto": "Defende os necessitados"
      },
      {
        "rotulo": "Advocacia",
        "texto": "Indispensável à administração da justiça"
      }
    ]
  },
  "porQueGabarito": "Porque o art. 127 enumera essas incumbências.",
  "alternativas": {
    "A": "Correta. Ordem jurídica, regime democrático e interesses sociais e individuais indisponíveis.",
    "B": "Errada. Não defende só interesses patrimoniais da União.",
    "C": "Errada. A representação judicial dos entes não é do MP.",
    "D": "Errada. Não faz defesa criminal privada.",
    "E": "Errada. Não administra tribunais."
  },
  "exemplo": "O MP propõe ação civil pública para defender interesses coletivos.",
  "dicaProva": "MP: fiscal da lei e defensor de interesses indisponíveis."
},

"autoral:5:2.8#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A União precisa ser representada judicia",
  "gabarito": "A",
  "ideiaCentral": "A Advocacia-Geral da União representa a União e assessora o Executivo federal (art. 131).",
  "aprofundada": "O art. 131 atribui à AGU a representação judicial e extrajudicial da União e as atividades de consultoria e assessoramento jurídico do Poder Executivo, nos termos constitucionais.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Quem representa quem",
    "colunas": [
      "Instituição",
      "Função"
    ],
    "itens": [
      {
        "titulo": "AGU",
        "valores": [
          "Representa e assessora a União"
        ]
      },
      {
        "titulo": "MPF",
        "valores": [
          "Defende a ordem jurídica"
        ]
      },
      {
        "titulo": "DPU",
        "valores": [
          "Defende necessitados"
        ]
      },
      {
        "titulo": "TCU",
        "valores": [
          "Controle externo"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 131 é a base constitucional da AGU.",
  "alternativas": {
    "A": "Correta. Advocacia-Geral da União.",
    "B": "Errada. O MPF não representa o Executivo.",
    "C": "Errada. A DPU não representa todos os órgãos estatais.",
    "D": "Errada. O STF não exerce essa função.",
    "E": "Errada. O TCU não é órgão de consultoria jurídica."
  },
  "exemplo": "A AGU defende a União em juízo e opina sobre minutas de atos do Executivo.",
  "dicaProva": "Art. 131 = AGU."
},

"autoral:5:2.8#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa sem recursos necessita de ori",
  "gabarito": "A",
  "ideiaCentral": "A Defensoria Pública orienta e defende, de forma integral e gratuita, os necessitados (arts. 5º, LXXIV, e 134).",
  "aprofundada": "O art. 134 define a Defensoria Pública como instituição permanente essencial à função jurisdicional, incumbida da orientação jurídica, da promoção dos direitos humanos e da defesa integral e gratuita dos necessitados. O art. 5º, LXXIV, prevê assistência jurídica integral e gratuita a quem comprovar insuficiência de recursos.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Assistência jurídica",
    "itens": [
      "Pessoa sem recursos",
      "Art. 5º, LXXIV: assistência integral e gratuita",
      "Art. 134: Defensoria Pública",
      "Orientação e defesa dos necessitados"
    ]
  },
  "porQueGabarito": "Porque a Defensoria é a instituição encarregada da assistência jurídica gratuita.",
  "alternativas": {
    "A": "Correta. Defensoria Pública.",
    "B": "Errada. O MP não representa individualmente todo acusado.",
    "C": "Errada. A AGU atua pela União.",
    "D": "Errada. O Tribunal de Justiça não atua como advogado da parte.",
    "E": "Errada. A polícia judiciária investiga, e não defende partes."
  },
  "exemplo": "Quem não pode pagar advogado procura a Defensoria.",
  "dicaProva": "Necessitados: Defensoria."
},

"autoral:5:2.9#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Diante de grave e iminente instabilidade",
  "gabarito": "A",
  "ideiaCentral": "O estado de defesa está no art. 136 e tem pressupostos, limites e controle do Congresso.",
  "aprofundada": "O estado de defesa é disciplinado pelo art. 136 e pode ser decretado pelo Presidente, para preservar ou prontamente restabelecer, em locais restritos e determinados, a ordem pública ou a paz social. Há limites temporais e controle pelo Congresso.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Estado de defesa",
    "itens": [
      "Ameaça à ordem pública ou à paz social",
      "Locais restritos e determinados",
      "Decreto do Presidente (art. 136)",
      "Controle do Congresso Nacional"
    ]
  },
  "porQueGabarito": "Porque o art. 136 disciplina o estado de defesa com limites e controle.",
  "alternativas": {
    "A": "Correta. Art. 136, com pressupostos, limites temporais e controle do Congresso.",
    "B": "Errada. O art. 5º não permite suspender direitos sem controle.",
    "C": "Errada. A polícia estadual não decreta estado de defesa.",
    "D": "Errada. O art. 34 trata da intervenção federal nos Estados.",
    "E": "Errada. O art. 142 não permite substituir o Presidente."
  },
  "exemplo": "Uma calamidade grave em uma região pode justificar estado de defesa naquela área.",
  "dicaProva": "Defesa: art. 136; sítio: art. 137."
},

"autoral:5:2.9#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A União considera intervir em Estado par",
  "gabarito": "A",
  "ideiaCentral": "A intervenção federal é excepcional, nas hipóteses taxativas do art. 34, com o procedimento dos arts. 36 e seguintes.",
  "aprofundada": "A intervenção federal é medida excepcional e só cabe nas hipóteses taxativas do art. 34, observados procedimento, autoridades provocadoras e controles dos arts. 36 e seguintes. Divergência política ou conveniência administrativa não bastam.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Intervenção federal",
    "itens": [
      "Hipótese taxativa do art. 34",
      "Provocação e procedimento (arts. 36 e ss.)",
      "Decreto de intervenção",
      "Medida excepcional e temporária"
    ]
  },
  "porQueGabarito": "Porque a intervenção só ocorre nas hipóteses e no rito da Constituição.",
  "alternativas": {
    "A": "Correta. Excepcional, com hipótese do art. 34 e rito dos arts. 36 e seguintes.",
    "B": "Errada. Ministro não decreta intervenção por conveniência.",
    "C": "Errada. Não é supervisão ordinária dos Estados.",
    "D": "Errada. Não autoriza dissolver o Estado.",
    "E": "Errada. Divergência política não é hipótese."
  },
  "exemplo": "A regra é a autonomia dos Estados; a intervenção é a exceção.",
  "dicaProva": "Intervenção: exceção, hipóteses do art. 34."
},

"autoral:5:2.9#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em parecer sobre os órgãos de segurança ",
  "gabarito": "A",
  "ideiaCentral": "A polícia ostensiva e a preservação da ordem pública cabem às Polícias Militares (art. 144, § 5º).",
  "aprofundada": "O art. 144, § 5º, atribui às Polícias Militares a polícia ostensiva e a preservação da ordem pública. O § 4º atribui às Polícias Civis, dirigidas por delegados de carreira, as funções de polícia judiciária e de apuração de infrações penais, ressalvadas competências.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Polícias estaduais",
    "colunas": [
      "Polícia Militar",
      "Polícia Civil"
    ],
    "itens": [
      {
        "titulo": "Função",
        "valores": [
          "Polícia ostensiva e preservação da ordem pública",
          "Polícia judiciária e apuração de infrações penais"
        ]
      },
      {
        "titulo": "Dispositivo",
        "valores": [
          "Art. 144, § 5º",
          "Art. 144, § 4º"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque as funções descritas na afirmação são das Polícias Militares.",
  "alternativas": {
    "A": "Correta. Polícias Militares; às Civis cabem polícia judiciária e apuração de infrações.",
    "B": "Errada. As Polícias Civis não têm essa exclusividade.",
    "C": "Errada. As Guardas Municipais não substituem todos os órgãos.",
    "D": "Errada. O MP não faz policiamento ostensivo.",
    "E": "Errada. As Forças Armadas não atuam em todas as atividades ordinárias."
  },
  "exemplo": "A PM patrulha as ruas; a Polícia Civil investiga o crime ocorrido.",
  "dicaProva": "PM = ostensiva; PC = judiciária."
},

"autoral:4:1.1.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma questão contrapõe atuação administra",
  "gabarito": "A",
  "ideiaCentral": "A Administração Pública é a atuação de órgãos e entidades estatais voltada às finalidades públicas, sob regime jurídico próprio.",
  "aprofundada": "A Administração Pública compreende a atuação administrativa do Estado por seus órgãos e entidades. O art. 37 da CF submete a Administração direta e indireta aos princípios ali previstos, e o Decreto-Lei nº 200/1967, art. 4º, organiza a Administração Federal.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Administração e atividade privada",
    "colunas": [
      "Administração Pública",
      "Atividade empresarial privada"
    ],
    "itens": [
      {
        "titulo": "Finalidade",
        "valores": [
          "Interesse público",
          "Lucro e interesse particular"
        ]
      },
      {
        "titulo": "Regime",
        "valores": [
          "Princípios do art. 37",
          "Direito privado"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o critério é a atuação estatal voltada à finalidade pública, e não a natureza da atividade.",
  "alternativas": {
    "A": "Correta. Atuação estatal voltada à finalidade pública, sob o regime aplicável.",
    "B": "Errada. Atividade de pessoa física não é Administração.",
    "C": "Errada. Não se limita aos tribunais.",
    "D": "Errada. Empresa privada subsidiada não é Administração.",
    "E": "Errada. Decisão de cidadão não é atuação administrativa."
  },
  "exemplo": "Uma secretaria que emite alvarás exerce atuação administrativa.",
  "dicaProva": "Administração = atuação estatal para fins públicos."
},

"autoral:4:1.1.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma secretaria estadual executa política",
  "gabarito": "A",
  "ideiaCentral": "A execução de políticas e serviços por secretaria estadual é função administrativa.",
  "aprofundada": "A execução de políticas e serviços é atividade própria da Administração Pública. Os órgãos administrativos observam os princípios do art. 37 da Constituição, sem exercer função legislativa ou jurisdicional típicas.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Funções do Estado",
    "colunas": [
      "Administrativa",
      "Legislativa",
      "Jurisdicional"
    ],
    "itens": [
      {
        "titulo": "Típica de",
        "valores": [
          "Executivo",
          "Legislativo",
          "Judiciário"
        ]
      },
      {
        "titulo": "Exemplo",
        "valores": [
          "Executar política pública",
          "Editar leis",
          "Julgar processos"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a secretaria executa política pública, e isso é função administrativa.",
  "alternativas": {
    "A": "Correta. Função administrativa por órgão da Administração.",
    "B": "Errada. Não é atividade jurisdicional típica.",
    "C": "Errada. Não é função legislativa.",
    "D": "Errada. Não é atividade privada.",
    "E": "Errada. Não é controle externo pelo cidadão."
  },
  "exemplo": "A secretaria de saúde que organiza vacinação exerce função administrativa.",
  "dicaProva": "Executar política = administrar."
},

"autoral:4:1.1.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um agente público alega que, por atuar e",
  "gabarito": "A",
  "ideiaCentral": "Os princípios do art. 37 vinculam a Administração, e conhecimento técnico não os afasta.",
  "aprofundada": "O art. 37, caput, vincula a Administração direta e indireta aos princípios da legalidade, impessoalidade, moralidade, publicidade e eficiência, sem afastamento por especialidade técnica.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Art. 37, caput",
    "itens": [
      "Legalidade",
      "Impessoalidade",
      "Moralidade",
      "Publicidade",
      "Eficiência"
    ]
  },
  "porQueGabarito": "Porque a área técnica não exclui o dever de observar os princípios.",
  "alternativas": {
    "A": "Correta. A alegação é incorreta; a atuação segue os princípios do art. 37.",
    "B": "Errada. Conhecimento especializado não afasta os princípios.",
    "C": "Errada. A Administração indireta também se submete.",
    "D": "Errada. Valem também fora de contratações.",
    "E": "Errada. A falta de publicação não afasta os princípios."
  },
  "exemplo": "Um engenheiro público não pode escolher fornecedor sem critérios objetivos.",
  "dicaProva": "LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência."
},

"autoral:4:1.1.1.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma autoridade escolhe fornecedor por pr",
  "gabarito": "A",
  "ideiaCentral": "A escolha por preferência pessoal fere a impessoalidade (art. 37, caput).",
  "aprofundada": "A escolha baseada em preferência pessoal contraria a impessoalidade. A Administração deve atuar para finalidade pública, sem favorecimento, aplicando critérios objetivos.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Impessoalidade",
    "itens": [
      "Critérios objetivos disponíveis",
      "Escolha por preferência pessoal",
      "Favorecimento",
      "Violação da impessoalidade"
    ]
  },
  "porQueGabarito": "Porque o favorecimento pessoal contraria o dever de tratar todos sem privilégios.",
  "alternativas": {
    "A": "Correta. Impessoalidade.",
    "B": "Errada. Continuidade trata da não interrupção do serviço.",
    "C": "Errada. Autotutela é o poder de rever os próprios atos.",
    "D": "Errada. Presunção de legitimidade é atributo do ato.",
    "E": "Errada. Especialidade se relaciona à criação das entidades."
  },
  "exemplo": "Contratar a empresa de um amigo sem licitação ou critério viola a impessoalidade.",
  "dicaProva": "Sem favorecimento = impessoalidade."
},

"autoral:4:1.1.1.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um agente pratica ato sem identificar au",
  "gabarito": "A",
  "ideiaCentral": "A Administração só pode agir com autorização normativa e dentro da competência (legalidade).",
  "aprofundada": "A Administração submete-se à legalidade do art. 37, caput: deve atuar com fundamento e dentro da competência normativa. Ao particular é lícito fazer o que a lei não proíbe; à Administração, só o que a lei autoriza.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Legalidade",
    "colunas": [
      "Particular",
      "Administração"
    ],
    "itens": [
      {
        "titulo": "Pode fazer",
        "valores": [
          "O que a lei não proíbe",
          "O que a lei autoriza"
        ]
      },
      {
        "titulo": "Base da ação",
        "valores": [
          "Autonomia da vontade",
          "Competência e autorização normativa"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o agente aplicou ao Estado a lógica do particular.",
  "alternativas": {
    "A": "Correta. Legalidade administrativa.",
    "B": "Errada. Publicidade não trata exclusivamente de sigilo.",
    "C": "Errada. Eficiência não dispensa previsão legal.",
    "D": "Errada. Impessoalidade não permite arbitrariedade.",
    "E": "Errada. Moralidade não substitui todas as normas."
  },
  "exemplo": "O servidor não pode criar uma taxa por portaria sem lei.",
  "dicaProva": "Particular: pode tudo que a lei não proíbe. Administração: só o que a lei permite."
},

"autoral:4:1.1.1.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um órgão divulga os atos oficiais, mas m",
  "gabarito": "A",
  "ideiaCentral": "Publicidade e eficiência são princípios distintos, e ambos devem ser observados.",
  "aprofundada": "O art. 37, caput, prevê publicidade e eficiência como princípios distintos. A divulgação do ato não justifica morosidade sem razão, e a eficiência não afasta os deveres de transparência.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Publicidade e eficiência",
    "colunas": [
      "Publicidade",
      "Eficiência"
    ],
    "itens": [
      {
        "titulo": "Exige",
        "valores": [
          "Divulgação e transparência",
          "Boa gestão e rapidez útil"
        ]
      },
      {
        "titulo": "Não justifica",
        "valores": [
          "Ocultar sem fundamento",
          "Demora sem razão"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque um princípio não substitui o outro.",
  "alternativas": {
    "A": "Correta. Distintos, e ambos devem ser observados.",
    "B": "Errada. A publicidade não elimina a eficiência.",
    "C": "Errada. A eficiência não autoriza ocultar atos.",
    "D": "Errada. A demora não é sempre lícita.",
    "E": "Errada. Os princípios se aplicam também a procedimentos."
  },
  "exemplo": "Publicar o edital, mas demorar meses sem motivo, ainda viola a eficiência.",
  "dicaProva": "Publicar não basta; é preciso ser eficiente."
},

"autoral:4:1.1.1.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma secretaria integra a estrutura inter",
  "gabarito": "A",
  "ideiaCentral": "A secretaria é órgão sem personalidade jurídica e integra a Administração direta.",
  "aprofundada": "Órgãos como secretarias integram a estrutura dos entes federativos e compõem a Administração direta. O Decreto-Lei nº 200/1967, art. 4º, distingue Administração direta e indireta no âmbito federal.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Administração direta e indireta",
    "colunas": [
      "Direta",
      "Indireta"
    ],
    "itens": [
      {
        "titulo": "Personalidade jurídica",
        "valores": [
          "Do próprio ente político",
          "Própria"
        ]
      },
      {
        "titulo": "Exemplos",
        "valores": [
          "Secretarias e ministérios",
          "Autarquias, fundações, empresas estatais"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque órgão não tem personalidade própria; ele integra o ente político.",
  "alternativas": {
    "A": "Correta. Administração direta.",
    "B": "Errada. Autarquia tem personalidade própria.",
    "C": "Errada. Empresa pública tem personalidade de direito privado.",
    "D": "Errada. A secretaria não é fundação privada.",
    "E": "Errada. Não é concessionária."
  },
  "exemplo": "O Ministério da Saúde integra a Administração direta da União.",
  "dicaProva": "Órgão = direta. Pessoa jurídica própria = indireta."
},

"autoral:4:1.1.1.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A lei autoriza a criação de uma autarqui",
  "gabarito": "A",
  "ideiaCentral": "A autarquia tem personalidade jurídica própria; o órgão integra o ente político.",
  "aprofundada": "A Administração indireta é composta por entidades com personalidade jurídica própria. Órgãos da Administração direta não têm personalidade distinta do ente que integram. A organização geral consta do art. 4º do Decreto-Lei nº 200/1967.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Descentralização",
    "itens": [
      "Lei autoriza ou cria a entidade",
      "Entidade com personalidade própria",
      "Atividade administrativa descentralizada",
      "Controle público permanece"
    ]
  },
  "porQueGabarito": "Porque a descentralização cria pessoa jurídica própria, e o órgão apenas desconcentra.",
  "alternativas": {
    "A": "Correta. A autarquia tem personalidade própria; o órgão integra o ente político.",
    "B": "Errada. A autarquia se submete a controle público.",
    "C": "Errada. O órgão não tem personalidade distinta do Estado.",
    "D": "Errada. Autarquia não é empresa privada.",
    "E": "Errada. A descentralização não elimina a finalidade pública."
  },
  "exemplo": "O INSS é autarquia; um departamento do ministério é apenas órgão.",
  "dicaProva": "Autarquia: pessoa jurídica. Órgão: sem personalidade."
},

"autoral:4:1.1.1.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "O Poder Executivo pretende criar uma emp",
  "gabarito": "A",
  "ideiaCentral": "A criação de empresa pública exige lei específica autorizando (art. 37, XIX).",
  "aprofundada": "O art. 37, XIX, exige lei específica para autorizar a instituição de empresa pública, sociedade de economia mista e fundação. A autarquia é criada diretamente por lei específica.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Criação (art. 37, XIX)",
    "colunas": [
      "Autarquia",
      "Empresa pública, economia mista e fundação"
    ],
    "itens": [
      {
        "titulo": "Como nasce",
        "valores": [
          "Criada por lei específica",
          "Lei específica autoriza a instituição"
        ]
      },
      {
        "titulo": "Exige",
        "valores": [
          "Lei específica",
          "Lei específica e registro"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 37, XIX, exige lei específica para autorizar a empresa pública.",
  "alternativas": {
    "A": "Correta. Art. 37, XIX.",
    "B": "Errada. O caput não autoriza automaticamente criar qualquer entidade.",
    "C": "Errada. O art. 173 não dispensa lei.",
    "D": "Errada. O Código Civil não cria empresas públicas.",
    "E": "Errada. O art. 5º, XXXV, trata do acesso à Justiça."
  },
  "exemplo": "A Casa da Moeda foi autorizada por lei específica.",
  "dicaProva": "Empresa pública: lei autoriza."
},

"autoral:4:1.1.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa investida em cargo público ex",
  "gabarito": "A",
  "ideiaCentral": "Quem exerce atribuições estatais é agente público, sob o regime do respectivo vínculo.",
  "aprofundada": "Agente público é expressão ampla para quem exerce função pública, em vínculo e regime que variam conforme a categoria. A Constituição, arts. 37, 39 e 41, disciplina aspectos do serviço público e dos servidores.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Agente público",
    "itens": [
      "Exerce atribuições estatais",
      "Vínculo e regime variam",
      "Pode ser servidor, empregado ou outro",
      "Submete-se ao regime do vínculo"
    ]
  },
  "porQueGabarito": "Porque o exercício de atribuições estatais torna a pessoa agente público.",
  "alternativas": {
    "A": "Correta. Agente público, no regime do vínculo correspondente.",
    "B": "Errada. Nem sempre é empregada de empresa privada.",
    "C": "Errada. Nem todo agente é político.",
    "D": "Errada. Não é particular sem deveres funcionais.",
    "E": "Errada. Não é necessariamente servidora federal."
  },
  "exemplo": "Um servidor municipal também é agente público.",
  "dicaProva": "Agente público = gênero; servidor = espécie."
},

"autoral:4:1.1.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma servidora estatutária e um empregado",
  "gabarito": "A",
  "ideiaCentral": "Servidor estatutário e empregado celetista podem ser agentes públicos com regimes distintos.",
  "aprofundada": "A expressão agente público abrange categorias distintas. O vínculo estatutário e o emprego público têm regimes próprios, e a incidência de normas deve ser verificada conforme a entidade e o cargo.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Regimes",
    "colunas": [
      "Estatutário",
      "Celetista"
    ],
    "itens": [
      {
        "titulo": "Vínculo",
        "valores": [
          "Cargo, regido por estatuto",
          "Emprego, regido pela CLT"
        ]
      },
      {
        "titulo": "É agente público?",
        "valores": [
          "Sim",
          "Sim"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque ambos são agentes públicos, mas os regimes não são idênticos.",
  "alternativas": {
    "A": "Correta. Ambos podem ser agentes públicos, com regimes não idênticos.",
    "B": "Errada. O celetista também pode ser agente público.",
    "C": "Errada. Empregado público não é necessariamente agente político.",
    "D": "Errada. O empregador estatal não iguala os contratos.",
    "E": "Errada. O regime não depende só do nome do cargo."
  },
  "exemplo": "Servidor da União é estatutário (Lei nº 8.112); empregado de estatal é celetista.",
  "dicaProva": "Agente público: gênero. Regime: depende do vínculo."
},

"autoral:4:1.1.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa temporariamente designada par",
  "gabarito": "A",
  "ideiaCentral": "O agente temporário também é agente público; o vínculo não se limita a cargo efetivo.",
  "aprofundada": "Agente público é gênero que abrange diferentes formas de exercício de função estatal. O regime do temporário deve ser identificado na norma aplicável, sem confundir vínculo com cargo efetivo.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Agente temporário",
    "itens": [
      "Designação temporária para função pública",
      "Não ocupa cargo efetivo",
      "Continua sendo agente público",
      "Regime definido pela norma aplicável"
    ]
  },
  "porQueGabarito": "Porque o conceito de agente público é amplo.",
  "alternativas": {
    "A": "Correta. A afirmação é incorreta; o vínculo não se limita a cargo efetivo.",
    "B": "Errada. Não só o estável exerce função pública.",
    "C": "Errada. O prazo determinado não afasta a condição.",
    "D": "Errada. A condição não depende de remuneração.",
    "E": "Errada. Agentes temporários também se submetem a princípios públicos."
  },
  "exemplo": "O professor temporário de rede pública é agente público.",
  "dicaProva": "Cargo efetivo não é requisito do conceito."
},

"autoral:4:1.1.2.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Qual definição melhor descreve agente pú",
  "gabarito": "A",
  "ideiaCentral": "Agente público, em sentido amplo, é quem exerce função pública, ainda que temporariamente.",
  "aprofundada": "Agente público é gênero que alcança diferentes pessoas que exercem função pública; cargo efetivo é apenas uma das formas de vínculo. A Lei nº 8.112/1990, art. 2º, define servidor público para o regime federal, sem restringir o conceito amplo.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Conceito amplo e estrito",
    "colunas": [
      "Agente público (amplo)",
      "Servidor (federal)"
    ],
    "itens": [
      {
        "titulo": "Abrange",
        "valores": [
          "Todo exercente de função pública",
          "Pessoa legalmente investida em cargo público"
        ]
      },
      {
        "titulo": "Base",
        "valores": [
          "Doutrina e CF",
          "Lei nº 8.112, art. 2º"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a definição ampla alcança vínculos temporários ou sem cargo efetivo.",
  "alternativas": {
    "A": "Correta. Quem exerce função pública, inclusive temporária.",
    "B": "Errada. Não é só o servidor estável nomeado.",
    "C": "Errada. Não é apenas autoridade eleita.",
    "D": "Errada. Empregado de privada contratante não é automaticamente agente.",
    "E": "Errada. Não é exclusivo das Forças Armadas."
  },
  "exemplo": "Mesários e jurados exercem função pública transitória.",
  "dicaProva": "Agente público ≠ só servidor efetivo."
},

"autoral:4:1.1.2.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa exerce função pública por con",
  "gabarito": "A",
  "ideiaCentral": "O contratado temporário pode ser agente público, e seu regime depende da lei específica.",
  "aprofundada": "O conceito amplo de agente público não se limita a titulares de cargo efetivo. O vínculo temporário deve observar a lei que o instituiu e os princípios constitucionais aplicáveis.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Contratação temporária",
    "itens": [
      "Necessidade temporária (art. 37, IX)",
      "Lei específica define o regime",
      "Pessoa exerce função pública",
      "Agente público sem cargo efetivo"
    ]
  },
  "porQueGabarito": "Porque a falta de estabilidade não afasta a condição de agente público.",
  "alternativas": {
    "A": "Correta. Pode ser agente público; os direitos dependem da legislação específica.",
    "B": "Errada. Estabilidade não é requisito.",
    "C": "Errada. Não é necessariamente agente político eleito.",
    "D": "Errada. Não se aplica automaticamente o regime privado.",
    "E": "Errada. A contratação não afasta o art. 37."
  },
  "exemplo": "Contratar médicos temporários para uma epidemia, conforme lei específica.",
  "dicaProva": "Temporário: agente público com regime próprio."
},

"autoral:4:1.1.2.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma questão afirma que todos os agentes ",
  "gabarito": "A",
  "ideiaCentral": "A Lei nº 8.112/1990 rege servidores civis federais, e não todos os agentes públicos.",
  "aprofundada": "O art. 1º da Lei nº 8.112/1990 disciplina o regime dos servidores civis da União, autarquias e fundações públicas federais. Não se aplica automaticamente a servidores estaduais ou municipais.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Alcance da Lei nº 8.112/1990",
    "colunas": [
      "Aplica-se",
      "Não se aplica"
    ],
    "itens": [
      {
        "titulo": "A quem",
        "valores": [
          "Servidores civis da União, autarquias e fundações federais",
          "Servidores estaduais e municipais, salvo lei local"
        ]
      },
      {
        "titulo": "Outros agentes",
        "valores": [
          "—",
          "Têm regimes próprios"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque cada ente tem seu próprio regime jurídico.",
  "alternativas": {
    "A": "Correta. Rege servidores civis federais; os demais têm regimes próprios.",
    "B": "Errada. Não vale para qualquer ente federativo.",
    "C": "Errada. Não rege empregados privados.",
    "D": "Errada. Nem todos os agentes públicos são estatutários federais.",
    "E": "Errada. A Constituição não proíbe regimes distintos."
  },
  "exemplo": "Servidor da PCMG segue o estatuto estadual, e não a Lei nº 8.112.",
  "dicaProva": "8.112 = servidores civis federais."
},

"autoral:4:1.1.2.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma questão classifica pessoas que exerc",
  "gabarito": "A",
  "ideiaCentral": "A classificação dos agentes considera função, vínculo, regime e forma de investidura.",
  "aprofundada": "As classificações doutrinárias de agentes públicos podem considerar função, vínculo e regime. A Constituição, arts. 37, 39 e 41, disciplina categorias e aspectos do serviço público, e é preciso explicitar o critério usado.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Critérios de classificação",
    "colunas": [
      "Critério",
      "O que observa"
    ],
    "itens": [
      {
        "titulo": "Função",
        "valores": [
          "Atribuições exercidas"
        ]
      },
      {
        "titulo": "Vínculo",
        "valores": [
          "Estatutário, celetista, temporário"
        ]
      },
      {
        "titulo": "Regime",
        "valores": [
          "Normas aplicáveis"
        ]
      },
      {
        "titulo": "Investidura",
        "valores": [
          "Forma de ingresso"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a classificação depende do critério adotado, e não só de remuneração ou nacionalidade.",
  "alternativas": {
    "A": "Correta. Função, vínculo, regime jurídico e forma de investidura.",
    "B": "Errada. A remuneração não é o critério.",
    "C": "Errada. Nem todos têm estabilidade.",
    "D": "Errada. O local físico não define a categoria.",
    "E": "Errada. Nacionalidade não é o critério."
  },
  "exemplo": "Agente político, servidor e particular em colaboração diferem por função e vínculo.",
  "dicaProva": "Explique o critério antes de classificar."
},

"autoral:4:1.1.2.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um empregado de empresa estatal exerce a",
  "gabarito": "A",
  "ideiaCentral": "O empregado de empresa estatal é agente público, com vínculo normalmente empregatício.",
  "aprofundada": "Empregados de entidades estatais podem ser agentes públicos, ainda que submetidos a vínculo trabalhista. A natureza do vínculo não deve ser confundida com a classificação ampla da pessoa.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Empregado estatal",
    "itens": [
      "Trabalha para entidade da Administração indireta",
      "Vínculo trabalhista (CLT)",
      "Exerce atividade estatal",
      "Agente público, mas não estatutário"
    ]
  },
  "porQueGabarito": "Porque o vínculo celetista não retira a condição de agente público.",
  "alternativas": {
    "A": "Correta. Agente público, com vínculo normalmente empregatício.",
    "B": "Errada. Não é particular sem relação com a Administração.",
    "C": "Errada. Não é agente político eleito.",
    "D": "Errada. Não é servidor estatutário federal em qualquer hipótese.",
    "E": "Errada. Não é concessionário automaticamente."
  },
  "exemplo": "Empregado dos Correios ou do Banco do Brasil, que contratam por concurso.",
  "dicaProva": "CLT não elimina a condição de agente público."
},

"autoral:4:1.1.2.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa privada é convocada ou delega",
  "gabarito": "A",
  "ideiaCentral": "O particular em colaboração temporária pode ser agente público durante a função, sem cargo efetivo.",
  "aprofundada": "A classificação ampla pode incluir particulares que exercem função pública em colaboração temporária, sem convertê-los em titulares de cargo efetivo. O regime depende da hipótese legal.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Particular em colaboração",
    "colunas": [
      "Pode",
      "Não pode"
    ],
    "itens": [
      {
        "titulo": "Ser agente público durante a função",
        "valores": [
          "Sim",
          "—"
        ]
      },
      {
        "titulo": "Adquirir estabilidade",
        "valores": [
          "—",
          "Não"
        ]
      },
      {
        "titulo": "Ganhar cargo efetivo sem concurso",
        "valores": [
          "—",
          "Não"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a colaboração é temporária e não cria cargo efetivo.",
  "alternativas": {
    "A": "Correta. Pode integrar a categoria ampla durante o exercício da função.",
    "B": "Errada. Não se torna servidora estável.",
    "C": "Errada. Não vira agente político eleito.",
    "D": "Errada. Não fica dispensada de deveres da função.",
    "E": "Errada. Não adquire cargo efetivo sem concurso."
  },
  "exemplo": "O jurado do tribunal do júri colabora com a função pública por tempo determinado.",
  "dicaProva": "Colaborador temporário: agente público sem cargo."
},

"autoral:4:1.1.2.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um candidato compara cargo público, empr",
  "gabarito": "A",
  "ideiaCentral": "Cargo e emprego são vínculos com regimes próprios; função designa atribuições.",
  "aprofundada": "O art. 37, II e IX, da CF trata de concurso e contratação temporária; o art. 3º da Lei nº 8.112/1990 define cargo no regime federal. Cargo, emprego e função não são sinônimos.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Cargo, emprego e função",
    "colunas": [
      "Cargo",
      "Emprego",
      "Função"
    ],
    "itens": [
      {
        "titulo": "Regime",
        "valores": [
          "Estatutário",
          "Celetista",
          "Atribuições exercidas"
        ]
      },
      {
        "titulo": "Exige cargo efetivo?",
        "valores": [
          "É o próprio cargo",
          "Não",
          "Não necessariamente"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque os termos têm significados e regimes distintos.",
  "alternativas": {
    "A": "Correta. Cargo e emprego têm regimes próprios; função designa atribuições.",
    "B": "Errada. Não são sinônimos.",
    "C": "Errada. Emprego público não é estatutário.",
    "D": "Errada. Cargo público exige investidura.",
    "E": "Errada. Função pública não é exclusiva de eleito."
  },
  "exemplo": "Cargo: Delegado. Emprego: escriturário de estatal. Função: chefia designada.",
  "dicaProva": "Cargo ≠ emprego ≠ função."
},

"autoral:4:1.1.2.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A Administração pretende prover cargo ef",
  "gabarito": "A",
  "ideiaCentral": "O ingresso em cargo efetivo exige concurso público (art. 37, II).",
  "aprofundada": "O art. 37, II, estabelece o concurso como regra para investidura em cargo ou emprego público, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Investidura em cargo efetivo",
    "itens": [
      "Concurso público de provas ou títulos",
      "Aprovação prévia",
      "Nomeação",
      "Cargo em comissão: exceção"
    ]
  },
  "porQueGabarito": "Porque a Constituição só ressalva os cargos em comissão.",
  "alternativas": {
    "A": "Correta. Art. 37, II.",
    "B": "Errada. O inciso IX não permite temporário para qualquer cargo efetivo.",
    "C": "Errada. A chefia não decide sozinha.",
    "D": "Errada. O concurso vale para o setor público.",
    "E": "Errada. A Constituição disciplina o ingresso."
  },
  "exemplo": "Cargo efetivo de investigador exige concurso.",
  "dicaProva": "Efetivo = concurso. Comissão = livre nomeação."
},

"autoral:4:1.1.2.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um órgão contrata pessoal por prazo dete",
  "gabarito": "A",
  "ideiaCentral": "A contratação temporária está no art. 37, IX, e depende de lei.",
  "aprofundada": "O art. 37, IX, admite contratação por tempo determinado para atender a necessidade temporária de excepcional interesse público, nos casos estabelecidos em lei.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Contratação temporária",
    "itens": [
      "Necessidade temporária",
      "Excepcional interesse público",
      "Previsão em lei",
      "Contratação por tempo determinado"
    ]
  },
  "porQueGabarito": "Porque o inciso IX é o fundamento dessa contratação.",
  "alternativas": {
    "A": "Correta. Art. 37, IX, além da lei que disciplina a hipótese.",
    "B": "Errada. O inciso II exige concurso.",
    "C": "Errada. O art. 41 trata de estabilidade.",
    "D": "Errada. O art. 173 trata da atividade econômica estatal.",
    "E": "Errada. O art. 5º, XXII, trata do direito de propriedade."
  },
  "exemplo": "Contratar temporários para um censo, conforme lei.",
  "dicaProva": "Art. 37, IX = temporário."
},

"autoral:4:1.1.2.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um agente deixa de cumprir dever funcion",
  "gabarito": "A",
  "ideiaCentral": "Direitos e deveres funcionais dependem do estatuto aplicável, e a descrição resumida não os esgota.",
  "aprofundada": "Direitos e deveres funcionais dependem do estatuto aplicável e das atribuições legais. A Constituição, arts. 37 e 39, orienta o regime público; norma federal não se aplica automaticamente a vínculo estadual.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Verificação de deveres",
    "itens": [
      "Identificar o estatuto aplicável",
      "Examinar atribuições legais",
      "Verificar a validade da ordem",
      "Concluir sobre o dever"
    ]
  },
  "porQueGabarito": "Porque os deveres decorrem do estatuto e da lei, e não só da descrição resumida.",
  "alternativas": {
    "A": "Correta. Consultar o regime, as atribuições e a validade da ordem.",
    "B": "Errada. A descrição resumida não esgota os deveres.",
    "C": "Errada. A Lei nº 8.112 não se aplica automaticamente a estadual.",
    "D": "Errada. Ordem ilegal não é válida.",
    "E": "Errada. O dever funcional não é obrigação privada."
  },
  "exemplo": "O estatuto dos policiais civis lista deveres além da descrição do cargo.",
  "dicaProva": "Estatuto + atribuições legais."
},

"autoral:4:1.1.2.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um servidor invoca direito funcional, ma",
  "gabarito": "A",
  "ideiaCentral": "Direitos e deveres funcionais devem ser examinados em conjunto.",
  "aprofundada": "Direitos e deveres integram o vínculo funcional e devem ser interpretados segundo a lei aplicável, sem presumir que um afasta automaticamente o outro.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Direitos e deveres",
    "colunas": [
      "Direitos",
      "Deveres"
    ],
    "itens": [
      {
        "titulo": "Natureza",
        "valores": [
          "Prerrogativas do vínculo",
          "Obrigações funcionais"
        ]
      },
      {
        "titulo": "Relação",
        "valores": [
          "Coexistem",
          "Coexistem"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque os dois integram o mesmo vínculo funcional.",
  "alternativas": {
    "A": "Correta. Examinar conjuntamente direito, requisitos e deveres.",
    "B": "Errada. Direito não elimina deveres.",
    "C": "Errada. A existência de deveres não nega direitos.",
    "D": "Errada. A preferência pessoal não decide.",
    "E": "Errada. Não se substitui o estatuto por regra privada."
  },
  "exemplo": "O servidor tem direito a férias, mas deve cumprir os requisitos legais.",
  "dicaProva": "Direito e dever andam juntos."
},

"autoral:4:1.1.2.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um superior determina que o servidor pra",
  "gabarito": "A",
  "ideiaCentral": "A hierarquia não autoriza cumprir ordem manifestamente ilegal.",
  "aprofundada": "A hierarquia não elimina a legalidade do art. 37 da CF. Os deveres funcionais devem ser aplicados conforme o estatuto, sem converter ordem manifestamente ilegal em autorização.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Ordem manifestamente ilegal",
    "itens": [
      "Superior determina o ato",
      "Ato é manifestamente ilegal",
      "Hierarquia não afasta a legalidade",
      "Servidor atua pelos canais funcionais"
    ]
  },
  "porQueGabarito": "Porque a hierarquia não autoriza violar a lei.",
  "alternativas": {
    "A": "Correta. Não tratar a hierarquia como autorização e observar os canais funcionais.",
    "B": "Errada. A hierarquia não afasta a responsabilidade.",
    "C": "Errada. Omitir o registro agrava a situação.",
    "D": "Errada. Nem toda ordem superior é válida.",
    "E": "Errada. Não se transfere a decisão a particular."
  },
  "exemplo": "Ordem para fraudar um documento não deve ser cumprida.",
  "dicaProva": "Hierarquia não afasta a legalidade."
},

"autoral:4:1.1.2.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma conduta funcional causa dano a terce",
  "gabarito": "A",
  "ideiaCentral": "As responsabilidades civil, administrativa e penal têm pressupostos e procedimentos próprios.",
  "aprofundada": "Uma conduta funcional pode gerar responsabilidade civil, administrativa e penal, cada uma com seus pressupostos e procedimentos. O art. 37, § 6º, da CF disciplina a responsabilidade estatal perante terceiros e o regresso em caso de dolo ou culpa do agente.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Esferas de responsabilidade",
    "colunas": [
      "Civil",
      "Administrativa",
      "Penal"
    ],
    "itens": [
      {
        "titulo": "Natureza",
        "valores": [
          "Reparar o dano",
          "Infração disciplinar",
          "Crime"
        ]
      },
      {
        "titulo": "Apuração",
        "valores": [
          "Ação civil ou regresso",
          "Processo administrativo",
          "Processo penal"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque as esferas são, em regra, independentes e têm pressupostos próprios.",
  "alternativas": {
    "A": "Correta. Nas três esferas, cada qual com seus pressupostos.",
    "B": "Errada. A esfera penal não substitui as demais.",
    "C": "Errada. Não é apenas administrativa.",
    "D": "Errada. Não há sanção única aplicada pela chefia.",
    "E": "Errada. As esferas exigem apuração do dano e do elemento subjetivo."
  },
  "exemplo": "O mesmo ato pode gerar indenização, demissão e condenação criminal.",
  "dicaProva": "Três esferas, três análises."
},

"autoral:4:1.1.2.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Agente público, nessa qualidade, causa d",
  "gabarito": "A",
  "ideiaCentral": "O art. 37, § 6º, orienta a responsabilidade pelos danos causados por agentes, com direito de regresso.",
  "aprofundada": "O art. 37, § 6º, prevê a responsabilidade das pessoas jurídicas de direito público e das prestadoras de serviço público pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Responsabilidade do Estado",
    "itens": [
      "Agente causa dano nessa qualidade",
      "Estado responde perante a vítima",
      "Direito de regresso",
      "Contra o agente, em caso de dolo ou culpa"
    ]
  },
  "porQueGabarito": "Porque o § 6º trata da responsabilidade estatal perante a vítima e do regresso.",
  "alternativas": {
    "A": "Correta. Art. 37, § 6º, sem prejuízo do regresso.",
    "B": "Errada. O inciso II trata do concurso público.",
    "C": "Errada. O art. 41 trata da estabilidade.",
    "D": "Errada. O art. 5º, XXII, trata da propriedade.",
    "E": "Errada. O art. 173 não elimina a responsabilidade estatal."
  },
  "exemplo": "Viatura que bate em carro particular: o Estado indeniza e pode cobrar do motorista culpado.",
  "dicaProva": "Estado responde; regresso contra o agente com dolo ou culpa."
},

"autoral:4:1.1.2.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "A inexistência de condenação penal defin",
  "gabarito": "A",
  "ideiaCentral": "A ausência de condenação penal não impede, como regra, a apuração administrativa.",
  "aprofundada": "As esferas civil, administrativa e penal são, em regra, independentes, mas decisões penais podem produzir efeitos vinculantes em situações legalmente previstas. A análise depende do regime aplicável e dos fundamentos da decisão.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Independência das esferas",
    "colunas": [
      "Regra",
      "Exceções"
    ],
    "itens": [
      {
        "titulo": "Apuração administrativa",
        "valores": [
          "Possível sem condenação penal",
          "Decisão penal vincula em hipóteses legais"
        ]
      },
      {
        "titulo": "Exemplo",
        "valores": [
          "Falta residual",
          "Absolvição por negativa de autoria ou inexistência do fato"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque as esferas têm pressupostos próprios.",
  "alternativas": {
    "A": "Correta. Incorreta como regra geral; as esferas têm pressupostos próprios.",
    "B": "Errada. A apuração administrativa não depende de condenação criminal.",
    "C": "Errada. Não vale em qualquer hipótese de dano ao erário.",
    "D": "Errada. A Administração não ignora qualquer decisão judicial.",
    "E": "Errada. As responsabilidades civil e administrativa existem."
  },
  "exemplo": "Servidor absolvido por falta de provas ainda pode ter falta funcional apurada.",
  "dicaProva": "Esferas independentes; exceções legais."
},

"autoral:4:1.1.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após as alterações da Lei nº 14.230/2021",
  "gabarito": "A",
  "ideiaCentral": "A improbidade exige conduta dolosa (Lei nº 8.429/1992, art. 1º, §§ 1º e 2º).",
  "aprofundada": "O art. 1º, §§ 1º e 2º, da Lei nº 8.429/1992, na redação da Lei nº 14.230/2021, exige conduta dolosa tipificada. Mera voluntariedade ou erro sem dolo não basta.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Improbidade após a Lei nº 14.230/2021",
    "itens": [
      "Conduta tipificada em lei",
      "Dolo do agente",
      "Elementos dos arts. 9º, 10 ou 11",
      "Erro culposo, sem dolo, não configura"
    ]
  },
  "porQueGabarito": "Porque a culpa simples ou o erro sem dolo não bastam para a improbidade.",
  "alternativas": {
    "A": "Correta. A lei exige conduta dolosa.",
    "B": "Errada. A culpa simples não basta.",
    "C": "Errada. Há elemento subjetivo.",
    "D": "Errada. Erro administrativo não é sempre enriquecimento ilícito.",
    "E": "Errada. A Lei nº 14.230/2021 alterou a Lei de Improbidade."
  },
  "exemplo": "Um erro de cálculo sem intenção, por si só, não configura improbidade.",
  "dicaProva": "Improbidade = dolo."
},

"autoral:4:1.1.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma questão descreve vantagem patrimonia",
  "gabarito": "A",
  "ideiaCentral": "Vantagem patrimonial ilícita pelo exercício da função é enriquecimento ilícito (art. 9º).",
  "aprofundada": "O art. 9º da Lei nº 8.429/1992 trata dos atos de improbidade que importam enriquecimento ilícito. O enquadramento exige os elementos legais e o dolo, conforme o art. 1º.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Categorias de improbidade",
    "itens": [
      {
        "rotulo": "Art. 9º",
        "texto": "Enriquecimento ilícito"
      },
      {
        "rotulo": "Art. 10",
        "texto": "Prejuízo ao erário"
      },
      {
        "rotulo": "Art. 11",
        "texto": "Violação de princípios"
      },
      {
        "rotulo": "Todos",
        "texto": "Exigem dolo"
      }
    ]
  },
  "porQueGabarito": "Porque a vantagem patrimonial indevida do agente é a figura do art. 9º.",
  "alternativas": {
    "A": "Correta. Enriquecimento ilícito, art. 9º.",
    "B": "Errada. O art. 10 trata de prejuízo ao erário.",
    "C": "Errada. O art. 11 trata de violação de princípios.",
    "D": "Errada. Não é infração de trânsito.",
    "E": "Errada. Não há improbidade culposa nesses termos."
  },
  "exemplo": "Servidor que recebe propina para liberar um alvará.",
  "dicaProva": "Art. 9º: enriquece. Art. 10: lesa o erário. Art. 11: fere princípios."
},

"autoral:4:1.1.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "A acusação qualifica como improbidade qu",
  "gabarito": "A",
  "ideiaCentral": "A conduta precisa se enquadrar em tipo legal de improbidade, com os elementos exigidos, inclusive dolo.",
  "aprofundada": "A Lei nº 8.429/1992 exige enquadramento em hipótese legal e os elementos subjetivos e objetivos previstos. Irregularidade ou violação ética, isoladamente, não configura automaticamente improbidade.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Enquadramento",
    "itens": [
      "Conduta imputada",
      "Hipótese legal dos arts. 9º, 10 ou 11",
      "Elementos objetivos e dolo",
      "Improbidade configurada"
    ]
  },
  "porQueGabarito": "Porque a acusação não indicou hipótese legal nem demonstrou os elementos.",
  "alternativas": {
    "A": "Correta. Necessidade de enquadrar a conduta em tipo legal e demonstrar os elementos, inclusive dolo.",
    "B": "Errada. Nem toda ilegalidade é improbidade.",
    "C": "Errada. A individualização é necessária, mas não é a exigência principal aqui.",
    "D": "Errada. A legalidade sancionadora também importa, mas a opção A resume a falha.",
    "E": "Errada. Não são todas as alternativas."
  },
  "exemplo": "Uma falha ética sem tipo legal não é, por si só, improbidade.",
  "dicaProva": "Sem tipo e sem dolo, sem improbidade."
},

"autoral:4:1.1.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma autoridade interna revisa ato de sub",
  "gabarito": "A",
  "ideiaCentral": "Revisar ato de subordinado é poder hierárquico; apurar falta é disciplinar; limitar atividade privada é poder de polícia.",
  "aprofundada": "A revisão interna decorre do poder hierárquico; a apuração e a sanção funcional se relacionam ao poder disciplinar; o condicionamento de atividade privada por interesse público é poder de polícia, conceituado no art. 78 do CTN.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Poderes administrativos",
    "colunas": [
      "Hierárquico",
      "Disciplinar",
      "De polícia"
    ],
    "itens": [
      {
        "titulo": "Exemplo",
        "valores": [
          "Revisar ato de subordinado",
          "Apurar falta funcional",
          "Vigilância sanitária limita atividade"
        ]
      },
      {
        "titulo": "Alvo",
        "valores": [
          "Estrutura interna",
          "Servidores e vínculo especial",
          "Particulares em geral"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque cada exemplo corresponde a um poder diferente, na ordem apresentada.",
  "alternativas": {
    "A": "Correta. Hierárquico, disciplinar e de polícia.",
    "B": "Errada. A ordem está invertida.",
    "C": "Errada. A ordem está invertida.",
    "D": "Errada. A ordem está invertida.",
    "E": "Errada. Não é hierárquico nos três casos."
  },
  "exemplo": "Chefia revê ato, comissão apura falta, vigilância fecha o bar insalubre.",
  "dicaProva": "Hierarquia (dentro), disciplina (servidor), polícia (particular)."
},

"autoral:4:1.1.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma autoridade invoca o interesse públic",
  "gabarito": "A",
  "ideiaCentral": "Os poderes administrativos são instrumentais e limitados por competência, legalidade, finalidade e controle.",
  "aprofundada": "Poderes administrativos são instrumentos para cumprir competências e finalidades, e não privilégios ilimitados. A Administração permanece vinculada ao art. 37 da CF e aos limites legais.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Limites dos poderes",
    "itens": [
      "Competência",
      "Legalidade",
      "Finalidade pública",
      "Controle"
    ]
  },
  "porQueGabarito": "Porque o interesse público não dispensa competência nem base legal.",
  "alternativas": {
    "A": "Correta. São instrumentais e limitados.",
    "B": "Errada. O interesse público não os torna ilimitados.",
    "C": "Errada. A hierarquia não cria competência sem lei.",
    "D": "Errada. O poder de polícia não afasta a proporcionalidade.",
    "E": "Errada. A discricionariedade não elimina a motivação em qualquer caso."
  },
  "exemplo": "A autoridade não pode agir fora da competência alegando interesse público.",
  "dicaProva": "Poder = instrumento, e não privilégio."
},

"autoral:4:1.1.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao analisar medida administrativa, o can",
  "gabarito": "A",
  "ideiaCentral": "A lei pode vincular certos aspectos e deixar margem de escolha em outros; a discricionariedade também tem limites.",
  "aprofundada": "A extensão da vinculação ou da margem de escolha depende da norma. Mesmo quando discricionário, o ato deve respeitar competência, finalidade, legalidade e controle.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Vinculação e discricionariedade",
    "colunas": [
      "Ato vinculado",
      "Ato discricionário"
    ],
    "itens": [
      {
        "titulo": "Margem de escolha",
        "valores": [
          "Nenhuma",
          "Dentro da lei"
        ]
      },
      {
        "titulo": "Controle",
        "valores": [
          "Pleno",
          "Também controlável nos limites da legalidade"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque nem todo poder é discricionário, e a discricionariedade não é ilimitada.",
  "alternativas": {
    "A": "Correta. A lei pode vincular certos aspectos e deixar margem em outros.",
    "B": "Errada. Os poderes não são sempre discricionários.",
    "C": "Errada. A discricionariedade não autoriza escolha fora da lei.",
    "D": "Errada. Atos vinculados são controláveis.",
    "E": "Errada. Não é exclusiva do Judiciário."
  },
  "exemplo": "A licença exige o cumprimento dos requisitos; a autorização envolve juízo de conveniência.",
  "dicaProva": "Discricionário ≠ arbitrário."
},

"autoral:4:1.1.4.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma chefia distribui tarefas e revisa at",
  "gabarito": "A",
  "ideiaCentral": "O poder hierárquico organiza a estrutura interna e permite revisão dentro da competência legal.",
  "aprofundada": "O poder hierárquico organiza a estrutura interna, distribui funções, permite ordens e revisão nos limites legais. A Lei nº 9.784/1999, arts. 11 a 15, disciplina competência, delegação e avocação no âmbito federal.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Poder hierárquico",
    "itens": [
      "Chefia distribui tarefas",
      "Dá ordens e fiscaliza",
      "Revisa atos do subordinado",
      "Dentro dos limites legais"
    ]
  },
  "porQueGabarito": "Porque a organização interna e a revisão de atos são traços do poder hierárquico.",
  "alternativas": {
    "A": "Correta. Poder hierárquico.",
    "B": "Errada. O poder de polícia atua sobre particulares.",
    "C": "Errada. O disciplinar trata de apuração e sanção, não só de organização.",
    "D": "Errada. O regulamentar trata de detalhar a lei.",
    "E": "Errada. O poder jurisdicional é do Judiciário."
  },
  "exemplo": "O diretor revê a decisão de um chefe de seção.",
  "dicaProva": "Hierarquia = estrutura interna."
},

"autoral:4:1.1.4.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma secretaria tenta revisar decisão aut",
  "gabarito": "A",
  "ideiaCentral": "Hierarquia interna não se confunde com controle finalístico sobre entidade descentralizada.",
  "aprofundada": "O poder hierárquico opera na estrutura interna hierarquizada. O controle finalístico sobre entidade descentralizada depende de previsão legal e não equivale à subordinação hierárquica.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Hierarquia e controle",
    "colunas": [
      "Hierarquia",
      "Controle finalístico"
    ],
    "itens": [
      {
        "titulo": "Onde ocorre",
        "valores": [
          "Dentro do mesmo órgão ou pessoa",
          "Entre ente e entidade descentralizada"
        ]
      },
      {
        "titulo": "Base",
        "valores": [
          "Estrutura interna",
          "Previsão legal"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a autarquia tem personalidade própria e não é subordinada hierarquicamente.",
  "alternativas": {
    "A": "Correta. Não se confunde.",
    "B": "Errada. Entidades indiretas não estão subordinadas hierarquicamente a qualquer secretaria.",
    "C": "Errada. A autonomia não elimina qualquer controle.",
    "D": "Errada. A hierarquia não alcança qualquer pessoa jurídica pública.",
    "E": "Errada. A Administração direta tem hierarquia."
  },
  "exemplo": "A secretaria supervisiona a autarquia nos termos da lei, mas não anula seus atos como chefe.",
  "dicaProva": "Autarquia: controle, e não hierarquia."
},

"autoral:4:1.1.4.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma autoridade delega atribuição a subor",
  "gabarito": "A",
  "ideiaCentral": "Delegação e avocação dependem de competência e dos limites normativos.",
  "aprofundada": "Delegação e avocação são instrumentos sujeitos a limites legais; a Lei nº 9.784/1999, arts. 11 a 15, disciplina essas figuras no âmbito federal. Não se presume delegabilidade irrestrita.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Delegação",
    "itens": [
      "Atribuição delegável",
      "Observância da lei",
      "Competência indelegável permanece com o titular",
      "Delegação além dos limites é inválida"
    ]
  },
  "porQueGabarito": "Porque a lei proíbe delegar certas competências.",
  "alternativas": {
    "A": "Correta. Inválida nessa extensão.",
    "B": "Errada. Nem toda atribuição pode ser delegada.",
    "C": "Errada. Urgência não supera a proibição legal.",
    "D": "Errada. A delegação não é obrigatória.",
    "E": "Errada. A hierarquia não elimina a competência."
  },
  "exemplo": "A edição de ato normativo não pode ser delegada, em regra.",
  "dicaProva": "Delegação tem limites legais."
},

"autoral:4:1.1.4.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um órgão apura possível falta funcional ",
  "gabarito": "A",
  "ideiaCentral": "O poder disciplinar apura infrações e aplica sanções, com procedimento regular.",
  "aprofundada": "O poder disciplinar permite apurar infrações e aplicar sanções a servidores e a particulares sujeitos a vínculo especial, com base legal e devido processo. O art. 5º, LV, da CF assegura defesa em processo administrativo.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Poder disciplinar",
    "itens": [
      "Falta funcional",
      "Procedimento regular",
      "Defesa assegurada",
      "Sanção prevista no estatuto"
    ]
  },
  "porQueGabarito": "Porque a apuração e a sanção de falta funcional são traços do poder disciplinar.",
  "alternativas": {
    "A": "Correta. Poder disciplinar.",
    "B": "Errada. O regulamentar detalha a lei.",
    "C": "Errada. Poder de polícia não é sobre servidores.",
    "D": "Errada. Poder jurisdicional é do Judiciário.",
    "E": "Errada. O hierárquico não é exclusivamente sem finalidade sancionadora."
  },
  "exemplo": "Processo administrativo disciplinar que termina em suspensão.",
  "dicaProva": "Disciplinar: apura e pune servidores."
},

"autoral:4:1.1.4.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A Administração pretende sancionar cidad",
  "gabarito": "A",
  "ideiaCentral": "O poder disciplinar depende de vínculo funcional ou especial; restrições gerais envolvem poder de polícia.",
  "aprofundada": "O poder disciplinar incide sobre servidores e particulares ligados à Administração por vínculo especial, nos limites legais. O poder de polícia tem campo distinto (CTN, art. 78).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Disciplinar e polícia",
    "colunas": [
      "Disciplinar",
      "De polícia"
    ],
    "itens": [
      {
        "titulo": "Alcance",
        "valores": [
          "Servidores e vínculo especial",
          "Particulares em geral"
        ]
      },
      {
        "titulo": "Fundamento",
        "valores": [
          "Vínculo jurídico",
          "Interesse público e lei"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o cidadão comum, sem vínculo, não está sujeito ao poder disciplinar.",
  "alternativas": {
    "A": "Correta. O poder disciplinar depende de vínculo; restrições gerais envolvem poder de polícia.",
    "B": "Errada. Não alcança qualquer pessoa.",
    "C": "Errada. A Administração não aplica pena criminal.",
    "D": "Errada. O poder hierárquico não sanciona qualquer cidadão.",
    "E": "Errada. O vínculo é relevante."
  },
  "exemplo": "Estudante de escola pública está sob vínculo especial; o cidadão comum, não.",
  "dicaProva": "Disciplinar exige vínculo."
},

"autoral:4:1.1.4.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma sanção disciplinar é aplicada sem op",
  "gabarito": "A",
  "ideiaCentral": "A sanção disciplinar exige contraditório e ampla defesa (art. 5º, LV).",
  "aprofundada": "O art. 5º, LV, garante contraditório e ampla defesa em processo administrativo. O poder disciplinar não elimina o devido processo nem a previsão legal da sanção.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Devido processo",
    "itens": [
      "Sanção aplicada sem defesa",
      "Violação do art. 5º, LV",
      "Contraditório e ampla defesa",
      "Nulidade da sanção"
    ]
  },
  "porQueGabarito": "Porque a sanção foi aplicada sem oportunidade de defesa.",
  "alternativas": {
    "A": "Correta. Contraditório e ampla defesa, art. 5º, LV.",
    "B": "Errada. Associação é o inciso XVII.",
    "C": "Errada. Propriedade é o inciso XXII.",
    "D": "Errada. Anterioridade é matéria tributária.",
    "E": "Errada. Imunidade parlamentar não se aplica."
  },
  "exemplo": "O servidor tem direito de se defender antes de ser punido.",
  "dicaProva": "Art. 5º, LV: defesa também no processo administrativo."
},

"autoral:4:1.1.4.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "O chefe do Poder Executivo edita decreto",
  "gabarito": "A",
  "ideiaCentral": "O poder regulamentar viabiliza a fiel execução da lei (art. 84, IV).",
  "aprofundada": "O poder regulamentar permite detalhar a execução da lei. Para o Presidente da República, a atribuição consta do art. 84, IV, da CF. O regulamento não pode contrariar nem substituir a lei.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Poder regulamentar",
    "itens": [
      "Existe uma lei",
      "Decreto detalha a execução",
      "Sem criar obrigação nova",
      "Fiel execução da lei"
    ]
  },
  "porQueGabarito": "Porque o decreto detalha a lei sem inovar.",
  "alternativas": {
    "A": "Correta. Poder regulamentar.",
    "B": "Errada. O disciplinar não detalha leis.",
    "C": "Errada. Poder de polícia judiciária não se aplica.",
    "D": "Errada. O poder jurisdicional é do Judiciário.",
    "E": "Errada. O Executivo não tem hierarquia sobre o Legislativo."
  },
  "exemplo": "Decreto que regulamenta o procedimento previsto em lei.",
  "dicaProva": "Regulamento executa a lei, e não a substitui."
},

"autoral:4:1.1.4.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um decreto cria infração e sanção sem pr",
  "gabarito": "A",
  "ideiaCentral": "O regulamento não pode criar infração nem sanção sem lei.",
  "aprofundada": "O art. 84, IV, atribui a regulamentação para a fiel execução das leis. O poder regulamentar não autoriza criar obrigação ou sanção sem base legal, sob pena de violar a legalidade e a hierarquia normativa.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Regulamento e lei",
    "colunas": [
      "Pode",
      "Não pode"
    ],
    "itens": [
      {
        "titulo": "Detalhar execução",
        "valores": [
          "Sim",
          "—"
        ]
      },
      {
        "titulo": "Criar infração e sanção",
        "valores": [
          "—",
          "Não"
        ]
      },
      {
        "titulo": "Contrariar a lei",
        "valores": [
          "—",
          "Não"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o decreto excedeu a função de execução.",
  "alternativas": {
    "A": "Correta. Excede a função de execução e viola a legalidade.",
    "B": "Errada. O poder regulamentar não cria qualquer sanção.",
    "C": "Errada. A publicação não substitui a lei.",
    "D": "Errada. O decreto não altera a Constituição.",
    "E": "Errada. A assinatura do chefe não torna a sanção válida."
  },
  "exemplo": "Uma multa só pode ser criada por lei, e não por decreto.",
  "dicaProva": "Sanção só por lei."
},

"autoral:4:1.1.4.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma lei prevê um procedimento e o regula",
  "gabarito": "A",
  "ideiaCentral": "O regulamento pode detalhar procedimentos, desde que dentro da lei e da competência.",
  "aprofundada": "O regulamento pode detalhar a execução da lei dentro dos limites legais. O art. 84, IV, da CF consagra essa função para o Executivo federal, e a competência correspondente depende da Constituição e da legislação do ente.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Regulamento válido",
    "itens": [
      "Lei prevê o procedimento",
      "Regulamento detalha formulários e etapas",
      "Sem alterar requisitos legais",
      "Compatível com a função regulamentar"
    ]
  },
  "porQueGabarito": "Porque detalhar a execução é a função própria do regulamento.",
  "alternativas": {
    "A": "Correta. Compatível, desde que dentro da lei e da competência.",
    "B": "Errada. Regulamentos podem detalhar procedimentos.",
    "C": "Errada. Regulamento não revoga lei.",
    "D": "Errada. Atos administrativos podem organizar a execução.",
    "E": "Errada. Regulamento não pode contrariar a lei."
  },
  "exemplo": "A lei exige um cadastro; o decreto define o formulário.",
  "dicaProva": "Detalhar sim; contrariar não."
},

"autoral:4:1.1.4.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A vigilância sanitária condiciona o func",
  "gabarito": "A",
  "ideiaCentral": "O poder de polícia limita direitos em razão do interesse público (CTN, art. 78).",
  "aprofundada": "O art. 78 do CTN define o poder de polícia como a atividade administrativa que limita ou disciplina direito, interesse ou liberdade em razão do interesse público, nos termos legais.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Poder de polícia",
    "itens": [
      "Estabelecimento privado",
      "Normas de saúde e segurança",
      "Limitação da atividade",
      "Interesse público (CTN, art. 78)"
    ]
  },
  "porQueGabarito": "Porque o condicionamento de atividade privada por interesse público é poder de polícia.",
  "alternativas": {
    "A": "Correta. Poder de polícia, CTN, art. 78.",
    "B": "Errada. Não há hierarquia sobre o proprietário privado.",
    "C": "Errada. O disciplinar não se aplica a qualquer cidadão.",
    "D": "Errada. Não é poder regulamentar do Judiciário.",
    "E": "Errada. Não é tutela sobre empresa privada."
  },
  "exemplo": "Alvará e fiscalização sanitária são exercício de poder de polícia.",
  "dicaProva": "Polícia limita o particular por interesse público."
},

"autoral:4:1.1.4.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um fiscal interdita estabelecimento sem ",
  "gabarito": "A",
  "ideiaCentral": "O poder de polícia respeita competência, legalidade, finalidade e proporcionalidade.",
  "aprofundada": "O art. 78 do CTN delimita o poder de polícia, e a atuação administrativa permanece submetida à legalidade e aos princípios do art. 37 da CF. O interesse público não legitima abuso.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Limites do poder de polícia",
    "colunas": [
      "Respeita",
      "Não admite"
    ],
    "itens": [
      {
        "titulo": "Competência e lei",
        "valores": [
          "Sim",
          "—"
        ]
      },
      {
        "titulo": "Proporcionalidade",
        "valores": [
          "Sim",
          "—"
        ]
      },
      {
        "titulo": "Abuso",
        "valores": [
          "—",
          "Nunca"
        ]
      },
      {
        "titulo": "Controle judicial",
        "valores": [
          "Permanece",
          "—"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a interdição sem competência, base normativa e proporção é abusiva.",
  "alternativas": {
    "A": "Correta. Deve respeitar competência, legalidade, finalidade e limites.",
    "B": "Errada. Medida fiscal não é sempre discricionária.",
    "C": "Errada. O poder de polícia não elimina o controle judicial.",
    "D": "Errada. Restringir direito exige lei.",
    "E": "Errada. A proporcionalidade se aplica."
  },
  "exemplo": "Interditar um comércio sem motivo é abuso de poder.",
  "dicaProva": "Polícia com limites."
},

"autoral:4:1.1.4.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma sanção é aplicada a servidor por des",
  "gabarito": "A",
  "ideiaCentral": "Sanção a servidor é poder disciplinar; condicionar atividade de comércio é poder de polícia.",
  "aprofundada": "A sanção por infração funcional decorre do poder disciplinar, enquanto o condicionamento de atividade privada por interesse coletivo corresponde ao poder de polícia, conforme o art. 78 do CTN.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Distinção",
    "colunas": [
      "Primeira medida",
      "Segunda medida"
    ],
    "itens": [
      {
        "titulo": "Situação",
        "valores": [
          "Sanção a servidor",
          "Horário do comércio"
        ]
      },
      {
        "titulo": "Poder",
        "valores": [
          "Disciplinar",
          "De polícia"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o servidor está sob vínculo funcional e o comércio, sob regulação de atividade privada.",
  "alternativas": {
    "A": "Correta. Disciplinar e de polícia.",
    "B": "Errada. Não são hierárquico e regulamentar.",
    "C": "Errada. Não são regulamentar e jurisdicional.",
    "D": "Errada. A ordem está invertida.",
    "E": "Errada. Não é hierárquico em ambos."
  },
  "exemplo": "Servidor punido: disciplinar. Comércio com horário limitado: polícia.",
  "dicaProva": "Servidor = disciplinar. Particular = polícia."
},

"autoral:4:1.1.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma autoridade concede licença por decis",
  "gabarito": "A",
  "ideiaCentral": "Ato administrativo é manifestação jurídica; fato administrativo é operação material.",
  "aprofundada": "Ato administrativo é manifestação jurídica que produz efeitos; fato administrativo é acontecimento ou operação material da Administração. A Lei nº 9.784/1999, art. 2º, oferece referência de princípios para a atuação administrativa federal.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Ato e fato administrativo",
    "colunas": [
      "Ato",
      "Fato"
    ],
    "itens": [
      {
        "titulo": "Natureza",
        "valores": [
          "Manifestação jurídica",
          "Operação material"
        ]
      },
      {
        "titulo": "Exemplo",
        "valores": [
          "Licença",
          "Execução da obra"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a licença produz efeitos jurídicos, e a obra é execução material.",
  "alternativas": {
    "A": "Correta. Licença é ato; obra é fato ou operação material.",
    "B": "Errada. Não são atos normativos gerais.",
    "C": "Errada. A classificação está invertida.",
    "D": "Errada. Não são contratos privados.",
    "E": "Errada. A classificação está invertida."
  },
  "exemplo": "Conceder alvará é ato; pintar o prédio público é fato administrativo.",
  "dicaProva": "Ato = vontade jurídica. Fato = operação material."
},

"autoral:4:1.1.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um agente realiza operação física de man",
  "gabarito": "A",
  "ideiaCentral": "Manutenção física de prédio é fato ou operação material administrativa.",
  "aprofundada": "A operação física é atividade material; o ato administrativo, em sentido próprio, contém manifestação jurídica capaz de produzir efeitos. A distinção é central no estudo dos atos e fatos administrativos.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Classificação",
    "itens": [
      "Agente realiza manutenção física",
      "Sem decisão que constitua ou reconheça situação jurídica",
      "Atividade material",
      "Fato administrativo"
    ]
  },
  "porQueGabarito": "Porque não há manifestação jurídica, apenas execução material.",
  "alternativas": {
    "A": "Correta. Fato ou operação material administrativa.",
    "B": "Errada. Não é ato declaratório.",
    "C": "Errada. Não é ato normativo.",
    "D": "Errada. Não é contrato bilateral.",
    "E": "Errada. Não é ato jurisdicional."
  },
  "exemplo": "Limpar a repartição pública é fato administrativo.",
  "dicaProva": "Sem efeito jurídico próprio = fato."
},

"autoral:4:1.1.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um documento assinado por autoridade não",
  "gabarito": "A",
  "ideiaCentral": "Para classificar como ato administrativo, verifica-se se há manifestação jurídica com efeitos próprios.",
  "aprofundada": "A classificação depende do conteúdo e dos efeitos: a manifestação jurídica pode configurar ato administrativo, enquanto o simples registro de operação pode apenas documentar um fato material.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Documento assinado",
    "colunas": [
      "Ato administrativo",
      "Registro de fato"
    ],
    "itens": [
      {
        "titulo": "Conteúdo",
        "valores": [
          "Manifestação jurídica",
          "Descrição de operação material"
        ]
      },
      {
        "titulo": "Efeito",
        "valores": [
          "Cria, modifica ou extingue situação",
          "Nenhum efeito jurídico próprio"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a assinatura, isoladamente, não define a natureza do documento.",
  "alternativas": {
    "A": "Correta. Verificar se há manifestação jurídica com efeitos próprios ou apenas registro.",
    "B": "Errada. Nem toda assinatura constitui ato válido.",
    "C": "Errada. Nem todo registro é contrato.",
    "D": "Errada. O conteúdo importa, e não só a forma.",
    "E": "Errada. Não é classificado automaticamente como regulamento."
  },
  "exemplo": "Um relatório de obra apenas registra o que foi feito.",
  "dicaProva": "Conteúdo e efeitos, e não a assinatura."
},

"autoral:4:1.1.5.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma autoridade competente concede autori",
  "gabarito": "A",
  "ideiaCentral": "Ato administrativo é manifestação da Administração, sob regime público, para produzir efeitos jurídicos.",
  "aprofundada": "Ato administrativo é a manifestação jurídica da Administração, ou de quem exerça função administrativa, capaz de produzir efeitos. A Lei nº 9.784/1999, art. 50, prevê hipóteses de motivação dos atos administrativos no âmbito federal.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Conceito de ato administrativo",
    "itens": [
      "Agente competente",
      "Manifestação sob regime público",
      "Produz efeitos jurídicos",
      "Sujeita-se à motivação (art. 50)"
    ]
  },
  "porQueGabarito": "Porque a autorização altera a situação jurídica do interessado.",
  "alternativas": {
    "A": "Correta. Manifestação da Administração sob regime público, para produzir efeitos.",
    "B": "Errada. Operação física sem decisão é fato.",
    "C": "Errada. Acordo entre particulares não é ato administrativo.",
    "D": "Errada. Atividade legislativa é do Legislativo.",
    "E": "Errada. Sentença é ato jurisdicional."
  },
  "exemplo": "Autorização para evento é ato administrativo.",
  "dicaProva": "Ato = vontade jurídica do Estado."
},

"autoral:4:1.1.5.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um candidato afirma que todo ato adminis",
  "gabarito": "A",
  "ideiaCentral": "Atos administrativos podem ser unilaterais; contratos pressupõem acordo de vontades.",
  "aprofundada": "Atos administrativos podem ser unilaterais e produzir efeitos jurídicos; contratos administrativos decorrem de acordo de vontades e têm disciplina própria.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Ato e contrato",
    "colunas": [
      "Ato administrativo",
      "Contrato administrativo"
    ],
    "itens": [
      {
        "titulo": "Vontade",
        "valores": [
          "Pode ser unilateral",
          "Acordo de vontades"
        ]
      },
      {
        "titulo": "Regime",
        "valores": [
          "Direito administrativo",
          "Direito administrativo e lei de contratos"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o ato não exige acordo.",
  "alternativas": {
    "A": "Correta. Incorreta; atos podem ser unilaterais.",
    "B": "Errada. Ato e contrato não são sinônimos.",
    "C": "Errada. Não vale só para atos vinculados.",
    "D": "Errada. A Administração celebra contratos.",
    "E": "Errada. Assinatura do servidor não muda isso."
  },
  "exemplo": "A multa é ato unilateral; o contrato de obra é bilateral.",
  "dicaProva": "Ato: unilateral. Contrato: bilateral."
},

"autoral:4:1.1.5.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um ato administrativo é impugnado por fa",
  "gabarito": "A",
  "ideiaCentral": "A motivação em atos federais tem referência no art. 50 da Lei nº 9.784/1999.",
  "aprofundada": "O art. 50 da Lei nº 9.784/1999 enumera os atos que devem ser motivados no processo administrativo federal. Para outros entes, deve-se consultar a legislação local correspondente.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Motivação",
    "itens": [
      "Ato exige exposição dos fundamentos",
      "Falta de motivação",
      "Art. 50 da Lei nº 9.784/1999",
      "Vício do ato"
    ]
  },
  "porQueGabarito": "Porque o art. 50 trata dos atos que devem ser motivados.",
  "alternativas": {
    "A": "Correta. Art. 50 da Lei nº 9.784/1999.",
    "B": "Errada. O art. 4º do CP trata do tempo do crime.",
    "C": "Errada. O art. 78 do CTN define poder de polícia.",
    "D": "Errada. O art. 121 do CC trata da condição.",
    "E": "Errada. O art. 5º da Lei nº 8.429 trata de reparação."
  },
  "exemplo": "A negativa de recurso sem explicar as razões fere o art. 50.",
  "dicaProva": "Art. 50 = motivação."
},

"autoral:4:1.1.5.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma autoridade sem atribuição legal prat",
  "gabarito": "A",
  "ideiaCentral": "A falta de atribuição legal vicia a competência.",
  "aprofundada": "Competência é o poder legal atribuído ao agente para praticar o ato. A falta de atribuição vicia esse elemento, ainda que objeto e finalidade sejam lícitos.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Elementos do ato",
    "itens": [
      "Competência",
      "Finalidade",
      "Forma",
      "Motivo",
      "Objeto"
    ]
  },
  "porQueGabarito": "Porque a autoridade não tinha atribuição legal.",
  "alternativas": {
    "A": "Correta. Competência.",
    "B": "Errada. O objeto era permitido.",
    "C": "Errada. A finalidade era pública.",
    "D": "Errada. O motivo não é o ponto.",
    "E": "Errada. A forma não é o ponto."
  },
  "exemplo": "Um fiscal municipal que multa em matéria estadual age sem competência.",
  "dicaProva": "CO-FI-FOR-MO-OB."
},

"autoral:4:1.1.5.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma licença é formalmente concedida pela",
  "gabarito": "A",
  "ideiaCentral": "Usar a licença para perseguir alguém vicia a finalidade (desvio de finalidade).",
  "aprofundada": "A finalidade do ato deve corresponder ao interesse público definido pela norma. O uso do poder para perseguição configura desvio de finalidade, ainda que outros elementos pareçam regulares.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Desvio de finalidade",
    "itens": [
      "Ato formalmente regular",
      "Autoridade competente",
      "Uso para fim privado ou perseguição",
      "Vício de finalidade"
    ]
  },
  "porQueGabarito": "Porque o ato foi usado com objetivo diverso do interesse público.",
  "alternativas": {
    "A": "Correta. Finalidade, por desvio.",
    "B": "Errada. A competência existe.",
    "C": "Errada. A forma não é o vício.",
    "D": "Errada. O objeto pode ser possível.",
    "E": "Errada. O vício está no objetivo real, e não só no motivo."
  },
  "exemplo": "Cassar a licença de um desafeto sem motivo legítimo.",
  "dicaProva": "Desvio de finalidade = abuso de poder."
},

"autoral:4:1.1.5.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um ato é praticado com base em fato que ",
  "gabarito": "A",
  "ideiaCentral": "O motivo são os pressupostos de fato e de direito do ato.",
  "aprofundada": "Motivo corresponde aos pressupostos de fato e de direito que fundamentam o ato. Se o fato indicado não ocorreu, pode haver vício no motivo; a motivação deve expor as razões quando exigida (Lei nº 9.784/1999, art. 50).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Motivo e motivação",
    "colunas": [
      "Motivo",
      "Motivação"
    ],
    "itens": [
      {
        "titulo": "O que é",
        "valores": [
          "Pressupostos de fato e de direito",
          "Exposição escrita das razões"
        ]
      },
      {
        "titulo": "Vício",
        "valores": [
          "Fato inexistente",
          "Falta ou insuficiência de fundamentos"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o ato se baseou em fato que não ocorreu.",
  "alternativas": {
    "A": "Correta. Motivo.",
    "B": "Errada. Competência não é o ponto.",
    "C": "Errada. A forma escrita não é o vício.",
    "D": "Errada. A finalidade se liga ao fim, e não ao fato.",
    "E": "Errada. O objeto não é o ponto."
  },
  "exemplo": "Multar por obra inexistente tem motivo falso.",
  "dicaProva": "Motivo = fato e direito."
},

"autoral:4:1.1.5.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um ato administrativo é presumido válido",
  "gabarito": "A",
  "ideiaCentral": "A presunção de legitimidade é relativa e admite prova em contrário.",
  "aprofundada": "A presunção de legitimidade e veracidade é relativa, não impede contestação nem controle. A Administração permanece vinculada ao art. 37 da CF e às regras de motivação aplicáveis.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Presunção de legitimidade",
    "itens": [
      "Ato é presumido válido",
      "Interessado prova a ilegalidade",
      "Presunção cai",
      "Ato submetido a controle"
    ]
  },
  "porQueGabarito": "Porque a presunção é relativa.",
  "alternativas": {
    "A": "Correta. Relativa; o ato pode ser controlado.",
    "B": "Errada. Não é absoluta.",
    "C": "Errada. A Administração deve demonstrar fundamentos quando exigido.",
    "D": "Errada. A presunção não valida ato ilegal.",
    "E": "Errada. Não elimina o controle judicial."
  },
  "exemplo": "A multa presumida legítima pode ser anulada se provada a ilegalidade.",
  "dicaProva": "Presunção relativa (juris tantum)."
},

"autoral:4:1.1.5.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um órgão afirma que todo ato administrat",
  "gabarito": "A",
  "ideiaCentral": "Autoexecutoriedade não está presente em todos os atos.",
  "aprofundada": "Imperatividade impõe obrigações independentemente da concordância; autoexecutoriedade é atributo distinto e não existe em todos os atos. Sua incidência depende de previsão legal ou de situação admitida pelo ordenamento.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Atributos",
    "colunas": [
      "Imperatividade",
      "Autoexecutoriedade"
    ],
    "itens": [
      {
        "titulo": "O que permite",
        "valores": [
          "Impor obrigação unilateralmente",
          "Executar sem ordem judicial"
        ]
      },
      {
        "titulo": "Presente em",
        "valores": [
          "Atos que impõem obrigações",
          "Só com previsão legal ou situação admitida"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque são atributos distintos.",
  "alternativas": {
    "A": "Correta. Incorreta; a autoexecutoriedade depende de previsão legal ou situação admitida.",
    "B": "Errada. Os dois não são idênticos.",
    "C": "Errada. A forma escrita não define o atributo.",
    "D": "Errada. Atos podem, em certas hipóteses, ser executados diretamente.",
    "E": "Errada. A discordância do administrado não muda isso."
  },
  "exemplo": "Apreensão de mercadoria estragada pode ser executada pelo fiscal imediatamente.",
  "dicaProva": "Imperatividade ≠ autoexecutoriedade."
},

"autoral:4:1.1.5.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "A Administração determina unilateralment",
  "gabarito": "A",
  "ideiaCentral": "Imperatividade permite impor obrigações unilateralmente.",
  "aprofundada": "Imperatividade é a possibilidade de impor obrigações unilateralmente quando o ato e a lei assim autorizam. Ela não se confunde com autoexecutoriedade.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Imperatividade",
    "itens": [
      "Administração decide unilateralmente",
      "Dentro da competência legal",
      "Obrigação imposta ao administrado",
      "Independe de concordância"
    ]
  },
  "porQueGabarito": "Porque a imposição sem concordância é imperatividade.",
  "alternativas": {
    "A": "Correta. Imperatividade.",
    "B": "Errada. Tipicidade trata da forma prevista em lei.",
    "C": "Errada. Autoexecutoriedade não existe em qualquer hipótese.",
    "D": "Errada. Presunção de veracidade não impõe obrigações.",
    "E": "Errada. Consensualidade é contrária à imposição."
  },
  "exemplo": "A ordem de demolição de obra irregular obriga independentemente da vontade do dono.",
  "dicaProva": "Imperatividade = impor sem consentimento."
},

"autoral:4:1.1.5.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma licença dirigida a pessoa determinad",
  "gabarito": "A",
  "ideiaCentral": "A licença para pessoa determinada, com requisitos em lei, é ato individual e vinculado.",
  "aprofundada": "Os atos podem ser classificados por critérios diferentes. Pelo destinatário, a licença descrita é individual; se a lei fixa os requisitos e não deixa margem de escolha, é vinculada.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Classificações da licença",
    "colunas": [
      "Critério",
      "Classificação"
    ],
    "itens": [
      {
        "titulo": "Destinatário",
        "valores": [
          "Individual"
        ]
      },
      {
        "titulo": "Margem de escolha",
        "valores": [
          "Vinculada"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a licença tem destinatário determinado e requisitos definidos em lei.",
  "alternativas": {
    "A": "Correta. Individual e vinculada.",
    "B": "Errada. Não é geral nem necessariamente discricionária.",
    "C": "Errada. Não é interna e complexa em qualquer hipótese.",
    "D": "Errada. Não é normativa e composta.",
    "E": "Errada. Não é sempre revogável por conveniência."
  },
  "exemplo": "Quem cumpre os requisitos tem direito à licença; não há escolha da autoridade.",
  "dicaProva": "Licença: individual e vinculada."
},

"autoral:4:1.1.5.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um ato cuja formação depende da manifest",
  "gabarito": "A",
  "ideiaCentral": "Ato complexo forma-se pela conjugação de vontades de órgãos distintos.",
  "aprofundada": "Ato complexo forma-se pela conjugação de vontades de órgãos distintos; ato simples decorre de uma manifestação orgânica. A classificação por formação não determina, por si só, se o ato é vinculado ou discricionário.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Formação da vontade",
    "colunas": [
      "Simples",
      "Complexo",
      "Composto"
    ],
    "itens": [
      {
        "titulo": "Manifestações",
        "valores": [
          "Um órgão",
          "Vários órgãos, formando um único ato",
          "Duas vontades em um ato principal e um acessório"
        ]
      },
      {
        "titulo": "Exemplo",
        "valores": [
          "Portaria de um só órgão",
          "Nomeação por dois órgãos em conjunto",
          "Ato principal que depende de visto"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque depende da manifestação conjunta de órgãos distintos.",
  "alternativas": {
    "A": "Correta. Complexo.",
    "B": "Errada. Simples depende de um só órgão.",
    "C": "Errada. Individual é critério de destinatário.",
    "D": "Errada. Interno é critério de alcance.",
    "E": "Errada. A formação não determina a vinculação."
  },
  "exemplo": "Nomeação feita em conjunto por dois órgãos.",
  "dicaProva": "Complexo: vários órgãos, um ato."
},

"autoral:4:1.1.5.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um ato é dirigido a uma pessoa, produz e",
  "gabarito": "A",
  "ideiaCentral": "Um mesmo ato pode receber várias classificações, por critérios diferentes.",
  "aprofundada": "As classificações usam critérios distintos, como destinatários, alcance, margem de escolha e formação, e um mesmo ato pode receber várias classificações simultaneamente.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Critérios",
    "colunas": [
      "Critério",
      "Resultado"
    ],
    "itens": [
      {
        "titulo": "Destinatário",
        "valores": [
          "Individual"
        ]
      },
      {
        "titulo": "Alcance",
        "valores": [
          "Externo"
        ]
      },
      {
        "titulo": "Margem de escolha",
        "valores": [
          "Vinculado"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque cada critério analisa um aspecto diferente do ato.",
  "alternativas": {
    "A": "Correta. Sim; critérios diferentes podem coexistir.",
    "B": "Errada. Não há classificação única universal.",
    "C": "Errada. Não é apenas para ato normativo.",
    "D": "Errada. Ato individual pode ser vinculado.",
    "E": "Errada. O alcance externo não elimina as outras categorias."
  },
  "exemplo": "Uma licença é individual, externa e vinculada ao mesmo tempo.",
  "dicaProva": "Cada critério dá uma classificação."
},

"autoral:4:1.1.5.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "A Administração constata ilegalidade em ",
  "gabarito": "A",
  "ideiaCentral": "Ato ilegal deve ser anulado pela Administração (autotutela).",
  "aprofundada": "A Administração deve anular os atos ilegais, conforme o art. 53 da Lei nº 9.784/1999, no âmbito federal, e a Súmula 473 do STF. Revogação refere-se a ato válido que deixou de ser conveniente ou oportuno.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Anulação e revogação",
    "colunas": [
      "Anulação",
      "Revogação"
    ],
    "itens": [
      {
        "titulo": "Motivo",
        "valores": [
          "Ilegalidade",
          "Conveniência e oportunidade"
        ]
      },
      {
        "titulo": "Ato",
        "valores": [
          "Ilegal",
          "Válido"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a ilegalidade leva à anulação.",
  "alternativas": {
    "A": "Correta. Anulação do ato ilegal.",
    "B": "Errada. Revogação não se aplica ao ato ilegal.",
    "C": "Errada. Convalidação não é obrigatória qualquer que seja o vício.",
    "D": "Errada. A suspensão permanente sem motivação é ilegal.",
    "E": "Errada. A Administração não faz revisão judicial."
  },
  "exemplo": "Servidor nomeado sem concurso: o ato é anulado.",
  "dicaProva": "Anula ilegal; revoga inconveniente."
},

"autoral:4:1.1.5.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um ato é legal, mas deixou de ser conven",
  "gabarito": "A",
  "ideiaCentral": "Ato legal, mas inconveniente, pode ser revogado por conveniência e oportunidade.",
  "aprofundada": "A revogação incide sobre ato válido por razões de mérito administrativo; a anulação, por ilegalidade. A distinção consta da Súmula 473 do STF e, no âmbito federal, da Lei nº 9.784/1999.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Revogação",
    "itens": [
      "Ato legal",
      "Deixou de ser conveniente",
      "Sem direito adquirido que impeça",
      "Revogação respeitados os efeitos jurídicos"
    ]
  },
  "porQueGabarito": "Porque não há ilegalidade, apenas mudança de conveniência.",
  "alternativas": {
    "A": "Correta. Revogação, respeitados competência e efeitos jurídicos.",
    "B": "Errada. Não há ilegalidade a justificar a anulação.",
    "C": "Errada. Cassação não é consequência automática.",
    "D": "Errada. Não se convalida por vício de finalidade.",
    "E": "Errada. A autoridade administrativa não anula judicialmente."
  },
  "exemplo": "Autorização de feira livre revogada por mudança de política urbana.",
  "dicaProva": "Revoga: legal e inconveniente."
},

"autoral:4:1.1.5.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "A Administração federal pretende anular ",
  "gabarito": "A",
  "ideiaCentral": "Há prazo decadencial de cinco anos para anular ato favorável, salvo má-fé (Lei nº 9.784/1999, art. 54).",
  "aprofundada": "O art. 54 da Lei nº 9.784/1999 prevê, no âmbito federal, decadência de cinco anos para anular atos favoráveis, salvo comprovada má-fé. Para estados e municípios, deve-se conferir a legislação própria.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Decadência administrativa",
    "itens": [
      "Ato favorável ao destinatário",
      "Prazo de cinco anos",
      "Salvo comprovada má-fé",
      "Sem má-fé: perda do direito de anular"
    ]
  },
  "porQueGabarito": "Porque o art. 54 limita a autotutela pelo decurso do tempo.",
  "alternativas": {
    "A": "Correta. Prazo decadencial de cinco anos, ressalvada a má-fé.",
    "B": "Errada. Nem todo ato pode ser anulado a qualquer tempo.",
    "C": "Errada. Não se trata de prescrição penal.",
    "D": "Errada. Não há revogação automática em um ano.",
    "E": "Errada. A autotutela existe, mas tem prazo."
  },
  "exemplo": "Benefício concedido de boa-fé há mais de cinco anos não pode ser anulado, em regra.",
  "dicaProva": "5 anos, salvo má-fé."
},

"autoral:4:1.1.6#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "O Estado delega a uma concessionária a o",
  "gabarito": "A",
  "ideiaCentral": "A prestação pode ser delegada, mas o poder concedente mantém regulação e fiscalização.",
  "aprofundada": "O art. 175 da CF prevê a prestação direta ou delegada de serviços públicos; a Lei nº 8.987/1995 disciplina concessões e permissões, sem eliminar as atribuições do poder concedente.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Concessão",
    "colunas": [
      "Poder concedente",
      "Concessionária"
    ],
    "itens": [
      {
        "titulo": "Papel",
        "valores": [
          "Regula e fiscaliza",
          "Executa o serviço"
        ]
      },
      {
        "titulo": "Titularidade",
        "valores": [
          "Mantém",
          "Não recebe definitivamente"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a delegação não transfere a titularidade nem as funções de regulação.",
  "alternativas": {
    "A": "Correta. Delegada, mas com regulação e fiscalização do poder concedente.",
    "B": "Errada. Não transfere definitivamente a titularidade.",
    "C": "Errada. O Estado mantém responsabilidade regulatória.",
    "D": "Errada. O serviço continua público.",
    "E": "Errada. A concessionária não legisla."
  },
  "exemplo": "Empresa de ônibus concessionária atua sob fiscalização do município.",
  "dicaProva": "Delega a execução, não a titularidade."
},

"autoral:4:1.1.6#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma empresa privada presta serviço públi",
  "gabarito": "A",
  "ideiaCentral": "A concessionária executa serviço público delegado, sob regime e controle de lei e contrato.",
  "aprofundada": "A concessão delega a execução do serviço e não elimina sua natureza pública nem os deveres de regulação e fiscalização. A Lei nº 8.987/1995, art. 1º, disciplina o regime de concessões e permissões.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Execução delegada",
    "itens": [
      "Concessão por contrato",
      "Empresa privada executa",
      "Regime e controle de lei e contrato",
      "Natureza pública do serviço preservada"
    ]
  },
  "porQueGabarito": "Porque a delegação é da execução, e não da titularidade.",
  "alternativas": {
    "A": "Correta. Execução delegada sob regime e controle definidos em lei e contrato.",
    "B": "Errada. Não transfere titularidade e função regulatória.",
    "C": "Errada. Há dever de continuidade e fiscalização.",
    "D": "Errada. Não depende de a empresa ser estatal.",
    "E": "Errada. Os usuários têm direitos."
  },
  "exemplo": "A concessionária de energia presta serviço público.",
  "dicaProva": "Concessão: execução privada, serviço público."
},

"autoral:4:1.1.6#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um usuário reclama que o serviço concedi",
  "gabarito": "A",
  "ideiaCentral": "O serviço concedido deve ser adequado: regular, contínuo e eficiente (Lei nº 8.987/1995, art. 6º).",
  "aprofundada": "O art. 6º da Lei nº 8.987/1995 exige serviço adequado, com regularidade, continuidade, eficiência, segurança e atualidade, observadas as condições legais.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Serviço adequado (art. 6º)",
    "itens": [
      "Regularidade",
      "Continuidade",
      "Eficiência",
      "Segurança e atualidade"
    ]
  },
  "porQueGabarito": "Porque o usuário reclama de irregularidade, e o art. 6º exige serviço adequado.",
  "alternativas": {
    "A": "Correta. Adequação e prestação regular, contínua e eficiente.",
    "B": "Errada. A concessionária se submete a controle público.",
    "C": "Errada. Não pode interromper sem observar a lei.",
    "D": "Errada. Não há exclusividade a usuários escolhidos.",
    "E": "Errada. O contrato não elimina deveres."
  },
  "exemplo": "Interrupções frequentes sem justificativa violam o dever de continuidade.",
  "dicaProva": "Serviço adequado: regular, contínuo, eficiente, seguro, atual."
},

"autoral:4:1.1.6.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma atividade destinada a atender necess",
  "gabarito": "A",
  "ideiaCentral": "Serviço público é a atividade para atender necessidade coletiva, prestada diretamente ou por delegação (art. 175).",
  "aprofundada": "O art. 175 da CF atribui ao poder público a prestação de serviços públicos, diretamente ou mediante concessão ou permissão, observada a lei.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Prestação do serviço público",
    "colunas": [
      "Direta",
      "Delegada"
    ],
    "itens": [
      {
        "titulo": "Quem presta",
        "valores": [
          "Estado",
          "Concessionária ou permissionária"
        ]
      },
      {
        "titulo": "Base",
        "valores": [
          "Art. 175",
          "Art. 175 e Lei nº 8.987/1995"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a atividade de interesse coletivo atribuída ao Estado é serviço público.",
  "alternativas": {
    "A": "Correta. Serviço público.",
    "B": "Errada. Poder disciplinar não é o instituto.",
    "C": "Errada. Não há atividade jurisdicional privada.",
    "D": "Errada. Contrato estatutário não é o foco.",
    "E": "Errada. Poder hierárquico entre particulares não existe."
  },
  "exemplo": "Distribuição de água é serviço público.",
  "dicaProva": "Art. 175: direto ou delegado."
},

"autoral:4:1.1.6.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma concessionária executa serviço públi",
  "gabarito": "A",
  "ideiaCentral": "Prestação delegada não transfere automaticamente a titularidade estatal do serviço.",
  "aprofundada": "A Lei nº 8.987/1995 disciplina a concessão como delegação da prestação; a titularidade e as competências públicas não se transferem automaticamente ao concessionário.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Titularidade e execução",
    "colunas": [
      "Titular",
      "Concessionária"
    ],
    "itens": [
      {
        "titulo": "Quem é",
        "valores": [
          "Poder público",
          "Quem executa por conta e risco"
        ]
      },
      {
        "titulo": "Fiscalização",
        "valores": [
          "Mantém",
          "Sujeita-se"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o concessionário executa, mas não adquire a titularidade.",
  "alternativas": {
    "A": "Correta. Delegação não significa transferência da titularidade.",
    "B": "Errada. A concessionária não assume a titularidade constitucional.",
    "C": "Errada. O serviço continua sujeito a normas públicas.",
    "D": "Errada. A delegação não elimina a fiscalização.",
    "E": "Errada. A empresa não altera livremente as condições legais."
  },
  "exemplo": "A concessionária de pedágio opera a rodovia, mas o Estado é o titular.",
  "dicaProva": "Delegar execução ≠ transferir titularidade."
},

"autoral:4:1.1.6.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "O Estado presta diretamente um serviço p",
  "gabarito": "A",
  "ideiaCentral": "A prestação direta pelo Estado é compatível com o art. 175.",
  "aprofundada": "O art. 175 da CF prevê que incumbe ao poder público prestar serviços diretamente ou sob regime de concessão ou permissão, na forma da lei.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Prestação direta",
    "itens": [
      "Estado presta por seus órgãos",
      "Sem concessão a particular",
      "Compatível com o art. 175",
      "Princípios do art. 37 permanecem"
    ]
  },
  "porQueGabarito": "Porque o art. 175 admite prestação direta ou delegada.",
  "alternativas": {
    "A": "Correta. Compatível com o art. 175.",
    "B": "Errada. Não é proibida.",
    "C": "Errada. Não transforma o órgão em empresa privada.",
    "D": "Errada. Não afasta o art. 37.",
    "E": "Errada. Não elimina a titularidade estatal."
  },
  "exemplo": "Hospital público estadual presta serviço de saúde diretamente.",
  "dicaProva": "Direto ou delegado."
},

"autoral:4:1.1.6.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma concessionária presta o serviço com ",
  "gabarito": "A",
  "ideiaCentral": "Interrupções frequentes e injustificadas violam o serviço adequado do art. 6º.",
  "aprofundada": "O art. 6º da Lei nº 8.987/1995 define serviço adequado e inclui regularidade e continuidade, sem prejuízo das hipóteses legais de interrupção.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Serviço adequado",
    "itens": [
      "Interrupções frequentes sem justificativa",
      "Art. 6º da Lei nº 8.987/1995",
      "Regularidade e continuidade",
      "Concessionária descumpre o dever"
    ]
  },
  "porQueGabarito": "Porque o parâmetro aplicável é o conceito de serviço adequado.",
  "alternativas": {
    "A": "Correta. Serviço adequado do art. 6º, incluindo regularidade e continuidade.",
    "B": "Errada. Não há liberdade irrestrita para interromper.",
    "C": "Errada. Os deveres permanecem após o contrato.",
    "D": "Errada. A empresa não revoga a lei.",
    "E": "Errada. A continuidade se aplica às concessões."
  },
  "exemplo": "A concessionária de água não pode cortar o serviço sem hipótese legal.",
  "dicaProva": "Art. 6º: serviço adequado."
},

"autoral:4:1.1.6.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Qual conjunto apresenta características ",
  "gabarito": "A",
  "ideiaCentral": "O serviço adequado tem regularidade, continuidade, eficiência, segurança, atualidade, generalidade, cortesia e modicidade tarifária.",
  "aprofundada": "O art. 6º, § 1º, da Lei nº 8.987/1995 enumera as características do serviço adequado: regularidade, continuidade, eficiência, segurança, atualidade, generalidade, cortesia e modicidade das tarifas.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Características do serviço adequado",
    "itens": [
      "Regularidade e continuidade",
      "Eficiência e segurança",
      "Atualidade e generalidade",
      "Cortesia e modicidade das tarifas"
    ]
  },
  "porQueGabarito": "Porque a alternativa A reproduz o rol do art. 6º, § 1º.",
  "alternativas": {
    "A": "Correta. Rol do art. 6º, § 1º.",
    "B": "Errada. Descontinuidade e atendimento seletivo contrariam o serviço adequado.",
    "C": "Errada. Não há gratuidade obrigatória nem ausência de fiscalização.",
    "D": "Errada. O lucro não é o único critério.",
    "E": "Errada. Discriminação entre usuários é vedada."
  },
  "exemplo": "Tarifa módica é característica legal, e não favor da concessionária.",
  "dicaProva": "Rol do art. 6º, § 1º."
},

"autoral:4:1.1.6.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um usuário afirma que continuidade imped",
  "gabarito": "A",
  "ideiaCentral": "A continuidade admite interrupções apenas nas hipóteses legais.",
  "aprofundada": "O art. 6º da Lei nº 8.987/1995 inclui a continuidade entre as características do serviço adequado, mas prevê hipóteses legais de interrupção, cujos requisitos devem ser observados.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Continuidade",
    "colunas": [
      "Regra",
      "Exceção"
    ],
    "itens": [
      {
        "titulo": "Serviço",
        "valores": [
          "Contínuo",
          "Interrupção só nas hipóteses legais"
        ]
      },
      {
        "titulo": "Condição",
        "valores": [
          "—",
          "Requisitos legais, como aviso prévio"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a continuidade não é absoluta, mas a interrupção depende de hipótese legal.",
  "alternativas": {
    "A": "Correta. Há continuidade, com hipóteses legais específicas de interrupção.",
    "B": "Errada. A continuidade é prevista para concessões.",
    "C": "Errada. Interrupção sem aviso ou fundamento não é válida.",
    "D": "Errada. A concessionária não decide livremente.",
    "E": "Errada. O princípio não elimina o contrato."
  },
  "exemplo": "Corte por inadimplência exige aviso prévio e observância da lei.",
  "dicaProva": "Continuidade com exceções legais."
},

"autoral:4:1.1.7#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante serviço público, agente estatal ",
  "gabarito": "A",
  "ideiaCentral": "Na responsabilidade objetiva, examinam-se dano e nexo causal com a atuação do agente nessa qualidade.",
  "aprofundada": "O art. 37, § 6º, da CF prevê a responsabilidade das pessoas jurídicas de direito público e das prestadoras de serviço público pelos danos causados por agentes nessa qualidade. Examinam-se dano e nexo, sem prejuízo de excludentes.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Responsabilidade objetiva",
    "itens": [
      "Atuação do agente nessa qualidade",
      "Dano",
      "Nexo causal",
      "Dever de indenizar, salvo excludentes"
    ]
  },
  "porQueGabarito": "Porque a vítima não precisa provar culpa individual, como regra.",
  "alternativas": {
    "A": "Correta. Dano e nexo causal, sem exigir prova de culpa individual.",
    "B": "Errada. Dolo do agente não é exigido nessa relação.",
    "C": "Errada. Condenação criminal não é requisito.",
    "D": "Errada. A intenção da vítima não importa.",
    "E": "Errada. Culpa da Administração não é sempre necessária."
  },
  "exemplo": "Paciente lesionado em hospital público pode ser indenizado pelo Estado.",
  "dicaProva": "Objetiva: dano + nexo."
},

"autoral:4:1.1.7#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após indenizar a vítima, o Estado preten",
  "gabarito": "A",
  "ideiaCentral": "O regresso contra o agente exige dolo ou culpa.",
  "aprofundada": "O art. 37, § 6º, assegura a ação regressiva contra o agente nos casos de dolo ou culpa. A responsabilidade perante a vítima e o regresso contra o agente são planos distintos.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Dois planos",
    "colunas": [
      "Perante a vítima",
      "Regresso contra o agente"
    ],
    "itens": [
      {
        "titulo": "Quem responde",
        "valores": [
          "Pessoa jurídica",
          "Agente responsável"
        ]
      },
      {
        "titulo": "Natureza",
        "valores": [
          "Objetiva",
          "Subjetiva: dolo ou culpa"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o regresso depende do elemento subjetivo do agente.",
  "alternativas": {
    "A": "Correta. Dolo ou culpa do agente.",
    "B": "Errada. O agente responde de forma subjetiva, com apuração.",
    "C": "Errada. Improbidade não é exigida em qualquer caso.",
    "D": "Errada. É preciso nexo causal.",
    "E": "Errada. Dolo da vítima não é o requisito."
  },
  "exemplo": "O Estado paga a vítima e cobra do policial que agiu com dolo.",
  "dicaProva": "Vítima: objetiva. Regresso: subjetiva."
},

"autoral:4:1.1.7#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "A vítima demonstra dano, mas não há rela",
  "gabarito": "A",
  "ideiaCentral": "Sem nexo causal com a atuação do agente, não há responsabilidade objetiva.",
  "aprofundada": "O art. 37, § 6º, não elimina a necessidade de nexo entre a atuação do agente nessa qualidade e o dano, e as causas excludentes também devem ser examinadas.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Nexo causal",
    "itens": [
      "Dano existe",
      "Atuação do agente nessa qualidade?",
      "Sem nexo: sem responsabilidade objetiva",
      "Examinar excludentes"
    ]
  },
  "porQueGabarito": "Porque a existência do dano não basta.",
  "alternativas": {
    "A": "Correta. É preciso examinar o nexo e as excludentes.",
    "B": "Errada. O Estado não responde por todo dano no território.",
    "C": "Errada. O nexo é relevante.",
    "D": "Errada. A vítima não precisa provar dolo em todos os casos.",
    "E": "Errada. Não depende de condenação penal."
  },
  "exemplo": "Dano causado por servidor em momento de folga e sem relação com a função não gera responsabilidade do Estado.",
  "dicaProva": "Dano sem nexo = sem dever de indenizar."
},

"autoral:4:1.1.8#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma autoridade invoca prerrogativas públ",
  "gabarito": "A",
  "ideiaCentral": "O regime jurídico administrativo combina prerrogativas e sujeições.",
  "aprofundada": "O regime jurídico administrativo equilibra prerrogativas públicas e sujeições legais. A Administração continua vinculada aos princípios do art. 37 da CF e sujeita a controle.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Regime jurídico administrativo",
    "colunas": [
      "Prerrogativas",
      "Sujeições"
    ],
    "itens": [
      {
        "titulo": "Exemplo",
        "valores": [
          "Presunção de legitimidade, imperatividade",
          "Legalidade, motivação, controle"
        ]
      },
      {
        "titulo": "Finalidade",
        "valores": [
          "Atender ao interesse público",
          "Proteger direitos e limitar o poder"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque prerrogativas não tornam a Administração imune à lei.",
  "alternativas": {
    "A": "Correta. Prerrogativas com sujeições, limites e controles.",
    "B": "Errada. As prerrogativas não tornam a Administração imune à lei.",
    "C": "Errada. O interesse público não elimina direitos fundamentais.",
    "D": "Errada. O regime tem deveres.",
    "E": "Errada. O controle é compatível com a atuação administrativa."
  },
  "exemplo": "A Administração pode impor obrigações, mas precisa de lei e está sujeita a controle.",
  "dicaProva": "Prerrogativas + sujeições."
},

"autoral:4:1.1.8#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma medida restritiva é adequada ao obje",
  "gabarito": "A",
  "ideiaCentral": "A proporcionalidade limita medidas que impõem sacrifício maior que o necessário.",
  "aprofundada": "As prerrogativas administrativas não autorizam medidas excessivas. A atuação deve observar a finalidade, a proporcionalidade e os princípios constitucionais do art. 37.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Proporcionalidade",
    "itens": [
      "Medida adequada ao fim público",
      "Necessária?",
      "Sacrifício excessivo ao particular",
      "Medida desproporcional é inválida"
    ]
  },
  "porQueGabarito": "Porque a medida impõe sacrifício muito superior ao necessário.",
  "alternativas": {
    "A": "Correta. Proporcionalidade, em conjunto com legalidade e finalidade.",
    "B": "Errada. A supremacia do interesse público não é autorização ilimitada.",
    "C": "Errada. Hierarquia não depende desse ponto.",
    "D": "Errada. Não há presunção absoluta de legitimidade.",
    "E": "Errada. Publicidade não substitui motivação."
  },
  "exemplo": "Interditar todo o prédio para corrigir uma irregularidade pequena seria desproporcional.",
  "dicaProva": "Adequação, necessidade e proporcionalidade em sentido estrito."
},

"autoral:4:1.1.8#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um agente afirma que a presunção de legi",
  "gabarito": "A",
  "ideiaCentral": "A presunção de legitimidade é relativa e não impede o controle de legalidade.",
  "aprofundada": "A presunção de legitimidade não é absoluta e não elimina o controle administrativo ou judicial. O regime jurídico administrativo conjuga poderes com sujeições e garantias.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Presunção de legitimidade",
    "colunas": [
      "O que faz",
      "O que não faz"
    ],
    "itens": [
      {
        "titulo": "Efeito",
        "valores": [
          "Presume o ato válido até prova em contrário",
          "Não o torna definitivo"
        ]
      },
      {
        "titulo": "Controle",
        "valores": [
          "Permanece",
          "Não é afastado"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque nenhum ato administrativo é imune ao controle de legalidade.",
  "alternativas": {
    "A": "Correta. Incorreta; a presunção é relativa e o ato é controlável.",
    "B": "Errada. Atos administrativos podem ser revistos.",
    "C": "Errada. Não vale só para atos discricionários.",
    "D": "Errada. Atos administrativos produzem efeitos.",
    "E": "Errada. O interesse público não torna o ato imune."
  },
  "exemplo": "Um ato presumido legítimo pode ser anulado pelo Judiciário se for ilegal.",
  "dicaProva": "Presunção relativa."
},

"autoral:8:5.1.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante uma investigação, a autoridade i",
  "gabarito": "C",
  "ideiaCentral": "Não há crime sem lei anterior que o defina (CF, art. 5º, XXXIX; CP, art. 1º).",
  "aprofundada": "A anterioridade da lei penal impede punir fato que, ao tempo da conduta, não era definido como crime. Reprovação social e analogia em prejuízo do acusado não substituem a lei, e a lei nova que criminaliza a conduta não retroage.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Anterioridade",
    "itens": [
      "Conduta praticada",
      "Sem lei anterior que a defina",
      "Lei posterior a criminaliza",
      "Fato anterior não pode ser punido"
    ]
  },
  "porQueGabarito": "Porque sem lei anterior não há crime, nem pena sem prévia cominação legal.",
  "alternativas": {
    "A": "Errada. Reprovação social não substitui a lei.",
    "B": "Errada. Analogia não cria crime em prejuízo do acusado.",
    "C": "Correta. Não havia lei anterior definindo o crime.",
    "D": "Errada. O início da investigação não altera a anterioridade.",
    "E": "Errada. A exigência vale também para a multa."
  },
  "exemplo": "Uma nova lei que crie crime não alcança o fato de ontem.",
  "dicaProva": "Nullum crimen, nulla poena sine lege."
},

"autoral:8:5.1.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Na data de um crime, a lei previa pena d",
  "gabarito": "B",
  "ideiaCentral": "A lei penal mais gravosa não retroage (CF, art. 5º, XL).",
  "aprofundada": "A existência anterior do crime não autoriza agravar retroativamente a pena. O início do processo, a gravidade do caso e a concordância da vítima não afastam a irretroatividade da lei mais severa (CP, arts. 1º e 2º).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Sucessão de leis penais",
    "colunas": [
      "Lei mais gravosa",
      "Lei mais benéfica"
    ],
    "itens": [
      {
        "titulo": "Retroage?",
        "valores": [
          "Não",
          "Sim"
        ]
      },
      {
        "titulo": "Fundamento",
        "valores": [
          "CF, art. 5º, XL",
          "CF, art. 5º, XL; CP, art. 2º, p. único"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a pena mais severa não retroage ao fato anterior.",
  "alternativas": {
    "A": "Errada. A tipificação anterior não autoriza agravar.",
    "B": "Correta. A lei mais gravosa não retroage.",
    "C": "Errada. O início do processo não altera a regra.",
    "D": "Errada. A avaliação judicial não afasta a garantia.",
    "E": "Errada. A concordância da vítima é irrelevante."
  },
  "exemplo": "Crime com detenção que passa a ter reclusão: o fato antigo segue com detenção.",
  "dicaProva": "Lei mais grave: só para frente."
},

"autoral:8:5.1.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após a morte de uma pessoa condenada, di",
  "gabarito": "C",
  "ideiaCentral": "A pena não passa da pessoa do condenado, mas a reparação pode alcançar sucessores até o limite da herança (CF, art. 5º, XLV).",
  "aprofundada": "A pena é pessoal. A obrigação de reparar o dano e o perdimento de bens podem ser estendidos aos sucessores, até o limite do patrimônio transferido.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Efeitos da morte do condenado",
    "colunas": [
      "Pena",
      "Reparação do dano"
    ],
    "itens": [
      {
        "titulo": "Passa aos sucessores?",
        "valores": [
          "Não",
          "Sim, até o limite do patrimônio transferido"
        ]
      },
      {
        "titulo": "Base",
        "valores": [
          "Art. 5º, XLV",
          "Art. 5º, XLV"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a Constituição distingue a pena, intransmissível, da reparação, transmissível nos limites da herança.",
  "alternativas": {
    "A": "Errada. A pena privativa de liberdade não se transfere.",
    "B": "Errada. A prisão e a multa não passam integralmente aos herdeiros.",
    "C": "Correta. Reparação até o limite do patrimônio; a pena não passa.",
    "D": "Errada. Efeitos patrimoniais podem atingir sucessores nos limites da herança.",
    "E": "Errada. O pedido da vítima não transfere a pena."
  },
  "exemplo": "O herdeiro responde pela indenização só até o valor da herança recebida.",
  "dicaProva": "Pena: pessoal. Reparação: até o limite da herança."
},

"autoral:8:5.1.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após condenação definitiva, entra em vig",
  "gabarito": "B",
  "ideiaCentral": "A lei que deixa de considerar o fato criminoso cessa a execução e os efeitos penais (abolitio criminis).",
  "aprofundada": "A lei posterior que deixa de considerar o fato como criminoso faz cessar a execução e os efeitos penais da sentença condenatória (CP, art. 2º, caput). O trânsito em julgado não impede esse efeito.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Abolitio criminis",
    "itens": [
      "Condenação definitiva",
      "Lei nova deixa de considerar o fato crime",
      "Cessam execução e efeitos penais",
      "Trânsito em julgado não impede"
    ]
  },
  "porQueGabarito": "Porque a abolitio criminis alcança a condenação anterior.",
  "alternativas": {
    "A": "Errada. O trânsito em julgado não impede a cessação.",
    "B": "Correta. Cessam a execução e os efeitos penais.",
    "C": "Errada. Não há restrição a quem ainda não foi denunciado.",
    "D": "Errada. Não há substituição automática por multa.",
    "E": "Errada. A condenação não se mantém até o fim da pena."
  },
  "exemplo": "Se uma conduta deixa de ser crime, o preso por ela é libertado.",
  "dicaProva": "Abolitio criminis: cessa execução e efeitos penais."
},

"autoral:8:5.1.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa foi definitivamente condenada",
  "gabarito": "A",
  "ideiaCentral": "A lei posterior que reduz a pena alcança o condenado, mesmo após o trânsito em julgado (CP, art. 2º, p. único).",
  "aprofundada": "A lei posterior que de qualquer modo favoreça o agente aplica-se aos fatos anteriores, ainda que decididos por sentença transitada em julgado. Não depende da vítima nem se limita à fase anterior à execução.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Lei posterior mais benéfica",
    "colunas": [
      "Aplica-se",
      "Não é exigido"
    ],
    "itens": [
      {
        "titulo": "Fatos anteriores",
        "valores": [
          "Sim",
          "—"
        ]
      },
      {
        "titulo": "Trânsito em julgado",
        "valores": [
          "Não impede",
          "—"
        ]
      },
      {
        "titulo": "Concordância da vítima",
        "valores": [
          "—",
          "Não"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a lei mais benéfica retroage, mesmo após o trânsito em julgado.",
  "alternativas": {
    "A": "Correta. Alcança o condenado por ser mais benéfica.",
    "B": "Errada. Não alcança apenas fatos futuros.",
    "C": "Errada. Não depende de autorização da vítima.",
    "D": "Errada. Não se limita a quem não iniciou o cumprimento.",
    "E": "Errada. Pode alterar a situação do condenado."
  },
  "exemplo": "Pena reduzida por lei nova: o condenado pede a revisão da pena.",
  "dicaProva": "Lei benéfica retroage sempre."
},

"autoral:8:5.1.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante a vigência de lei penal temporár",
  "gabarito": "B",
  "ideiaCentral": "A lei temporária aplica-se ao fato praticado durante sua vigência (CP, art. 3º).",
  "aprofundada": "A lei temporária ou excepcional aplica-se ao fato praticado durante sua vigência, mesmo depois de decorrido o período ou cessadas as circunstâncias. É a ultratividade, para evitar que a expiração anunciada estimule a prática do crime.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Lei temporária",
    "itens": [
      "Fato praticado na vigência",
      "Lei expira",
      "Fato continua punível",
      "Ultratividade (CP, art. 3º)"
    ]
  },
  "porQueGabarito": "Porque o art. 3º garante a aplicação ao fato praticado durante a vigência.",
  "alternativas": {
    "A": "Errada. A expiração não impede a aplicação.",
    "B": "Correta. A lei aplica-se ao fato, embora decorrido seu período.",
    "C": "Errada. Não exige condenação antes da expiração.",
    "D": "Errada. Não depende da vítima.",
    "E": "Errada. Não vira contravenção."
  },
  "exemplo": "Lei de emergência com prazo: quem a viola responde mesmo depois do prazo.",
  "dicaProva": "Temporária e excepcional: ultrativas."
},

"autoral:8:5.1.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma lei penal nova, mais benéfica, entra",
  "gabarito": "B",
  "ideiaCentral": "A lei posterior mais benéfica retroage, inclusive em processos em curso.",
  "aprofundada": "A lei posterior mais favorável retroage (CF, art. 5º, XL; CP, art. 2º, p. único). A lei do fato não prevalece quando for menos favorável.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Escolha da lei",
    "colunas": [
      "Lei anterior",
      "Lei posterior"
    ],
    "itens": [
      {
        "titulo": "Mais severa",
        "valores": [
          "Prevalece se for a única do fato",
          "Não retroage"
        ]
      },
      {
        "titulo": "Mais benéfica",
        "valores": [
          "Cede",
          "Retroage"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a lei nova mais favorável alcança o fato anterior.",
  "alternativas": {
    "A": "Errada. A lei do fato não prevalece se for mais severa.",
    "B": "Correta. A lei posterior mais benéfica alcança o fato anterior.",
    "C": "Errada. Não depende da vítima.",
    "D": "Errada. Lei nova pode atingir processo em curso.",
    "E": "Errada. A autoridade não escolhe livremente."
  },
  "exemplo": "Quem está sendo processado se beneficia da lei nova mais branda.",
  "dicaProva": "Mais benéfica: retroage."
},

"autoral:8:5.1.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma lei penal excepcional, editada para ",
  "gabarito": "B",
  "ideiaCentral": "A lei excepcional aplica-se ao fato praticado durante sua vigência, mesmo cessada a emergência (CP, art. 3º).",
  "aprofundada": "O art. 3º do CP estabelece a aplicação da lei excepcional ao fato praticado durante sua vigência, mesmo cessadas as circunstâncias que a determinaram.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Lei excepcional",
    "itens": [
      "Lei vigente na emergência",
      "Fato praticado",
      "Emergência cessa",
      "Lei ainda se aplica ao fato"
    ]
  },
  "porQueGabarito": "Porque o art. 3º prevê a ultratividade.",
  "alternativas": {
    "A": "Errada. A cessação não impede a aplicação ao fato anterior.",
    "B": "Correta. Continua aplicável ao fato praticado na vigência.",
    "C": "Errada. Não exige julgamento durante a emergência.",
    "D": "Errada. Não converte em ilícito civil.",
    "E": "Errada. Não depende de nova lei."
  },
  "exemplo": "Lei de calamidade: quem a violou durante a calamidade responde depois.",
  "dicaProva": "Excepcional/temporária = ultrativa."
},

"autoral:8:5.1.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma aeronave privada estrangeira encontr",
  "gabarito": "A",
  "ideiaCentral": "A lei brasileira aplica-se a crime em aeronave estrangeira privada pousada no Brasil (CP, art. 5º, § 2º).",
  "aprofundada": "Considera-se extensão do território nacional, para fins penais, a aeronave de propriedade privada, em território nacional. Por isso, a lei brasileira se aplica ao crime praticado a bordo de aeronave estrangeira privada pousada no país, observadas as ressalvas legais.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Aeronaves e embarcações",
    "colunas": [
      "Públicas ou a serviço do governo",
      "Privadas"
    ],
    "itens": [
      {
        "titulo": "Brasileiras",
        "valores": [
          "Território nacional por extensão, onde estiverem",
          "Território nacional por extensão, em espaço aéreo ou mar brasileiro ou alto-mar"
        ]
      },
      {
        "titulo": "Estrangeiras privadas",
        "valores": [
          "—",
          "Lei brasileira se pousadas ou em mar territorial brasileiro"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a aeronave privada pousada no território nacional se submete à lei brasileira.",
  "alternativas": {
    "A": "Correta. A lei brasileira é aplicável.",
    "B": "Errada. A lei do país de matrícula não é a única aplicável.",
    "C": "Errada. Não exige aeronave pública brasileira.",
    "D": "Errada. A lei brasileira se aplica em hipótese específica.",
    "E": "Errada. Não é tratado como ocorrido em alto-mar."
  },
  "exemplo": "Voo de aeronave privada estrangeira parado em aeroporto brasileiro.",
  "dicaProva": "Pousada no Brasil: lei brasileira."
},

"autoral:8:5.1.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em uma investigação, apurou-se que a açã",
  "gabarito": "A",
  "ideiaCentral": "O tempo do crime é o da ação ou omissão (teoria da atividade, CP, art. 4º).",
  "aprofundada": "O CP adota a teoria da atividade para o tempo do crime: importa o momento da ação ou omissão, ainda que outro seja o do resultado.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Tempo e lugar do crime",
    "colunas": [
      "Tempo (art. 4º)",
      "Lugar (art. 6º)"
    ],
    "itens": [
      {
        "titulo": "Teoria",
        "valores": [
          "Atividade",
          "Ubiquidade"
        ]
      },
      {
        "titulo": "Critério",
        "valores": [
          "Momento da ação ou omissão",
          "Onde houve ação ou resultado"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o tempo se define pela ação, e não pelo resultado.",
  "alternativas": {
    "A": "Correta. O dia 10, momento da ação.",
    "B": "Errada. O resultado não define o tempo do crime.",
    "C": "Errada. A autoridade não escolhe a data.",
    "D": "Errada. A ciência da vítima é irrelevante.",
    "E": "Errada. A instauração do inquérito não define o tempo."
  },
  "exemplo": "Menor de idade na ação que causa a morte depois dos 18 anos continua inimputável.",
  "dicaProva": "Tempo: atividade. Lugar: ubiquidade."
},

"autoral:8:5.1.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um agente, no país X, envia uma substânc",
  "gabarito": "C",
  "ideiaCentral": "O lugar do crime abrange o da ação e o do resultado (teoria da ubiquidade, CP, art. 6º).",
  "aprofundada": "Pelo art. 6º, considera-se praticado o crime no lugar em que ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Ubiquidade",
    "itens": [
      "Ação no país X",
      "Resultado no Brasil",
      "Ambos são lugar do crime",
      "Lei brasileira pode incidir"
    ]
  },
  "porQueGabarito": "Porque a ubiquidade considera ambos os lugares.",
  "alternativas": {
    "A": "Errada. Não se limita ao país X.",
    "B": "Errada. Não se limita ao Brasil.",
    "C": "Correta. Tanto no lugar da ação quanto no do resultado.",
    "D": "Errada. A nacionalidade do agente não define o lugar.",
    "E": "Errada. O local da prisão não define o lugar."
  },
  "exemplo": "Veneno enviado do exterior que mata a vítima no Brasil.",
  "dicaProva": "Ubiquidade: ação e resultado."
},

"autoral:8:5.1.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma conduta é executada no país X, com r",
  "gabarito": "A",
  "ideiaCentral": "O lugar do crime inclui onde o resultado deveria produzir-se, ainda que não ocorra (CP, art. 6º).",
  "aprofundada": "O art. 6º inclui o lugar onde o resultado deveria produzir-se, além do lugar da ação ou omissão. O resultado não precisa ter ocorrido para esse fim.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Resultado pretendido",
    "itens": [
      "Ação no país X",
      "Resultado visado no Brasil",
      "Resultado não ocorre",
      "Brasil também é lugar do crime"
    ]
  },
  "porQueGabarito": "Porque o art. 6º abrange o lugar em que o resultado deveria produzir-se.",
  "alternativas": {
    "A": "Correta. O Brasil, onde o resultado deveria produzir-se.",
    "B": "Errada. Não é só onde o resultado efetivamente ocorreu.",
    "C": "Errada. O resultado não produzido tem relevância.",
    "D": "Errada. O domicílio da vítima não é critério autônomo.",
    "E": "Errada. O lugar do julgamento não substitui os critérios legais."
  },
  "exemplo": "Tentativa de homicídio no Brasil feita de outro país.",
  "dicaProva": "Resultado deveria produzir-se: também é lugar."
},

"autoral:8:5.1.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um crime comum é cometido integralmente ",
  "gabarito": "A",
  "ideiaCentral": "A lei brasileira aplica-se ao crime cometido no território nacional, sem prejuízo de tratados (CP, art. 5º, caput).",
  "aprofundada": "A territorialidade é a regra: o CP aplica a lei brasileira ao crime cometido no território nacional, sem prejuízo de convenções, tratados e regras de direito internacional.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Territorialidade",
    "itens": [
      "Crime cometido no território nacional",
      "Aplica-se a lei brasileira",
      "Ressalva de tratados e regras internacionais",
      "Não depende da nacionalidade"
    ]
  },
  "porQueGabarito": "Porque o princípio da territorialidade é a regra do art. 5º.",
  "alternativas": {
    "A": "Correta. Aplica-se, sem prejuízo de convenções, tratados e regras internacionais.",
    "B": "Errada. Não exige autor brasileiro nato.",
    "C": "Errada. A nacionalidade da vítima não exclui.",
    "D": "Errada. Não depende de dupla punibilidade na vítima.",
    "E": "Errada. A conexão com outro país não afasta a lei brasileira."
  },
  "exemplo": "Estrangeiro que furta turista estrangeiro no Brasil responde pela lei brasileira.",
  "dicaProva": "Território: lei brasileira, salvo tratados."
},

"autoral:8:5.1.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um crime contra a vida do Presidente da ",
  "gabarito": "A",
  "ideiaCentral": "Crime contra a vida do Presidente no exterior: extraterritorialidade incondicionada (CP, art. 7º, I, a).",
  "aprofundada": "O art. 7º, I, a, do CP aplica a lei brasileira ao crime contra a vida ou a liberdade do Presidente da República. No inciso I, o § 1º prevê a punição segundo a lei brasileira mesmo após absolvição ou condenação no estrangeiro. As condições do § 2º são próprias do inciso II.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Extraterritorialidade",
    "colunas": [
      "Incondicionada (art. 7º, I)",
      "Condicionada (art. 7º, II)"
    ],
    "itens": [
      {
        "titulo": "Condições do § 2º",
        "valores": [
          "Não exige",
          "Exige"
        ]
      },
      {
        "titulo": "Exemplo",
        "valores": [
          "Crime contra a vida do Presidente",
          "Crime que o Brasil se obrigou a reprimir por tratado"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o caso está no inciso I, alínea a, que independe das condições do § 2º.",
  "alternativas": {
    "A": "Correta. Aplica-se independentemente do § 2º.",
    "B": "Errada. Entrada no território e dupla punibilidade são do inciso II.",
    "C": "Errada. Aplica-se a crime inteiramente no estrangeiro.",
    "D": "Errada. Não depende sempre de requisição do Ministro da Justiça.",
    "E": "Errada. Não depende da residência da vítima."
  },
  "exemplo": "Atentado no exterior contra o Presidente brasileiro.",
  "dicaProva": "Art. 7º, I: incondicionada. Inciso II: condicionada."
},

"autoral:8:5.1.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um brasileiro pratica integralmente no e",
  "gabarito": "A",
  "ideiaCentral": "No art. 7º, II, b, a aplicação exige entrada no território nacional e dupla punibilidade (§ 2º).",
  "aprofundada": "No art. 7º, II, b, a aplicação exige as condições cumulativas do § 2º, incluindo a entrada do agente no território nacional e o fato ser punível também no país em que foi praticado, além das condições das alíneas c, d e e.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Condições do § 2º",
    "itens": [
      "Entrada do agente no território nacional",
      "Fato punível também no país da prática",
      "Crime que admite extradição",
      "Não ter sido absolvido ou cumprido pena no estrangeiro",
      "Não ter sido perdoado ou extinta a punibilidade"
    ]
  },
  "porQueGabarito": "Porque o § 2º exige entrada no Brasil e dupla punibilidade, entre outras condições.",
  "alternativas": {
    "A": "Correta. Entrada no território e punibilidade também no país da prática.",
    "B": "Errada. Nacionalidade brasileira, por si só, não basta.",
    "C": "Errada. Condenação anterior não é condição.",
    "D": "Errada. A nacionalidade da vítima, por si só, não basta.",
    "E": "Errada. A residência no exterior, por si só, não basta."
  },
  "exemplo": "Brasileiro que comete crime no exterior e volta ao Brasil.",
  "dicaProva": "Extraterritorialidade condicionada: § 2º, cumulativas."
},

"autoral:8:5.2.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em uma investigação sobre um delito que ",
  "gabarito": "A",
  "ideiaCentral": "Crime material exige o resultado naturalístico para a consumação.",
  "aprofundada": "No crime material, a consumação exige a produção do resultado descrito no tipo. Se a vítima sobrevive, falta o resultado consumativo. No crime formal, a consumação ocorre sem o resultado; no de mera conduta, não há resultado naturalístico.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Crimes quanto ao resultado",
    "colunas": [
      "Material",
      "Formal",
      "Mera conduta"
    ],
    "itens": [
      {
        "titulo": "Consuma-se com",
        "valores": [
          "Resultado",
          "Conduta, sem exigir o resultado",
          "Conduta"
        ]
      },
      {
        "titulo": "Resultado naturalístico",
        "valores": [
          "Exigido",
          "Possível, mas dispensável",
          "Não existe"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o delito exige a morte para se consumar.",
  "alternativas": {
    "A": "Correta. Material.",
    "B": "Errada. Formal se consuma sem o resultado.",
    "C": "Errada. Mera conduta não exige resultado naturalístico.",
    "D": "Errada. A duração da investigação não torna permanente.",
    "E": "Errada. Habitual depende de reiteração."
  },
  "exemplo": "Homicídio: consuma-se com a morte.",
  "dicaProva": "Material: resultado consuma."
},

"autoral:8:5.2.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "A lei descreve uma infração que somente ",
  "gabarito": "A",
  "ideiaCentral": "Crime próprio exige qualidade especial do sujeito ativo.",
  "aprofundada": "O crime próprio exige qualidade ou condição especial do sujeito ativo prevista no tipo. O crime comum pode ser praticado por qualquer pessoa. Crime de mão própria é categoria mais restrita.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Crimes quanto ao sujeito ativo",
    "colunas": [
      "Comum",
      "Próprio",
      "De mão própria"
    ],
    "itens": [
      {
        "titulo": "Quem pratica",
        "valores": [
          "Qualquer pessoa",
          "Pessoa com qualidade especial",
          "Só o próprio agente, pessoalmente"
        ]
      },
      {
        "titulo": "Exemplo",
        "valores": [
          "Homicídio",
          "Peculato",
          "Falso testemunho"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a lei exige a qualidade de funcionário público.",
  "alternativas": {
    "A": "Correta. Próprio.",
    "B": "Errada. Comum não exige qualidade especial.",
    "C": "Errada. Não é necessariamente de mão própria.",
    "D": "Errada. Sujeito passivo vago se refere à vítima.",
    "E": "Errada. A qualidade do autor não define o resultado."
  },
  "exemplo": "Peculato só pode ser praticado por funcionário público.",
  "dicaProva": "Próprio: autor qualificado."
},

"autoral:8:5.2.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após subtrair um veículo, o agente manté",
  "gabarito": "A",
  "ideiaCentral": "No crime permanente, a consumação se prolonga enquanto persiste a situação ilícita.",
  "aprofundada": "No crime permanente, a consumação se protrai no tempo por vontade do agente enquanto persiste a situação ilícita, como na extorsão mediante sequestro. No instantâneo, a consumação ocorre em momento determinado; no habitual, é preciso reiteração.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Quanto à duração",
    "colunas": [
      "Instantâneo",
      "Permanente",
      "Habitual"
    ],
    "itens": [
      {
        "titulo": "Consumação",
        "valores": [
          "Momento determinado",
          "Se prolonga no tempo",
          "Reiteração de atos"
        ]
      },
      {
        "titulo": "Exemplo",
        "valores": [
          "Homicídio",
          "Sequestro",
          "Curandeirismo"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a privação de liberdade se prolonga enquanto durar a situação.",
  "alternativas": {
    "A": "Correta. Permanente.",
    "B": "Errada. Não é instantâneo.",
    "C": "Errada. Não precisa repetir-se em dias distintos.",
    "D": "Errada. A continuidade depende do art. 71.",
    "E": "Errada. Formal é outra classificação."
  },
  "exemplo": "Cárcere privado enquanto durar: flagrante permanente.",
  "dicaProva": "Permanente: flagrante a qualquer tempo."
},

"autoral:8:5.2.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma vítima sofre ferimento não letal em ",
  "gabarito": "A",
  "ideiaCentral": "A causa superveniente relativamente independente exclui a imputação se, por si só, produzir o resultado (CP, art. 13, § 1º).",
  "aprofundada": "Pelo art. 13, § 1º, do CP, a causa superveniente relativamente independente exclui a imputação do resultado quando, por si só, o produziu; os fatos anteriores continuam imputáveis a quem os praticou. É preciso demonstrar autonomia e suficiência causal.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Causa superveniente",
    "itens": [
      "Agressão não letal",
      "Evento posterior, independente e suficiente",
      "Evento produz a morte por si só",
      "Resultado não imputado; responde pelo fato anterior"
    ]
  },
  "porQueGabarito": "Porque a causa superveniente que produz sozinha o resultado rompe a imputação.",
  "alternativas": {
    "A": "Correta. A morte só é imputada se a causa superveniente não produziu o resultado por si só.",
    "B": "Errada. O primeiro agente nem sempre responde pela morte.",
    "C": "Errada. A causa superveniente pode interferir.",
    "D": "Errada. Nem toda morte posterior gera homicídio consumado.",
    "E": "Errada. O atendimento médico não interrompe automaticamente o nexo."
  },
  "exemplo": "Ferido que morre em incêndio no hospital: o agressor responde pela lesão.",
  "dicaProva": "Superveniente independente que produz sozinha o resultado: exclui."
},

"autoral:8:5.2.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa responsável por vigiar uma cr",
  "gabarito": "A",
  "ideiaCentral": "A omissão imprópria exige dever jurídico de agir e possibilidade concreta de evitar o resultado (CP, art. 13, § 2º).",
  "aprofundada": "O art. 13, § 2º, atribui relevância penal à omissão quando o omitente devia e podia agir; o dever decorre de obrigação legal, de assunção da responsabilidade de impedir o resultado ou de criação anterior do risco.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Omissão imprópria",
    "itens": [
      "Dever jurídico de agir (garantidor)",
      "Possibilidade concreta de agir",
      "Omissão",
      "Responde pelo resultado"
    ]
  },
  "porQueGabarito": "Porque o garantidor devia e podia agir.",
  "alternativas": {
    "A": "Correta. Dever jurídico de agir e possibilidade concreta de evitar o resultado.",
    "B": "Errada. Nem qualquer presente é garantidor.",
    "C": "Errada. Sem dever jurídico não há equiparação.",
    "D": "Errada. Sem possibilidade de agir não se satisfaz o requisito.",
    "E": "Errada. O pedido formal da vítima não é requisito."
  },
  "exemplo": "Babá que assume o cuidado da criança é garantidora.",
  "dicaProva": "Garantidor: dever + poder de agir."
},

"autoral:8:5.2.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante uma operação, um agente prevê qu",
  "gabarito": "A",
  "ideiaCentral": "Culpa consciente: o agente prevê o resultado, mas confia que ele não ocorrerá.",
  "aprofundada": "Na culpa consciente, o agente prevê o resultado, mas acredita que ele não ocorrerá; a punição culposa depende de previsão expressa (CP, art. 18, II e parágrafo único). No dolo eventual, assume o risco (art. 18, I).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Dolo eventual e culpa consciente",
    "colunas": [
      "Dolo eventual",
      "Culpa consciente"
    ],
    "itens": [
      {
        "titulo": "Previsão do resultado",
        "valores": [
          "Sim",
          "Sim"
        ]
      },
      {
        "titulo": "Atitude",
        "valores": [
          "Assume o risco",
          "Confia que não ocorrerá"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o agente prevê, mas confia sinceramente em evitar.",
  "alternativas": {
    "A": "Correta. Culpa consciente.",
    "B": "Errada. Previsão não significa aceitação do risco.",
    "C": "Errada. Não há vontade do resultado.",
    "D": "Errada. Culpa inconsciente não envolve previsão.",
    "E": "Errada. Não há responsabilidade objetiva."
  },
  "exemplo": "Motorista que prevê atropelar, mas crê que conseguirá frear.",
  "dicaProva": "Prevê e confia = culpa consciente. Prevê e aceita = dolo eventual."
},

"autoral:8:5.2.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em investigação de furto, as imagens mos",
  "gabarito": "A",
  "ideiaCentral": "O furto se consuma com a inversão da posse, ainda que breve e seguida de perseguição imediata.",
  "aprofundada": "Segundo a orientação consolidada do STF e do STJ, o furto consuma-se quando o agente retira o bem da esfera de vigilância da vítima e passa a exercer poder de fato sobre ele, mesmo que por pouco tempo. O art. 14, I, do CP define o crime consumado como aquele em que se reúnem todos os elementos de sua definição legal. Não se exige posse mansa e pacífica, e a perseguição posterior não transforma o crime já consumado em tentativa.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Consumação do furto",
    "itens": [
      "Agente retira o bem da esfera de vigilância",
      "Passa a ter poder de fato sobre ele (inversão da posse)",
      "Furto consumado",
      "Perseguição e prisão posteriores não desfazem a consumação"
    ]
  },
  "porQueGabarito": "Porque a inversão da posse já reúne os elementos do tipo, e a detenção posterior não desfaz o crime consumado.",
  "alternativas": {
    "A": "Correta. Há consumação com a inversão da posse, ainda que breve e seguida de perseguição.",
    "B": "Errada. A orientação consolidada não exige posse tranquila por tempo prolongado.",
    "C": "Errada. A venda do bem é mero exaurimento e não condiciona a consumação.",
    "D": "Errada. A perseguição posterior, isoladamente, não converte crime consumado em tentativa.",
    "E": "Errada. A saída do município não é elemento do tipo."
  },
  "exemplo": "O ladrão que sai da loja com o celular e é preso a poucos metros, depois de breve fuga, responde por furto consumado.",
  "dicaProva": "Furto: inversão da posse consuma, sem exigir posse mansa e pacífica."
},

"autoral:8:5.2.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um agente planeja invadir um depósito, c",
  "gabarito": "A",
  "ideiaCentral": "Atos preparatórios, em regra, não configuram tentativa, porque falta o início da execução.",
  "aprofundada": "O art. 14, II, do CP exige o início da execução e a não consumação por circunstâncias alheias à vontade do agente. Planejar, comprar ferramentas e deslocar-se até o local são atos preparatórios e, em regra, não são puníveis, salvo quando a lei os tipifica como crime autônomo. A intenção, mesmo conhecida pela polícia, não substitui o requisito objetivo de começar a executar.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Iter criminis",
    "itens": [
      "Cogitação (impunível)",
      "Atos preparatórios (em regra impunes)",
      "Início da execução (tentativa possível)",
      "Consumação"
    ]
  },
  "porQueGabarito": "Porque o agente foi abordado antes de iniciar qualquer ato diretamente voltado à subtração.",
  "alternativas": {
    "A": "Correta. A preparação, por si só, não configura tentativa, pois a execução não começou.",
    "B": "Errada. A intenção, sozinha, não gera tentativa.",
    "C": "Errada. Comprar ferramentas não consuma crime algum.",
    "D": "Errada. Nem todo ato anterior é executório; a preparação o antecede.",
    "E": "Errada. O conhecimento da polícia não cria ato executório."
  },
  "exemplo": "Quem compra um pé de cabra e vai até a porta do depósito, mas é detido antes de forçar a entrada, ainda está na preparação.",
  "dicaProva": "Preparação não se pune; execução iniciada e interrompida, sim."
},

"autoral:8:5.2.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "O agente inicia a execução de crime cuja",
  "gabarito": "A",
  "ideiaCentral": "A tentativa é punida com a pena do crime consumado, diminuída de um a dois terços.",
  "aprofundada": "Há tentativa quando, iniciada a execução, o crime não se consuma por circunstâncias alheias à vontade do agente (CP, art. 14, II). O parágrafo único determina que, salvo disposição em contrário, pune-se a tentativa com a pena do crime consumado diminuída de um a dois terços. A fração varia conforme o caminho do crime percorrido: quanto mais próximo da consumação, menor a redução.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Tentativa",
    "colunas": [
      "Requisitos",
      "Pena"
    ],
    "itens": [
      {
        "titulo": "Início da execução",
        "valores": [
          "Exigido",
          "—"
        ]
      },
      {
        "titulo": "Não consumação por causa alheia",
        "valores": [
          "Exigida",
          "—"
        ]
      },
      {
        "titulo": "Redução",
        "valores": [
          "—",
          "1/3 a 2/3, conforme o iter percorrido"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o terceiro impediu a consumação, o que caracteriza tentativa com redução de um a dois terços.",
  "alternativas": {
    "A": "Correta. Responde pela tentativa, com redução de um a dois terços.",
    "B": "Errada. Não é crime consumado, pois os elementos do tipo não se completaram.",
    "C": "Errada. A execução já começou, e não se trata de mero ato preparatório.",
    "D": "Errada. A fração não é fixa em dois terços.",
    "E": "Errada. A consumação possível, impedida por terceiro, não é crime impossível."
  },
  "exemplo": "O ladrão que é impedido por um vigilante antes de levar o bem responde por furto tentado.",
  "dicaProva": "Tentativa: pena do consumado menos 1/3 a 2/3."
},

"autoral:8:5.2.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante uma tentativa de subtração, o ag",
  "gabarito": "A",
  "ideiaCentral": "Na desistência voluntária, o agente responde apenas pelos atos já praticados.",
  "aprofundada": "Desiste voluntariamente o agente que, podendo prosseguir na execução, a interrompe por vontade própria. Pelo art. 15 do CP, ele responde apenas pelos atos já praticados, e não pela tentativa do crime que pretendia. Se esses atos já constituírem outro crime, por exemplo lesão corporal, responde por ele.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Desistência voluntária",
    "itens": [
      "Início da execução",
      "Agente poderia prosseguir",
      "Interrompe por vontade própria",
      "Responde só pelos atos já praticados"
    ]
  },
  "porQueGabarito": "Porque a interrupção foi voluntária, e a lei afasta a tentativa.",
  "alternativas": {
    "A": "Correta. Responde apenas pelos atos já praticados, se constituírem infração.",
    "B": "Errada. Não responde necessariamente pela tentativa, pois a interrupção foi voluntária.",
    "C": "Errada. Não fica isento de responder por infrações autônomas já consumadas.",
    "D": "Errada. Não responde por crime que não consumou.",
    "E": "Errada. Não precisa devolver bem algum, pois o bem nem chegou a ser subtraído."
  },
  "exemplo": "O assaltante que, podendo, desiste de levar o bem e vai embora responde só pelo que já fez, como a ameaça.",
  "dicaProva": "Desistência: 'posso continuar, mas não quero'."
},

"autoral:8:5.2.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após esgotar os atos executórios para en",
  "gabarito": "A",
  "ideiaCentral": "No arrependimento eficaz, o agente esgota a execução, mas atua para impedir o resultado.",
  "aprofundada": "No arrependimento eficaz, o agente já praticou todos os atos de execução, mas depois age eficazmente para evitar o resultado, como aplicar o antídoto. Assim como na desistência, responde apenas pelos atos já praticados (CP, art. 15). Se o resultado ocorre, o instituto não se aplica. A diferença para a desistência é que, aqui, a execução já foi esgotada.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Desistência e arrependimento eficaz",
    "colunas": [
      "Desistência voluntária",
      "Arrependimento eficaz"
    ],
    "itens": [
      {
        "titulo": "Execução",
        "valores": [
          "Interrompida antes de esgotar",
          "Já esgotada"
        ]
      },
      {
        "titulo": "Conduta do agente",
        "valores": [
          "Para de agir",
          "Age para impedir o resultado"
        ]
      },
      {
        "titulo": "Efeito",
        "valores": [
          "Só responde pelos atos praticados",
          "Só responde pelos atos praticados"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o agente impediu eficazmente a morte após esgotar a execução.",
  "alternativas": {
    "A": "Correta. Responde pelos atos já praticados, porque impediu eficazmente o resultado.",
    "B": "Errada. Não responde por tentativa de homicídio se o resultado foi impedido nos termos do art. 15.",
    "C": "Errada. Responde por eventual delito autônomo, como a lesão.",
    "D": "Errada. O dolo inicial não gera homicídio consumado sem a morte.",
    "E": "Errada. O pedido da vítima não é requisito."
  },
  "exemplo": "O envenenador que, arrependido, leva a vítima ao hospital e dá o antídoto a tempo evita a morte.",
  "dicaProva": "Eficaz: esgotou, mas impediu o resultado."
},

"autoral:8:5.2.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Depois de consumado um furto, o autor de",
  "gabarito": "A",
  "ideiaCentral": "O arrependimento posterior ocorre após a consumação, com reparação do dano ou restituição da coisa.",
  "aprofundada": "O art. 16 do CP prevê redução da pena de um a dois terços quando, nos crimes sem violência ou grave ameaça à pessoa, o agente repara o dano ou restitui a coisa, voluntariamente, até o recebimento da denúncia ou da queixa. Diferentemente dos arts. 14 e 15, o crime já está consumado, por isso o efeito é apenas a redução da pena.",
  "diagrama": {
    "tipo": "linha",
    "titulo": "Evolução do crime",
    "itens": [
      {
        "rotulo": "Antes da consumação",
        "texto": "Desistência voluntária ou arrependimento eficaz (art. 15)"
      },
      {
        "rotulo": "Depois da consumação",
        "texto": "Arrependimento posterior (art. 16)"
      },
      {
        "rotulo": "Requisitos",
        "texto": "Sem violência ou grave ameaça; reparação voluntária; até o recebimento da denúncia"
      },
      {
        "rotulo": "Efeito",
        "texto": "Redução de 1/3 a 2/3"
      }
    ]
  },
  "porQueGabarito": "Porque a devolução ocorreu após a consumação, sem violência, antes do recebimento da denúncia.",
  "alternativas": {
    "A": "Correta. Arrependimento posterior, com redução da pena (art. 16).",
    "B": "Errada. Desistência voluntária ocorre antes da consumação.",
    "C": "Errada. O arrependimento eficaz impede a consumação, e aqui o crime já se consumou.",
    "D": "Errada. A devolução não transforma o crime consumado em tentativa.",
    "E": "Errada. O crime já se consumou, e a devolução não o torna impossível."
  },
  "exemplo": "Quem furta, devolve o bem espontaneamente antes de ser denunciado e tem a pena reduzida.",
  "dicaProva": "Art. 16: reparou até a denúncia, sem violência: pena cai de 1/3 a 2/3."
},

"autoral:8:5.2.5#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Com intenção de matar, uma pessoa dispar",
  "gabarito": "A",
  "ideiaCentral": "A absoluta ineficácia do meio configura crime impossível (CP, art. 17).",
  "aprofundada": "O art. 17 do CP afasta a punição quando, por ineficácia absoluta do meio ou por absoluta impropriedade do objeto, é impossível consumar o crime. Se a arma é comprovadamente incapaz de disparar, nenhum resultado poderia ocorrer, e a intenção do agente não basta para punir a tentativa.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Crime impossível",
    "itens": [
      "Agente tem a intenção de matar",
      "Usa meio absolutamente ineficaz (arma incapaz de disparar)",
      "Consumação impossível",
      "Fato não é punível (art. 17)"
    ]
  },
  "porQueGabarito": "Porque a perícia confirmou a absoluta ineficácia do meio.",
  "alternativas": {
    "A": "Correta. Crime impossível, por absoluta ineficácia do meio.",
    "B": "Errada. Iniciar atos não basta quando o meio é absolutamente incapaz.",
    "C": "Errada. A intenção não substitui o resultado.",
    "D": "Errada. Não houve interrupção voluntária.",
    "E": "Errada. Não houve ação para impedir o resultado."
  },
  "exemplo": "Atirar com uma arma sem mecanismo de disparo, comprovado em perícia.",
  "dicaProva": "Meio absolutamente ineficaz: crime impossível."
},

"autoral:8:5.2.5#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa, acreditando que a vítima est",
  "gabarito": "A",
  "ideiaCentral": "A absoluta impropriedade do objeto material também configura crime impossível.",
  "aprofundada": "Não se pode matar quem já está morto: falta o objeto material do homicídio, a pessoa viva. A absoluta impropriedade do objeto afasta a punição da tentativa (CP, art. 17), ainda que o agente acreditasse que a vítima estava viva. A crença subjetiva não torna idôneo o objeto.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Crime impossível",
    "colunas": [
      "Meio",
      "Objeto"
    ],
    "itens": [
      {
        "titulo": "Hipótese",
        "valores": [
          "Absoluta ineficácia do meio",
          "Absoluta impropriedade do objeto"
        ]
      },
      {
        "titulo": "Exemplo",
        "valores": [
          "Arma que não dispara",
          "Disparos em quem já estava morto"
        ]
      },
      {
        "titulo": "Efeito",
        "valores": [
          "Fato não punível",
          "Fato não punível"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o corpo já estava morto antes da conduta.",
  "alternativas": {
    "A": "Correta. Crime impossível, por absoluta impropriedade do objeto material.",
    "B": "Errada. Não há tentativa punível, apesar do desconhecimento do agente.",
    "C": "Errada. Não há homicídio consumado sem vida a retirar.",
    "D": "Errada. Não se trata de desistência voluntária.",
    "E": "Errada. Não se trata de homicídio culposo."
  },
  "exemplo": "Atirar em um cadáver, pensando que a pessoa dormia.",
  "dicaProva": "Objeto material inexistente: crime impossível."
},

"autoral:8:5.2.5#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um agente dispara contra a vítima com ar",
  "gabarito": "A",
  "ideiaCentral": "A ineficácia apenas relativa não configura crime impossível; pode haver tentativa.",
  "aprofundada": "O art. 17 exige impossibilidade absoluta. Se a arma é apta a disparar e o agente erra o alvo, o meio é relativamente ineficaz, e o resultado não ocorreu por circunstância alheia à vontade do agente. Cabe tentativa (CP, art. 14, II), mesmo sem lesão à vítima.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Ineficácia",
    "colunas": [
      "Absoluta",
      "Relativa"
    ],
    "itens": [
      {
        "titulo": "Consumação",
        "valores": [
          "Impossível",
          "Possível"
        ]
      },
      {
        "titulo": "Efeito penal",
        "valores": [
          "Crime impossível: não se pune",
          "Tentativa punível"
        ]
      },
      {
        "titulo": "Exemplo",
        "valores": [
          "Arma que não dispara",
          "Arma funcional, mas erro de pontaria"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a arma era funcional, e o erro de pontaria é falha de execução.",
  "alternativas": {
    "A": "Correta. Pode haver tentativa punível, pois a ineficácia foi relativa.",
    "B": "Errada. Erro de pontaria não torna o meio absolutamente ineficaz.",
    "C": "Errada. Ausência de lesão não exclui a tentativa.",
    "D": "Errada. Não há desistência quando o agente é impedido por circunstância externa.",
    "E": "Errada. Não há arrependimento eficaz sem ação voluntária do agente."
  },
  "exemplo": "Dispara e erra o alvo, com arma apta: tentativa de homicídio.",
  "dicaProva": "Absoluta: impossível. Relativa: tentativa."
},

"autoral:8:5.2.6#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em perseguição, o condutor prevê concret",
  "gabarito": "A",
  "ideiaCentral": "O dolo eventual existe quando o agente prevê o resultado e assume o risco de produzi-lo.",
  "aprofundada": "O art. 18, I, do CP considera doloso o crime quando o agente quis o resultado (dolo direto) ou assumiu o risco de produzi-lo (dolo eventual). Quem prevê concretamente o atropelamento e, indiferente ao risco, prossegue assume o risco. Já a culpa consciente envolve previsão com confiança de que o resultado será evitado.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Subjetivo do agente",
    "colunas": [
      "Dolo direto",
      "Dolo eventual",
      "Culpa consciente",
      "Culpa inconsciente"
    ],
    "itens": [
      {
        "titulo": "Prevê o resultado?",
        "valores": [
          "Sim",
          "Sim",
          "Sim",
          "Não, embora fosse previsível"
        ]
      },
      {
        "titulo": "Atitude",
        "valores": [
          "Quer",
          "Assume o risco",
          "Confia que não ocorrerá",
          "Sem previsão"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o condutor previu e prosseguiu indiferente ao risco.",
  "alternativas": {
    "A": "Correta. Dolo eventual: previu e assumiu o risco.",
    "B": "Errada. Previsão com confiança em evitar é culpa consciente, e aqui o agente foi indiferente.",
    "C": "Errada. A culpa inconsciente não envolve previsão.",
    "D": "Errada. O dolo direto exige querer o resultado.",
    "E": "Errada. O direito penal não admite responsabilidade objetiva."
  },
  "exemplo": "Racha em avenida movimentada: o motorista assume o risco de matar.",
  "dicaProva": "Prevê e não se importa: dolo eventual."
},

"autoral:8:5.2.6#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em manobra operacional, a investigada pr",
  "gabarito": "A",
  "ideiaCentral": "Na culpa consciente, o agente prevê o resultado, mas confia que poderá evitá-lo.",
  "aprofundada": "A culpa consciente exige violação do dever de cuidado, previsão do resultado e confiança de que ele não ocorrerá. A modalidade culposa só é punível se prevista em lei (CP, art. 18, II e parágrafo único). Previsão não equivale a assumir o risco, o que distingue o dolo eventual (art. 18, I).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Culpa consciente",
    "itens": [
      "Violação do dever de cuidado",
      "Previsão do resultado",
      "Confiança de que será evitado",
      "Resultado ocorre: crime culposo, se o tipo permitir"
    ]
  },
  "porQueGabarito": "Porque a condutora previu o risco, mas confiou que frearia a tempo.",
  "alternativas": {
    "A": "Correta. Culpa consciente.",
    "B": "Errada. Previsão e assunção do risco não se equivalem.",
    "C": "Errada. O fato de o resultado não ser desejado não torna a culpa inconsciente.",
    "D": "Errada. Dolo direto exige querer o resultado.",
    "E": "Errada. O serviço não afasta o dever de cuidado nem torna o fato caso fortuito."
  },
  "exemplo": "Motorista que prevê atingir o pedestre, mas confia que frearia.",
  "dicaProva": "Prevê e acredita que evitará: culpa consciente."
},

"autoral:8:5.2.6#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "O agente agride a vítima com dolo de les",
  "gabarito": "A",
  "ideiaCentral": "O resultado agravador exige, ao menos, culpa do agente (CP, art. 19).",
  "aprofundada": "O art. 19 do CP veda a responsabilidade objetiva: o agente só responde pelo resultado que agrava especialmente a pena se o houver causado ao menos culposamente. No crime preterdoloso, há dolo na conduta antecedente (lesão) e culpa quanto ao resultado agravador (morte). Não basta o mero nexo causal.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Crime preterdoloso",
    "itens": [
      "Dolo na conduta inicial (lesão)",
      "Resultado mais grave (morte)",
      "Culpa quanto ao resultado agravador",
      "Imputação do resultado (art. 19)"
    ]
  },
  "porQueGabarito": "Porque o resultado agravador só é imputado se causado ao menos culposamente.",
  "alternativas": {
    "A": "Correta. Ao menos culpa quanto ao resultado agravador.",
    "B": "Errada. O nexo causal objetivo não basta.",
    "C": "Errada. Não se exige dolo de matar no preterdolo.",
    "D": "Errada. A culpa tem de se referir ao resultado agravador, e não à lesão inicial.",
    "E": "Errada. A aceitação do risco de morte configuraria dolo eventual, não preterdolo."
  },
  "exemplo": "Lesão corporal seguida de morte: dolo na lesão, culpa na morte.",
  "dicaProva": "Art. 19: nada de responsabilidade objetiva."
},

"autoral:8:5.2.7#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em cumprimento de mandado para apreender",
  "gabarito": "A",
  "ideiaCentral": "O erro de tipo exclui o dolo, e a culpa depende de ser o erro evitável e haver tipo culposo.",
  "aprofundada": "O art. 20, caput, do CP prevê que o erro sobre elemento constitutivo do tipo exclui o dolo, mas permite a punição por culpa, se prevista em lei. Se o erro for inevitável, exclui-se também a culpa. O erro de proibição, por sua vez, recai sobre a ilicitude (art. 21).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Erro de tipo",
    "colunas": [
      "Inevitável",
      "Evitável"
    ],
    "itens": [
      {
        "titulo": "Dolo",
        "valores": [
          "Excluído",
          "Excluído"
        ]
      },
      {
        "titulo": "Culpa",
        "valores": [
          "Excluída",
          "Pode haver, se houver tipo culposo"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o investigador se enganou, de modo inevitável, sobre um dado de fato do tipo.",
  "alternativas": {
    "A": "Correta. O erro de tipo exclui o dolo; se inevitável, afasta também a culpa.",
    "B": "Errada. Se evitável e houver tipo culposo, pode haver punição culposa.",
    "C": "Errada. Dúvida sobre a propriedade do bem é erro sobre elemento do tipo, e não erro de proibição.",
    "D": "Errada. A intenção geral não basta para o dolo.",
    "E": "Errada. Não há crime impossível automático."
  },
  "exemplo": "Pegar a mala errada, achando que era a sua: erro sobre elemento do tipo.",
  "dicaProva": "Erro de tipo: exclui dolo; culpa se evitável e prevista."
},

"autoral:8:5.2.7#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa, apesar de diligência razoáve",
  "gabarito": "A",
  "ideiaCentral": "O erro inevitável sobre a ilicitude isenta de pena; se evitável, a pena diminui de um sexto a um terço (art. 21).",
  "aprofundada": "O art. 21 do CP trata do erro de proibição: o desconhecimento da lei é inescusável, mas o erro sobre a ilicitude do fato, se inevitável, isenta de pena; se evitável, a pena pode ser diminuída de um sexto a um terço. Não se confunde com o erro de tipo, que recai sobre elementos fáticos do tipo.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Erro de proibição",
    "colunas": [
      "Inevitável",
      "Evitável"
    ],
    "itens": [
      {
        "titulo": "Efeito",
        "valores": [
          "Isenta de pena",
          "Diminui a pena de 1/6 a 1/3"
        ]
      },
      {
        "titulo": "Incide sobre",
        "valores": [
          "A ilicitude",
          "A ilicitude"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o erro recai sobre a ilicitude, e foi inevitável.",
  "alternativas": {
    "A": "Correta. Inevitável isenta; evitável reduz de um sexto a um terço.",
    "B": "Errada. O erro de proibição não exclui o dolo do tipo.",
    "C": "Errada. O erro pode afastar a pena.",
    "D": "Errada. A alternativa inverte os efeitos.",
    "E": "Errada. Não converte o crime em culposo."
  },
  "exemplo": "Estrangeiro que pratica um ato proibido no Brasil, mas lícito em seu país, sem ter como saber.",
  "dicaProva": "Inevitável: isenta. Evitável: reduz."
},

"autoral:8:5.2.7#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao ver um movimento que interpreta, por ",
  "gabarito": "A",
  "ideiaCentral": "A descriminante putativa por erro plenamente justificado isenta de pena (CP, art. 20, § 1º).",
  "aprofundada": "Quem, por erro plenamente justificado pelas circunstâncias, supõe situação de fato que, se existisse, tornaria a ação legítima, fica isento de pena (CP, art. 20, § 1º). Se o erro derivar de culpa e o fato for punível como crime culposo, responde por culpa. Não há legítima defesa real, pois a agressão não existia.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Descriminante putativa",
    "itens": [
      "Agente imagina agressão iminente",
      "Erro plenamente justificado pelas circunstâncias",
      "Isenção de pena",
      "Culpa, se o erro for culposo e houver tipo culposo"
    ]
  },
  "porQueGabarito": "Porque o erro foi plenamente justificado.",
  "alternativas": {
    "A": "Correta. Isento de pena, sem prejuízo de culpa se o fato admitir modalidade culposa.",
    "B": "Errada. Não responde necessariamente por tentativa dolosa.",
    "C": "Errada. A legítima defesa real não fica reconhecida automaticamente.",
    "D": "Errada. A culpa depende de previsão legal.",
    "E": "Errada. O erro produz efeito penal."
  },
  "exemplo": "Reagir a quem tira um objeto do bolso, achando que é uma arma, em circunstâncias que justificavam o engano.",
  "dicaProva": "Descriminante putativa por erro justificado: isenta."
},

"autoral:8:5.2.8#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Durante uma enchente súbita, para escapa",
  "gabarito": "A",
  "ideiaCentral": "Estado de necessidade: perigo atual, não provocado voluntariamente, inevitável de outro modo (CP, art. 24).",
  "aprofundada": "O art. 24 do CP considera em estado de necessidade quem pratica o fato para salvar de perigo atual, que não provocou por sua vontade, nem podia de outro modo evitar, direito próprio ou alheio, cujo sacrifício, nas circunstâncias, não era razoável exigir-se. A legítima defesa, ao contrário, pressupõe agressão injusta.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Estado de necessidade",
    "itens": [
      "Perigo atual",
      "Não provocado voluntariamente",
      "Inevitável de outro modo",
      "Sacrifício de bem de menor valor"
    ]
  },
  "porQueGabarito": "Porque os requisitos do art. 24 estão presentes.",
  "alternativas": {
    "A": "Correta. Pode haver estado de necessidade, se não fosse razoável exigir o sacrifício do direito protegido.",
    "B": "Errada. Perigo atual não é agressão injusta.",
    "C": "Errada. A causação dolosa por terceiro não é requisito.",
    "D": "Errada. Dano a bem alheio pode ser justificado pelo estado de necessidade.",
    "E": "Errada. Não é exercício regular de direito."
  },
  "exemplo": "Quebrar a porta de uma casa vazia para escapar de uma enchente.",
  "dicaProva": "Estado de necessidade: perigo atual, e não agressão."
},

"autoral:8:5.2.8#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma investigadora é atacada injustamente",
  "gabarito": "A",
  "ideiaCentral": "A legítima defesa exige agressão injusta, atual ou iminente, e uso moderado dos meios necessários (CP, art. 25).",
  "aprofundada": "Segundo o art. 25 do CP, entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem. A reação deve cessar quando termina a agressão. A condição de policial, por si só, não transforma a reação em estrito cumprimento do dever legal, e a continuidade após o fim do ataque pode configurar excesso (art. 23, p. único).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Legítima defesa",
    "itens": [
      "Agressão injusta, atual ou iminente",
      "Meios necessários",
      "Uso moderado",
      "Reação cessa com a agressão"
    ]
  },
  "porQueGabarito": "Porque a investigadora repeliu agressão atual com moderação e cessou ao desarmar o agressor.",
  "alternativas": {
    "A": "Correta. Pode haver legítima defesa: agressão injusta e atual, com uso moderado dos meios necessários.",
    "B": "Errada. A legítima defesa não se limita à vítima sem perigo; o estado de necessidade exige perigo, e não agressão injusta.",
    "C": "Errada. A legítima defesa admite causar dano ao agressor, desde que necessário e moderado.",
    "D": "Errada. A reação que prossegue após cessar a agressão configura excesso.",
    "E": "Errada. A condição de policial não gera automaticamente estrito cumprimento do dever legal."
  },
  "exemplo": "Quem repele a facada com o único meio disponível e para quando o agressor é desarmado.",
  "dicaProva": "Legítima defesa: injusta + atual/iminente + necessária + moderada."
},

"autoral:8:5.2.8#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "No cumprimento de ordem judicial válida,",
  "gabarito": "A",
  "ideiaCentral": "O estrito cumprimento do dever legal exclui a ilicitude de quem age nos limites da obrigação jurídica (CP, art. 23, III).",
  "aprofundada": "O art. 23, III, do CP exclui a ilicitude quando o fato é praticado em estrito cumprimento de dever legal ou em exercício regular de direito. O dever deve decorrer de lei, e o agente precisa permanecer nos limites da obrigação. Atos que ultrapassem o necessário não ficam automaticamente justificados.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Excludentes do art. 23",
    "colunas": [
      "Estado de necessidade",
      "Legítima defesa",
      "Estrito cumprimento do dever legal",
      "Exercício regular de direito"
    ],
    "itens": [
      {
        "titulo": "Base",
        "valores": [
          "Perigo atual",
          "Agressão injusta",
          "Dever imposto por lei",
          "Direito reconhecido"
        ]
      },
      {
        "titulo": "Exemplo",
        "valores": [
          "Salvar-se de enchente",
          "Repelir facada",
          "Cumprir mandado judicial",
          "Prisão em flagrante por qualquer um"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a agente cumpre ordem judicial válida, nos limites do dever legal.",
  "alternativas": {
    "A": "Correta. Estrito cumprimento do dever legal, nos limites da obrigação.",
    "B": "Errada. O ato de agente público no cumprimento de dever não é mero direito facultativo.",
    "C": "Errada. A ordem judicial não presume agressão atual.",
    "D": "Errada. Nem toda atividade estatal envolve perigo atual.",
    "E": "Errada. Não há consentimento de ninguém."
  },
  "exemplo": "O oficial de justiça que cumpre mandado de busca e apreensão e entra na residência nos limites da ordem.",
  "dicaProva": "Dever legal: ordem de lei, nos limites do dever."
},

"autoral:8:5.2.9#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após repelir agressão injusta e desarmar",
  "gabarito": "A",
  "ideiaCentral": "O excesso doloso após o fim da agressão é punível (CP, art. 23, p. único).",
  "aprofundada": "A legítima defesa limita-se à reação necessária e moderada contra agressão atual ou iminente. Cessado o perigo, os golpes desnecessários não estão cobertos pela justificante. O parágrafo único do art. 23 determina que o agente responde pelo excesso doloso ou culposo, e a primeira parte da conduta, que estava justificada, continua lícita.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Excesso doloso",
    "itens": [
      "Agressão injusta repelida",
      "Agressor desarmado",
      "Agente continua golpeando conscientemente",
      "Responde pelo excesso doloso"
    ]
  },
  "porQueGabarito": "Porque a continuação desnecessária da reação não é coberta pela justificante.",
  "alternativas": {
    "A": "Correta. Pode responder pelo excesso doloso.",
    "B": "Errada. A legítima defesa não cobre a continuação desnecessária.",
    "C": "Errada. O estado de necessidade não se aplica a perigo apenas abstrato.",
    "D": "Errada. O excesso doloso também é punível.",
    "E": "Errada. A justificante não exclui todos os atos, sem análise de limites."
  },
  "exemplo": "Continuar chutando o agressor já rendido no chão.",
  "dicaProva": "Cessou o ataque: cessou a defesa."
},

"autoral:8:5.2.9#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em situação inicialmente amparada por le",
  "gabarito": "A",
  "ideiaCentral": "O excesso culposo é punível se o fato admitir modalidade culposa.",
  "aprofundada": "O art. 23, parágrafo único, prevê responsabilidade pelo excesso doloso ou culposo. No excesso culposo, o agente excede por imprudência, imperícia ou negligência, e a punição depende de haver previsão legal da forma culposa do crime (art. 18, p. único). A legítima defesa inicial não elimina a análise da parcela excedente.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Excesso",
    "colunas": [
      "Doloso",
      "Culposo"
    ],
    "itens": [
      {
        "titulo": "Elemento subjetivo",
        "valores": [
          "Querer ou aceitar o excesso",
          "Imprudência, negligência ou imperícia"
        ]
      },
      {
        "titulo": "Punição",
        "valores": [
          "Pelo crime doloso",
          "Só se houver tipo culposo"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o excesso foi por imprudência, e o tipo admite forma culposa.",
  "alternativas": {
    "A": "Correta. Pode responder pelo excesso culposo, se o tipo admitir culpa.",
    "B": "Errada. O excesso pode ser punido mesmo com agressão inicial injusta.",
    "C": "Errada. Nem todo excesso é doloso.",
    "D": "Errada. Não há conversão automática em estado de necessidade.",
    "E": "Errada. A culpa só é punível se a lei prevê a forma culposa."
  },
  "exemplo": "Matar, por excesso imprudente, quem estava apenas desarmado.",
  "dicaProva": "Excesso culposo: precisa de tipo culposo."
},

"autoral:8:5.2.9#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma agente, ao repelir agressão atual, u",
  "gabarito": "A",
  "ideiaCentral": "A lesão ao agressor, por si só, não prova excesso; avaliam-se necessidade e moderação.",
  "aprofundada": "A legítima defesa exige meios necessários usados moderadamente, avaliados nas circunstâncias concretas. Causar lesão ao agressor não demonstra excesso, assim como a agressão inicial não autoriza resposta ilimitada. A responsabilidade depende da análise do excesso e de seu elemento subjetivo (art. 23, p. único).",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Análise do excesso",
    "itens": [
      "Verificar necessidade do meio",
      "Verificar moderação da reação",
      "Considerar as circunstâncias concretas",
      "Só então concluir sobre excesso"
    ]
  },
  "porQueGabarito": "Porque o fato de haver lesão não basta para caracterizar excesso.",
  "alternativas": {
    "A": "Correta. A lesão isolada não prova excesso; examinam-se necessidade e moderação.",
    "B": "Errada. A lesão não configura excesso se a reação foi necessária e moderada.",
    "C": "Errada. A proporcionalidade não é irrelevante.",
    "D": "Errada. O excesso não exige resultado morte.",
    "E": "Errada. Não há responsabilidade objetiva por atuar em serviço."
  },
  "exemplo": "Quem desarma o agressor e causa um ferimento leve no processo não necessariamente excedeu.",
  "dicaProva": "Lesão ≠ excesso."
},

"autoral:8:5.2.10#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao tempo da ação, em razão de doença men",
  "gabarito": "A",
  "ideiaCentral": "A inimputabilidade por doença mental exige incapacidade total ao tempo da ação (CP, art. 26).",
  "aprofundada": "O art. 26, caput, isenta de pena o agente que, por doença mental ou desenvolvimento mental incompleto ou retardado, era, ao tempo da ação ou omissão, inteiramente incapaz de entender o caráter ilícito do fato ou de determinar-se de acordo com esse entendimento. O diagnóstico, por si só, não basta. O parágrafo único trata da capacidade reduzida e prevê diminuição de pena, de um a dois terços.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Doença mental",
    "colunas": [
      "Art. 26, caput",
      "Art. 26, parágrafo único"
    ],
    "itens": [
      {
        "titulo": "Capacidade",
        "valores": [
          "Inteiramente incapaz",
          "Não inteiramente capaz"
        ]
      },
      {
        "titulo": "Efeito",
        "valores": [
          "Isenção de pena",
          "Redução de 1/3 a 2/3"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a isenção depende da demonstração dos requisitos legais ao tempo do fato.",
  "alternativas": {
    "A": "Correta. É isento de pena, desde que demonstrados os requisitos no momento do fato.",
    "B": "Errada. A redução é para a incapacidade parcial, e não total.",
    "C": "Errada. A doença mental pode afetar a imputabilidade.",
    "D": "Errada. O diagnóstico, sem incapacidade ao tempo do fato, não isenta.",
    "E": "Errada. Não há substituição por crime culposo."
  },
  "exemplo": "Esquizofrênico em surto, sem entender a ilicitude no momento do fato.",
  "dicaProva": "Inimputável: incapaz de entender ou de se determinar, ao tempo do fato."
},

"autoral:8:5.2.10#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa pratica fato típico porque so",
  "gabarito": "A",
  "ideiaCentral": "A coação moral irresistível exclui a culpabilidade, e só o autor da coação é punido (CP, art. 22).",
  "aprofundada": "Se o fato é cometido sob coação irresistível, só é punível o autor da coação. A coação moral irresistível exclui a culpabilidade por inexigibilidade de conduta diversa, e não necessariamente a tipicidade. Se a coação for resistível, o coagido responde, com atenuante (art. 65, III, c).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Coação",
    "colunas": [
      "Irresistível",
      "Resistível"
    ],
    "itens": [
      {
        "titulo": "Coagido",
        "valores": [
          "Não é punido (inexigibilidade)",
          "Punido, com atenuante"
        ]
      },
      {
        "titulo": "Coator",
        "valores": [
          "Punido",
          "Punido"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a coação irresistível torna inexigível conduta diversa.",
  "alternativas": {
    "A": "Correta. Só o coator é punível, e o coagido responde se a coação era resistível.",
    "B": "Errada. O coagido nem sempre é punido como autor principal.",
    "C": "Errada. A coação moral exclui a culpabilidade, e não a tipicidade.",
    "D": "Errada. Não há punição por culpa sem tipo culposo.",
    "E": "Errada. A regra alcança também a coação moral."
  },
  "exemplo": "O caixa de banco obrigado, sob ameaça de morte, a entregar o dinheiro.",
  "dicaProva": "Coação irresistível: exclui a culpabilidade do coagido."
},

"autoral:8:5.2.10#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um agente, por vontade própria, ingere b",
  "gabarito": "A",
  "ideiaCentral": "A embriaguez voluntária ou culposa não exclui a imputabilidade (CP, art. 28, II).",
  "aprofundada": "O art. 28, II, do CP dispõe que a embriaguez, voluntária ou culposa, pelo álcool ou substância de efeitos análogos, não exclui a imputabilidade penal (teoria da actio libera in causa). A embriaguez completa proveniente de caso fortuito ou força maior é tratada no § 1º e isenta de pena. A falta de memória posterior não decide a imputabilidade.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Embriaguez",
    "colunas": [
      "Voluntária ou culposa",
      "Fortuita ou por força maior (completa)"
    ],
    "itens": [
      {
        "titulo": "Imputabilidade",
        "valores": [
          "Mantida",
          "Excluída, se completa"
        ]
      },
      {
        "titulo": "Efeito",
        "valores": [
          "Responde pelo crime",
          "Isenção de pena (§ 1º)"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a embriaguez não decorreu de caso fortuito ou força maior.",
  "alternativas": {
    "A": "Correta. A embriaguez voluntária ou culposa não exclui a imputabilidade.",
    "B": "Errada. Nem toda embriaguez exclui a imputabilidade.",
    "C": "Errada. A amnésia posterior não torna o agente inimputável.",
    "D": "Errada. Não exclui o dolo nem converte em culposo.",
    "E": "Errada. Não se exige planejamento prévio à embriaguez."
  },
  "exemplo": "Quem bebe por vontade própria e depois dirige causando acidente responde normalmente.",
  "dicaProva": "Voluntária ou culposa: imputável."
},

"autoral:8:5.2.11#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em um roubo executado por três agentes, ",
  "gabarito": "A",
  "ideiaCentral": "A participação de menor importância permite redução de um sexto a um terço (CP, art. 29, § 1º).",
  "aprofundada": "O art. 29, caput, alcança quem concorre para o crime na medida de sua culpabilidade, ainda que não execute o núcleo do tipo. O § 1º permite diminuir a pena de um sexto a um terço quando a participação for de menor importância. A minorante depende de reconhecimento concreto e não é automática por haver vários agentes.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Concurso de pessoas",
    "colunas": [
      "Autor",
      "Partícipe"
    ],
    "itens": [
      {
        "titulo": "Conduta",
        "valores": [
          "Realiza o núcleo do tipo",
          "Contribui sem realizar o núcleo"
        ]
      },
      {
        "titulo": "Responsabilidade",
        "valores": [
          "Na medida da culpabilidade",
          "Na medida da culpabilidade"
        ]
      },
      {
        "titulo": "Redução",
        "valores": [
          "—",
          "1/6 a 1/3 se de menor importância (§ 1º)"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a ausência de execução material não exclui a participação, e a menor importância autoriza a redução.",
  "alternativas": {
    "A": "Correta. A pena pode ser diminuída de um sexto a um terço, sem exigir execução material.",
    "B": "Errada. Quem não executa o verbo do tipo pode responder como partícipe.",
    "C": "Errada. A redução não é exatamente pela metade.",
    "D": "Errada. Não é crime autônomo de favorecimento.",
    "E": "Errada. A redução não é obrigatória por haver vários agentes."
  },
  "exemplo": "Quem empresta o carro de fuga, mas não entra na loja, é partícipe.",
  "dicaProva": "Partícipe de menor importância: pena cai de 1/6 a 1/3."
},

"autoral:8:5.2.11#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em crime praticado em concurso, apenas u",
  "gabarito": "A",
  "ideiaCentral": "As circunstâncias e condições pessoais não se comunicam, salvo quando elementares (CP, art. 30).",
  "aprofundada": "O art. 30 do CP estabelece que não se comunicam as circunstâncias e as condições de caráter pessoal, salvo quando elementares do crime. A elementar é componente essencial da figura típica e comunica-se aos concorrentes que dela tenham conhecimento. Conhecimento ou presença, por si sós, não alteram a regra para as circunstâncias.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Comunicabilidade (art. 30)",
    "colunas": [
      "Circunstância pessoal",
      "Elementar do crime"
    ],
    "itens": [
      {
        "titulo": "Comunica-se aos coautores?",
        "valores": [
          "Não",
          "Sim, se houver conhecimento"
        ]
      },
      {
        "titulo": "Exemplo",
        "valores": [
          "Reincidência do coautor",
          "Qualidade de funcionário público no peculato"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a circunstância pessoal, que não é elementar, não se comunica.",
  "alternativas": {
    "A": "Correta. Não se comunica, salvo quando elementar.",
    "B": "Errada. A circunstância não se comunica só por conhecimento do concurso.",
    "C": "Errada. A presença no local não altera a regra.",
    "D": "Errada. Não transforma os concorrentes em autores diretos.",
    "E": "Errada. O art. 30 admite a comunicação das elementares."
  },
  "exemplo": "A reincidência de um coautor não agrava a pena do outro.",
  "dicaProva": "Pessoal não se comunica; elementar, sim."
},

"autoral:8:5.2.11#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Duas pessoas combinam a prática de um de",
  "gabarito": "A",
  "ideiaCentral": "O ajuste, a determinação, a instigação e o auxílio não são puníveis se o crime não chega a ser tentado (CP, art. 31).",
  "aprofundada": "O art. 31 do CP dispõe que o ajuste, a determinação ou instigação e o auxílio, salvo disposição expressa em contrário, não são puníveis se o crime não chega, pelo menos, a ser tentado. O mero acordo não configura tentativa, mas a lei pode tipificar de forma autônoma certas condutas preparatórias, como a associação criminosa.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Participação e tentativa",
    "itens": [
      "Ajuste, instigação ou auxílio",
      "Crime nem chega a ser tentado",
      "Não há punição (art. 31)",
      "Salvo tipo autônomo expresso"
    ]
  },
  "porQueGabarito": "Porque ninguém iniciou a execução, e a lei não previu crime autônomo.",
  "alternativas": {
    "A": "Correta. Não são puníveis se o crime não chega ao menos a ser tentado.",
    "B": "Errada. O acordo não configura tentativa.",
    "C": "Errada. Quem sugere o plano não responde como autor se nada se executa.",
    "D": "Errada. A preparação não é punível em todos os crimes dolosos.",
    "E": "Errada. A desistência de um não torna punível o outro por crime consumado."
  },
  "exemplo": "Dois amigos combinam um furto, mas nada fazem: não há crime punível.",
  "dicaProva": "Art. 31: sem tentativa, sem punição pela participação."
},

"autoral:8:5.2.12#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em momentos distintos, mediante duas açõ",
  "gabarito": "A",
  "ideiaCentral": "No concurso material, as penas privativas de liberdade são somadas (CP, art. 69).",
  "aprofundada": "O concurso material do art. 69 do CP ocorre quando o agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, idênticos ou não. Aplicam-se cumulativamente as penas privativas de liberdade. O aumento de um sexto até metade é regra do concurso formal próprio (art. 70).",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Concursos de crimes",
    "colunas": [
      "Material (art. 69)",
      "Formal (art. 70)",
      "Continuidade delitiva (art. 71)"
    ],
    "itens": [
      {
        "titulo": "Ações",
        "valores": [
          "Várias",
          "Uma",
          "Várias, da mesma espécie"
        ]
      },
      {
        "titulo": "Pena",
        "valores": [
          "Soma",
          "Pena mais grave aumentada de 1/6 até 1/2",
          "Uma pena aumentada de 1/6 a 2/3"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque são duas ações autônomas, e as penas se somam.",
  "alternativas": {
    "A": "Correta. Cumulação das penas privativas de liberdade.",
    "B": "Errada. O aumento de 1/6 até 1/2 é do concurso formal.",
    "C": "Errada. A pena do crime mais grave sozinha seria absorção, não prevista aqui.",
    "D": "Errada. Não há substituição obrigatória.",
    "E": "Errada. Não há absorção por serem no mesmo dia."
  },
  "exemplo": "Furtar hoje e roubar amanhã: somam-se as penas.",
  "dicaProva": "Duas ações, dois crimes: soma."
},

"autoral:8:5.2.12#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Com uma única ação culposa, um motorista",
  "gabarito": "A",
  "ideiaCentral": "No concurso formal próprio, aplica-se a pena mais grave aumentada de um sexto até metade (CP, art. 70).",
  "aprofundada": "O art. 70, caput, primeira parte, prevê, quando o agente, mediante uma só ação ou omissão, pratica dois ou mais crimes sem desígnios autônomos, a aplicação da pena mais grave, ou, se iguais, de uma delas, aumentada de um sexto até metade. Se houver desígnios autônomos, aplica-se a regra do concurso material.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Concurso formal",
    "colunas": [
      "Próprio",
      "Impróprio"
    ],
    "itens": [
      {
        "titulo": "Desígnios",
        "valores": [
          "Único",
          "Autônomos"
        ]
      },
      {
        "titulo": "Pena",
        "valores": [
          "Mais grave aumentada de 1/6 até 1/2",
          "Somam-se as penas"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque houve uma só ação sem desígnios autônomos.",
  "alternativas": {
    "A": "Correta. Pena mais grave, ou uma delas, aumentada de um sexto até metade.",
    "B": "Errada. Somar integralmente é regra do concurso material.",
    "C": "Errada. Há aumento, e não pena de um crime sem aumento.",
    "D": "Errada. Não se aplica a pena do menos grave com 2/3.",
    "E": "Errada. Os resultados múltiplos não são absorvidos."
  },
  "exemplo": "Um acidente culposo que fere duas pessoas.",
  "dicaProva": "Formal próprio: uma ação, 1/6 até 1/2."
},

"autoral:8:5.2.12#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um agente pratica crimes da mesma espéci",
  "gabarito": "A",
  "ideiaCentral": "No crime continuado, aplica-se uma só pena aumentada de um sexto a dois terços (CP, art. 71).",
  "aprofundada": "O art. 71 exige crimes da mesma espécie e condições semelhantes de tempo, lugar, maneira de execução e outras circunstâncias que permitam reconhecer a continuação. Presentes os requisitos, aplica-se a pena de um só crime, se idênticas, ou a mais grave, se diversas, aumentada de um sexto a dois terços. A identidade de espécie não torna a continuidade automática.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Crime continuado",
    "colunas": [
      "Requisitos",
      "Pena"
    ],
    "itens": [
      {
        "titulo": "Crimes",
        "valores": [
          "Da mesma espécie",
          "—"
        ]
      },
      {
        "titulo": "Condições",
        "valores": [
          "Tempo, lugar e modo semelhantes",
          "—"
        ]
      },
      {
        "titulo": "Aumento",
        "valores": [
          "—",
          "1/6 a 2/3 sobre uma só pena"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque os requisitos do art. 71 permitem considerar uma continuação.",
  "alternativas": {
    "A": "Correta. Uma pena, aumentada de um sexto a dois terços.",
    "B": "Errada. Não há soma obrigatória.",
    "C": "Errada. Não se aplica a pena mais leve reduzida.",
    "D": "Errada. A mesma espécie, isoladamente, não basta.",
    "E": "Errada. Os crimes posteriores não são extintos."
  },
  "exemplo": "Furtos semelhantes, praticados na mesma rua e no mesmo modo, em dias seguidos.",
  "dicaProva": "Continuidade: mesma espécie e condições semelhantes."
},

"autoral:8:5.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Ao fixar a pena de um réu, o juiz analis",
  "gabarito": "A",
  "ideiaCentral": "A dosimetria segue o sistema trifásico do art. 68 do CP.",
  "aprofundada": "O art. 68 do CP estrutura a fixação da pena em três fases: na primeira, a pena-base, com as circunstâncias judiciais do art. 59; na segunda, as circunstâncias agravantes e atenuantes; na terceira, as causas de aumento e de diminuição. O regime de cumprimento e o concurso de crimes são temas distintos.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Sistema trifásico",
    "itens": [
      "1ª fase: circunstâncias judiciais (art. 59)",
      "2ª fase: agravantes e atenuantes",
      "3ª fase: causas de aumento e de diminuição",
      "Pena definitiva"
    ]
  },
  "porQueGabarito": "Porque o método descrito corresponde às três fases do art. 68.",
  "alternativas": {
    "A": "Correta. Sistema trifásico do art. 68.",
    "B": "Errada. Não é bifásico.",
    "C": "Errada. O regime progressivo trata do cumprimento da pena.",
    "D": "Errada. A soma de penas é do concurso material.",
    "E": "Errada. Medida de segurança é instituto distinto."
  },
  "exemplo": "O juiz fixa a pena-base, depois reincidência ou confissão, depois a tentativa ou o concurso.",
  "dicaProva": "Pena-base, agravantes/atenuantes, majorantes/minorantes."
},

"autoral:8:5.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em condenação a pena privativa de liberd",
  "gabarito": "A",
  "ideiaCentral": "A substituição por pena restritiva de direitos depende dos requisitos do art. 44, e não é automática.",
  "aprofundada": "O art. 44 do CP exige, entre outros requisitos, pena aplicada não superior a quatro anos e crime cometido sem violência ou grave ameaça à pessoa (ou, se culposo, qualquer pena), além da análise subjetiva: culpabilidade, antecedentes, conduta social, personalidade e motivos. A substituição não decorre apenas da quantidade da pena nem do início do cumprimento.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Requisitos do art. 44",
    "colunas": [
      "Objetivos",
      "Subjetivos"
    ],
    "itens": [
      {
        "titulo": "Pena",
        "valores": [
          "Não superior a 4 anos (dolosos)",
          "—"
        ]
      },
      {
        "titulo": "Crime",
        "valores": [
          "Sem violência ou grave ameaça",
          "—"
        ]
      },
      {
        "titulo": "Condenado",
        "valores": [
          "Não reincidente em crime doloso, em regra",
          "Culpabilidade, antecedentes, conduta social, personalidade e motivos"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a substituição depende de requisitos legais cumulativos.",
  "alternativas": {
    "A": "Correta. Depende dos requisitos legais, incluindo limite de pena e circunstâncias do crime e do condenado.",
    "B": "Errada. Não é automática apenas pela quantidade de pena.",
    "C": "Errada. Não é vedada em todos os dolosos sem violência ou grave ameaça.",
    "D": "Errada. Não depende exclusivamente da primariedade.",
    "E": "Errada. Não ocorre apenas depois do início do cumprimento."
  },
  "exemplo": "Condenado a 2 anos por furto simples, primário e de bons antecedentes, tende a obter a substituição.",
  "dicaProva": "Art. 44: até 4 anos, sem violência ou grave ameaça, e análise subjetiva."
},

"autoral:8:5.3.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após o trânsito em julgado da condenação",
  "gabarito": "A",
  "ideiaCentral": "A morte do agente extingue a punibilidade, e a pena não passa da pessoa do condenado.",
  "aprofundada": "A morte do agente é causa de extinção da punibilidade prevista no art. 107, I, do CP, em respeito ao princípio da pessoalidade da pena (CF, art. 5º, XLV). A multa penal, por ser pena, não se transmite. A obrigação civil de reparar o dano, essa sim, pode alcançar sucessores até o limite da herança.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Efeitos da morte do agente",
    "colunas": [
      "Pena (inclusive multa)",
      "Reparação civil do dano"
    ],
    "itens": [
      {
        "titulo": "Transmite-se aos herdeiros?",
        "valores": [
          "Não",
          "Sim, até o limite da herança"
        ]
      },
      {
        "titulo": "Fundamento",
        "valores": [
          "CF, art. 5º, XLV; CP, art. 107, I",
          "CF, art. 5º, XLV; Código Civil"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a morte extingue a punibilidade e a pena é personalíssima.",
  "alternativas": {
    "A": "Correta. A morte extingue a punibilidade, e a pena não passa da pessoa do condenado.",
    "B": "Errada. A multa penal não se transmite como dívida civil.",
    "C": "Errada. A extinção alcança a punibilidade em geral, inclusive a multa.",
    "D": "Errada. A extinção não depende de declaração de inocência.",
    "E": "Errada. A responsabilidade penal não se transmite aos herdeiros."
  },
  "exemplo": "Condenado que morre antes de pagar a multa: a família não responde por ela.",
  "dicaProva": "Morreu: extingue-se a punibilidade; a pena não passa."
},

"autoral:8:5.3.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Antes do trânsito em julgado da condenaç",
  "gabarito": "A",
  "ideiaCentral": "Antes do trânsito em julgado, a prescrição é calculada pela pena máxima em abstrato (CP, art. 109).",
  "aprofundada": "O art. 109 do CP fixa os prazos prescricionais conforme a pena máxima cominada ao crime (prescrição da pretensão punitiva em abstrato). A contagem é feita observando-se as regras de início, interrupção, suspensão e redução dos arts. 110 a 117. Não há prazo único para todos os crimes nem depende apenas da instauração do inquérito.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Prescrição",
    "colunas": [
      "Antes do trânsito (PPP)",
      "Após o trânsito (PPE)"
    ],
    "itens": [
      {
        "titulo": "Base de cálculo",
        "valores": [
          "Pena máxima em abstrato ou pena aplicada",
          "Pena aplicada na sentença"
        ]
      },
      {
        "titulo": "Norma",
        "valores": [
          "Art. 109",
          "Art. 109 c/c 110"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a análise deve seguir os prazos do art. 109 e as regras correlatas.",
  "alternativas": {
    "A": "Correta. Os prazos do art. 109, ressalvadas as regras de redução, suspensão e interrupção.",
    "B": "Errada. Não há prazo fixo de cinco anos para todo crime.",
    "C": "Errada. O prazo civil geral não se aplica.",
    "D": "Errada. A instauração do inquérito não é o único critério.",
    "E": "Errada. A contagem não é exclusiva do recebimento da sentença."
  },
  "exemplo": "Crime com pena máxima de 8 anos prescreve em 12 anos, antes do trânsito.",
  "dicaProva": "Art. 109: pena máxima em abstrato define o prazo."
},

"autoral:8:5.3.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma lei concede anistia a determinada ca",
  "gabarito": "A",
  "ideiaCentral": "A anistia extingue a punibilidade (CP, art. 107, II).",
  "aprofundada": "Anistia, graça e indulto são causas de extinção da punibilidade previstas no art. 107, II, do CP. A anistia é concedida por lei do Congresso e apaga o crime em si. A extinção da punibilidade não equivale a decisão de mérito que declare inexistente o fato e não elimina automaticamente os efeitos civis da condenação.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Formas de clemência",
    "colunas": [
      "Anistia",
      "Graça",
      "Indulto"
    ],
    "itens": [
      {
        "titulo": "Concedida por",
        "valores": [
          "Lei (Congresso Nacional)",
          "Presidente da República",
          "Presidente da República"
        ]
      },
      {
        "titulo": "Alcance",
        "valores": [
          "Fatos",
          "Pessoa determinada",
          "Grupo de condenados"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 107, II, prevê a extinção da punibilidade pela anistia.",
  "alternativas": {
    "A": "Correta. Extingue a punibilidade, sem se confundir com absolvição.",
    "B": "Errada. Não apenas suspende a execução.",
    "C": "Errada. Não apaga automaticamente os efeitos civis.",
    "D": "Errada. Não converte a pena em multa.",
    "E": "Errada. Não depende do cumprimento integral da pena."
  },
  "exemplo": "Lei de anistia para crimes políticos de determinado período.",
  "dicaProva": "Anistia, graça e indulto: extinguem a punibilidade."
},

"autoral:8:5.4#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Após discussão, um agente dispara contra",
  "gabarito": "A",
  "ideiaCentral": "Matar alguém com intenção, sem qualificadora, é homicídio simples (CP, art. 121, caput).",
  "aprofundada": "O art. 121, caput, do CP tipifica o ato de matar alguém. A intenção de matar afasta a hipótese de lesão corporal seguida de morte, que exige dolo de lesionar e culpa no resultado agravador. Discussão ou vulnerabilidade, sem elementos legais específicos, não transformam o fato em homicídio culposo ou infanticídio.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Homicídio e figuras próximas",
    "colunas": [
      "Homicídio doloso",
      "Lesão corporal seguida de morte",
      "Homicídio culposo"
    ],
    "itens": [
      {
        "titulo": "Dolo",
        "valores": [
          "De matar",
          "De lesionar"
        ]
      },
      {
        "titulo": "Morte",
        "valores": [
          "Querida ou aceita",
          "Culposa (preterdolo)"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque houve intenção de matar e a vítima morreu, sem qualificadora.",
  "alternativas": {
    "A": "Correta. Homicídio simples, art. 121, caput.",
    "B": "Errada. Dolo de matar afasta a lesão seguida de morte.",
    "C": "Errada. Disparar com intenção de matar não é culposo.",
    "D": "Errada. Infanticídio exige requisitos específicos da mãe e do recém-nascido.",
    "E": "Errada. A omissão de socorro não absorve o homicídio."
  },
  "exemplo": "Disparar contra a vítima após discussão, com a intenção de matá-la.",
  "dicaProva": "Matar alguém: art. 121."
},

"autoral:8:5.4#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em uma briga, uma pessoa desfere soco em",
  "gabarito": "A",
  "ideiaCentral": "A lesão corporal simples ofende a integridade corporal ou a saúde, sem as consequências dos §§ 1º e 2º (CP, art. 129, caput).",
  "aprofundada": "O art. 129, caput, do CP pune quem ofende a integridade corporal ou a saúde de outrem. As formas grave (§ 1º) e gravíssima (§ 2º) dependem de consequências descritas expressamente, como incapacidade por mais de 30 dias, perigo de vida ou debilidade permanente. O simples atendimento médico não torna a lesão grave.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Lesão corporal",
    "colunas": [
      "Simples",
      "Grave",
      "Gravíssima"
    ],
    "itens": [
      {
        "titulo": "Artigo",
        "valores": [
          "129, caput",
          "129, § 1º",
          "129, § 2º"
        ]
      },
      {
        "titulo": "Exemplos",
        "valores": [
          "Sem as consequências dos parágrafos",
          "Incapacidade por mais de 30 dias, perigo de vida, debilidade, aceleração de parto",
          "Incapacidade permanente, enfermidade incurável, perda de membro"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o ferimento não gerou as consequências que qualificam a lesão como grave ou gravíssima.",
  "alternativas": {
    "A": "Correta. Pode configurar lesão corporal simples.",
    "B": "Errada. Atendimento médico não caracteriza perigo de vida.",
    "C": "Errada. Força física não é tentativa de homicídio sem dolo de matar.",
    "D": "Errada. Lesão corporal é crime, e não contravenção.",
    "E": "Errada. Qualquer ferimento não gera lesão gravíssima."
  },
  "exemplo": "Soco que causa um corte, tratado em pronto-socorro, sem incapacidade prolongada.",
  "dicaProva": "Grave e gravíssima: só pelas consequências do § 1º e § 2º."
},

"autoral:8:5.4#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Por mensagem dirigida à vítima, um agent",
  "gabarito": "A",
  "ideiaCentral": "A ameaça (CP, art. 147) é crime formal: não exige que o mal prometido se concretize.",
  "aprofundada": "O art. 147 do CP tipifica ameaçar alguém, por palavra, escrito, gesto ou qualquer outro meio simbólico, de causar-lhe mal injusto e grave. O crime se consuma quando a ameaça chega ao conhecimento da vítima, e não é necessária a concretização do mal. A ameaça pode ser feita à distância, inclusive por mensagem.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Ameaça",
    "itens": [
      "Promessa de mal injusto e grave",
      "Meio idôneo para intimidar",
      "Chega ao conhecimento da vítima",
      "Crime consumado, ainda que o mal não se realize"
    ]
  },
  "porQueGabarito": "Porque o crime não depende da efetivação do mal.",
  "alternativas": {
    "A": "Correta. Pode configurar ameaça, mesmo sem agressão.",
    "B": "Errada. A concretização do mal não é requisito.",
    "C": "Errada. Não exige vantagem econômica.",
    "D": "Errada. Constrangimento ilegal exige que a vítima seja obrigada a fazer, tolerar ou deixar de fazer algo.",
    "E": "Errada. Pode ser praticada por meio remoto."
  },
  "exemplo": "Enviar mensagem prometendo agredir a vítima.",
  "dicaProva": "Ameaça: mal injusto e grave, por qualquer meio."
},

"autoral:8:5.4.1#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Para subtrair a carteira de um pedestre,",
  "gabarito": "A",
  "ideiaCentral": "O que diferencia o roubo do furto é o emprego de violência, grave ameaça ou redução da resistência (CP, art. 157).",
  "aprofundada": "O art. 157 do CP exige a subtração mediante grave ameaça, violência a pessoa ou qualquer meio que reduza a vítima à impossibilidade de resistência. O valor do bem, o local público e a fuga não substituem esse elemento, e a ausência de consentimento já é compatível com o furto.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Furto e roubo",
    "colunas": [
      "Furto (art. 155)",
      "Roubo (art. 157)"
    ],
    "itens": [
      {
        "titulo": "Violência ou grave ameaça",
        "valores": [
          "Ausente",
          "Presente"
        ]
      },
      {
        "titulo": "Consentimento da vítima",
        "valores": [
          "Ausente",
          "Ausente"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o agente segurou a vítima com força, ou seja, houve violência contra a pessoa.",
  "alternativas": {
    "A": "Correta. O emprego de violência contra a pessoa.",
    "B": "Errada. O valor do bem não transforma furto em roubo.",
    "C": "Errada. A ausência de consentimento não basta.",
    "D": "Errada. A fuga não é elementar do roubo.",
    "E": "Errada. Via pública não é grave ameaça presumida."
  },
  "exemplo": "Segurar a vítima pelo braço e arrancar-lhe a carteira.",
  "dicaProva": "Roubo = subtração + violência ou grave ameaça."
},

"autoral:8:5.4.1#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Mediante grave ameaça, o agente obriga a",
  "gabarito": "A",
  "ideiaCentral": "Na extorsão, a vantagem depende de comportamento da vítima, constrangida mediante violência ou grave ameaça (CP, art. 158).",
  "aprofundada": "O art. 158 do CP pune constranger alguém, mediante violência ou grave ameaça, com o intuito de obter vantagem econômica indevida, a fazer, tolerar que se faça ou deixar de fazer alguma coisa. No roubo, o agente subtrai; na extorsão, a vítima colabora, constrangida. Segundo entendimento consolidado, a extorsão se consuma com o constrangimento, ainda que a vantagem não seja recebida.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Roubo e extorsão",
    "colunas": [
      "Roubo",
      "Extorsão"
    ],
    "itens": [
      {
        "titulo": "Quem retira o bem",
        "valores": [
          "O agente subtrai",
          "A vítima entrega ou faz algo, constrangida"
        ]
      },
      {
        "titulo": "Meio",
        "valores": [
          "Violência ou grave ameaça",
          "Violência ou grave ameaça"
        ]
      },
      {
        "titulo": "Consumação",
        "valores": [
          "Subtração",
          "Constrangimento, sem exigir a vantagem"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque a vantagem depende de ato da vítima, obrigada pela ameaça.",
  "alternativas": {
    "A": "Correta. A obtenção depende de comportamento da vítima, constrangida.",
    "B": "Errada. A subtração direta é característica do roubo.",
    "C": "Errada. Há grave ameaça ou violência.",
    "D": "Errada. Não exige recebimento da vantagem para consumar.",
    "E": "Errada. A vítima não precisa ser funcionária pública."
  },
  "exemplo": "Obrigar alguém, sob ameaça, a fazer uma transferência bancária.",
  "dicaProva": "Roubo: o agente toma. Extorsão: a vítima entrega, constrangida."
},

"autoral:8:5.4.2#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Uma pessoa reproduz integralmente, sem a",
  "gabarito": "A",
  "ideiaCentral": "Reproduzir e vender obra protegida, com intuito de lucro, configura a forma qualificada do art. 184, § 2º.",
  "aprofundada": "O art. 184, § 2º, do CP alcança quem, com intuito de lucro direto ou indireto, distribui, vende, expõe à venda, aluga, introduz no país, adquire, oculta, empresta, troca ou mantém em depósito original ou cópia de obra intelectual produzida sem autorização. O intuito de lucro integra a forma qualificada, e não a afasta.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Violação de direito autoral",
    "itens": [
      "Reprodução sem autorização",
      "Intuito de lucro",
      "Distribuição ou venda",
      "Art. 184, § 2º"
    ]
  },
  "porQueGabarito": "Porque houve reprodução, venda e intuito de lucro.",
  "alternativas": {
    "A": "Correta. Art. 184, § 2º.",
    "B": "Errada. Não é furto, pois a obra intelectual não é subtraída.",
    "C": "Errada. Não há grave ameaça.",
    "D": "Errada. O lucro não impede a forma qualificada.",
    "E": "Errada. Obra intelectual tem proteção penal."
  },
  "exemplo": "Imprimir e vender cópias piratas de um livro.",
  "dicaProva": "Lucro: qualificado."
},

"autoral:8:5.4.2#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Sem autorização do titular, uma pessoa d",
  "gabarito": "A",
  "ideiaCentral": "A disponibilização de obra ao público em plataforma digital, com intuito de lucro, pode configurar o art. 184, § 3º.",
  "aprofundada": "O art. 184, § 3º, do CP contempla a oferta ao público, mediante cabo, fibra ótica, satélite, ondas ou qualquer outro sistema que permita ao usuário realizar a seleção da obra e recebê-la em um tempo e lugar previamente determinados por quem formula a demanda, com intuito de lucro direto ou indireto e sem autorização. O lucro indireto também é relevante. A proteção autoral não depende de registro.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Disponibilização digital",
    "itens": [
      "Obra protegida",
      "Oferta ao público por sistema digital",
      "Sem autorização, com intuito de lucro direto ou indireto",
      "Art. 184, § 3º"
    ]
  },
  "porQueGabarito": "Porque a lei prevê expressamente a disponibilização digital com intuito de lucro.",
  "alternativas": {
    "A": "Correta. Pode alcançar a disponibilização não autorizada com intuito de lucro (§ 3º).",
    "B": "Errada. O meio digital não exclui a incidência penal.",
    "C": "Errada. O lucro indireto não afasta a tipicidade.",
    "D": "Errada. A proteção autoral não exige registro em cartório.",
    "E": "Errada. Há consequências penais, além das civis."
  },
  "exemplo": "Disponibilizar filmes em site com anúncios pagos, sem autorização.",
  "dicaProva": "Meio digital e lucro indireto também contam."
},

"autoral:8:5.4.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Mediante grave ameaça, um agente constra",
  "gabarito": "A",
  "ideiaCentral": "Constranger, mediante violência ou grave ameaça, a ato libidinoso configura estupro (CP, art. 213).",
  "aprofundada": "O art. 213 do CP abrange tanto a conjunção carnal quanto outros atos libidinosos quando impostos mediante violência ou grave ameaça. A importunação sexual (art. 215-A) é subsidiária e não envolve violência ou grave ameaça; o assédio sexual (art. 216-A) exige relação de hierarquia ou ascendência funcional.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Crimes sexuais",
    "colunas": [
      "Estupro (art. 213)",
      "Importunação sexual (art. 215-A)",
      "Assédio sexual (art. 216-A)"
    ],
    "itens": [
      {
        "titulo": "Violência ou grave ameaça",
        "valores": [
          "Exigida",
          "Ausente",
          "Ausente (há constrangimento)"
        ]
      },
      {
        "titulo": "Relação funcional",
        "valores": [
          "Não exigida",
          "Não exigida",
          "Superioridade hierárquica ou ascendência"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque houve grave ameaça para impor ato libidinoso.",
  "alternativas": {
    "A": "Correta. Pode configurar estupro.",
    "B": "Errada. Com grave ameaça, não é importunação sexual.",
    "C": "Errada. O assédio exige relação hierárquica.",
    "D": "Errada. Não exige lesão corporal comprovada.",
    "E": "Errada. Atos libidinosos diversos da conjunção carnal também são abrangidos."
  },
  "exemplo": "Obrigar alguém, mediante ameaça, a praticar sexo oral.",
  "dicaProva": "Estupro: conjunção ou outro ato libidinoso com violência ou grave ameaça."
},

"autoral:8:5.4.3#2":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em local público, sem violência ou grave",
  "gabarito": "A",
  "ideiaCentral": "Ato libidinoso sem anuência, sem violência ou grave ameaça, pode configurar importunação sexual (CP, art. 215-A).",
  "aprofundada": "O art. 215-A do CP tipifica praticar contra alguém, sem a sua anuência, ato libidinoso com o objetivo de satisfazer a própria lascívia ou a de terceiro, se o ato não constitui crime mais grave. O estupro exige violência ou grave ameaça, e o assédio exige superioridade hierárquica ou ascendência.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Importunação sexual",
    "itens": [
      "Ato libidinoso contra alguém",
      "Sem anuência",
      "Sem violência ou grave ameaça",
      "Art. 215-A, se não houver crime mais grave"
    ]
  },
  "porQueGabarito": "Porque o tipo é subsidiário e exige ausência de violência ou grave ameaça.",
  "alternativas": {
    "A": "Correta. Importunação sexual, art. 215-A.",
    "B": "Errada. O estupro exige violência ou grave ameaça.",
    "C": "Errada. O assédio exige relação hierárquica.",
    "D": "Errada. O ato obsceno não se aplica a qualquer situação em local público.",
    "E": "Errada. O constrangimento ilegal não absorve todo ato libidinoso."
  },
  "exemplo": "Passar a mão no corpo de alguém no transporte público, sem violência.",
  "dicaProva": "Importunação: ato libidinoso sem anuência e sem violência."
},

"autoral:8:5.4.3#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Um superior hierárquico constrange subor",
  "gabarito": "A",
  "ideiaCentral": "O assédio sexual exige constrangimento para obter favorecimento sexual, com prevalecimento da superioridade hierárquica ou ascendência (CP, art. 216-A).",
  "aprofundada": "O art. 216-A do CP exige constranger alguém com o intuito de obter vantagem ou favorecimento sexual, prevalecendo-se o agente da sua condição de superior hierárquico ou ascendência inerentes ao exercício de emprego, cargo ou função. Não exige violência física nem conjunção carnal, e a consumação independe da aceitação da vítima.",
  "diagrama": {
    "tipo": "fluxo",
    "titulo": "Assédio sexual",
    "itens": [
      "Superior hierárquico ou ascendência",
      "Constrangimento da vítima",
      "Intuito de obter vantagem ou favorecimento sexual",
      "Consumação, independentemente de aceitação"
    ]
  },
  "porQueGabarito": "Porque o tipo exige o prevalecimento da superioridade funcional.",
  "alternativas": {
    "A": "Correta. Constrangimento com intuito sexual e prevalecimento de hierarquia ou ascendência.",
    "B": "Errada. Elogio ou convite entre colegas não configura o crime.",
    "C": "Errada. O crime não exige violência física nem conjunção carnal.",
    "D": "Errada. A hierarquia refere-se ao emprego, cargo ou função.",
    "E": "Errada. A aceitação da vítima não é requisito."
  },
  "exemplo": "Chefe que condiciona a promoção a um favor sexual.",
  "dicaProva": "Assédio sexual: chefe + constrangimento + fim sexual."
},

"autoral:8:5.3#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Na sentença condenatória, o juiz avalia ",
  "gabarito": "A",
  "ideiaCentral": "O Código Penal classifica as penas em privativas de liberdade, restritivas de direitos e multa (art. 32).",
  "aprofundada": "O art. 32 do CP prevê três espécies de pena: privativas de liberdade, restritivas de direitos e multa. A reclusão e a detenção são espécies de pena privativa de liberdade. A prisão preventiva é medida cautelar, e não pena.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Penas (art. 32)",
    "colunas": [
      "Privativas de liberdade",
      "Restritivas de direitos",
      "Multa"
    ],
    "itens": [
      {
        "titulo": "Espécies",
        "valores": [
          "Reclusão, detenção e prisão simples",
          "Prestação pecuniária, perda de bens, prestação de serviço, interdição e limitação de fim de semana",
          "Pecuniária, em dias-multa"
        ]
      },
      {
        "titulo": "Natureza",
        "valores": [
          "Restringe a liberdade de locomoção",
          "Substitui a prisão em hipóteses do art. 44",
          "Atinge o patrimônio do condenado"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 32 apresenta essas três categorias.",
  "alternativas": {
    "A": "Correta. Privativas de liberdade, restritivas de direitos e multa.",
    "B": "Errada. Reclusão, detenção e prisão simples são espécies da privativa de liberdade.",
    "C": "Errada. Advertência não é espécie de pena do CP.",
    "D": "Errada. Medidas cautelares não são penas.",
    "E": "Errada. Prisão preventiva é cautelar, e não pena."
  },
  "exemplo": "Condenado a detenção: é pena privativa de liberdade.",
  "dicaProva": "Três espécies: PRIVAR, RESTRINGIR, MULTAR."
},

"autoral:8:5.4.1#1":{
  "geradaPorIA": true,
  "enunciadoInicio": "Sem violência ou grave ameaça, uma pesso",
  "gabarito": "A",
  "ideiaCentral": "Subtrair coisa alheia móvel sem violência ou grave ameaça é furto (CP, art. 155).",
  "aprofundada": "O art. 155 do CP tipifica subtrair, para si ou para outrem, coisa alheia móvel. O roubo (art. 157) exige violência ou grave ameaça; a apropriação indébita (art. 168) pressupõe posse ou detenção legítima anterior; o estelionato (art. 171) exige fraude; a extorsão (art. 158) exige constrangimento.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Crimes patrimoniais",
    "colunas": [
      "Furto",
      "Roubo",
      "Apropriação indébita",
      "Extorsão"
    ],
    "itens": [
      {
        "titulo": "Elemento central",
        "valores": [
          "Subtração sem violência",
          "Subtração com violência ou grave ameaça",
          "Posse legítima anterior que vira domínio",
          "Constrangimento para obter vantagem"
        ]
      },
      {
        "titulo": "Artigo",
        "valores": [
          "155",
          "157",
          "168",
          "158"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque houve subtração de bem móvel alheio sem violência ou grave ameaça.",
  "alternativas": {
    "A": "Correta. Furto, art. 155.",
    "B": "Errada. Não se presume grave ameaça em repartição pública.",
    "C": "Errada. Não havia posse legítima anterior.",
    "D": "Errada. Não houve constrangimento para entregar.",
    "E": "Errada. Não houve fraude."
  },
  "exemplo": "Pegar o telefone esquecido sobre a mesa e sair com ele.",
  "dicaProva": "Furto: subtrai sem violência."
},

"autoral:8:5.4.2#3":{
  "geradaPorIA": true,
  "enunciadoInicio": "Em investigação de violação de direito a",
  "gabarito": "A",
  "ideiaCentral": "A ação penal nos crimes contra o direito autoral varia conforme a modalidade (CP, art. 186).",
  "aprofundada": "O art. 186 do CP diferencia a ação penal: no caput do art. 184, é privada; nos §§ 1º e 2º, pública incondicionada; no § 3º, pública condicionada à representação; e nos crimes em detrimento de entidades de direito público, a ação é pública incondicionada. Assim, não há regra única para todas as hipóteses.",
  "diagrama": {
    "tipo": "comparativo",
    "titulo": "Ação penal (art. 186)",
    "colunas": [
      "Art. 184, caput",
      "Art. 184, §§ 1º e 2º",
      "Art. 184, § 3º"
    ],
    "itens": [
      {
        "titulo": "Natureza",
        "valores": [
          "Privada",
          "Pública incondicionada",
          "Pública condicionada à representação"
        ]
      },
      {
        "titulo": "Quem provoca",
        "valores": [
          "Ofendido, por queixa-crime",
          "Ministério Público",
          "Ministério Público, com representação do ofendido"
        ]
      }
    ]
  },
  "porQueGabarito": "Porque o art. 186 distingue a ação conforme a modalidade.",
  "alternativas": {
    "A": "Correta. A ação varia conforme a modalidade do art. 184.",
    "B": "Errada. Nem todos dependem de representação.",
    "C": "Errada. Nem todos são de ação privada.",
    "D": "Errada. Não é pública incondicionada em qualquer hipótese.",
    "E": "Errada. O valor da obra não define a ação penal."
  },
  "exemplo": "Violação simples: queixa-crime. Pirataria com lucro: ação pública.",
  "dicaProva": "Art. 186: a ação depende do parágrafo."
}
};
