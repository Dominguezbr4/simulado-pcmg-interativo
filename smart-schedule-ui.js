"use strict";

/* Interface do Cronograma Inteligente e do bloco de desempenho.
   Depende de smart-schedule.js (regras) e das funções globais do aplicativo. */

const SMART_DIAS=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
let smartCatalogCache=null,smartAulaIndex=null,smartTagIndex=null,smartNotice="",smartPerfTab="PCMG";

function smartPerfSetTab(nome){
  if(!["Tudo","PCMG","PC-RJ"].includes(nome))return;
  smartPerfTab=nome;
  openStudyHistory();
  const alvo=document.getElementById("smartDesempenho");
  if(alvo)alvo.scrollIntoView({block:"start"});
}

function smartRepo(){
  return PCMGSmart.criarRepositorio({
    get:chave=>localStorage.getItem(profileStorageKey(chave)),
    set:(chave,valor)=>localStorage.setItem(profileStorageKey(chave),valor)
  });
}
function smartCatalog(){
  if(!smartCatalogCache){
    smartCatalogCache=[];smartAulaIndex=new Map();
    PCMG_EDITAL_TOPICS.forEach((disciplina,s)=>disciplina.topics.forEach(topico=>{
      const aula={aulaId:`${s}:${topico.code}`,subjectIndex:s,disciplina:S[s][2],code:topico.code,title:topico.title};
      smartCatalogCache.push(aula);smartAulaIndex.set(aula.aulaId,aula);
    }));
  }
  return smartCatalogCache;
}
function smartAula(aulaId){smartCatalog();return smartAulaIndex.get(aulaId)||null}
function smartPesos(){
  const base=S.map(linha=>linha[1]-linha[0]+1),repo=smartRepo(),tentativas=repo.tentativas();
  const porMateria=new Map();
  for(const t of tentativas){
    if(!Number.isInteger(t.subjectIndex)||t.subjectIndex<0||t.subjectIndex>=base.length||t.anulada===true||typeof t.correta!=="boolean")continue;
    if(!porMateria.has(t.subjectIndex))porMateria.set(t.subjectIndex,[]);
    porMateria.get(t.subjectIndex).push(t);
  }
  return base.map((peso,i)=>{
    const lista=porMateria.get(i)||[];
    if(lista.length<5)return peso;
    const taxa=lista.filter(t=>t.correta).length/lista.length;
    const reforco=taxa<0.7?1+Math.min(0.6,(0.7-taxa)*1.5):taxa<0.8?1.08:1;
    return peso*reforco;
  });
}
function smartTagAula(numero){
  if(!smartTagIndex){
    smartTagIndex=new Map();
    if(typeof FGV_TAG_QUESTIONS!=="undefined")for(const [chave,questoes] of Object.entries(FGV_TAG_QUESTIONS))for(const q of questoes)if(q.exam==="pcmg2025")smartTagIndex.set(q.number,chave);
  }
  const chave=smartTagIndex.get(numero);
  return chave&&smartAula(chave)?chave:null;
}

function smartCalcularStatusMateria(evento){
  try{
    if(!Number.isInteger(evento.subjectIndex)||evento.subjectIndex<0)return "atencao";
    const respostas=typeof loadStudyHistory==="function"?loadStudyHistory().answers:[];
    const eventos=respostas.filter(e=>e.subjectIndex===evento.subjectIndex&&e.answered&&!e.neutral);
    if(!eventos.some(e=>e.id===evento.id))eventos.push(evento);
    const acertos=eventos.filter(e=>e.correct).length;
    const ultimaEm=eventos.reduce((max,e)=>Math.max(max,Number(e.answeredAt)||0),0);
    return PCMGStatus.classificar({avaliadas:eventos.length,acertos,ultimaEm},Date.now()).nivel;
  }catch(e){return "atencao"}
}

function smartResolveAttempt(evento,entrada){
  const id=String(evento.exerciseId||"");let questaoId=id,numero=null,achado;
  if((achado=id.match(/^pcmg-(\d+)$/))){numero=Number(achado[1])+1;questaoId=`pcmg2025-${numero}`}
  else if((achado=id.match(/^fgv-pcmg2025-(\d+)$/))){numero=Number(achado[1]);questaoId=`pcmg2025-${numero}`}
  let aulaId=null;
  const codigo=String(evento.topic||"").match(/^(\d+(?:\.\d+)*)\s·/);
  if(codigo&&evento.subjectIndex>=0&&smartAula(`${evento.subjectIndex}:${codigo[1]}`))aulaId=`${evento.subjectIndex}:${codigo[1]}`;
  if(!aulaId&&numero)aulaId=smartTagAula(numero);
  const aula=aulaId?smartAula(aulaId):null;
  let concurso="Questões geradas";
  if(/^pcmg2025-\d+$/.test(questaoId))concurso="PCMG";
  if(/^other-/.test(id)){
    concurso="Outros concursos";
    const rj=id.match(/^other-2-(\d+)$/);
    if(rj){concurso="PC-RJ";questaoId=`pcrj-2022-t1-q${String(rj[1]).padStart(3,"0")}`}
  }
  if(concurso==="Questões geradas")questaoId=`app:${Number.isInteger(evento.subjectIndex)?evento.subjectIndex:-1}:${encodeURIComponent(`${id}|${String(evento.topic||"")}`)}`;
  return {
    questaoId,exerciseId:id,subjectIndex:evento.subjectIndex,source:evento.source||"Questões do aplicativo",statusMateria:smartCalcularStatusMateria(evento),
    aulaId,concurso,disciplina:evento.subjectName,
    tema:aula?aula.title:evento.topic,
    respostaDada:entrada&&typeof entrada.chosen==="string"?entrada.chosen:null,
    correta:evento.correct===true,
    data:new Date(evento.answeredAt).toISOString(),
    tempoSeg:entrada&&Number.isFinite(entrada.tempoSeg)?entrada.tempoSeg:null
  };
}

function smartEnsureMigrated(repo){
  if(repo.existe("tentativas")&&repo.existe("aulas"))return;
  const eventos=typeof loadStudyHistory==="function"&&!studyHistoryReadFailed?loadStudyHistory().answers:[];
  const porChave=new Map(smartCatalog().map(aula=>[academyTopicKey(aula.subjectIndex,aula.code),aula.aulaId]));
  const concluidas=Object.keys(loadAcademyProgress()).map(chave=>porChave.get(chave)).filter(Boolean);
  PCMGSmart.migrar(repo,eventos,concluidas,evento=>smartResolveAttempt(evento,null));
}

function smartResyncProfile(perfil){
  try{
    const chave=base=>PCMGBackup.chave(localStorage,perfil,base);
    const repo=PCMGSmart.criarRepositorio({get:base=>localStorage.getItem(chave(base)),set:(base,valor)=>localStorage.setItem(chave(base),valor)});
    const historico=JSON.parse(localStorage.getItem(chave("pcmg_study_history_v1"))||"null"),eventos=historico&&Array.isArray(historico.answers)?historico.answers:[];
    const existentes=new Set(repo.tentativas().map(t=>t.id)),novas=[];
    for(const evento of eventos){
      if(!evento||evento.answered===false||evento.neutral||existentes.has(evento.id))continue;
      try{novas.push({id:evento.id,...smartResolveAttempt(evento,null)})}catch(erro){}
    }
    if(novas.length){
      repo.salvarTentativas([...repo.tentativas(),...novas].slice(-10000));
      const hoje=new Date();
      for(const tentativa of novas)PCMGSmart.agendarRevisaoQuestao(repo,tentativa,hoje);
    }
    const progresso=JSON.parse(localStorage.getItem(chave("pcmg_academy_progress_v1"))||"{}");
    const porChave=new Map(smartCatalog().map(aula=>[academyTopicKey(aula.subjectIndex,aula.code),aula.aulaId]));
    const aulas=repo.aulas();let mudou=false;
    for(const [chaveAula,feito] of Object.entries(progresso||{})){
      const aulaId=feito===true?porChave.get(chaveAula):null;
      if(!aulaId)continue;
      const registro=aulas.find(a=>a.aulaId===aulaId);
      if(!registro){aulas.push({aulaId,concluida:true,dataConclusao:null});mudou=true}
      else if(!registro.concluida){registro.concluida=true;mudou=true}
    }
    if(mudou)repo.salvarAulas(aulas);
  }catch(erro){}
}

function smartRecordAttempt(evento,entrada){
  try{
    if(!evento.answered||evento.neutral)return;
    const repo=smartRepo();smartEnsureMigrated(repo);
    const tentativa={id:evento.id,...smartResolveAttempt(evento,entrada)};
    if(PCMGSmart.registrarTentativa(repo,tentativa)){
      const hoje=new Date();
      PCMGSmart.agendarRevisaoQuestao(repo,tentativa,hoje);
      PCMGSmart.adaptar(repo,hoje);
    }
  }catch(erro){}
}

function smartLessonToggled(subject,code,done){
  try{
    const aulaId=`${subject}:${code}`;
    if(!smartAula(aulaId))return;
    const repo=smartRepo();smartEnsureMigrated(repo);
    if(done)PCMGSmart.concluirAula(repo,aulaId,new Date());else PCMGSmart.desfazerConclusao(repo,aulaId,new Date());
  }catch(erro){}
}

function smartSetAcademyDone(subject,code,done){
  const progresso=loadAcademyProgress(),chave=academyTopicKey(subject,code);
  if(done)progresso[chave]=true;else delete progresso[chave];
  try{localStorage.setItem(profileStorageKey(ACADEMY_PROGRESS_KEY),JSON.stringify(progresso))}catch(erro){}
}

function smartDate(texto,opcoes={weekday:"short",day:"2-digit",month:"2-digit"}){
  return PCMGSmart.fromYmd(texto).toLocaleDateString("pt-BR",opcoes);
}

function openSmartSchedule(forcarFormulario=false,refazendo=false){
  clearInterval(tick);
  if(!studyProfiles.current()){openProfileSelector();return}
  const repo=smartRepo();smartEnsureMigrated(repo);
  const hoje=new Date();
  let cronograma=repo.ativo();
  if(cronograma){
    if(PCMGSmart.atualizarStatus(cronograma,hoje))repo.atualizarCronograma(cronograma);
    PCMGSmart.adaptar(repo,hoje);
    cronograma=repo.ativo();
  }
  if(!cronograma||forcarFormulario){renderSmartForm(cronograma,refazendo);return}
  renderSmartView(repo,cronograma,hoje);
}

function renderSmartForm(anterior,refazendo){
  const padrao=new Date();padrao.setDate(padrao.getDate()+90);
  const data=anterior?.dataProva||dateValue(padrao),horasSemana=anterior?.horasPorDiaSemana||Array(7).fill(anterior?.horasPorDia||0),dias=anterior?.diasDaSemana||[0,1,2,3,4,5,6],prioritarias=anterior?.disciplinas||[];
  $("app").innerHTML=`<div class="row"><button onclick="navBack()">← Voltar</button><button onclick="home()">Início</button>${anterior?`<button onclick="openSmartSchedule()">Voltar ao cronograma</button>`:""}</div>
  <h1>${refazendo?"Refazer cronograma":"Criar cronograma inteligente"}</h1>
  <form class="card" id="smartForm" onsubmit="submitSmartSchedule(event)" novalidate>
    <p>${refazendo?"Seu histórico de desempenho será mantido. As aulas já concluídas não voltam ao cronograma e as revisões pendentes são aproveitadas.":"O cronograma distribui as aulas do edital pelos dias que você escolher e agenda revisões depois de cada aula concluída. Ele é calculado por regras simples, sem inteligência artificial."}</p>
    <label>Nome do cronograma (opcional)<br><input id="smartNome" class="law-input" maxlength="60" value=""></label>
    <div class="row"><label>Data da prova<br><input id="smartProva" class="law-input" type="date" value="${data}" required></label></div>
    <fieldset><legend><b>Horas disponíveis por dia (0 a 12)</b></legend><p class="mut">Informe sua disponibilidade habitual para cada dia. Use 0 quando não puder estudar. Você poderá alterar essa distribuição ao refazer o cronograma.</p><div class="history-summary-grid">${SMART_DIAS.map((nome,i)=>`<label>${nome}<input class="law-input smart-horas-dia" type="number" min="0" max="12" step="0.5" name="smartHorasDia" data-dia="${i}" value="${Number(horasSemana[i]||0)}" required></label>`).join("")}</div></fieldset>
    <fieldset><legend><b>Disciplinas prioritárias</b></legend><p class="mut">Elas recebem mais aulas no início. Se não marcar nenhuma, a distribuição segue o peso de cada matéria na prova.</p>${S.map((linha,i)=>`<label class="smart-check"><input type="checkbox" name="smartDisc" value="${i}" ${prioritarias.includes(i)?"checked":""}> ${escapeAcademyHtml(linha[2])}</label>`).join("")}</fieldset>
    <p id="smartMsg" role="alert" class="history-disclaimer" hidden></p>
    <div class="row"><button class="p" type="submit">${refazendo?"Gerar novo cronograma":"Criar cronograma"}</button></div>
  </form>`;
  window.scrollTo(0,0);
}

function submitSmartSchedule(evento){
  evento.preventDefault();
  const marcados=nome=>[...document.querySelectorAll(`input[name="${nome}"]:checked`)].map(campo=>Number(campo.value));
  const mensagem=$("smartMsg"),repo=smartRepo();smartEnsureMigrated(repo);
  const horasPorDiaSemana=[...document.querySelectorAll('input[name="smartHorasDia"]')].map(campo=>Number(campo.value));
  const diasDaSemana=horasPorDiaSemana.map((horas,i)=>horas>0?i:-1).filter(i=>i>=0);
  const media= diasDaSemana.length?diasDaSemana.reduce((s,i)=>s+horasPorDiaSemana[i],0)/diasDaSemana.length:0;
  const resultado=PCMGSmart.refazerCronograma(repo,{
    nome:$("smartNome").value,dataProva:$("smartProva").value,horasPorDia:media,horasPorDiaSemana,
    diasDaSemana,disciplinas:marcados("smartDisc")
  },smartCatalog(),smartPesos(),new Date());
  if(resultado.erro){mensagem.textContent=resultado.erro;mensagem.hidden=false;mensagem.scrollIntoView({block:"center"});return}
  const {agendadas,pendentes,porDia}=resultado.cobertura;
  smartNotice=agendadas<pendentes
    ?`Cronograma criado e definido como ativo. Com ${porDia} aula(s) por dia, ele cobre ${agendadas} das ${pendentes} aulas pendentes. Para cobrir todas, aumente as horas, inclua mais dias ou adie a prova.`
    :`Cronograma criado e definido como ativo com ${agendadas} aula(s).`;
  openSmartSchedule();
}

function smartItemHtml(item,hojeTexto){
  const estado=item.status==="feito"?"Feito":item.status==="atrasado"?"Atrasado":item.data===hojeTexto?"Hoje":"Pendente";
  if(item.tipo==="revisao-assunto"){
    const indice=item.subjectIndex,acao=Number.isInteger(indice)&&indice>=0&&indice<S.length
      ?'<button type="button" class="p" onclick="materiaRevisarErros('+indice+')">Revisar erros da matéria</button>'
      :'<button type="button" class="p" onclick="openStudyHistory()">Abrir desempenho</button>';
    return '<li class="box smart-item smart-'+item.status+'"><div class="row"><span class="tag">Reforço de assunto · prioridade crítica</span><span class="tag smart-estado">'+estado+'</span><span class="sp"></span><span class="mut">'+escapeAcademyHtml(smartDate(item.data))+'</span></div><p><b>'+escapeAcademyHtml(item.disciplina)+' · '+escapeAcademyHtml(item.tema)+'</b><br><span class="mut">'+(item.questoesDistintas||3)+' questões diferentes erradas em até 7 dias</span></p><div class="row">'+acao+'<button type="button" onclick="smartToggleItem(\''+item.id+'\',true)">Marcar reforço como feito</button></div></li>';
  }
  if(item.tipo==="revisao-questao"){
    const rotulo=`${item.statusMateria==="critico"?"Prioridade crítica · ":""}Revisão de questão · ${item.intervalo} dia(s)`;
    const nome=item.numero?`Questão ${item.numero}`:"Questão do banco";
    const podeAbrir=/^pcmg2025-\d+$/.test(item.questaoId||"")||/^pcrj-/.test(item.questaoId||"");
    const acoes=[item.status==="feito"?`<button type="button" onclick="smartToggleItem('${item.id}',false)">Reabrir revisão</button>`:`<button type="button" class="p" onclick="smartRedoScheduledQuestion('${item.questaoId}')">${podeAbrir?"Refazer questão":"Ver registro no histórico"}</button>`];
    return `<li class="box smart-item smart-${item.status}"><div class="row"><span class="tag">${rotulo}</span><span class="tag smart-estado">${estado}</span><span class="sp"></span><span class="mut">${escapeAcademyHtml(smartDate(item.data))}</span></div><p><b>${nome} · ${escapeAcademyHtml(item.disciplina||"Outros")}</b><br><span class="mut">${escapeAcademyHtml(item.tema||item.source||"Questão do aplicativo")} · ${escapeAcademyHtml(item.concurso||"Outros")} · ${item.acertosSeguidos||0} acerto(s) consecutivo(s)</span></p><div class="row">${acoes.join("")}</div></li>`;
  }
  const aula=smartAula(item.aulaId);
  if(!aula)return "";
  const rotulo=item.tipo==="estudo"?"Estudo":item.origem==="adaptacao"?"Revisão extra · acerto abaixo de 70%":`Revisão${item.intervalo?` · +${item.intervalo} dia(s)`:""}`;
  const acoes=[`<button type="button" onclick="openPlanTopic(${aula.subjectIndex},'${aula.code}')">Abrir aula</button>`];
  if(item.tipo==="estudo")acoes.push(item.status==="feito"?`<button type="button" onclick="smartUndoLesson('${aula.aulaId}')">Desfazer conclusão</button>`:`<button type="button" class="p" onclick="smartDoneLesson('${aula.aulaId}')">Marcar como concluída</button>`);
  else acoes.push(item.status==="feito"?`<button type="button" onclick="smartToggleItem('${item.id}',false)">Reabrir revisão</button>`:`<button type="button" class="p" onclick="smartToggleItem('${item.id}',true)">Marcar revisão como feita</button>`);
  return `<li class="box smart-item smart-${item.status}"><div class="row"><span class="tag">${rotulo}</span><span class="tag smart-estado">${estado}</span><span class="sp"></span><span class="mut">${escapeAcademyHtml(smartDate(item.data))}</span></div><p><b>${escapeAcademyHtml(aula.code)} · ${escapeAcademyHtml(aula.title)}</b><br><span class="mut">${escapeAcademyHtml(aula.disciplina)}</span></p><div class="row">${acoes.join("")}</div></li>`;
}

function smartListHtml(titulo,itens,vazio,hojeTexto){
  return `<section class="card"><h2>${titulo} <span class="mut">(${itens.length})</span></h2>${itens.length?`<ul class="smart-list">${itens.map(item=>smartItemHtml(item,hojeTexto)).join("")}</ul>`:`<p class="mut">${vazio}</p>`}</section>`;
}

function renderSmartView(repo,cronograma,hoje){
  const hojeTexto=PCMGSmart.ymd(hoje),visao=PCMGSmart.visoes(cronograma,hoje);
  const estudos=cronograma.itens.filter(i=>i.tipo==="estudo"),revisoes=cronograma.itens.filter(i=>i.tipo==="revisao"||i.tipo==="revisao-questao");
  const estudosFeitos=estudos.filter(i=>i.status==="feito").length,revisoesFeitas=revisoes.filter(i=>i.status==="feito").length;
  const restantes=PCMGSmart.diffDays(hojeTexto,cronograma.dataProva);
  const nomes=cronograma.disciplinas.map(i=>S[i]?S[i][2]:"").filter(Boolean);
  const disponibilidade=(cronograma.horasPorDiaSemana||Array(7).fill(cronograma.horasPorDia||0)).map((h,i)=>`${SMART_DIAS[i]} ${Number(h||0).toFixed(1)}h`).join(" · ");
  const aviso=smartNotice;smartNotice="";
  $("app").innerHTML=`<div class="row"><button onclick="navBack()">← Voltar</button><button onclick="home()">Início</button><button onclick="openStudyHistory()">Meu desempenho</button><button onclick="openPlanner(true)">Plano semanal clássico</button></div>
  <h1>Cronograma inteligente</h1>
  ${aviso?`<p class="history-disclaimer" role="status">${escapeAcademyHtml(aviso)}</p>`:""}
  <section class="card"><h2>${escapeAcademyHtml(cronograma.nome)}</h2>
    <div class="history-summary-grid"><div class="history-stat"><b>${restantes>0?restantes:0}</b><span>dias até a prova (${smartDate(cronograma.dataProva,{day:"2-digit",month:"2-digit",year:"numeric"})})</span></div><div class="history-stat"><b>${estudosFeitos}/${estudos.length}</b><span>aulas do cronograma concluídas</span></div><div class="history-stat"><b>${revisoesFeitas}/${revisoes.length}</b><span>revisões feitas</span></div><div class="history-stat"><b>${repo.aulas().filter(a=>a.concluida).length}</b><span>aulas concluídas no total</span></div></div>
    <p class="mut">Média de ${Number(cronograma.horasPorDia||0).toFixed(1)} h nos dias disponíveis · ${cronograma.diasDaSemana.map(i=>SMART_DIAS[i]).join(", ")}</p><p class="mut">Disponibilidade semanal: ${disponibilidade}${nomes.length?` · prioridade: ${escapeAcademyHtml(nomes.join(", "))}`:""}</p>
    <div class="row"><button type="button" onclick="smartAskRedo()">Refazer cronograma</button></div><div id="smartRedoBox"></div>
  </section>
  ${smartListHtml("Hoje",visao.hoje,"Nada agendado para hoje.",hojeTexto)}
  ${typeof rjExtraCardHtml==="function"?rjExtraCardHtml():""}
  ${smartListHtml("Atrasados",visao.atrasados,"Nenhum item atrasado.",hojeTexto)}
  ${smartListHtml("Próximos 7 dias",visao.proximos,"Nada agendado para os próximos 7 dias.",hojeTexto)}`;
  window.scrollTo(0,0);
}

function smartRerender(){const y=window.scrollY;openSmartSchedule();window.scrollTo(0,y)}

function smartDoneLesson(aulaId){
  const aula=smartAula(aulaId);if(!aula)return;
  smartSetAcademyDone(aula.subjectIndex,aula.code,true);
  const {revisoes}=smartCompleteStore(aulaId);
  smartNotice=revisoes.length?`Aula concluída. Revisões agendadas: ${revisoes.map(d=>smartDate(d,{day:"2-digit",month:"2-digit"})).join(", ")}.`:"Aula concluída. Não há dias livres antes da prova para agendar revisões.";
  smartRerender();
}
function smartCompleteStore(aulaId){
  const repo=smartRepo();smartEnsureMigrated(repo);
  return PCMGSmart.concluirAula(repo,aulaId,new Date());
}
function smartUndoLesson(aulaId){
  const aula=smartAula(aulaId);if(!aula)return;
  smartSetAcademyDone(aula.subjectIndex,aula.code,false);
  PCMGSmart.desfazerConclusao(smartRepo(),aulaId,new Date());
  smartNotice="Conclusão desfeita. As revisões pendentes dessa aula foram removidas.";
  smartRerender();
}
function smartToggleItem(itemId,feito){
  PCMGSmart.marcarItem(smartRepo(),itemId,feito,new Date());
  smartRerender();
}

function smartCompleteDailyItem(itemId){
  PCMGSmart.marcarItem(smartRepo(),itemId,true,new Date());
  openStudyHistory();
}
function smartAskRedo(){
  $("smartRedoBox").innerHTML=`<div class="box" role="alertdialog" aria-labelledby="smartRedoTitulo"><b id="smartRedoTitulo">Refazer o cronograma?</b><p>Seu histórico de desempenho será mantido. As aulas já concluídas continuam concluídas e o cronograma atual será arquivado.</p><div class="row"><button class="p" type="button" onclick="openSmartSchedule(true,true)">Sim, refazer</button><button type="button" onclick="$('smartRedoBox').innerHTML=''">Cancelar</button></div></div>`;
  $("smartRedoBox").querySelector("button").focus();
}

function smartPerformanceHtml(){
  try{
    const repo=smartRepo();smartEnsureMigrated(repo);
    const todas=repo.tentativas(),tentativas=PCMGSmart.filtrarConcurso(todas,smartPerfTab),resumo=PCMGSmart.desempenho(tentativas,repo.aulas(),new Date()),erradas=PCMGSmart.questoesErradas(tentativas);
    const abas=["Tudo","PCMG","PC-RJ"].map(nome=>`<button type="button" role="tab" class="smart-tab${nome===smartPerfTab?" ativa":""}" aria-selected="${nome===smartPerfTab}" onclick="smartPerfSetTab('${nome}')">${nome}</button>`).join("");
    const porcentagem=valor=>valor===null?"—":`${Math.round(valor*100)}%`;
    const barra=linha=>`<span class="smart-bar" aria-hidden="true"><span style="width:${linha.taxa===null?0:Math.round(linha.taxa*100)}%"></span></span>`;
    const disciplinas=resumo.porDisciplina.map(l=>`<tr><td>${escapeAcademyHtml(l.nome)}</td><td>${l.acertos}/${l.total}</td><td>${barra(l)} ${porcentagem(l.taxa)}</td></tr>`).join("");
    const temas=resumo.porTema.slice(0,12).map(l=>`<tr><td>${escapeAcademyHtml(l.nome)}</td><td>${l.acertos}/${l.total}</td><td>${barra(l)} ${porcentagem(l.taxa)}</td></tr>`).join("");
    const semanas=resumo.semanas.map(s=>`<li><span>Semana de ${smartDate(s.inicio,{day:"2-digit",month:"2-digit"})}</span>${barra(s)}<span>${s.total?`${s.acertos}/${s.total} (${porcentagem(s.taxa)})`:"sem questões"}</span></li>`).join("");
    const refazeis=erradas.filter(t=>/^pcmg2025-\d+$/.test(t.questaoId)).length;
    const refazeisRj=erradas.filter(t=>/^pcrj-/.test(t.questaoId)).length;
    const botoesRefazer=`${smartPerfTab!=="PC-RJ"?`<button class="p" type="button" onclick="smartRedoWrong()" ${refazeis?"":"disabled"}>Refazer erradas (PCMG)</button>`:""}${smartPerfTab!=="PCMG"?`<button class="p" type="button" onclick="rjRefazerErradas()" ${refazeisRj?"":"disabled"}>Refazer erradas (PC-RJ)</button>`:""}`;
    const explicacaoErradas=`Mostra a última tentativa de cada questão: se você acertou depois, ela sai da lista. ${smartPerfTab!=="PC-RJ"?(refazeis?`${refazeis} da prova PCMG podem ser refeitas aqui; as demais (exercícios autorais) são refeitas abrindo a aula. `:"Nenhuma da prova PCMG para refazer aqui. "):""}${smartPerfTab!=="PCMG"?(refazeisRj?`${refazeisRj} da PC-RJ podem ser refeitas aqui.`:"Nenhuma da PC-RJ para refazer."):""}`;
    const lista=erradas.slice(0,20).map(t=>{
      const aula=t.aulaId?smartAula(t.aulaId):null;
      return `<li class="box"><span class="smart-concurso">${escapeAcademyHtml(PCMGSmart.concursoDe(t))}</span> <b>${escapeAcademyHtml(t.disciplina||"Outros")}</b> · ${escapeAcademyHtml(t.tema||"")}<br><span class="mut">${new Date(t.data).toLocaleDateString("pt-BR")}${t.respostaDada?` · você marcou ${escapeAcademyHtml(t.respostaDada)}`:""}</span>${smartAbrirAulaHtml(t,aula)}</li>`;
    }).join("");
    return `<section class="card" id="smartDesempenho"><h2>Visão geral dos seus dados</h2>
      <div class="smart-tabs" role="tablist" aria-label="Filtrar por concurso">${abas}</div>
      <p class="mut">${smartPerfTab==="Tudo"?"Todas as respostas, de todos os concursos. Questões anuladas não entram no cálculo.":smartPerfTab==="PCMG"?"Somente a prova e os estudos da PCMG (padrão).":"Somente questões da Polícia Civil do RJ, sem misturar com a PCMG."}</p>
      <div class="history-summary-grid"><div class="history-stat"><b>${resumo.total}</b><span>questões respondidas</span></div><div class="history-stat"><b>${porcentagem(resumo.taxa)}</b><span>de acerto geral</span></div><div class="history-stat"><b>${smartPerfTab==="PC-RJ"?"—":resumo.aulasConcluidas}</b><span>aulas concluídas</span></div><div class="history-stat"><b>${erradas.length}</b><span>questões erradas</span></div></div>
      ${resumo.total?`<h3>Por disciplina</h3><div class="oc-scroll"><table class="oc-table"><thead><tr><th scope="col">Disciplina</th><th scope="col">Acertos</th><th scope="col">Taxa</th></tr></thead><tbody>${disciplinas}</tbody></table></div>
      <h3>Por tema (do menor para o maior acerto)</h3><div class="oc-scroll"><table class="oc-table"><thead><tr><th scope="col">Tema</th><th scope="col">Acertos</th><th scope="col">Taxa</th></tr></thead><tbody>${temas}</tbody></table></div>
      <h3>Evolução por semana</h3><ul class="smart-semanas">${semanas}</ul>`:`<p class="mut">Responda questões em aulas, treinos ou simulados e os resultados aparecem aqui.</p>`}
      <h3>Questões erradas</h3>
      ${erradas.length?`<p class="mut">${explicacaoErradas}</p><div class="row">${botoesRefazer}</div><ul class="smart-list">${lista}</ul>`:`<p class="mut">Nenhuma questão errada pendente.</p>`}
    </section>`;
  }catch(erro){return ""}
}

function smartAbrirAulaHtml(tentativa,aula){
  if(aula)return ` <button type="button" onclick="openPlanTopic(${aula.subjectIndex},'${aula.code}')">Abrir aula</button>`;
  const indice=S.findIndex(linha=>linha[2]===tentativa.disciplina);
  if(indice>=0&&typeof materiaTemAula==="function"&&materiaTemAula(indice))return ` <button type="button" onclick="openSubjectLessons(${indice})">Abrir aula</button>`;
  return ` <span class="mut" role="status">Aula indisponível</span>`;
}

function smartRedoScheduledQuestion(questaoId){
  const id=String(questaoId||"");
  const m=id.match(/^pcmg2025-(\\d+)$/),numero=m?Number(m[1]):0,index=numero-1;
  if(m){
    if(index<0||index>=70||AN.includes(index))return;
    clearInterval(tick);
    st={a:Array(70).fill(-1),m:[],c:index,end:0,done:false,ids:[index],nt:true,historyId:newStudySessionId(),title:"Revisão espaçada FGV — questão "+numero};
    save();exam();return;
  }
  if(/^pcrj-/.test(id)&&typeof rjAbrir==="function"){rjAbrir(id);return}
  const lei=id.match(/^app:(?:3|7):lei-seca-(\\d+)%7C/);
  if(lei&&typeof leiSecaRedoQuestion==="function"){leiSecaRedoQuestion(Number(lei[1]));return}

  // Questões autorais e de outros módulos usam app:<matéria>:<id>|<tópico>.
  // Reabre diretamente o tópico associado; sem código reconhecível, abre a matéria.
  const gerada=id.match(/^app:(-?\\d+):(.+)$/);
  if(gerada){
    const subject=Number(gerada[1]);
    if(Number.isInteger(subject)&&subject>=0&&subject<S.length){
      let contexto="";
      try{contexto=decodeURIComponent(gerada[2])}catch(e){contexto=gerada[2]}
      const separador=contexto.indexOf("|");
      const topico=separador>=0?contexto.slice(separador+1):"";
      const codigo=topico.match(/^(\\d+(?:\\.\\d+)*)\\s·/);
      if(codigo&&PCMG_EDITAL_TOPICS[subject]?.topics.some(item=>item.code===codigo[1])){
        openPlanTopic(subject,codigo[1]);return;
      }
      openSubjectLessons(subject);return;
    }
  }
  // Não apresenta o histórico como se fosse o destino da revisão.
  openStudyHistory();
}
function smartRedoWrong(){
  const erradas=PCMGSmart.questoesErradas(smartRepo().tentativas());
  const ids=[...new Set(erradas.map(t=>{const m=String(t.questaoId).match(/^pcmg2025-(\d+)$/);return m?Number(m[1])-1:-1}).filter(n=>n>=0&&n<70&&!AN.includes(n)))].sort((a,b)=>a-b);
  if(!ids.length)return;
  clearInterval(tick);
  st={a:Array(70).fill(-1),m:[],c:ids[0],end:0,done:false,ids,nt:true,historyId:newStudySessionId(),title:"Refazer erradas"};
  save();exam();
}
