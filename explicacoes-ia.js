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
    "E": "Errada. Não se dispensam critérios legais de abordagem."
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
}
};
