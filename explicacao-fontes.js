"use strict";

/* Adaptadores: transformam o que cada parte do app já guarda no modelo único de PCMGExplicacao.
   Os textos existentes só são reorganizados nas seções; o conteúdo novo vem de explicacoes-ia.js. */

const EXPLICACAO_LETRAS=["A","B","C","D","E"];
let explicacaoBancoPorEnunciado=null;

function explicacaoEscapar(valor){
  return typeof escapeAcademyHtml==="function"?escapeAcademyHtml(valor):String(valor);
}

function explicacaoIaDe(chave){
  return (typeof PCMG_EXPLICACOES_IA!=="undefined"&&PCMG_EXPLICACOES_IA[chave])||null;
}

function explicacaoBancoAutoral(){
  if(explicacaoBancoPorEnunciado)return explicacaoBancoPorEnunciado;
  explicacaoBancoPorEnunciado=new Map();
  if(typeof PCMG_QUESTION_BANK==="undefined")return explicacaoBancoPorEnunciado;
  PCMG_QUESTION_BANK.topics.forEach(topico=>topico.questions.forEach((questao,posicao)=>{
    explicacaoBancoPorEnunciado.set(questao.question.trim(),{materia:topico.subject,codigo:topico.code,numero:posicao+1,questao});
  }));
  return explicacaoBancoPorEnunciado;
}

function explicacaoSimulado(indice){
  const numero=indice+1;
  const oficial=(typeof PCMG_OFFICIAL_COMMENTARY!=="undefined"&&PCMG_OFFICIAL_COMMENTARY[numero])||{};
  const ia=explicacaoIaDe(`simulado:${numero}`)||{};
  const diagramaOficial=PCMGExplicacao.diagramaDoFormatoAntigo(oficial.diagram);
  const pegadinha=P[indice]?`<b>Pegadinha da FGV:</b> ${P[indice]}`:"";
  return {
    ideiaCentral:oficial.core,
    aprofundada:E[indice],
    diagrama:diagramaOficial||ia.diagrama,
    porQueGabarito:oficial.why,
    alternativas:oficial.options||{},
    exemplo:oficial.example||X[indice],
    dicaProva:[oficial.tip,pegadinha].filter(Boolean).join("<br><br>"),
    geradaPorIA:!diagramaOficial&&Boolean(ia.diagrama),
    notaIA:"Diagrama gerado por IA; os demais textos são o comentário já existente da questão."
  };
}

function explicacaoAutoral(enunciado,opcoes,indiceGabarito,textoExistente){
  const gabarito=EXPLICACAO_LETRAS[indiceGabarito]||"";
  const alternativasBasicas={};
  if(Array.isArray(opcoes)&&gabarito){
    opcoes.forEach((_,posicao)=>{
      const letra=EXPLICACAO_LETRAS[posicao];
      if(letra)alternativasBasicas[letra]=letra===gabarito?"Correta. A justificativa está na explicação desta questão.":"Errada. Não é a alternativa indicada pelo gabarito; a análise individual desta alternativa ainda será incluída.";
    });
  }
  const basica={aprofundada:textoExistente?explicacaoEscapar(textoExistente):"",alternativas:alternativasBasicas};
  const entrada=explicacaoBancoAutoral().get(String(enunciado).trim());
  if(!entrada||!Array.isArray(opcoes))return {exp:basica,gabarito};
  const {materia,codigo,numero,questao}=entrada,ia=explicacaoIaDe(`autoral:${materia}:${codigo}#${numero}`);
  if(!ia||!questao.question.trim().startsWith(ia.enunciadoInicio||"\u0000")||ia.gabarito!==EXPLICACAO_LETRAS[questao.answer]||opcoes[indiceGabarito]!==questao.options[questao.answer])return {exp:basica,gabarito};
  const alternativas={};
  opcoes.forEach((opcao,posicao)=>{
    const original=questao.options.indexOf(opcao);
    if(original>=0)alternativas[EXPLICACAO_LETRAS[posicao]]=ia.alternativas[EXPLICACAO_LETRAS[original]];
  });
  return {exp:{...ia,alternativas},gabarito};
}

function explicacaoRJ(questao){
  const c=questao.comentario||{};
  const texto=valor=>typeof rjTxt==="function"?rjTxt(valor):valor;
  const alternativas={};
  EXPLICACAO_LETRAS.forEach(letra=>{
    if(letra===questao.gabarito)alternativas[letra]="Correta. Veja o porquê na seção 3.";
    else if(c.erradas&&c.erradas[letra])alternativas[letra]=texto(c.erradas[letra]);
  });
  return {
    exp:{
      aprofundada:c.regra?texto(c.regra):"",
      porQueGabarito:c.certa?texto(c.certa):"",
      alternativas,
      dicaProva:[c.pegadinha?`<b>Pegadinha da banca.</b> ${texto(c.pegadinha)}`:"",c.macete?`<b>Macete.</b> ${texto(c.macete)}`:""].filter(Boolean).join("<br><br>"),
      geradaPorIA:true,
      notaIA:"Comentário gerado por IA."
    },
    gabarito:questao.gabarito
  };
}

function explicacaoHtmlPadrao(explicacao,contexto){
  return PCMGExplicacao.html(explicacao,contexto);
}

function explicacaoSimuladoHtml(indice,letraEscolhida){
  return PCMGExplicacao.html(explicacaoSimulado(indice),{gabarito:K[indice],escolhida:letraEscolhida});
}

function explicacaoAutoralHtml(enunciado,opcoes,indiceGabarito,textoExistente,indiceEscolhido){
  const {exp,gabarito}=explicacaoAutoral(enunciado,opcoes,indiceGabarito,textoExistente);
  return PCMGExplicacao.html(exp,{gabarito,escolhida:EXPLICACAO_LETRAS[indiceEscolhido]||""});
}

function contadorExplicacoes(){
  const grupos=[];
  const simulado=Array.from({length:70},(_,indice)=>explicacaoSimulado(indice));
  grupos.push({nome:"Prova PCMG",...PCMGExplicacao.contar(simulado)});
  const autorais=[];
  if(typeof PCMG_QUESTION_BANK!=="undefined"){
    PCMG_QUESTION_BANK.topics.forEach(topico=>topico.questions.forEach(questao=>{
      autorais.push(explicacaoAutoral(questao.question,questao.options,questao.answer,questao.explanation).exp);
    }));
  }
  grupos.push({nome:"Exercícios autorais",...PCMGExplicacao.contar(autorais)});
  if(typeof PCRJ_QUESTOES!=="undefined"){
    grupos.push({nome:"Prova PC-RJ",...PCMGExplicacao.contar(PCRJ_QUESTOES.map(questao=>explicacaoRJ(questao).exp))});
  }
  return {
    completas:grupos.reduce((soma,grupo)=>soma+grupo.completas,0),
    total:grupos.reduce((soma,grupo)=>soma+grupo.total,0),
    grupos
  };
}

function contadorExplicacoesHtml(){
  const contagem=contadorExplicacoes();
  const detalhes=contagem.grupos.map(grupo=>`<li>${grupo.nome}: ${grupo.completas} de ${grupo.total}</li>`).join("");
  return `<div class="ex-contador" role="status"><b>${contagem.completas} de ${contagem.total} questões com explicação completa</b><details><summary>Ver por origem</summary><ul>${detalhes}</ul></details></div>`;
}
