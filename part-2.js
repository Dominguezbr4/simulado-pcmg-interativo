"use strict";
(function(){
const store=(globalThis.PCMG_OFFICIAL_COMMENTARY=globalThis.PCMG_OFFICIAL_COMMENTARY||{});
Object.assign(store,{
17:{
  core:"IPv4 tem endereços de 32 bits; IPv6 tem 128 bits. O IPv6 foi projetado com segurança (IPsec) e mobilidade como parte do padrão.",
  why:"No IPv6, o suporte a <b>IPsec</b> (segurança) e à <b>mobilidade</b> faz parte da especificação do protocolo. No IPv4, esses recursos foram acrescentados depois, como extensões opcionais.",
  options:{
    A:"Errada. O IPv4 usa <b>32 bits</b> (ex.: 192.168.0.1), não 64.",
    B:"Errada. O IPv6 reduz muito a necessidade de NAT, mas não a elimina «completamente»: o NAT ainda pode existir por política ou segurança.",
    C:"Errada. O cabeçalho do IPv6 é maior em bytes, mas é <b>fixo e mais simples</b>, o que facilita o roteamento.",
    D:"Correta. Segurança e mobilidade são nativas no IPv6 e opcionais no IPv4.",
    E:"Errada. O IPv6 tem 2¹²⁸ endereços, contra 2³² do IPv4: é absurdamente mais que «quatro vezes»."
  },
  diagram:{type:"table",title:"IPv4 x IPv6",head:["","IPv4","IPv6"],rows:[["Tamanho","32 bits","128 bits"],["Escrita","Decimal com pontos: 192.168.0.1","Hexadecimal com dois-pontos: 2001:db8::1"],["Quantidade","≈ 4,3 bilhões","≈ 3,4 × 10³⁸"],["IPsec","Opcional","Previsto no padrão"],["NAT","Muito usado","Pouco necessário"]]},
  tip:"Palavras absolutas como «completamente» e «exclusivamente» costumam indicar alternativa errada em Informática."
},
18:{
  core:"Rede cabeada = estabilidade, velocidade e segurança física. Rede sem fio = mobilidade e facilidade de instalação.",
  why:"A alternativa B resume corretamente a troca entre as duas tecnologias: o cabo oferece <b>estabilidade, banda e segurança física</b> (é preciso acesso ao cabo para interceptar); o Wi-Fi oferece <b>mobilidade e flexibilidade</b>.",
  options:{
    A:"Errada. O Wi-Fi costuma ter <b>maior</b> latência, por causa de interferência e compartilhamento do meio.",
    B:"Correta. É a comparação mais abrangente e tecnicamente correta.",
    C:"Errada. Redes sem fio sofrem interferência de micro-ondas, paredes, outras redes e aparelhos Bluetooth.",
    D:"Errada. O padrão cabeado atual é o par trançado (cabo de rede), não o coaxial. E o Wi-Fi também opera em 5 GHz e 6 GHz.",
    E:"Errada. Em geral, a rede cabeada oferece banda maior e mais estável."
  },
  diagram:{type:"table",title:"Comparação rápida",head:["Critério","Com fio (Ethernet)","Sem fio (Wi-Fi)"],rows:[["Estabilidade","Alta","Variável"],["Velocidade","Alta e constante","Depende do sinal"],["Mobilidade","Baixa","Alta"],["Interferência","Baixa","Alta"],["Instalação","Exige cabos","Rápida"]]},
  tip:"Desconfie de «imune», «exclusivamente» e «sempre»."
},
19:{
  core:"Word e Writer têm quase as mesmas funções básicas. A diferença cobrada é a coautoria em tempo real, típica de serviços em nuvem.",
  why:"A edição colaborativa em tempo real, com várias pessoas mexendo no mesmo arquivo ao mesmo tempo, depende de armazenamento em nuvem (Word com OneDrive/SharePoint). O LibreOffice Writer de desktop <b>não</b> oferece isso nativamente.",
  options:{
    A:"Nativa nos dois. Ambos inserem e formatam tabelas.",
    B:"Nativa nos dois. Ambos usam estilos (Título 1, Corpo de texto etc.).",
    C:"Nativa nos dois. Word: «Correspondências». Writer: «Assistente de mala direta».",
    D:"Não é comum aos dois (é o gabarito). Coautoria em tempo real não é recurso nativo do Writer.",
    E:"Nativa nos dois. Ambos exportam para PDF."
  },
  example:"Mala direta é o recurso usado para gerar, a partir de uma lista, várias intimações com nomes e endereços diferentes.",
  tip:"Em questões «à exceção de», marque mentalmente C ou E para cada alternativa e procure a única diferente."
},
20:{
  core:"Excel usa VBA para macros. O LibreOffice Calc aceita macros em Basic e também em Python.",
  why:"Programar <b>macros</b> em Python é possível no Calc, mas não no Excel, cujo editor de macros usa VBA. Como a pergunta exige suporte nativo em <b>ambos</b>, a alternativa D é a resposta.",
  options:{
    A:"Suportado pelos dois. Ambos criam gráficos.",
    B:"Suportado pelos dois. Ambos têm AutoFiltro.",
    C:"Suportado pelos dois. Excel: Tabela Dinâmica. Calc: Tabela dinâmica (antigo Assistente de dados).",
    D:"Não suportado pelos dois (é o gabarito). Macros em Python não são o padrão do Excel.",
    E:"Suportado pelos dois. Ambos abrem e editam CSV."
  },
  diagram:{type:"table",title:"Excel x LibreOffice Calc",head:["Recurso","Excel","Calc"],rows:[["Gráficos","Sim","Sim"],["Filtro automático","Sim","Sim"],["Tabela dinâmica","Sim","Sim"],["Importar CSV","Sim","Sim"],["Macros","VBA","Basic e Python"]]},
  tip:"Cuidado: hoje existe o recurso «Python no Excel» para fórmulas, que roda na nuvem do Microsoft 365. Ele não é programação de <b>macros</b>, que é o que a questão perguntou."
},
21:{
  core:"Worm se espalha sozinho pela rede. Cavalo de Troia se disfarça de programa legítimo e precisa que o usuário o execute.",
  why:"A principal diferença é a <b>forma de propagação</b>: o worm se replica automaticamente explorando falhas da rede; o cavalo de Troia depende de o usuário instalá-lo achando que é algo útil.",
  options:{
    A:"Errada. Inverte os conceitos: quem depende de outro programa é o vírus; o worm é autônomo.",
    B:"Correta. Replicação automática (worm) x instalação enganosa pelo usuário (cavalo de Troia).",
    C:"Errada. Roubar dados é típico de spyware; criptografar para pedir resgate é ransomware.",
    D:"Errada. Worms causam dano (consomem rede, abrem portas). Cavalos de Troia nem sempre destroem: muitos só abrem acesso remoto.",
    E:"Errada. Inverte os conceitos."
  },
  diagram:{type:"table",title:"Principais malwares",head:["Tipo","Como se espalha","O que faz"],rows:[["Vírus","Anexado a arquivo, precisa ser executado","Infecta outros arquivos"],["Worm","Sozinho, pela rede","Replica-se e consome recursos"],["Cavalo de Troia","Usuário instala achando que é útil","Abre porta para outros ataques"],["Ransomware","Vários meios","Sequestra dados e pede resgate"],["Spyware","Vários meios","Espiona e envia dados"]]},
  tip:"Memorize pela imagem: o verme rasteja sozinho; o cavalo de Troia é o presente que você mesmo põe para dentro."
},
22:{
  core:"Phishing é a «pescaria»: uma isca (e-mail, SMS, site falso) para o usuário entregar dados.",
  why:"João recebeu um e-mail fraudulento com link para uma página <b>idêntica</b> à do banco e digitou ali suas credenciais. Isso é exatamente o phishing: engenharia social para capturar dados.",
  options:{
    A:"Errada. Ransomware criptografa arquivos e pede resgate. A ameaça de «bloqueio» no e-mail era só a isca.",
    B:"Correta. E-mail falso + página clonada + captura de senha = phishing.",
    C:"Errada. DoS tira um serviço do ar com excesso de requisições. Não houve isso.",
    D:"Errada. Spoofing é falsificar a origem (e-mail, IP). Pode ser usado como técnica, mas o ataque descrito é classificado como phishing.",
    E:"Errada. Não há indício de programa instalado: João entregou a senha voluntariamente."
  },
  diagram:{type:"flow",title:"Anatomia do phishing",steps:["Isca com urgência: «evite bloqueio»","Link para site clonado","Vítima digita credenciais","Golpista acessa a conta"]},
  tip:"Urgência + link + pedido de senha = phishing."
},
23:{
  core:"Criptografia assimétrica usa um par de chaves: a pública pode ser divulgada; a privada fica só com o dono.",
  why:"Para que <b>só João</b> leia, Maria cifra com a <b>chave pública de João</b>. Somente a <b>chave privada de João</b>, que só ele tem, consegue decifrar.",
  options:{
    A:"Errada. Cifrar com a chave privada de Maria serve para <b>assinatura</b>: qualquer um com a chave pública dela decifra. Não há sigilo.",
    B:"Correta. Sigilo = chave pública do destinatário.",
    C:"Errada. A chave pública de Maria não tem relação com a chave privada de João.",
    D:"Errada. Maria nunca tem a chave privada de João.",
    E:"Errada. Isso descreve criptografia simétrica, não assimétrica."
  },
  diagram:{type:"table",title:"Qual chave usar?",head:["Objetivo","Quem cifra","Com qual chave","Quem abre"],rows:[["Sigilo","Remetente","Pública do destinatário","Privada do destinatário"],["Assinatura (autoria)","Remetente","Privada do remetente","Pública do remetente"]]},
  tip:"Sigilo: pública do destinatário. Assinatura: privada do remetente."
},
24:{
  core:"BSD é permissiva (quase sem exigências). GPL é copyleft (quem redistribui deve manter a mesma licença). GPLv3 acrescentou regras contra DRM e sobre patentes.",
  why:"A GPLv3 (2007) incluiu cláusulas contra a «tivoização» e o uso de DRM para impedir o usuário de rodar versões modificadas, além de regras sobre patentes. A GPLv2 (1991) não trata disso.",
  options:{
    A:"Errada. A BSD <b>não</b> exige manter a mesma licença. Isso é característica da GPL (copyleft).",
    B:"Correta. Proteção contra DRM é novidade da GPLv3.",
    C:"Errada. BSD não obriga a compartilhar modificações; GPLv2 obriga quem redistribui a liberar o código.",
    D:"Errada. Código «só GPLv2» não é automaticamente compatível com a GPLv3. Só há compatibilidade quando o autor escreveu «ou qualquer versão posterior».",
    E:"Errada. A BSD permite uso em software proprietário. É justamente a mais permissiva."
  },
  diagram:{type:"table",title:"Licenças comparadas",head:["","BSD","GPLv2","GPLv3"],rows:[["Tipo","Permissiva","Copyleft","Copyleft"],["Pode virar proprietário?","Sim","Não","Não"],["Trata de DRM?","Não","Não","Sim"],["Trata de patentes?","Não","Pouco","Sim"]]},
  tip:"BSD = liberdade para o desenvolvedor. GPL = liberdade garantida para o usuário."
},
25:{
  core:"Na LC 129/2013, cada órgão da PCMG tem competências próprias. Remoção de investigador ou escrivão dentro do mesmo Departamento é da Superintendência de Investigação e Polícia Judiciária.",
  why:"O <b>art. 38, V, da LC 129/2013</b> dá à Superintendência de Investigação e Polícia Judiciária a competência para «remover Investigadores de Polícia e Escrivães de Polícia, a pedido ou por permuta, nos limites de determinado Departamento de Polícia Civil».",
  options:{
    A:"Errada. A Superintendência de Informações e Inteligência Policial cuida da atividade de inteligência.",
    B:"Errada. A Superintendência de Planejamento, Gestão e Finanças cuida de orçamento, logística e gestão.",
    C:"Correta. Art. 38, V, da LC 129/2013.",
    D:"Errada. A Corregedoria orienta, fiscaliza e apura a conduta dos policiais. Não faz remoção por permuta.",
    E:"Errada. A Chefia Adjunta não recebeu essa competência."
  },
  diagram:{type:"flow",title:"Quem remove? (art. 38, V)",steps:["Investigadores ou escrivães","A pedido ou por permuta","Dentro do mesmo Departamento","Superintendência de Investigação e Polícia Judiciária","Entre Departamentos: ela só propõe ao Chefe da PCMG"]},
  tip:"Repare no limite «dentro do mesmo Departamento». Se a remoção for entre Departamentos, a Superintendência apenas propõe ao Chefe da PCMG.",
  law:"LC estadual nº 129/2013, art. 38, V."
},
26:{
  core:"A Lei 5.406/1969 (art. 158) lista os casos de demissão. A banca troca números: o prazo de faltas interpoladas é de 45 dias.",
  why:"O art. 158 prevê demissão por <b>procedimento irregular de natureza grave</b> (inciso II) e por <b>exercício de atividade remunerada durante licença para tratamento de saúde</b> (inciso VI). Por isso II e III estão certos. O item I está errado porque o prazo legal de ausências interpoladas é de <b>mais de 45 dias</b> em um ano (inciso V), e não 30.",
  options:{
    A:"Errada. O item I traz prazo errado (30 em vez de 45 dias).",
    B:"Errada. Esquece o item III, que também é caso de demissão.",
    C:"Errada. Esquece o item II, que também é caso de demissão.",
    D:"Correta. II (art. 158, VI) e III (art. 158, II).",
    E:"Errada. O item I está com o prazo adulterado."
  },
  diagram:{type:"table",title:"Faltas e demissão (Lei 5.406/1969)",head:["Situação","Regra"],rows:[["Faltas consecutivas","Mais de 30 dias = abandono de cargo (art. 158, I e § 1º)"],["Faltas interpoladas","Mais de 45 dias em um ano (art. 158, V)"],["Trabalho remunerado em licença médica","Demissão (art. 158, VI)"],["Procedimento irregular grave","Demissão (art. 158, II)"]]},
  tip:"30 dias seguidos = abandono. 45 dias intercalados em um ano = demissão por faltas. A FGV misturou os dois números.",
  law:"Lei estadual nº 5.406/1969, art. 158."
},
27:{
  core:"Causa justificativa <b>afasta</b> a transgressão. Circunstância atenuante só <b>diminui</b> a pena.",
  why:"O art. 153, § 1º, II, da Lei 5.406/1969 lista como causa justificativa o «motivo de força maior plenamente comprovado e justificado».",
  options:{
    A:"Errada. Confissão espontânea é <b>atenuante</b> (art. 153, § 2º, IX).",
    B:"Correta. Força maior comprovada é causa justificativa (art. 153, § 1º, II).",
    C:"Errada. Cometer a transgressão para evitar mal maior é <b>atenuante</b> (art. 153, § 2º, V). Cuidado: parece justificativa, mas a lei a colocou entre as atenuantes.",
    D:"Errada. Bom comportamento anterior é atenuante (art. 153, § 2º, I).",
    E:"Errada. Relevância de serviços prestados é atenuante (art. 153, § 2º, II)."
  },
  diagram:{type:"table",title:"Art. 153 da Lei 5.406/1969",head:["Causas justificativas (§ 1º)","Atenuantes (§ 2º)"],rows:[["Ignorância plenamente comprovada","Bom comportamento anterior"],["Força maior comprovada","Relevância de serviços prestados"],["Ação meritória no interesse do serviço","Falta de prática do serviço"],["Obediência a ordem superior","Evitar mal maior"],["Legítima defesa própria ou de outrem","Confissão espontânea"],["Uso imperativo de meios violentos (casos previstos)","Reparar o dano antes da pena"]]},
  tip:"A pegadinha clássica é a alternativa C: «evitar mal maior» soa como justificativa, mas a lei a trata como atenuante.",
  law:"Lei estadual nº 5.406/1969, art. 153."
},
28:{
  core:"O art. 49 da LC 129/2013 lista as verbas indenizatórias e gratificações. A FGV acrescentou uma palavra no item II.",
  why:"O item I reproduz o auxílio-natalidade (art. 49, XIV) e o item III reproduz o translado ou remoção quando ferido, acidentado ou falecido em serviço (art. 49, VI). O item II está errado porque a ajuda de custo é devida em caso de remoção <b>ex officio</b> (de ofício); a banca incluiu «ou a pedido», que a lei não prevê.",
  options:{
    A:"Errada. Esquece o item III, que está correto.",
    B:"Errada. O item II é justamente o adulterado.",
    C:"Errada. Esquece o item I, que está correto.",
    D:"Correta. I e III reproduzem o art. 49.",
    E:"Errada. O item II não confere com a lei."
  },
  example:"Se você pedir para mudar de cidade por interesse pessoal, não recebe ajuda de custo. Se a PCMG mandar você mudar (de ofício), recebe um mês de vencimento.",
  tip:"Na lei seca, uma palavra muda tudo: «de ofício» ≠ «a pedido».",
  law:"LC estadual nº 129/2013, art. 49, I, VI e XIV."
},
29:{
  core:"Afastamento para curso (LC 129/2013, art. 68): até três meses, prorrogável por mais três. Quem estuda às custas do Estado deve servir por mais três anos ou ressarcir.",
  why:"Só o item III está correto: ele reproduz o art. 69. O item I dobrou os prazos (a lei fala em <b>três meses</b>, prorrogável até o máximo de <b>três meses</b>). O item II trocou o período de permanência obrigatória: são <b>três anos</b>, e não cinco (art. 68, § 4º).",
  options:{
    A:"Errada. O item I está com prazos adulterados.",
    B:"Errada. O item II está com prazo adulterado.",
    C:"Correta. Apenas o III (art. 69).",
    D:"Errada. O item II está errado.",
    E:"Errada. I e II estão errados."
  },
  diagram:{type:"table",title:"Números do afastamento para estudo",head:["Regra","Prova (errado)","Lei (certo)"],rows:[["Prazo do curso","6 meses + 6","3 meses + 3 (art. 68, I)"],["Permanência depois do curso","5 anos","3 anos (art. 68, § 4º)"],["Exercer outra função","—","Proibido, sob pena de cassação (art. 69)"]]},
  tip:"Afastamento para curso também não é concedido a quem está em estágio probatório ou respondendo a sindicância ou PAD (art. 68, § 1º).",
  law:"LC estadual nº 129/2013, arts. 68 e 69."
},
30:{
  core:"A revisão do processo disciplinar (Lei 5.406/1969, arts. 195 a 205) pode ser pedida a qualquer tempo e nunca agrava a pena.",
  why:"A alternativa A é a incorreta: o art. 197 permite que, em caso de morte do punido, a revisão seja pedida pelo <b>cônjuge, ascendente, descendente ou irmão</b>. A banca escreveu «vedada», o contrário da lei.",
  options:{
    A:"Incorreta (é o gabarito). A lei autoriza o cônjuge sobrevivente a pedir a revisão.",
    B:"Correta. Art. 199, § 1º: quem integrou a comissão do processo fica impedido.",
    C:"Correta. Art. 204: julgada procedente, a pena é reduzida ou cancelada.",
    D:"Correta. Art. 196: a qualquer tempo e sem agravar a pena.",
    E:"Correta. Art. 198: alegar só injustiça não basta."
  },
  diagram:{type:"flow",title:"Revisão disciplinar",steps:["Quem pede: punido, procurador ou, se ele morreu, cônjuge, ascendente, descendente ou irmão","Quando: a qualquer tempo","Quem julga: comissão sem membros do processo original","Resultado possível: reduzir ou cancelar a pena, nunca agravar"]},
  tip:"Em «assinale a incorreta», procure a alternativa que <b>proíbe</b> algo que a lei permite.",
  law:"Lei estadual nº 5.406/1969, arts. 196 a 204."
},
31:{
  core:"Desconcentração: distribuição de tarefas <b>dentro</b> da mesma pessoa jurídica, criando órgãos. Descentralização: transferência para <b>outra</b> pessoa jurídica (autarquia, empresa pública etc.).",
  why:"A PCMG não tem personalidade jurídica própria: ela é um <b>órgão</b> do Estado de Minas Gerais, portanto da <b>Administração Direta</b>. Surgiu da divisão interna de competências do Estado, ou seja, da <b>desconcentração</b>.",
  options:{
    A:"Correta. Órgão + Administração Direta + desconcentração.",
    B:"Errada. Órgão nasce de desconcentração, não de descentralização.",
    C:"Errada. Órgão não integra a Administração Indireta.",
    D:"Errada. A PCMG não é autarquia; e autarquia nasce de descentralização.",
    E:"Errada. A PCMG não é autarquia."
  },
  diagram:{type:"table",title:"Desconcentração x descentralização",head:["","Desconcentração","Descentralização"],rows:[["O que surge","Órgão (sem personalidade jurídica)","Nova pessoa jurídica ou delegação"],["Onde fica","Administração Direta","Administração Indireta (ou particular)"],["Relação","Hierarquia","Controle (tutela), sem hierarquia"],["Exemplo","PCMG, Secretarias, Ministérios","Detran autarquia, Correios, concessionárias"]]},
  tip:"Desconcentração rima com órgão «dentro de casa»; descentralização manda a tarefa «para fora»."
},
32:{
  core:"Responsabilidade civil (CF, art. 37, § 6º): o Estado responde de forma <b>objetiva</b> (basta conduta, dano e nexo). O agente responde depois, em ação de regresso, só se tiver agido com dolo ou culpa.",
  why:"As três afirmativas são falsas. (1) O Estado responde <b>diretamente</b>, não de forma subsidiária ao agente. (2) A responsabilidade do agente é <b>subjetiva</b>: depende de dolo ou culpa. Chamar de «objetiva pressupondo o elemento anímico» é contraditório. (3) Para responsabilizar o Estado <b>não</b> é preciso provar a negligência de Carlos.",
  options:{
    A:"Errada. A 1ª e a 3ª não são verdadeiras.",
    B:"Correta. F – F – F.",
    C:"Errada. Nenhuma é verdadeira.",
    D:"Errada. A 2ª é falsa: a responsabilidade do agente é subjetiva.",
    E:"Errada. Todas são falsas."
  },
  diagram:{type:"flow",title:"Como funciona (CF, art. 37, § 6º)",steps:["Transeunte sofre dano causado por policial em serviço","Vítima processa o Estado (responsabilidade objetiva)","Estado indeniza","Estado cobra de Carlos em regresso, provando culpa ou dolo"]},
  tip:"O STF (Tema 940) entende que a vítima deve acionar o Estado, e não o agente diretamente: é a «dupla garantia».",
  law:"CF, art. 37, § 6º; STF, Tema 940."
},
33:{
  core:"Estatutário ocupa <b>cargo</b> público (regime da lei/estatuto). Celetista ocupa <b>emprego</b> público (regime da CLT).",
  why:"José passou em concurso e será investido regularmente: é <b>agente público de direito</b>. Policiais civis seguem estatuto próprio, então ele é <b>estatutário</b> e ocupa <b>cargo público</b>.",
  options:{
    A:"Errada. Não é agente de fato (foi investido regularmente) nem ocupa emprego público.",
    B:"Errada. Estatutário ocupa cargo, não emprego.",
    C:"Correta. Estatutário, agente de direito, cargo público.",
    D:"Errada. Policial civil não é celetista.",
    E:"Errada. Não é celetista nem agente de fato."
  },
  diagram:{type:"table",title:"Quem é quem",head:["Regime","Vínculo","Exemplo"],rows:[["Estatutário","Cargo público","Policial civil, juiz, auditor"],["Celetista","Emprego público","Empregado dos Correios ou do Banco do Brasil"],["Agente de fato","Investidura irregular ou ausente","Pessoa que assume função em emergência sem nomeação"]]},
  tip:"Estatuto → cargo. CLT → emprego."
},
34:{
  core:"A Lei 14.230/2021 reformou a Lei de Improbidade: exige dolo, garante interrogatório sem que o silêncio seja confissão e acabou com o reexame necessário.",
  why:"I certo: receber vantagem econômica para facilitar contratação por preço acima do mercado é <b>enriquecimento ilícito</b> (art. 9º, II). II certo: o art. 17, § 18, garante o interrogatório, e o silêncio não implica confissão. III errado: o art. 17-C, § 3º, diz que <b>não</b> haverá remessa necessária (reexame obrigatório) nas sentenças dessa lei.",
  options:{
    A:"Errada. O item II também está certo.",
    B:"Errada. O item I também está certo.",
    C:"Errada. O item III é o errado.",
    D:"Correta. I e II.",
    E:"Errada. O III está errado."
  },
  diagram:{type:"table",title:"Os três tipos de improbidade",head:["Artigo","Tipo","Exemplo"],rows:[["Art. 9º","Enriquecimento ilícito","Receber propina"],["Art. 10","Prejuízo ao erário","Contratar acima do preço de mercado sem receber vantagem"],["Art. 11","Violação de princípios","Revelar segredo para beneficiar alguém"]]},
  tip:"Se o agente <b>recebeu</b> vantagem, é art. 9º, mesmo que o Estado também tenha tido prejuízo.",
  law:"Lei nº 8.429/1992, arts. 9º, II; 17, § 18; 17-C, § 3º."
},
35:{
  core:"Poder regulamentar: detalhar a lei para sua fiel execução (decretos). Poder disciplinar: punir quem tem vínculo especial com a Administração (servidores).",
  why:"O decreto que «esmiúça» uma lei é manifestação do <b>poder regulamentar</b>. A punição de João, que é servidor, decorre do <b>poder disciplinar</b>. O poder de polícia atinge particulares em geral, não o servidor no exercício do cargo.",
  options:{
    A:"Correta. Regulamentar + disciplinar.",
    B:"Errada. Punir servidor é poder disciplinar, não de polícia.",
    C:"Errada. Editar decreto que detalha lei não é poder hierárquico; e a punição não é poder de polícia.",
    D:"Errada. O decreto é regulamentar, não poder de polícia.",
    E:"Errada. Nenhum dos dois é poder de polícia."
  },
  diagram:{type:"table",title:"Poderes administrativos",head:["Poder","Para quê","Exemplo"],rows:[["Regulamentar","Detalhar a lei","Decreto regulamentador"],["Hierárquico","Ordenar, rever e delegar internamente","Chefe distribui tarefas"],["Disciplinar","Punir quem tem vínculo especial","Suspensão de servidor"],["De polícia","Limitar direitos de particulares pelo interesse público","Multa de trânsito, interdição de bar"]]},
  tip:"Pergunta-chave: o punido tem vínculo especial com o Estado? Se sim, poder disciplinar."
},
36:{
  core:"A Lei de Improbidade reformada (Lei 14.230/2021) reforçou a defesa do investigado e a integração com outras esferas.",
  why:"Os três itens reproduzem a lei: I) art. 22, parágrafo único (manifestação por escrito e juntada de documentos); II) art. 21, § 2º (provas e decisões dos órgãos de controle devem ser consideradas pelo juiz, sem dispensar a análise do dolo); III) art. 21, § 5º (sanções de outras esferas devem ser compensadas).",
  options:{
    A:"Errada. II e III também estão certos.",
    B:"Errada. I e III também estão certos.",
    C:"Errada. I e II também estão certos.",
    D:"Errada. O II também está certo.",
    E:"Correta. Todos estão certos."
  },
  example:"Se Fábio já foi multado pelo controle interno pelos mesmos fatos, essa multa será descontada de eventual multa civil na ação de improbidade.",
  tip:"Não tenha medo de marcar «todas corretas» quando cada item for cópia fiel da lei.",
  law:"Lei nº 8.429/1992, arts. 21, §§ 2º e 5º, e 22, parágrafo único."
}
});
})();
