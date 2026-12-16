"use strict";
(function(root,factory){
  const api=factory();
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  root.PCMGStatus=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){

const DIA=86400000;
const LIMITE_CRITICO=0.5;
const LIMITE_ATENCAO=0.7;
const DIAS_SEM_ESTUDO=7;
const ROTULOS={critico:"Crítico",atencao:"Atenção","em-dia":"Em dia"};
const ORDEM={critico:0,atencao:1,"em-dia":2};

function diasSemEstudo(ultimaEm,agora){
  return ultimaEm>0?Math.max(0,Math.floor((agora-ultimaEm)/DIA)):null;
}

function classificar(dados,agora=Date.now()){
  const taxa=dados.avaliadas>0?dados.acertos/dados.avaliadas:null;
  const dias=diasSemEstudo(dados.ultimaEm,agora);
  let nivel="em-dia";
  if(taxa!==null&&taxa<LIMITE_CRITICO)nivel="critico";
  else if(taxa===null||taxa<LIMITE_ATENCAO||(dias!==null&&dias>=DIAS_SEM_ESTUDO))nivel="atencao";
  return {taxa,dias,nivel,rotulo:ROTULOS[nivel]};
}

function acaoPrincipal(dados){
  if(!(dados.respondidas>0))return "aula";
  if(dados.avaliadas-dados.acertos>0)return "erros";
  return "treino";
}

function pontosDeAtencao(linhas,limite=3){
  return linhas.filter(linha=>linha.nivel!=="em-dia").sort((a,b)=>
    ORDEM[a.nivel]-ORDEM[b.nivel]
    ||(a.taxa===null?2:a.taxa)-(b.taxa===null?2:b.taxa)
    ||(b.dias||0)-(a.dias||0)
    ||a.nome.localeCompare(b.nome,"pt-BR")
  ).slice(0,limite);
}

return {classificar,acaoPrincipal,pontosDeAtencao,ROTULOS,DIAS_SEM_ESTUDO};
});
