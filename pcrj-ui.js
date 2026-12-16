"use strict";

/* Seção "Polícia Civil RJ – Investigador": questões em pcrj-dados.js, separadas da prova PCMG.
   Depende de smart-schedule-ui.js (armazenamento de tentativas) e das funções globais do app. */

const RJ_REVISOES="pcrj_revisoes_v1",RJ_EXTRA="pcrj_treino_extra_v1";
const RJ_MATERIAS_FEDERAIS=["Língua Portuguesa","Direito Constitucional","Direito Administrativo","Direito Penal","Direito Processual Penal"];
const RJ_AVISO="Outro concurso: legislação estadual pode diferir da PCMG.";
let rjFiltro={materia:"",ano:"",status:""},rjIds=[],rjPos=0,rjResposta=null,rjMostradaEm=0,rjMensagem="";

function rjTxt(texto){return escapeAcademyHtml(String(texto)).replace(/\n/g,"<br>")}
function rjHoje(){return PCMGSmart.ymd(new Date())}
function rjLer(chave){try{const v=JSON.parse(localStorage.getItem(profileStorageKey(chave))||"[]");return Array.isArray(v)?v:[]}catch(erro){return []}}
function rjGravar(chave,valor){try{localStorage.setItem(profileStorageKey(chave),JSON.stringify(valor));return true}catch(erro){return false}}
function rjQuestao(id){return PCRJ_QUESTOES.find(q=>q.id===id)||null}
function rjEtiqueta(q){return `PC-RJ • Investigador • ${q.banca} • ${q.ano} • Q${q.numeroNaProva}`}

function rjTentativas(){
  const repo=smartRepo();smartEnsureMigrated(repo);
  return repo.tentativas().filter(t=>PCMGSmart.concursoDe(t)==="PC-RJ"&&t.anulada!==true);
}
function rjUltimas(){
  const mapa=new Map();
  rjTentativas().forEach((t,i)=>{const atual=mapa.get(t.questaoId);if(!atual||t.data>=atual.data)mapa.set(t.questaoId,t)});
  return mapa;
}
function rjFiltradas(){
  return PCRJ_QUESTOES.filter(q=>(!rjFiltro.materia||q.materia===rjFiltro.materia)&&(!rjFiltro.ano||String(q.ano)===rjFiltro.ano)&&(!rjFiltro.status||q.status===rjFiltro.status));
}
function rjDevidas(){
  const hoje=rjHoje(),ultimas=rjUltimas();
  return rjLer(RJ_REVISOES).filter(r=>r.due<=hoje&&rjQuestao(r.questaoId)).map(r=>r.questaoId);
}
function rjExtraAtivo(){try{return localStorage.getItem(profileStorageKey(RJ_EXTRA))==="1"}catch(erro){return false}}

function rjCardHtml(){
  if(typeof PCRJ_QUESTOES==="undefined")return "";
  const total=PCRJ_QUESTOES.length,anos=[...new Set(PCRJ_QUESTOES.map(q=>q.ano))].join(", ");
  return `<section class="card" id="rjCard"><h2>Polícia Civil RJ – Investigador</h2>
    <p class="mut">${escapeAcademyHtml(PCRJ_QUESTOES[0].banca)} · ${anos} · ${total} questões da prova de ${escapeAcademyHtml(PCRJ_QUESTOES[0].cargo)}, com gabarito oficial e comentário completo. Fica separada da prova PCMG.</p>
    <p class="rj-aviso">${RJ_AVISO}</p>
    <div class="row"><button type="button" class="p" onclick="openRj()">Abrir questões da PC-RJ</button></div></section>`;
}

function openRj(){
  clearInterval(tick);
  if(!studyProfiles.current()){openProfileSelector();return}
  const materias=[...new Set(PCRJ_QUESTOES.map(q=>q.materia))],anos=[...new Set(PCRJ_QUESTOES.map(q=>q.ano))].sort(),estados=[...new Set(PCRJ_QUESTOES.map(q=>q.status))];
  const nomeStatus={valida:"Válida",anulada:"Anulada",alterada:"Alterada"};
  const opcao=(valor,atual,rotulo)=>`<option value="${escapeAcademyHtml(valor)}"${String(valor)===String(atual)?" selected":""}>${escapeAcademyHtml(rotulo)}</option>`;
  const devidas=rjDevidas(),aviso=rjMensagem;rjMensagem="";
  $("app").innerHTML=`<div class="row"><button onclick="openOtherExams()">← Outros concursos</button><button onclick="home()">Início</button><button onclick="openStudyHistory()">Meu desempenho</button></div>
  <h1>Polícia Civil RJ – Investigador</h1>
  <p class="rj-aviso" role="note">${RJ_AVISO}</p>
  ${aviso?`<p class="history-disclaimer" role="status">${escapeAcademyHtml(aviso)}</p>`:""}
  <section class="card"><p>Prova de ${escapeAcademyHtml(PCRJ_QUESTOES[0].cargo)} da ${escapeAcademyHtml(PCRJ_QUESTOES[0].orgao)}, ${escapeAcademyHtml(PCRJ_QUESTOES[0].banca)}, ${PCRJ_QUESTOES[0].ano}. O gabarito vem do PDF oficial; os comentários foram gerados por IA e identificados como tal. Seus acertos aparecem em <b>Meu desempenho &gt; PC-RJ</b>, sem misturar com a PCMG.</p>
    <div class="row"><label>Matéria <select id="rjMateria" onchange="rjAplicarFiltros()"><option value="">Todas</option>${materias.map(m=>opcao(m,rjFiltro.materia,m)).join("")}</select></label>
    <label>Ano <select id="rjAno" onchange="rjAplicarFiltros()"><option value="">Todos</option>${anos.map(a=>opcao(a,rjFiltro.ano,a)).join("")}</select></label>
    <label>Status <select id="rjStatus" onchange="rjAplicarFiltros()"><option value="">Todos</option>${estados.map(s=>opcao(s,rjFiltro.status,nomeStatus[s]||s)).join("")}</select></label></div>
    <p id="rjContagem" class="mut" aria-live="polite"></p>
    <div class="row"><button type="button" class="p" onclick="rjIniciarTreino()">Treino</button><button type="button" onclick="rjTreinoMisto()">Treino misto (10)</button><button type="button" onclick="rjRefazerErradas()">Refazer erradas</button>${devidas.length?`<button type="button" onclick="rjIniciarDevidas()">Revisões de hoje (${devidas.length})</button>`:""}</div>
    <p class="mut">Treino misto usa só Português e matérias de lei federal e deixa de fora as questões de legislação estadual e de informática.</p>
    <label class="smart-check"><input type="checkbox" ${rjExtraAtivo()?"checked":""} onchange="rjDefinirExtra(this.checked)"> Usar como treino extra no cronograma (desligado por padrão)</label></section>
  <section class="card"><h2>Questões</h2><div id="rjGrade" class="rj-grade"></div><p class="mut">Verde: acertou na última vez. Vermelho: errou. Sem cor: ainda não respondida.</p></section>`;
  rjAtualizarLista();
  window.scrollTo(0,0);
}

function rjAplicarFiltros(){
  rjFiltro={materia:$("rjMateria").value,ano:$("rjAno").value,status:$("rjStatus").value};
  rjAtualizarLista();
}
function rjAtualizarLista(){
  const lista=rjFiltradas(),ultimas=rjUltimas();
  $("rjContagem").textContent=`${lista.length} questão(ões) neste filtro.`;
  $("rjGrade").innerHTML=lista.map(q=>{
    const t=ultimas.get(q.id),estado=q.status==="anulada"?"an":t?(t.correta?"ok":"er"):"";
    const rotulo=`Questão ${q.numeroNaProva}, ${q.materia}${q.status==="anulada"?", anulada":t?(t.correta?", acertou":", errou"):", não respondida"}`;
    return `<button type="button" class="rj-n ${estado}" aria-label="${escapeAcademyHtml(rotulo)}" onclick="rjAbrir('${q.id}')">${q.numeroNaProva}</button>`;
  }).join("")||`<p class="mut">Nenhuma questão com esses filtros.</p>`;
}

function rjAbrir(id){
  const lista=rjFiltradas().map(q=>q.id);
  rjIds=lista.includes(id)?lista:[id];rjPos=rjIds.indexOf(id);
  rjMostrar();
}
function rjIniciarTreino(){
  const lista=rjFiltradas();
  if(!lista.length)return;
  const ultimas=rjUltimas(),primeira=lista.findIndex(q=>q.status!=="anulada"&&!ultimas.has(q.id));
  rjIds=lista.map(q=>q.id);rjPos=primeira>=0?primeira:0;rjMostrar();
}
function rjIniciarComIds(ids,mensagemVazio){
  const validos=ids.filter(id=>rjQuestao(id));
  if(!validos.length){rjMensagem=mensagemVazio;openRj();return}
  rjIds=validos;rjPos=0;rjMostrar();
}
function rjTreinoMisto(quantidade=10){
  const ultimas=rjUltimas();
  const candidatas=PCRJ_QUESTOES.filter(q=>q.status==="valida"&&RJ_MATERIAS_FEDERAIS.includes(q.materia)&&!q.legislacaoEstadual);
  const peso=q=>{const t=ultimas.get(q.id);return t?(t.correta?2:0):1};
  const ordenadas=candidatas.map(q=>({q,k:peso(q)+Math.random()*0.9})).sort((a,b)=>a.k-b.k).slice(0,quantidade).map(x=>x.q.id);
  rjIniciarComIds(ordenadas,"Não há questões para o treino misto.");
}
function rjRefazerErradas(){
  const erradas=PCMGSmart.questoesErradas(rjTentativas()).map(t=>t.questaoId);
  rjIniciarComIds(erradas,"Nenhuma questão errada da PC-RJ para refazer.");
}
function rjIniciarDevidas(){rjIniciarComIds(rjDevidas(),"Nenhuma revisão para hoje.")}
function rjDefinirExtra(ligado){try{localStorage.setItem(profileStorageKey(RJ_EXTRA),ligado?"1":"0")}catch(erro){}}

function rjAtual(){return rjQuestao(rjIds[rjPos])}

function rjMostrar(){
  const q=rjAtual();
  if(!q){openRj();return}
  rjResposta=null;rjMostradaEm=Date.now();
  $("app").innerHTML=`<div class="row"><button onclick="openRj()">← Lista da PC-RJ</button><span class="mut">Questão ${rjPos+1} de ${rjIds.length} desta sequência</span></div>
  <div class="rj-etiqueta" role="heading" aria-level="2">${escapeAcademyHtml(rjEtiqueta(q))}</div>
  <p class="rj-aviso" role="note">${RJ_AVISO}${q.legislacaoEstadual?" Esta questão cobra norma estadual do RJ.":""}</p>
  <article class="card" aria-label="Questão ${q.numeroNaProva}">
    ${q.textoApoio?`<details open class="rj-apoio"><summary>Texto de apoio</summary><p>${rjTxt(q.textoApoio)}</p></details>`:""}
    <p class="rj-enunciado">${rjTxt(q.enunciado)}</p>
    <p class="mut">${escapeAcademyHtml(q.materia)}${q.status!=="valida"?` · status: ${escapeAcademyHtml(q.status)}`:""}</p>
    <div id="rjAlternativas">${q.status==="anulada"?rjAlternativasHtml(q,true):`<button type="button" class="p" onclick="rjRevelar()">Revelar alternativas</button><p class="mut">Antes de revelar, tente responder de memória.</p>`}</div>
    <div id="rjFeedback" aria-live="polite">${q.status==="anulada"?`<div class="box">Questão anulada: não conta nos acertos nem em Meu desempenho.</div>${rjComentarioHtml(q,"")}`:""}</div>
  </article>
  <div class="row"><button type="button" onclick="rjNavegar(-1)" ${rjPos===0?"disabled":""}>← Anterior</button><button type="button" class="p" onclick="rjNavegar(1)">${rjPos+1>=rjIds.length?"Concluir":"Próxima →"}</button></div>`;
  window.scrollTo(0,0);
}

function rjAlternativasHtml(q,somenteLeitura){
  return `<div role="group" aria-label="Alternativas da questão ${q.numeroNaProva}">${["A","B","C","D","E"].map((letra,i)=>somenteLeitura
    ?`<div class="opt"><b>(${letra})</b><span>${rjTxt(q.alternativas[i])}</span></div>`
    :`<button type="button" class="opt" data-letra="${letra}" onclick="rjResponder('${letra}')"><b>(${letra})</b><span>${rjTxt(q.alternativas[i])}</span></button>`).join("")}</div>`;
}
function rjRevelar(){
  const q=rjAtual();if(!q)return;
  $("rjAlternativas").innerHTML=rjAlternativasHtml(q,false);
  const primeira=document.querySelector("#rjAlternativas button.opt");if(primeira)primeira.focus();
}

function rjComentarioHtml(q,escolhida){
  const c=q.comentario;if(!c)return "";
  const erradas=["A","B","C","D","E"].filter(l=>l!==q.gabarito&&c.erradas&&c.erradas[l]).map(l=>`<li class="${l===escolhida?"bad":""}"><b>${l}</b><div>${l===escolhida?`<span class="oc-badge">Sua resposta</span>`:""}${rjTxt(c.erradas[l])}</div></li>`).join("");
  return `<div class="oc rj-comentario">
    <section class="oc-block"><h4>Por que a ${q.gabarito} é a certa</h4><p>${rjTxt(c.certa)}</p></section>
    <section class="oc-block"><h4>Por que cada uma das outras está errada</h4><ul class="oc-options">${erradas}</ul></section>
    <section class="oc-block"><h4>Regra ou artigo</h4><p>${rjTxt(c.regra)}</p></section>
    <p class="oc-tip"><b>Pegadinha da banca.</b> ${rjTxt(c.pegadinha)}</p>
    ${c.macete?`<p class="oc-law"><b>Macete.</b> ${rjTxt(c.macete)}</p>`:""}
    <p class="rj-ia">Comentário gerado por IA. O gabarito vem do PDF oficial (${escapeAcademyHtml(q.fonteGabarito)}). Prova: ${escapeAcademyHtml(q.fonte)}. Quando houver dúvida sobre artigo ou norma, confirme no texto da lei.</p>
  </div>`;
}

function rjResponder(letra){
  const q=rjAtual();
  if(!q||rjResposta||q.status==="anulada")return;
  rjResposta=letra;
  const correta=letra===q.gabarito;
  try{
    const repo=smartRepo();smartEnsureMigrated(repo);
    PCMGSmart.registrarTentativa(repo,{id:`rj-${q.id}-${Date.now()}`,concurso:"PC-RJ",questaoId:q.id,aulaId:null,disciplina:q.materia,tema:q.tema,respostaDada:letra,correta,data:new Date().toISOString(),tempoSeg:Math.max(0,Math.round((Date.now()-rjMostradaEm)/1000))});
  }catch(erro){}
  rjGravar(RJ_REVISOES,rjLer(RJ_REVISOES).filter(r=>r.questaoId!==q.id));
  document.querySelectorAll("#rjAlternativas button.opt").forEach(botao=>{
    botao.disabled=true;
    if(botao.dataset.letra===q.gabarito)botao.classList.add("ok");
    else if(botao.dataset.letra===letra)botao.classList.add("bad");
  });
  $("rjFeedback").innerHTML=`<div class="box ex ${correta?"ok":"er"}"><b>${correta?"Você acertou":"Você errou"}</b> · Gabarito oficial: ${q.gabarito} · Sua resposta: ${letra}
    ${correta?"":`<div class="rj-agendar"><span>Refazer esta questão em:</span><button type="button" onclick="rjAgendar(1)">1 dia</button><button type="button" onclick="rjAgendar(3)">3 dias</button><button type="button" onclick="rjAgendar(7)">7 dias</button><span id="rjAgendado" class="mut" role="status"></span></div>`}
    ${rjComentarioHtml(q,letra)}</div>`;
  $("rjFeedback").scrollIntoView({block:"start"});
}

function rjAgendar(dias){
  const q=rjAtual();if(!q)return;
  const data=PCMGSmart.ymd(PCMGSmart.addDays(new Date(),dias));
  const lista=rjLer(RJ_REVISOES).filter(r=>r.questaoId!==q.id);
  lista.push({questaoId:q.id,due:data,criadoEm:new Date().toISOString()});
  const gravou=rjGravar(RJ_REVISOES,lista);
  const alvo=$("rjAgendado");
  if(alvo)alvo.textContent=gravou?`Agendado para ${PCMGSmart.fromYmd(data).toLocaleDateString("pt-BR")}.`:"Não foi possível salvar o agendamento neste navegador.";
}

function rjNavegar(passo){
  const proxima=rjPos+passo;
  if(proxima<0)return;
  if(proxima>=rjIds.length){rjMensagem="Sequência concluída. Seus resultados estão em Meu desempenho > PC-RJ.";openRj();return}
  rjPos=proxima;rjMostrar();
}

function rjExtraCardHtml(){
  if(typeof PCRJ_QUESTOES==="undefined"||!rjExtraAtivo())return "";
  const devidas=rjDevidas().length;
  return `<section class="card"><h2>Treino extra · PC-RJ</h2><p class="mut">Ativado por você. Questões de Português e de lei federal da PC-RJ, fora do cálculo do cronograma.${devidas?` Há ${devidas} revisão(ões) agendada(s) para hoje.`:""}</p>
    <div class="row"><button type="button" class="p" onclick="rjTreinoMisto()">Treino misto (10)</button>${devidas?`<button type="button" onclick="rjIniciarDevidas()">Revisões de hoje (${devidas})</button>`:""}</div></section>`;
}
