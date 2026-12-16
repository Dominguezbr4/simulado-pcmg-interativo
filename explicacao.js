"use strict";

/* Componente único de explicação de questões.
   Modelo: explicacao { ideiaCentral, aprofundada, diagrama, porQueGabarito, alternativas {A..E}, exemplo, dicaProva, geradaPorIA }
   diagrama { tipo: "fluxo" | "comparativo" | "linha", titulo, itens }
     fluxo:       itens = [texto, ...]
     comparativo: colunas = [rótulo, ...], itens = [{titulo, valores: [texto, ...]}]
     linha:       itens = [{rotulo, texto}]
   Renderização só com HTML e CSS (sem biblioteca); o CSS está no index.html (.explicacao e .ex-*). */
(function(root,factory){
  const api=factory();
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  root.PCMGExplicacao=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){

const LETRAS=["A","B","C","D","E"];
const EM_PREPARACAO="Explicação em preparação";
const TIPOS=["fluxo","comparativo","linha"];

const texto=valor=>typeof valor==="string"?valor.trim():"";

function normalizarDiagrama(bruto){
  if(!bruto||!TIPOS.includes(bruto.tipo)||!Array.isArray(bruto.itens)||bruto.itens.length<2)return null;
  if(bruto.tipo==="fluxo"){
    const itens=bruto.itens.map(texto).filter(Boolean);
    return itens.length>=2?{tipo:"fluxo",titulo:texto(bruto.titulo),itens}:null;
  }
  if(bruto.tipo==="linha"){
    const itens=bruto.itens.map(item=>({rotulo:texto(item&&item.rotulo),texto:texto(item&&item.texto)})).filter(item=>item.rotulo&&item.texto);
    return itens.length>=2?{tipo:"linha",titulo:texto(bruto.titulo),itens}:null;
  }
  const colunas=(Array.isArray(bruto.colunas)?bruto.colunas:[]).map(texto);
  const itens=bruto.itens.map(item=>({titulo:texto(item&&item.titulo),valores:(Array.isArray(item&&item.valores)?item.valores:[]).map(texto)})).filter(item=>item.titulo&&item.valores.some(Boolean));
  return colunas.length&&itens.length>=2?{tipo:"comparativo",titulo:texto(bruto.titulo),colunas,itens}:null;
}

function diagramaDoFormatoAntigo(antigo){
  if(!antigo||!antigo.title)return null;
  if(antigo.type==="flow"&&Array.isArray(antigo.steps))return normalizarDiagrama({tipo:"fluxo",titulo:antigo.title,itens:antigo.steps});
  if(antigo.type==="table"&&Array.isArray(antigo.head)&&Array.isArray(antigo.rows)){
    return normalizarDiagrama({tipo:"comparativo",titulo:antigo.title,colunas:antigo.head.slice(1),itens:antigo.rows.map(linha=>({titulo:linha[0],valores:linha.slice(1)}))});
  }
  return null;
}

function normalizar(bruta){
  const origem=bruta||{};
  const alternativas={};
  LETRAS.forEach(letra=>{alternativas[letra]=texto(origem.alternativas&&origem.alternativas[letra])});
  return {
    ideiaCentral:texto(origem.ideiaCentral),
    aprofundada:texto(origem.aprofundada),
    diagrama:normalizarDiagrama(origem.diagrama),
    porQueGabarito:texto(origem.porQueGabarito),
    alternativas,
    exemplo:texto(origem.exemplo),
    dicaProva:texto(origem.dicaProva),
    geradaPorIA:origem.geradaPorIA===true,
    notaIA:texto(origem.notaIA)
  };
}

function completa(explicacao){
  const e=normalizar(explicacao);
  return Boolean(e.ideiaCentral&&e.aprofundada&&e.diagrama&&e.porQueGabarito&&e.exemplo&&e.dicaProva&&LETRAS.every(letra=>e.alternativas[letra]));
}

function contar(lista){
  const total=lista.length;
  return {completas:lista.filter(completa).length,total};
}

function diagramaHtml(diagrama){
  if(!diagrama)return `<p class="ex-vazio">Diagrama em preparação</p>`;
  const titulo=diagrama.titulo?`<figcaption>${diagrama.titulo}</figcaption>`:"";
  let corpo="";
  if(diagrama.tipo==="fluxo"){
    corpo=`<ol class="ex-fluxo">${diagrama.itens.map(item=>`<li>${item}</li>`).join("")}</ol>`;
  }else if(diagrama.tipo==="linha"){
    corpo=`<ol class="ex-linha">${diagrama.itens.map(item=>`<li><b>${item.rotulo}</b><span>${item.texto}</span></li>`).join("")}</ol>`;
  }else{
    corpo=`<div class="ex-comp">${diagrama.itens.map(item=>`<div class="ex-comp-card"><b>${item.titulo}</b><dl>${diagrama.colunas.map((coluna,posicao)=>`<dt>${coluna}</dt><dd>${item.valores[posicao]||"—"}</dd>`).join("")}</dl></div>`).join("")}</div>`;
  }
  return `<figure class="ex-diagrama" data-tipo="${diagrama.tipo}">${titulo}${corpo}</figure>`;
}

function secao(numero,titulo,corpo){
  return `<section class="ex-secao"><h4><span class="ex-num" aria-hidden="true">${numero}</span>${titulo}</h4>${corpo}</section>`;
}

function paragrafo(valor){
  return valor?`<p>${valor}</p>`:`<p class="ex-vazio">${EM_PREPARACAO}</p>`;
}

function alternativasHtml(e,gabarito,escolhida){
  const itens=LETRAS.map(letra=>{
    const correta=letra===gabarito,marcada=letra===escolhida;
    const selos=`${correta?`<span class="ex-selo ok">Gabarito</span>`:""}${marcada?`<span class="ex-selo ${correta?"ok":"bad"}">Sua resposta</span>`:""}`;
    const corpo=e.alternativas[letra]||`<span class="ex-vazio">${EM_PREPARACAO}</span>`;
    return `<li class="${correta?"ok":marcada?"bad":""}"><b>(${letra})</b><div>${selos}${corpo}</div></li>`;
  }).join("");
  return `<ul class="ex-alts">${itens}</ul>`;
}

function html(explicacao,contexto){
  const e=normalizar(explicacao),ctx=contexto||{};
  const gabarito=LETRAS.includes(ctx.gabarito)?ctx.gabarito:"";
  const escolhida=LETRAS.includes(ctx.escolhida)?ctx.escolhida:"";
  const tituloPorQue=gabarito?`Por que a resposta é a ${gabarito}`:"Por que esta é a resposta";
  const aprofundada=`${paragrafo(e.aprofundada)}${diagramaHtml(e.diagrama)}`;
  const iaNota=e.geradaPorIA?`<p class="ex-ia">${e.notaIA||"Explicação gerada por IA."} O gabarito não foi alterado; em caso de dúvida sobre artigo, súmula ou prazo, confirmar no texto da lei.</p>`:"";
  return `<div class="explicacao" data-completa="${completa(e)}">
${secao(1,"Ideia central",paragrafo(e.ideiaCentral))}
${secao(2,"Explicação aprofundada",aprofundada)}
${secao(3,tituloPorQue,paragrafo(e.porQueGabarito))}
${secao(4,"Alternativa por alternativa",alternativasHtml(e,gabarito,escolhida))}
${secao(5,"Exemplo para fixar",paragrafo(e.exemplo))}
${secao(6,"Dica de prova",paragrafo(e.dicaProva))}
${iaNota}</div>`;
}

return {LETRAS,EM_PREPARACAO,normalizar,normalizarDiagrama,diagramaDoFormatoAntigo,completa,contar,diagramaHtml,html};
});
