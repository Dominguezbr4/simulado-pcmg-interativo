"use strict";

/* Pilha de navegação: cada tela guarda a anterior. "Voltar" e "Fechar" retornam sempre a ela;
   só o botão "Início" leva ao início. O botão voltar do navegador/celular segue a mesma pilha.
   As telas continuam sendo as funções originais do app; aqui elas são apenas observadas. */
(function(){
  const TELAS=["home","openStudyHistory","openPlanner","openSmartSchedule","openExerciseGenerator","openOtherExams","openOriginalPractice","openSubjectLessons","openGlossary","openRevisao","leiSecaUI","openRj","exam","result"];
  const TRANSITORIAS=["openPlanTopic","openReviewTopic"];
  const TITULOS={home:"Início",openStudyHistory:"Meu desempenho",openPlanner:"Cronograma inteligente",openSmartSchedule:"Cronograma inteligente",openExerciseGenerator:"Treino por matéria",openOtherExams:"Outros concursos",openOriginalPractice:"Exercícios autorais",openSubjectLessons:"Faculdade do Concurso",openGlossary:"Glossário",openRevisao:"Revisão",leiSecaUI:"Lei Seca Interativa",openRj:"Polícia Civil RJ",exam:"Simulado",result:"Resultado"};
  const CHAVE="pcmg_nav_v1",LIMITE=60;
  let pilha=[],profundidade=0,restaurando=false,transitorio=false,ignorarPop=0,fechandoPorPop=false,hist=0,retomada=null;

  const topo=()=>pilha[pilha.length-1];
  const perfilAtual=()=>{try{return studyProfiles.current()?.id||null}catch(erro){return null}};

  function salvar(){
    if(retomada)return;
    const perfil=perfilAtual();
    try{
      if(perfil&&pilha.length)sessionStorage.setItem(CHAVE,JSON.stringify({perfil,pilha,hist}));
      else sessionStorage.removeItem(CHAVE);
    }catch(erro){}
  }
  function lerSalva(){
    try{
      const bruto=JSON.parse(sessionStorage.getItem(CHAVE)||"null");
      if(!bruto||typeof bruto.perfil!=="string"||!Array.isArray(bruto.pilha)||bruto.pilha.length<2)return null;
      const valida=bruto.pilha.every(e=>e&&TELAS.includes(e.fn)&&Array.isArray(e.args));
      return valida&&bruto.pilha[0].fn==="home"?bruto:null;
    }catch(erro){return null}
  }
  function programatico(acao){
    ignorarPop++;
    setTimeout(()=>{ignorarPop=Math.max(0,ignorarPop-1)},600);
    acao();
  }

  function registrar(nome,args){
    if(nome==="home"){
      const meio=pilha.length>1;
      pilha=[{fn:"home",args:[],skip:false,scroll:0}];
      if(meio&&hist>0){const k=hist;hist=0;programatico(()=>history.go(-k))}
      else{hist=0;try{history.replaceState({n:1},"")}catch(erro){}}
      transitorio=false;
      return;
    }
    const atual=topo(),chave=JSON.stringify(args);
    if(atual&&atual.fn===nome&&JSON.stringify(atual.args)===chave)return;
    let substitui=false;
    if(atual)atual.scroll=window.scrollY;
    if(nome==="result"&&atual&&atual.fn==="exam"){pilha.pop();substitui=true}
    const entrada={fn:nome,args:JSON.parse(chave),skip:transitorio&&!substitui,scroll:0};
    transitorio=false;
    pilha.push(entrada);
    if(pilha.length>LIMITE){pilha.shift()}
    if(entrada.skip)return;
    try{
      if(substitui)history.replaceState({n:pilha.length},"");
      else{history.pushState({n:pilha.length},"");hist++}
    }catch(erro){}
  }

  function tituloDe(entrada){return TITULOS[entrada.fn]||entrada.fn}
  function decorar(){
    const app=document.getElementById("app"),atual=topo();
    if(!app||!atual||atual.fn==="home"||atual.fn==="exam")return;
    const velho=app.querySelector(":scope>.nav-trilha");
    if(velho)velho.remove();
    const visiveis=pilha.map((entrada,indice)=>({entrada,indice})).filter(({entrada,indice})=>!entrada.skip||indice===pilha.length-1);
    const itens=visiveis.map(({entrada,indice},posicao)=>posicao===visiveis.length-1
      ?`<li><span aria-current="page">${escapeAcademyHtml(tituloDe(entrada))}</span></li>`
      :`<li><button type="button" class="nav-link" onclick="navIr(${indice})">${escapeAcademyHtml(tituloDe(entrada))}</button></li>`).join("");
    app.insertAdjacentHTML("afterbegin",`<nav class="nav-trilha" aria-label="Caminho de navegação"><ol>${itens}</ol></nav>`);
  }

  function aposRender(){decorar();salvar()}

  function renderTopo(){
    const alvo=topo();
    if(!alvo||typeof window[alvo.fn]!=="function")return;
    restaurando=true;
    try{window[alvo.fn](...alvo.args)}finally{restaurando=false}
    requestAnimationFrame(()=>window.scrollTo(0,alvo.scroll||0));
  }

  function envolver(nome){
    const original=window[nome];
    if(typeof original!=="function"||original.__nav)return;
    const novo=function(...args){
      if(nome==="openPlanner"&&args[0]!==true)return original.apply(this,args);
      if(nome==="home"&&!perfilAtual())return original.apply(this,args);
      const externo=profundidade===0;
      if(externo&&!restaurando)registrar(nome,args);
      profundidade++;
      try{return original.apply(this,args)}
      finally{profundidade--;if(externo)aposRender()}
    };
    novo.__nav=true;
    window[nome]=novo;
  }
  function envolverTransitoria(nome){
    const original=window[nome];
    if(typeof original!=="function"||original.__nav)return;
    const novo=function(...args){
      transitorio=true;
      try{return original.apply(this,args)}finally{transitorio=false}
    };
    novo.__nav=true;
    window[nome]=novo;
  }

  function fecharDialogo(dialogo){
    if(dialogo.id==="glossaryStudyDialog"&&typeof closeGlossaryStudyDialog==="function")closeGlossaryStudyDialog();
    else if(typeof closeAcademyPracticeDialog==="function"&&dialogo.id)closeAcademyPracticeDialog(dialogo.id);
    else dialogo.close();
    if(dialogo.open)dialogo.close();
  }

  function voltar(){
    const dialogo=document.querySelector("dialog[open]");
    if(dialogo){
      fecharDialogo(dialogo);
      if(topo()&&topo().skip&&pilha.length>1){pilha.pop();renderTopo();salvar()}
      return;
    }
    if(pilha.length<=1){if(typeof window.home==="function")window.home();return}
    if(topo().skip||hist<=0){
      pilha.pop();
      while(pilha.length>1&&topo().skip)pilha.pop();
      renderTopo();
      return;
    }
    history.back();
  }

  function aoVoltarDoNavegador(){
    if(ignorarPop>0){ignorarPop--;return}
    if(!pilha.length)return;
    const dialogo=document.querySelector("dialog[open]");
    if(dialogo){
      fechandoPorPop=true;
      try{fecharDialogo(dialogo)}finally{fechandoPorPop=false}
      hist=Math.max(0,hist-1);
      if(topo().skip&&pilha.length>1){pilha.pop();renderTopo()}
      salvar();
      return;
    }
    hist=Math.max(0,hist-1);
    if(pilha.length<=1){salvar();return}
    pilha.pop();
    while(pilha.length>1&&topo().skip)pilha.pop();
    renderTopo();
  }

  function ir(indice){
    if(!Number.isInteger(indice)||indice<0||indice>=pilha.length-1)return;
    const removidas=pilha.slice(indice+1).filter(e=>!e.skip).length;
    pilha=pilha.slice(0,indice+1);
    while(pilha.length>1&&topo().skip)pilha.pop();
    if(removidas>0&&hist>=removidas){hist-=removidas;programatico(()=>history.go(-removidas))}
    renderTopo();
  }

  function instalar(){
    TELAS.forEach(envolver);
    TRANSITORIAS.forEach(envolverTransitoria);
    window.returnFromExam=voltar;
    window.returnFromOriginalPractice=voltar;
    const original=window.openProfileSelector;
    if(typeof original==="function"&&!original.__nav){
      window.openProfileSelector=function(...args){pilha=[];hist=0;return original.apply(this,args)};
      window.openProfileSelector.__nav=true;
    }
    const selecionar=window.selectStudyProfile;
    if(typeof selecionar==="function"&&!selecionar.__nav){
      window.selectStudyProfile=function(...args){
        const resultado=selecionar.apply(this,args);
        const salva=retomada;
        retomada=null;
        if(salva&&perfilAtual()===salva.perfil&&pilha.length===1){
          pilha=salva.pilha;hist=Math.max(0,Number(salva.hist)||0);
          renderTopo();salvar();
        }
        return resultado;
      };
      window.selectStudyProfile.__nav=true;
    }
    if(typeof HTMLDialogElement!=="undefined"&&!HTMLDialogElement.prototype.showModal.__nav){
      const abrir=HTMLDialogElement.prototype.showModal;
      HTMLDialogElement.prototype.showModal=function(){
        abrir.call(this);
        try{history.pushState({ov:1},"");hist++}catch(erro){}
        this.addEventListener("close",()=>{
          if(fechandoPorPop)return;
          hist=Math.max(0,hist-1);
          programatico(()=>history.back());
        },{once:true});
      };
      HTMLDialogElement.prototype.showModal.__nav=true;
    }
    window.addEventListener("popstate",aoVoltarDoNavegador);
    retomada=lerSalva();
  }

  window.irParaExercicios=function(){
    const alvo=document.querySelector("dialog[open] #academy-practice-questions")||document.getElementById("academy-practice-questions");
    if(!alvo)return;
    alvo.setAttribute("tabindex","-1");
    alvo.scrollIntoView({block:"start",behavior:"smooth"});
    alvo.focus({preventScroll:true});
  };
  window.destacarSimulado=function(){
    const painel=document.querySelector(".simulation-panel");
    if(!painel)return;
    painel.scrollIntoView({block:"start",behavior:"smooth"});
    painel.classList.add("destaque");
    setTimeout(()=>painel.classList.remove("destaque"),2400);
    const primeiro=painel.querySelector("button.p, input, select");
    if(primeiro)primeiro.focus({preventScroll:true});
  };
  window.navInstall=instalar;
  window.navBack=voltar;
  window.navIr=ir;
  window.navEstado=()=>({pilha:pilha.map(e=>({fn:e.fn,args:e.args,skip:e.skip})),hist});
})();
