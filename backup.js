"use strict";
(function(root,factory){
  const api=factory();
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  root.PCMGBackup=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){

const APP="pcmg-estudos";
const VERSAO=1;
const MAX_BYTES=15*1024*1024;
const MAX_RESPOSTAS=10000;
const CHAVE_PERFIS="pcmg_profiles_v1";
const PERFIS=["p1","p2","p3","p4"];
const NOMES_PADRAO=["Felipe","Caio","Amanda","Bianca"];
const BASES=["pcmg_study_history_v1","pcmg_academy_progress_v1","pcmg_plan_done_v1","pcmg_plan_settings_v1","pcmg_sim_v1","pcmg_practice_original_v1","pcmg_other_exams_answers_v1","cronogramas","cronogramaAtivoId","tentativas","aulas","pcrj_revisoes_v1","pcrj_treino_extra_v1"];

function lerConfig(armazenamento){
  try{
    const bruto=armazenamento.getItem(CHAVE_PERFIS);if(bruto===null)return null;
    const c=JSON.parse(bruto);
    if(!c||c.version!==1||!PERFIS.includes(c.legacyOwner)||!Array.isArray(c.profiles))return null;
    return c;
  }catch(e){return null}
}
function chave(armazenamento,perfil,base){
  const config=lerConfig(armazenamento),dono=config?config.legacyOwner:"p1";
  return perfil===dono?base:`${base}::profile:${perfil}`;
}
function nomeDoPerfil(config,perfil){
  const item=config&&config.profiles.find(p=>p.id===perfil);
  return item&&typeof item.name==="string"&&item.name.trim()?item.name.trim().slice(0,40):NOMES_PADRAO[PERFIS.indexOf(perfil)];
}

function exportar(armazenamento,origem=""){
  const config=lerConfig(armazenamento),perfis={};
  for(const perfil of PERFIS){
    const dados={};
    for(const base of BASES){
      const valor=armazenamento.getItem(chave(armazenamento,perfil,base));
      if(valor!==null)dados[base]=valor;
    }
    if(Object.keys(dados).length)perfis[perfil]={nome:nomeDoPerfil(config,perfil),dados};
  }
  return {app:APP,versao:VERSAO,exportadoEm:new Date().toISOString(),origem,donoDosDadosAntigos:config?config.legacyOwner:"p1",perfis};
}

const ehObjeto=v=>v&&typeof v==="object"&&!Array.isArray(v);
const analisarJson=texto=>{try{return JSON.parse(texto)}catch(e){return undefined}};
const idSeguro=v=>typeof v==="string"&&/^[A-Za-z0-9-]{1,80}$/.test(v);
const dataSegura=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v);
const aulaSegura=v=>typeof v==="string"&&/^\d{1,2}:\d+(?:\.\d+)*$/.test(v);

function limparCronograma(c){
  if(!ehObjeto(c)||!idSeguro(c.id)||!dataSegura(c.dataProva)||!Array.isArray(c.itens))return null;
  const itens=c.itens.filter(i=>ehObjeto(i)&&idSeguro(i.id)&&dataSegura(i.data)&&aulaSegura(i.aulaId)&&["estudo","revisao"].includes(i.tipo)&&["pendente","feito","atrasado"].includes(i.status))
    .map(i=>({id:i.id,data:i.data,aulaId:i.aulaId,tipo:i.tipo,status:i.status,...(i.origem==="intervalo"||i.origem==="adaptacao"?{origem:i.origem}:{}),...(Number.isInteger(i.intervalo)?{intervalo:i.intervalo}:{}),...(typeof i.criadoEm==="string"?{criadoEm:i.criadoEm.slice(0,40)}:{})}));
  return {id:c.id,nome:String(c.nome||"").slice(0,80),criadoEm:String(c.criadoEm||"").slice(0,40),dataProva:c.dataProva,horasPorDia:Number(c.horasPorDia)||2,
    diasDaSemana:(Array.isArray(c.diasDaSemana)?c.diasDaSemana:[]).filter(n=>Number.isInteger(n)&&n>=0&&n<=6),
    disciplinas:(Array.isArray(c.disciplinas)?c.disciplinas:[]).filter(n=>Number.isInteger(n)&&n>=0&&n<=20),
    itens,arquivado:c.arquivado===true,...(typeof c.arquivadoEm==="string"?{arquivadoEm:c.arquivadoEm.slice(0,40)}:{})};
}
function limparTentativa(t){
  if(!ehObjeto(t)||typeof t.id!=="string"||!/^[^<>"'`\\]{1,200}$/.test(t.id)||typeof t.data!=="string"||Number.isNaN(Date.parse(t.data)))return null;
  return {id:String(t.id).slice(0,200),questaoId:String(t.questaoId||"").slice(0,160),aulaId:aulaSegura(t.aulaId)?t.aulaId:null,disciplina:String(t.disciplina||"").slice(0,120),tema:String(t.tema||"").slice(0,240),
    respostaDada:typeof t.respostaDada==="string"?t.respostaDada.slice(0,2):null,correta:t.correta===true,data:t.data,tempoSeg:Number.isFinite(t.tempoSeg)?t.tempoSeg:null,
    ...(typeof t.concurso==="string"&&t.concurso?{concurso:t.concurso.slice(0,30)}:{}),...(t.anulada===true?{anulada:true}:{})};
}

function uniaoPorId(destino,origem,campo="id"){
  const vistos=new Set(destino.map(x=>x[campo])),saida=destino.slice();
  for(const item of origem)if(!vistos.has(item[campo])){vistos.add(item[campo]);saida.push(item)}
  return saida;
}

function mesclar(base,existente,novo){
  const a=existente===null||existente===undefined?undefined:analisarJson(existente),b=analisarJson(novo);
  if(b===undefined)return {valor:existente,alterado:false};
  const texto=v=>JSON.stringify(v);
  switch(base){
    case "pcmg_study_history_v1":{
      if(!ehObjeto(b)||!Array.isArray(b.answers))return {valor:existente,alterado:false};
      const validas=b.answers.filter(r=>ehObjeto(r)&&typeof r.id==="string"&&r.id&&typeof r.exerciseId==="string");
      const atuais=ehObjeto(a)&&Array.isArray(a.answers)?a.answers:[];
      const todas=uniaoPorId(atuais,validas).sort((x,y)=>(x.answeredAt||0)-(y.answeredAt||0)).slice(-MAX_RESPOSTAS);
      return {valor:texto({version:1,answers:todas}),alterado:todas.length!==atuais.length,adicionadas:todas.length-atuais.length};
    }
    case "pcmg_academy_progress_v1":
    case "pcmg_plan_done_v1":{
      if(!ehObjeto(b))return {valor:existente,alterado:false};
      const uniao={...(ehObjeto(a)?a:{})};let n=0;
      for(const [k,v] of Object.entries(b))if(v===true&&uniao[k]!==true&&/^[\w:.-]{1,80}$/.test(k)){uniao[k]=true;n++}
      return {valor:texto(uniao),alterado:n>0,adicionadas:n};
    }
    case "tentativas":{
      if(!Array.isArray(b))return {valor:existente,alterado:false};
      const atuais=Array.isArray(a)?a:[],validas=b.map(limparTentativa).filter(Boolean);
      const todas=uniaoPorId(atuais,validas).slice(-MAX_RESPOSTAS);
      return {valor:texto(todas),alterado:todas.length!==atuais.length,adicionadas:todas.length-atuais.length};
    }
    case "aulas":{
      if(!Array.isArray(b))return {valor:existente,alterado:false};
      const atuais=Array.isArray(a)?a:[],mapa=new Map(atuais.map(x=>[x.aulaId,x]));let n=0;
      for(const item of b){
        if(!ehObjeto(item)||!aulaSegura(item.aulaId))continue;
        const atual=mapa.get(item.aulaId);
        if(!atual){mapa.set(item.aulaId,{aulaId:item.aulaId,concluida:item.concluida===true,dataConclusao:dataSegura(item.dataConclusao)?item.dataConclusao:null});n++}
        else if(!atual.concluida&&item.concluida===true){atual.concluida=true;atual.dataConclusao=dataSegura(item.dataConclusao)?item.dataConclusao:atual.dataConclusao||null;n++}
      }
      return {valor:texto([...mapa.values()]),alterado:n>0,adicionadas:n};
    }
    case "cronogramas":{
      if(!Array.isArray(b))return {valor:existente,alterado:false};
      const atuais=Array.isArray(a)?a:[],validos=b.map(limparCronograma).filter(Boolean);
      const todos=uniaoPorId(atuais,validos);
      return {valor:texto(todos),alterado:todos.length!==atuais.length,adicionadas:todos.length-atuais.length};
    }
    case "pcrj_revisoes_v1":{
      if(!Array.isArray(b))return {valor:existente,alterado:false};
      const validas=b.filter(r=>ehObjeto(r)&&typeof r.questaoId==="string"&&/^pcrj-[\w-]{1,40}$/.test(r.questaoId)&&dataSegura(r.due)).map(r=>({questaoId:r.questaoId,due:r.due,criadoEm:typeof r.criadoEm==="string"?r.criadoEm.slice(0,40):""}));
      const atuais=Array.isArray(a)?a:[],vistos=new Set(atuais.map(r=>`${r.questaoId}|${r.due}`)),todas=atuais.slice();
      for(const r of validas)if(!vistos.has(`${r.questaoId}|${r.due}`)){vistos.add(`${r.questaoId}|${r.due}`);todas.push(r)}
      return {valor:texto(todas),alterado:todas.length!==atuais.length,adicionadas:todas.length-atuais.length};
    }
    case "cronogramaAtivoId":
      return typeof a==="string"&&a?{valor:existente,alterado:false}:(idSeguro(b)?{valor:texto(b),alterado:true,adicionadas:1}:{valor:existente,alterado:false});
    default:
      return existente!==null&&existente!==undefined?{valor:existente,alterado:false}:{valor:novo,alterado:true,adicionadas:1};
  }
}

function analisar(texto){
  if(typeof texto!=="string"||!texto.trim())return {ok:false,erro:"O arquivo está vazio."};
  if(texto.length>MAX_BYTES)return {ok:false,erro:"O arquivo é grande demais para ser um backup deste aplicativo."};
  const dados=analisarJson(texto);
  if(!ehObjeto(dados)||dados.app!==APP)return {ok:false,erro:"Este arquivo não é um backup do aplicativo de estudos PCMG."};
  if(dados.versao!==VERSAO)return {ok:false,erro:"A versão deste backup não é compatível."};
  if(!ehObjeto(dados.perfis))return {ok:false,erro:"O backup não contém perfis."};
  const resumo=[];
  for(const perfil of PERFIS){
    const item=dados.perfis[perfil];if(!ehObjeto(item)||!ehObjeto(item.dados))continue;
    const historico=analisarJson(item.dados.pcmg_study_history_v1||"null");
    const progresso=analisarJson(item.dados.pcmg_academy_progress_v1||"null");
    resumo.push({perfil,nome:String(item.nome||NOMES_PADRAO[PERFIS.indexOf(perfil)]).slice(0,40),
      respostas:ehObjeto(historico)&&Array.isArray(historico.answers)?historico.answers.length:0,
      aulas:ehObjeto(progresso)?Object.values(progresso).filter(v=>v===true).length:0});
  }
  if(!resumo.length)return {ok:false,erro:"O backup não tem dados de nenhum perfil."};
  return {ok:true,backup:dados,resumo};
}

function importar(armazenamento,backup){
  let config=lerConfig(armazenamento);
  if(!config){
    const dono=PERFIS.includes(backup.donoDosDadosAntigos)?backup.donoDosDadosAntigos:"p1";
    config={version:1,legacyOwner:dono,profiles:PERFIS.map((id,i)=>({id,name:backup.perfis[id]?String(backup.perfis[id].nome||NOMES_PADRAO[i]).slice(0,40):NOMES_PADRAO[i]}))};
    armazenamento.setItem(CHAVE_PERFIS,JSON.stringify(config));
  }
  const relatorio=[];
  for(const perfil of PERFIS){
    const item=backup.perfis[perfil];if(!ehObjeto(item)||!ehObjeto(item.dados))continue;
    let adicionadas=0;
    for(const base of BASES){
      if(typeof item.dados[base]!=="string")continue;
      const destino=chave(armazenamento,perfil,base),atual=armazenamento.getItem(destino);
      const resultado=mesclar(base,atual,item.dados[base]);
      if(resultado.alterado&&resultado.valor!==undefined){armazenamento.setItem(destino,resultado.valor);adicionadas+=resultado.adicionadas||0}
    }
    relatorio.push({perfil,nome:nomeDoPerfil(config,perfil),adicionadas});
  }
  return relatorio;
}

return {BASES,PERFIS,chave,exportar,analisar,importar,mesclar};
});
