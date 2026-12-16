"use strict";

/* Status por matéria no histórico de estudos: % de acerto, questões feitas, última atividade,
   status calculado por regra (study-status.js) e um único botão de ação por matéria. */

function materiaTemAula(indice){
  try{return academyDisplayUnits(indice).length>0||(PCMG_EDITAL_TOPICS[indice]?.topics?.length||0)>0}
  catch(erro){return false}
}

function materiaIndiceDe(nome){return S.findIndex(linha=>linha[2]===nome)}

function materiaLinhas(){
  const historico=studyHistoryStats(),agora=Date.now();
  return S.map((linha,indice)=>{
    const dados=historico.bySubject.get(linha[2]);
    const medidas={respondidas:dados?.answered||0,avaliadas:dados?.evaluated||0,acertos:dados?.evaluatedCorrect||0,ultimaEm:dados&&dados.answered?dados.lastAt:0};
    return {indice,nome:linha[2],...medidas,...PCMGStatus.classificar(medidas,agora),acao:PCMGStatus.acaoPrincipal(medidas),temAula:materiaTemAula(indice)};
  });
}

function materiaAcaoHtml(linha){
  const nome=escapeAcademyHtml(linha.nome);
  if(linha.acao==="aula"){
    return linha.temAula
      ?`<button type="button" class="p" onclick="materiaAbrirAula(${linha.indice})" aria-label="Abrir aula de ${nome}">Abrir aula</button>`
      :`<span class="mut" role="status">Aula indisponível</span>`;
  }
  if(linha.acao==="erros")return `<button type="button" class="p" onclick="materiaRevisarErros(${linha.indice})" aria-label="Revisar erros de ${nome}">Revisar erros</button>`;
  const disponiveis=materiaQuestoesDeTreino(linha.indice).length;
  return disponiveis
    ?`<button type="button" class="p" onclick="materiaTreinar(${linha.indice})" aria-label="Treinar questões de ${nome}">Treinar ${Math.min(10,disponiveis)} questões</button>`
    :`<button type="button" class="p" onclick="materiaAbrirAula(${linha.indice})" aria-label="Abrir aula de ${nome}">Abrir aula</button>`;
}

function materiaCartaoHtml(linha){
  const taxa=linha.taxa===null?"—":`${Math.round(linha.taxa*100)}%`;
  const ultima=linha.ultimaEm?new Date(linha.ultimaEm).toLocaleDateString("pt-BR"):"—";
  return `<article class="materia-card" data-nivel="${linha.nivel}"><div class="materia-topo"><b>${escapeAcademyHtml(linha.nome)}</b><span class="materia-selo ${linha.nivel}">${linha.rotulo}</span></div>
    <dl class="materia-dados"><div><dt>Acerto</dt><dd>${taxa}</dd></div><div><dt>Questões feitas</dt><dd>${linha.respondidas}</dd></div><div><dt>Última atividade</dt><dd>${ultima}</dd></div></dl>
    <div class="materia-acao">${materiaAcaoHtml(linha)}</div></article>`;
}

function historicoMateriasHtml(){
  const linhas=materiaLinhas(),urgentes=PCMGStatus.pontosDeAtencao(linhas,3);
  const faixa=urgentes.length
    ?`<ol class="atencao-lista">${urgentes.map(linha=>`<li><b>${escapeAcademyHtml(linha.nome)}</b> <span class="materia-selo ${linha.nivel}">${linha.rotulo}</span><span class="mut">${linha.taxa===null?"ainda sem respostas":`${Math.round(linha.taxa*100)}% de acerto`}${linha.dias!==null&&linha.dias>=PCMGStatus.DIAS_SEM_ESTUDO?` · ${linha.dias} dias sem estudar`:""}</span></li>`).join("")}</ol>`
    :`<p class="mut">Nenhuma matéria pede atenção agora.</p>`;
  return `<section class="card" id="pontosDeAtencao" aria-labelledby="atencaoTitulo"><h2 id="atencaoTitulo">Pontos de atenção</h2>${faixa}</section>
  <section class="card" aria-labelledby="materiasTitulo"><h2 id="materiasTitulo">Status por matéria</h2>
  <p class="mut">Em dia: acerto de 70% ou mais e estudo nos últimos 7 dias. Atenção: abaixo de 70%, sem estudo há 7 dias ou mais, ou ainda sem respostas. Crítico: abaixo de 50%.</p>
  <div class="materia-grade">${linhas.map(materiaCartaoHtml).join("")}</div></section>`;
}

function materiaAbrirAula(indice){
  if(!Number.isInteger(indice)||indice<0||indice>=S.length||!materiaTemAula(indice))return;
  openSubjectLessons(indice);
}

function materiaQuestoesDeTreino(indice){
  const [inicio,fim]=S[indice]||[1,0],ids=[];
  for(let i=inicio-1;i<=fim-1;i++)if(!AN.includes(i))ids.push(i);
  return ids;
}

function materiaIniciarSimulado(ids,titulo){
  if(!ids.length)return false;
  clearInterval(tick);
  st={a:Array(70).fill(-1),m:[],c:ids[0],end:0,done:false,ids,nt:true,historyId:newStudySessionId(),title:titulo};
  save();exam();
  return true;
}

function materiaTreinar(indice){
  const ids=materiaQuestoesDeTreino(indice).sort(()=>Math.random()-0.5).slice(0,10).sort((a,b)=>a-b);
  materiaIniciarSimulado(ids,`Treino rápido — ${S[indice][2]}`);
}

function materiaRevisarErros(indice){
  const ultimas=new Map();
  studyHistoryStats().answers.forEach(evento=>{
    const m=String(evento.exerciseId||"").match(/^pcmg-(\d+)$/);
    if(!m||evento.subjectIndex!==indice||!evento.answered||evento.neutral)return;
    const anterior=ultimas.get(Number(m[1]));
    if(!anterior||evento.answeredAt>=anterior.answeredAt)ultimas.set(Number(m[1]),evento);
  });
  const ids=[...ultimas.entries()].filter(([,evento])=>!evento.correct).map(([id])=>id).filter(id=>!AN.includes(id)).sort((a,b)=>a-b);
  if(!materiaIniciarSimulado(ids,`Revisar erros — ${S[indice][2]}`))materiaAbrirAula(indice);
}
