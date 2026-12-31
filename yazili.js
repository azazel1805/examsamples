(() => {
 const $=s=>document.querySelector(s),app=$("#app");
 let D,all;
 const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
 const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x};
 let theme="all";
 const words=()=>theme==="all"?all:D.themes[theme];
 const sel=$("#theme"),gradeSel=$("#grade");
 function setGrade(g){
  D=window.YAZILI[g];all=Object.values(D.themes).flat();theme="all";
  $("#title").textContent=D.title;$("#source").href=D.source;
  sel.innerHTML="";[["all","Tüm temalar"],...Object.keys(D.themes).map(k=>[k,k])].forEach(([v,t])=>{const o=el("option",t);o.value=v;sel.append(o)});
  const gb=$('[data-view="grammar"]');gb.hidden=!D.grammar;if(!D.grammar&&view==="grammar")view="list";
  document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("on",x.dataset.view===view));
  history.replaceState(null,"","#"+g);render();
 }
 // Soru listesini çizer; "Kontrol et" ile puanlar.
 function quiz(items,into){
  const score=el("p",null,"score"),done=[];
  items.forEach((q,n)=>{
   const card=el("article",null,"card");card.append(el("p",`${n+1}. ${q.text}`,"q"));
   let picked=null;const buttons=q.options.map(o=>{const b=el("button",o,"opt");b.onclick=()=>{picked=o;buttons.forEach(x=>x.classList.toggle("picked",x===b))};card.append(b);return b});
   done.push(()=>{buttons.forEach(b=>{b.disabled=true;if(b.textContent===q.correct)b.classList.add("good");else if(b.textContent===picked)b.classList.add("bad")});return picked===q.correct});
   into.append(card)});
  const check=el("button","Kontrol et","main");
  check.onclick=()=>{const c=done.filter(f=>f()).length;score.textContent=`${c} / ${items.length} doğru · ${Math.round(c/items.length*100)} puan`;check.disabled=true};
  into.append(check,score);
 }
 function wordQuestion(w,type){
  const [en,tr,pos,sentence]=w;
  const others=shuffle(all.filter(x=>x[0]!==en&&x[2]===pos)).slice(0,3);
  if(type==="cloze")return{text:sentence,correct:en,options:shuffle([en,...others.map(x=>x[0])])};
  if(type==="tr")return{text:`"${en}" ne demek?`,correct:tr,options:shuffle([tr,...others.map(x=>x[1])])};
  return{text:`"${tr}" İngilizcede hangisi?`,correct:en,options:shuffle([en,...others.map(x=>x[0])])};
 }
 const views={
  list(){
   const table=el("table");
   words().forEach(([en,tr,,s])=>{const r=el("tr"),b=el("button","Anlamı göster","reveal");b.onclick=()=>b.textContent=tr;const a=el("td");a.append(el("b",en),el("small",s.replace("___",en)));const c=el("td");c.append(b);r.append(a,c);table.append(r)});
   app.append(table);
  },
  meaning(){quiz(shuffle(words()).slice(0,10).map((w,i)=>wordQuestion(w,i%2?"en":"tr")),app)},
  cloze(){quiz(shuffle(words()).slice(0,10).map(w=>wordQuestion(w,"cloze")),app)},
  reading(){D.readings.forEach(r=>{const s=el("section");s.append(el("h2",r.title),el("p",r.text,"passage"));quiz(r.questions.map(([t,o,c])=>({text:t,options:shuffle(o),correct:o[c]})),s);app.append(s)})},
  grammar(){quiz(shuffle(D.grammar).map(([t,o])=>({text:t,options:shuffle(o),correct:o[0]})),app)},
  writing(){D.writing.forEach(w=>{const s=el("section",null,"card"),box=el("textarea"),count=el("small","0 cümle"),btn=el("button","Örnek cevabı göster","main"),more=el("div");
   box.rows=8;box.oninput=()=>count.textContent=`${box.value.split(/[.!?]+/).filter(x=>x.trim()).length} cümle`;more.hidden=true;more.append(el("p",w.model,"passage"),el("b","Kendini kontrol et"));
   w.checks.forEach(c=>{const l=el("label"),i=el("input");i.type="checkbox";l.append(i," "+c);more.append(l)});
   btn.onclick=()=>more.hidden=false;s.append(el("p",w.task,"q"),box,count,btn,more);app.append(s)})}
 };
 let view="list";
 function render(){app.innerHTML="";sel.parentElement.hidden=!["list","meaning","cloze"].includes(view);views[view]()}
 document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{view=b.dataset.view;document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("on",x===b));render()});
 sel.onchange=()=>{theme=sel.value;render()};
 Object.keys(window.YAZILI).forEach(g=>{const o=el("option",`${g}. Sınıf`);o.value=g;gradeSel.append(o)});
 gradeSel.onchange=()=>setGrade(gradeSel.value);
 const start=location.hash.slice(1);gradeSel.value=window.YAZILI[start]?start:"9";setGrade(gradeSel.value);
})();
