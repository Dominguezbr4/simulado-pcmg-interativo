"use strict";
(function(root,factory){
  const api=factory();
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  root.PCMGSmart=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){

const INTERVALOS=[1,3,7,15,30];
const MIN_POR_AULA=40;
// Cada aula ocupa 40 minutos; a capacidade é calculada separadamente para cada dia.
const LIMITE_ACERTO=0.7;
const MIN_QUESTOES=5;
const MAX_TENTATIVAS=10000;
const CHAVES={cronogramas:"cronogramas",ativo:"cronogramaAtivoId",tentativas:"tentativas",aulas:"aulas"};

const pad=n=>String(n).padStart(2,"0");
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fromYmd=s=>{const [a,m,d]=String(s).split("-").map(Number);return new Date(a,m-1,d)};
const addDays=(d,n)=>{const r=new Date(d.getFullYear(),d.getMonth(),d.getDate());r.setDate(r.getDate()+n);return r};
const diffDays=(a,b)=>Math.round((fromYmd(b)-fromYmd(a))/86400000);
const novoId=prefixo=>`${prefixo}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;

/* Única camada de leitura e escrita. Para trocar de localStorage para um banco, basta
   fornecer outro adaptador {get(chave), set(chave, texto)} (ou reescrever só este bloco). */
function criarRepositorio(adaptador){
  const ler=(chave,padrao)=>{
    try{const bruto=adaptador.get(chave);if(bruto===null||bruto===undefined)return padrao;const valor=JSON.parse(bruto);return valor??padrao}
    catch(e){return padrao}
  };
  const gravar=(chave,valor)=>{try{adaptador.set(chave,JSON.stringify(valor));return true}catch(e){return false}};
  const lista=chave=>{const v=ler(chave,[]);return Array.isArray(v)?v:[]};
  const repo={
    existe:chave=>{try{const v=adaptador.get(chave);return v!==null&&v!==undefined}catch(e){return false}},
    cronogramas:()=>lista(CHAVES.cronogramas),
    salvarCronogramas:valor=>gravar(CHAVES.cronogramas,valor),
    ativoId:()=>ler(CHAVES.ativo,null),
    definirAtivo:id=>gravar(CHAVES.ativo,id),
    tentativas:()=>lista(CHAVES.tentativas),
    salvarTentativas:valor=>gravar(CHAVES.tentativas,valor),
    aulas:()=>lista(CHAVES.aulas),
    salvarAulas:valor=>gravar(CHAVES.aulas,valor)
  };
  repo.ativo=()=>{const id=repo.ativoId();return id?repo.cronogramas().find(c=>c.id===id&&!c.arquivado)||null:null};
  repo.atualizarCronograma=cron=>{
    const todos=repo.cronogramas(),i=todos.findIndex(c=>c.id===cron.id);
    if(i<0)todos.push(cron);else todos[i]=cron;
    return repo.salvarCronogramas(todos)
  };
  return repo;
}

function diaDisponivel(inicio,limite,dias,sentido){
  for(let d=inicio;sentido>0?d<=limite:d>=limite;d=addDays(d,sentido))if(dias.includes(d.getDay()))return d;
  return null;
}

function datasDeRevisao(conclusao,prova,dias){
  const maximo=diffDays(conclusao,prova)-1;
  if(maximo<1)return [];
  let deslocamentos=INTERVALOS.slice();
  const ultimo=INTERVALOS[INTERVALOS.length-1];
  if(maximo<ultimo)deslocamentos=deslocamentos.map(n=>Math.max(1,Math.round(n*maximo/ultimo)));
  deslocamentos=[...new Set(deslocamentos)].filter(n=>n<=maximo).sort((a,b)=>a-b);
  const base=fromYmd(conclusao),limite=addDays(fromYmd(prova),-1),usadas=new Set(),saida=[];
  for(const n of deslocamentos){
    const alvo=addDays(base,n);
    const dia=diaDisponivel(alvo,limite,dias,1)||diaDisponivel(alvo,addDays(base,1),dias,-1)||alvo;
    const chave=ymd(dia);
    if(usadas.has(chave))continue;
    usadas.add(chave);saida.push({data:chave,deslocamento:n});
  }
  return saida;
}

function distribuirAulas(catalogo,concluidas,pesos,prioritarias,capacidade){
  const filas=new Map();
  for(const aula of catalogo){
    if(concluidas.has(aula.aulaId))continue;
    if(!filas.has(aula.subjectIndex))filas.set(aula.subjectIndex,[]);
    filas.get(aula.subjectIndex).push(aula);
  }
  const prioridade=new Set(prioritarias),emitidas=new Map(),sequencia=[];
  const peso=s=>(pesos[s]||1)*(prioridade.has(s)?3:1);
  const pendentes=[...filas.values()].reduce((n,f)=>n+f.length,0);
  while(sequencia.length<capacidade){
    const ativos=[...filas.entries()].filter(([,fila])=>fila.length);
    if(!ativos.length)break;
    const soma=ativos.reduce((n,[s])=>n+peso(s),0),posicao=sequencia.length+1;
    let melhor=null,melhorPontos=-Infinity;
    for(const [s] of ativos){
      const pontos=posicao*peso(s)/soma-(emitidas.get(s)||0);
      if(pontos>melhorPontos){melhorPontos=pontos;melhor=s}
    }
    sequencia.push(filas.get(melhor).shift());
    emitidas.set(melhor,(emitidas.get(melhor)||0)+1);
  }
  return {sequencia,pendentes};
}

function criarCronograma(parametros,catalogo,pesos,concluidas,hoje,herdados=[],ocupacaoExistente={}){
  const solicitados=[...new Set((parametros.diasDaSemana||[]).map(Number))].filter(n=>n>=0&&n<=6).sort();
  if(Array.isArray(parametros.diasDaSemana)&&!solicitados.length)return {erro:"Escolha ao menos um dia da semana."};
  const horasSemana=Array.isArray(parametros.horasPorDiaSemana)
    ?parametros.horasPorDiaSemana.map(Number)
    :Array(7).fill(Number(parametros.horasPorDia));
  if(!/^\d{4}-\d{2}-\d{2}$/.test(parametros.dataProva||""))return {erro:"Informe a data da prova."};
  if(horasSemana.length!==7||horasSemana.some(h=>!Number.isFinite(h)||h<0||h>12))return {erro:"Informe de 0 a 12 horas para cada dia da semana."};
  const dias=solicitados.length?solicitados.filter(d=>horasSemana[d]>0):horasSemana.map((h,i)=>h>0?i:-1).filter(i=>i>=0);
  if(!dias.length)return {erro:"Informe disponibilidade de pelo menos 0,5 hora em um dia da semana."};
  const inicio=new Date(hoje.getFullYear(),hoje.getMonth(),hoje.getDate()),ultimo=addDays(fromYmd(parametros.dataProva),-1);
  if(ultimo<inicio)return {erro:"A data da prova precisa ser depois de hoje."};
  const diasDeEstudo=[];
  for(let d=inicio;d<=ultimo;d=addDays(d,1)){
    if(dias.includes(d.getDay())){
      const data=ymd(d),ocupadas=Math.max(0,Number(ocupacaoExistente[data])||0);
      diasDeEstudo.push({data,capacidade:Math.max(0,Math.floor(horasSemana[d.getDay()]*60/MIN_POR_AULA)-ocupadas)});
    }
  }
  if(!diasDeEstudo.length)return {erro:"Nenhum dos dias disponíveis ocorre antes da prova."};
  const capacidadeTotal=diasDeEstudo.reduce((n,d)=>n+d.capacidade,0);
  const {sequencia,pendentes}=distribuirAulas(catalogo,concluidas,pesos,parametros.disciplinas||[],capacidadeTotal);
  const itens=[];let cursor=0;
  for(const dia of diasDeEstudo)for(let n=0;n<dia.capacidade&&cursor<sequencia.length;n++,cursor++){
    const aula=sequencia[cursor];
    itens.push({id:novoId("it"),data:dia.data,aulaId:aula.aulaId,tipo:"estudo",status:"pendente"});
  }
  for(const item of herdados)if(item.data<parametros.dataProva)itens.push({...item});
  itens.sort((a,b)=>a.data.localeCompare(b.data)||(a.tipo===b.tipo?0:a.tipo==="revisao"?-1:1));
  const diasComCarga=dias.filter(d=>horasSemana[d]>0);
  const mediaHoras=diasComCarga.length?diasComCarga.reduce((n,d)=>n+horasSemana[d],0)/diasComCarga.length:0;
  const cronograma={
    id:novoId("cr"),
    nome:(parametros.nome||"").trim()||`Cronograma até ${fromYmd(parametros.dataProva).toLocaleDateString("pt-BR")}`,
    criadoEm:new Date().toISOString(),
    dataProva:parametros.dataProva,horasPorDia:mediaHoras,horasPorDiaSemana:horasSemana,diasDaSemana:dias,
    disciplinas:[...(parametros.disciplinas||[])],itens,arquivado:false
  };
  return {cronograma,cobertura:{agendadas:itens.filter(i=>i.tipo==="estudo").length,pendentes,porDia:Math.max(...diasDeEstudo.map(d=>d.capacidade)),horasSemana}};
}

function atualizarStatus(cronograma,hoje){
  const hojeTexto=ymd(hoje);let mudou=false;
  for(const item of cronograma.itens){
    const novo=item.status==="feito"?"feito":item.data<hojeTexto?"atrasado":"pendente";
    if(novo!==item.status){item.status=novo;mudou=true}
  }
  return mudou;
}

function visoes(cronograma,hoje){
  const hojeTexto=ymd(hoje),limite=ymd(addDays(hoje,7));
  const ordem=(a,b)=>a.data.localeCompare(b.data);
  return {
    hoje:cronograma.itens.filter(i=>i.data===hojeTexto).sort(ordem),
    atrasados:cronograma.itens.filter(i=>i.status==="atrasado").sort(ordem),
    proximos:cronograma.itens.filter(i=>i.data>hojeTexto&&i.data<=limite).sort(ordem)
  };
}

function concluirAula(repo,aulaId,hoje){
  const hojeTexto=ymd(hoje),aulas=repo.aulas(),registro=aulas.find(a=>a.aulaId===aulaId);
  if(registro){registro.concluida=true;registro.dataConclusao=hojeTexto}
  else aulas.push({aulaId,concluida:true,dataConclusao:hojeTexto});
  repo.salvarAulas(aulas);
  const cronograma=repo.ativo();
  if(!cronograma)return {revisoes:[]};
  for(const item of cronograma.itens)if(item.aulaId===aulaId&&item.tipo==="estudo")item.status="feito";
  cronograma.itens=cronograma.itens.filter(i=>!(i.aulaId===aulaId&&i.tipo==="revisao"&&i.origem==="intervalo"&&i.status!=="feito"));
  const novas=datasDeRevisao(hojeTexto,cronograma.dataProva,cronograma.diasDaSemana);
  for(const {data,deslocamento} of novas)cronograma.itens.push({id:novoId("rv"),data,aulaId,tipo:"revisao",status:"pendente",origem:"intervalo",intervalo:deslocamento});
  cronograma.itens.sort((a,b)=>a.data.localeCompare(b.data));
  repo.atualizarCronograma(cronograma);
  return {revisoes:novas.map(n=>n.data)};
}

function desfazerConclusao(repo,aulaId,hoje){
  const aulas=repo.aulas(),registro=aulas.find(a=>a.aulaId===aulaId);
  if(registro){registro.concluida=false;registro.dataConclusao=null;repo.salvarAulas(aulas)}
  const cronograma=repo.ativo();
  if(!cronograma)return;
  for(const item of cronograma.itens)if(item.aulaId===aulaId&&item.tipo==="estudo"&&item.status==="feito")item.status="pendente";
  cronograma.itens=cronograma.itens.filter(i=>!(i.aulaId===aulaId&&i.tipo==="revisao"&&i.origem==="intervalo"&&i.status!=="feito"));
  atualizarStatus(cronograma,hoje);
  repo.atualizarCronograma(cronograma);
}

function marcarItem(repo,itemId,feito,hoje){
  const cronograma=repo.ativo();
  if(!cronograma)return false;
  const item=cronograma.itens.find(i=>i.id===itemId);
  if(!item)return false;
  item.status=feito?"feito":"pendente";
  atualizarStatus(cronograma,hoje);
  return repo.atualizarCronograma(cronograma);
}

function registrarTentativa(repo,tentativa){
  const todas=repo.tentativas(),id=tentativa.id||novoId("tt");
  if(todas.some(t=>t.id===id))return false;
  todas.push({...tentativa,id});
  return repo.salvarTentativas(todas.length>MAX_TENTATIVAS?todas.slice(-MAX_TENTATIVAS):todas);
}

function agruparPorAula(tentativas){
  const grupos=new Map();
  for(const t of tentativas){
    if(!t.aulaId)continue;
    if(!grupos.has(t.aulaId))grupos.set(t.aulaId,[]);
    grupos.get(t.aulaId).push(t);
  }
  return grupos;
}

function adaptar(repo,hoje){
  const cronograma=repo.ativo();
  if(!cronograma)return 0;
  const limite=addDays(fromYmd(cronograma.dataProva),-1),amanha=addDays(hoje,1);
  if(limite<amanha)return 0;
  let criadas=0;
  for(const [aulaId,lista] of agruparPorAula(repo.tentativas())){
    if(lista.length<MIN_QUESTOES)continue;
    if(lista.filter(t=>t.correta).length/lista.length>=LIMITE_ACERTO)continue;
    const extras=cronograma.itens.filter(i=>i.aulaId===aulaId&&i.origem==="adaptacao");
    if(extras.some(i=>i.status!=="feito"))continue;
    const ultima=extras.map(i=>i.criadoEm).sort().pop();
    if(ultima&&lista.filter(t=>t.data>ultima).length<MIN_QUESTOES)continue;
    const dia=diaDisponivel(amanha,limite,cronograma.diasDaSemana,1);
    if(!dia)continue;
    cronograma.itens.push({id:novoId("ad"),data:ymd(dia),aulaId,tipo:"revisao",status:"pendente",origem:"adaptacao",criadoEm:new Date().toISOString()});
    criadas++;
  }
  if(criadas){cronograma.itens.sort((a,b)=>a.data.localeCompare(b.data));repo.atualizarCronograma(cronograma)}
  return criadas;
}


function agendarRevisaoQuestao(repo,tentativa,hoje){
  if(!tentativa||typeof tentativa.questaoId!=="string"||!tentativa.questaoId||tentativa.correta===undefined||tentativa.anulada===true)return false;
  const cronograma=repo.ativo();
  if(!cronograma||! /^\d{4}-\d{2}-\d{2}$/.test(cronograma.dataProva||""))return false;
  const limite=addDays(fromYmd(cronograma.dataProva),-1);
  const base=new Date(hoje.getFullYear(),hoje.getMonth(),hoje.getDate());
  if(limite<addDays(base,1))return false;
  const tentativas=repo.tentativas();
  const historico=tentativas.filter(t=>t.questaoId===tentativa.questaoId&&t.correta!==undefined&&t.anulada!==true)
    .sort((a,b)=>String(a.data).localeCompare(String(b.data)));
  let acertosSeguidos=0;
  for(let i=historico.length-1;i>=0&&historico[i].correta===true;i--)acertosSeguidos++;
  const intervalos=[3,7,15,30,45,60],status=tentativa.statusMateria||"atencao";
  const intervalo=tentativa.correta===false?1:(status==="critico"?1:(acertosSeguidos<=intervalos.length?intervalos[Math.max(0,acertosSeguidos-1)]:30));
  const alvo=addDays(base,intervalo);
  const dataObj=alvo<=limite
    ?(diaDisponivel(alvo,limite,cronograma.diasDaSemana,1)||diaDisponivel(alvo,addDays(base,1),cronograma.diasDaSemana,-1))
    :diaDisponivel(limite,addDays(base,1),cronograma.diasDaSemana,-1);
  if(!dataObj)return false;
  const data=ymd(dataObj);
  for(const item of cronograma.itens)if(item.questaoId===tentativa.questaoId&&item.tipo==="revisao-questao"&&item.status!=="feito")item.status="feito";
  cronograma.itens.push({id:novoId("qrv"),data,questaoId:tentativa.questaoId,
    exerciseId:tentativa.exerciseId||null,subjectIndex:Number.isInteger(tentativa.subjectIndex)?tentativa.subjectIndex:null,
    concurso:tentativa.concurso||"Outros",source:tentativa.source||"Questões do aplicativo",
    disciplina:tentativa.disciplina||"Outros",tema:tentativa.tema||"Questão do aplicativo",
    tipo:"revisao-questao",status:"pendente",origem:"repeticao-espacada",
    intervalo,acertosSeguidos,statusMateria:status,criadoEm:new Date().toISOString()});
  if(tentativa.correta===false){
    const tema=String(tentativa.tema||"").trim()||"Tema não identificado";
    const disciplina=String(tentativa.disciplina||"").trim()||"Outros";
    const desde=addDays(base,-6).getTime();
    const distintas=new Set(tentativas.filter(t=>t.correta===false&&t.anulada!==true&&Number.isFinite(Date.parse(t.data))&&Date.parse(t.data)>=desde
      &&String(t.disciplina||"Outros").trim()===disciplina&&(String(t.tema||"").trim()||"Tema não identificado")===tema&&t.questaoId).map(t=>t.questaoId));
    const chaveAssunto=JSON.stringify([tentativa.subjectIndex,disciplina,tema]);
    const jaPendente=cronograma.itens.some(i=>i.tipo==="revisao-assunto"&&i.chaveAssunto===chaveAssunto&&i.status!=="feito");
    if(distintas.size>=3&&!jaPendente)cronograma.itens.push({id:novoId("arv"),data:ymd(addDays(base,1)),tipo:"revisao-assunto",status:"pendente",
      origem:"dificuldade-por-erros",chaveAssunto,subjectIndex:Number.isInteger(tentativa.subjectIndex)?tentativa.subjectIndex:null,
      disciplina,tema,questoesDistintas:distintas.size,prioridade:"critica",criadoEm:new Date().toISOString()});
  }
  cronograma.itens.sort((a,b)=>a.data.localeCompare(b.data));
  return repo.atualizarCronograma(cronograma);
}
function refazerCronograma(repo,parametros,catalogo,pesos,hoje){
  const anterior=repo.ativo();
  const todosCronogramas=repo.cronogramas();
  const arquivadoMaisRecente=todosCronogramas
    .filter(c=>c.arquivado&&c.itens&&Array.isArray(c.itens))
    .sort((a,b)=>String(b.arquivadoEm||b.criadoEm||"").localeCompare(String(a.arquivadoEm||a.criadoEm||"")))[0]||null;
  const concluidas=new Set(repo.aulas().filter(a=>a.concluida).map(a=>a.aulaId));
  const itensAtivos=anterior?anterior.itens:[];
  const estudosConcluidos=itensAtivos.filter(i=>i.tipo==="estudo"&&i.status==="feito").map(i=>i.aulaId);
  for(const aulaId of estudosConcluidos)concluidas.add(aulaId);
  const estudosAtivos=itensAtivos.filter(i=>i.tipo==="estudo"&&i.status!=="feito"&&!concluidas.has(i.aulaId)&&i.aulaId);
  const idsAtivos=new Set(itensAtivos.filter(i=>i.tipo==="estudo").map(i=>i.aulaId));
  const estudosRecuperados=arquivadoMaisRecente
    ?arquivadoMaisRecente.itens.filter(i=>i.tipo==="estudo"&&i.status!=="feito"&&!concluidas.has(i.aulaId)&&i.aulaId&&!idsAtivos.has(i.aulaId))
    :[];
  const estudosHerdados=[...estudosAtivos,...estudosRecuperados];
  const idsHerdados=new Set(estudosHerdados.map(i=>i.aulaId));
  const ocupacaoExistente={};
  for(const item of estudosHerdados)ocupacaoExistente[item.data]=(ocupacaoExistente[item.data]||0)+1;
  const catalogoRestante=catalogo.filter(a=>!idsHerdados.has(a.aulaId));
  const revisoesHerdadas=itensAtivos.filter(i=>(i.tipo==="revisao"||i.tipo==="revisao-questao"||i.tipo==="revisao-assunto")&&i.status!=="feito");
  const herdados=[...estudosHerdados,...revisoesHerdadas];
  const resultado=criarCronograma(parametros,catalogoRestante,pesos,concluidas,hoje,herdados,ocupacaoExistente);
  if(resultado.erro)return resultado;
  const todos=repo.cronogramas();
  if(anterior){
    const registro=todos.find(c=>c.id===anterior.id);
    if(registro){registro.arquivado=true;registro.arquivadoEm=new Date().toISOString()}
  }
  todos.push(resultado.cronograma);
  if(!repo.salvarCronogramas(todos))return {erro:"Não foi possível salvar o cronograma neste navegador."};
  repo.definirAtivo(resultado.cronograma.id);
  return resultado;
}

function taxa(acertos,total){return total?acertos/total:null}

function concursoDe(tentativa){return tentativa.concurso||"PCMG"}

function filtrarConcurso(tentativas,aba){
  const validas=tentativas.filter(t=>t.anulada!==true);
  if(!aba||aba==="Tudo")return validas;
  return validas.filter(t=>concursoDe(t)===aba);
}

function desempenho(tentativasBrutas,aulas,hoje){
  const tentativas=tentativasBrutas.filter(t=>t.anulada!==true);
  const grupo=(chave)=>{
    const mapa=new Map();
    for(const t of tentativas){
      const k=chave(t);if(!k)continue;
      const linha=mapa.get(k)||{nome:k,total:0,acertos:0};
      linha.total++;if(t.correta)linha.acertos++;
      mapa.set(k,linha);
    }
    return [...mapa.values()].map(l=>({...l,taxa:taxa(l.acertos,l.total)})).sort((a,b)=>a.taxa-b.taxa||b.total-a.total);
  };
  const acertos=tentativas.filter(t=>t.correta).length;
  const inicioSemana=d=>addDays(d,-((d.getDay()+6)%7));
  const semanas=[];
  for(let i=7;i>=0;i--){
    const inicio=addDays(inicioSemana(hoje),-7*i),fim=addDays(inicio,7);
    const doPeriodo=tentativas.filter(t=>{const d=new Date(t.data);return d>=inicio&&d<fim});
    const certas=doPeriodo.filter(t=>t.correta).length;
    semanas.push({inicio:ymd(inicio),total:doPeriodo.length,acertos:certas,taxa:taxa(certas,doPeriodo.length)});
  }
  return {
    total:tentativas.length,acertos,taxa:taxa(acertos,tentativas.length),
    porDisciplina:grupo(t=>t.disciplina),
    porTema:grupo(t=>t.tema),
    aulasConcluidas:aulas.filter(a=>a.concluida).length,
    semanas
  };
}

function questoesErradas(tentativas){
  const ultima=new Map();
  tentativas.filter(t=>t.anulada!==true).forEach((t,i)=>{
    const atual=ultima.get(t.questaoId);
    if(!atual||t.data>atual.t.data||(t.data===atual.t.data&&i>atual.i))ultima.set(t.questaoId,{t,i});
  });
  return [...ultima.values()].map(v=>v.t).filter(t=>t.correta===false).sort((a,b)=>b.data.localeCompare(a.data));
}

function migrar(repo,eventos,aulasConcluidas,paraTentativa){
  if(!repo.existe(CHAVES.tentativas)){
    const convertidas=[];
    for(const evento of eventos){
      if(!evento||evento.answered===false||evento.neutral)continue;
      const t=paraTentativa(evento);
      if(t)convertidas.push({...t,id:evento.id});
    }
    repo.salvarTentativas(convertidas.slice(-MAX_TENTATIVAS));
  }
  if(!repo.existe(CHAVES.aulas))repo.salvarAulas(aulasConcluidas.map(aulaId=>({aulaId,concluida:true,dataConclusao:null})));
}

return {
  INTERVALOS,MIN_QUESTOES,LIMITE_ACERTO,CHAVES,
  ymd,fromYmd,addDays,diffDays,
  criarRepositorio,datasDeRevisao,criarCronograma,refazerCronograma,
  atualizarStatus,visoes,concluirAula,desfazerConclusao,marcarItem,
  registrarTentativa,adaptar,agendarRevisaoQuestao,desempenho,questoesErradas,migrar,filtrarConcurso,concursoDe
};
});
