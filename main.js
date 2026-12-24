{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const liga=(a,t)=>{a.href="https://wa.me/5515997554832?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Mamut e quero saber como fazer a primeira aula."));$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))});
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// a logo ginga de novo com o mouse ou o toque
const lg=$(".topo__l"),t0=performance.now(),ginga=()=>{if(performance.now()-t0<3400||lg.classList.contains("de-novo"))return;lg.classList.add("de-novo");setTimeout(()=>lg.classList.remove("de-novo"),1450)};lg.onpointerenter=ginga;lg.onclick=ginga;
// manada: cada pessoa escolhida entra andando atrás de você
const bando=$(".bando"),TAM={"Você":1,Par:.94,Amiga:.84,Amigo:1,"Mãe":.88,Pai:.97},gente=[],junta=l=>l.length<2?l.join(""):l.slice(0,-1).join(", ")+" e "+l.at(-1);let para;
const passeia=()=>{if(calmo)return;bando.classList.add("anda-ja");clearTimeout(para);para=setTimeout(()=>bando.classList.remove("anda-ja"),1000)};
const bicho=t=>{const e=document.createElement("div");e.className="bi nova";e.style.setProperty("--t",TAM[t]);e.append($("#mm").content.cloneNode(true));const b=document.createElement("b");b.textContent=t;e.append(b);e.onanimationend=v=>{if(v.target==e)e.classList.remove("nova","pisa")};e.onclick=()=>e.classList.add("pisa");bando.append(e);return e};
const diz=()=>{const n=gente.length+1,q=$("[data-treino] [aria-pressed=true]").dataset.m,quem=junta(["eu",...gente.map(g=>g.b.dataset.m)]);
$("[data-sua]").textContent=(n>1?`Manada de ${n}: ${junta(["você",...gente.map(g=>g.b.dataset.m.replace("meu","seu").replace("minha","sua"))])}.`:"Por enquanto, só você.")+(q?` Para conhecer ${q}.`:" O treino vocês escolhem lá.".replace("vocês escolhem",n>1?"vocês escolhem":"você escolhe"));
liga($("[data-envia]"),`Olá! Vi o site da Mamut e ${n>1?"queremos":"quero"} conhecer ${q||"os treinos"}. ${n>1?`Somos em ${n}: ${quem}. `:""}Como funciona a primeira aula?`)};
const muda=b=>{const i=gente.findIndex(g=>g.b==b);b.setAttribute("aria-pressed",i<0);if(i<0){gente.push({b,e:bicho(b.dataset.t)});passeia()}else{const[{e}]=gente.splice(i,1);e.className="bi sai";setTimeout(()=>e.remove(),calmo?0:340)}diz()};
$$("[data-gente] button").forEach(b=>b.onclick=()=>muda(b));
$$("[data-treino] button").forEach(b=>b.onclick=()=>{$$("[data-treino] button").forEach(x=>x.setAttribute("aria-pressed",x==b));diz();bando.querySelectorAll(".bi:not(.sai)").forEach(e=>e.classList.add("pisa"))});
let veio=false;const comeca=()=>{if(veio)return;veio=true;bicho("Você");const b=$("[data-gente] [aria-pressed=true]");gente.push({b,e:bicho(b.dataset.t)});passeia();diz()};diz();
// horário de Tatuí
const S=[5,21.5],H={0:[17,18],1:S,2:S,3:S,4:S,5:S,6:[7,10]},txt=h=>(h|0)+"h"+(h%1?"30":"");
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),n=+p.hour+p.minute/60,[a,z]=H[d],on=n>=a&&n<z,e=on?"Aberta agora":"Fechada agora",s=on?`até as ${txt(z)}`:n<a?`abre hoje às ${txt(a)}`:`abre amanhã às ${txt(H[(d+1)%7][0])}`;
document.body.classList.toggle("on",on);$("[data-est]").textContent=e;$("[data-status]").textContent=s;$("[data-status2]").textContent=e+", "+s;
$$(".dias li").forEach(l=>{const h=l.dataset.d.split(",").includes(""+d);l.classList.toggle("hoje",h);l.querySelectorAll("svg").forEach(v=>v.classList.toggle("ja",h&&on&&+v.dataset.h==(n|0)))})};
hora();setInterval(hora,6e4);
// cada bloco entra uma vez
const conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);if(e.matches(".palco"))return comeca();e.classList.add("v");if(e.matches(".marcha")&&!calmo){e.classList.add("anda-ja");setTimeout(()=>e.classList.remove("anda-ja"),2500)}if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.12,rootMargin:"0px 0px -5% 0px"});
$$("[data-v],[data-w],.palco").forEach(e=>olho.observe(e));
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-68px 0px 0px"}).observe(lg)}
