// ===== Dados (menus, slides, produtos e rodapé montados em JS) =====
const WHATS = "5511954980092"; // +55 11 95498-0092 (DDI + DDD + número)
const CATS = ["Todos","Bolos","Tortas","Cupcakes","Doces","Chocolates"];
const MENU = [
  {label:"Início", id:"inicio"},
  {label:"Cardápio", id:"cardapio", sub:CATS},
  {label:"Blog", id:"blog"},
  {label:"Contato", id:"contato"}
];
const SLIDES = [
  {k:"Coma doces e seja doce", t:"Encha sua vida de doçura", d:"Bolos, tortas e doces feitos à mão, com ingredientes selecionados e muito carinho.", e:"🎂", b:"Começar a comprar", c:"Todos"},
  {k:"Para qualquer ocasião", t:"Chocolate que melhora o dia", d:"Bombons e barras artesanais para presentear ou para se dar de presente.", e:"🍫", b:"Ver chocolates", c:"Chocolates"}
];
const PRODUCTS = [
  {id:1,n:"Bolo de cenoura",c:"Bolos",p:55,e:"🥕",img:"cenoura",d:"Massa fofinha com cobertura de chocolate."},
  {id:2,n:"Bolo de chocolate com morango",c:"Bolos",p:78,e:"🍓",img:"chocmorango",d:"Camadas de chocolate, morangos e granulado."},
  {id:3,n:"Bolo de fubá",c:"Bolos",p:45,e:"🌽",img:"fuba",d:"Clássico, macio e com sabor de milho."},
  {id:4,n:"Bolo de laranja",c:"Bolos",p:48,e:"🍊",img:"laranja",d:"Leve, cítrico e bem molhadinho."},
  {id:11,n:"Bolo de ninho com Nutella",c:"Bolos",p:85,e:"🎂",img:"ninho",d:"Camadas de creme de leite ninho e Nutella."},
  {id:12,n:"Bolo de prestígio",c:"Bolos",p:68,e:"🥥",img:"prestigio",d:"Chocolate com coco cremoso e cobertura."},
  {id:13,n:"Bolo vulcão",c:"Bolos",p:72,e:"🌋",img:"vulcao",d:"Recheio de chocolate que escorre ao cortar."},
];
const IMGS = {
  cenoura: "images/bolo-de-cenoura.jpg",
  chocmorango: "images/bolo-de-chocolate-com-morango.jpg",
  fuba: "images/bolo-de-fuba.jpg",
  laranja: "images/bolo-de-laranja.jpg",
  ninho: "images/bolo-de-ninho-com-nutella.jpg",
  prestigio: "images/bolo-de-prestigio.jpg",
  vulcao: "images/bolo-vulcao.jpg"
};
const POSTS = [
  {e:"🍰",t:"Como escolher o bolo da festa",d:"Tamanho, sabor e recheio: um guia rápido para acertar na encomenda."},
  {e:"🍫",t:"A arte do chocolate",d:"Do cacau ao bombom: o que faz um chocolate artesanal ser especial."},
  {e:"🎉",t:"Doces para cada ocasião",d:"Ideias de mesa de doces para aniversários, casamentos e encontros."}
];
const FOOT = {
  Serviço:[["Pesquisar","s"],["Lista de desejos","w"],["Blog","blog"],["Todos os produtos","cardapio"]],
  Extra:[["Sobre nós","inicio"],["Contato","contato"],["Entrega e retirada","contato"],["Perguntas frequentes","contato"]]
};

// ===== Utilidades =====
const $ = s => document.querySelector(s);
const brl = v => v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const wa = m => `https://wa.me/${WHATS}?text=${encodeURIComponent(m)}`;
function go(id){
  if(id==="s"){ $("#sbar").classList.add("on"); $("#q").focus(); return; }
  if(id==="w"){ showWish = true; renderGrid(); id="cardapio"; }
  document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); closeNav();
}
function closeNav(){ $("#nav").classList.remove("on"); $("#burger").setAttribute("aria-expanded","false"); }

// ===== Menus =====
let cat = "Todos", term = "", showWish = false, wish = new Set();
function buildMenus(){
  $("#nav").innerHTML = "<ul>" + MENU.map(m => `<li><a class="m" href="#${m.id}" data-go="${m.id}">${m.label}</a>` +
    (m.sub ? `<div class="mega">${m.sub.map(c => `<a href="#cardapio" data-cat="${c}">${c}</a>`).join("")}</div>` : "") + `</li>`).join("") + "</ul>";
  $("#tabs").innerHTML = CATS.map(c => `<button role="tab" data-cat="${c}">${c}</button>`).join("");
  $("#posts").innerHTML = POSTS.map(p => `<article class="post"><div class="e">${p.e}</div><small>Blog</small><h3>${p.t}</h3><p>${p.d}</p></article>`).join("");
  $("#fg").innerHTML = `<div><div class="logo" style="color:#fbac7d">Bolos <span style="color:#fff">BWA</span></div><p>Doces momentos, feitos à mão. Bolos, tortas, doces e chocolates sob encomenda.</p></div>` +
    Object.entries(FOOT).map(([t,l]) => `<div><h4>${t}</h4><ul>${l.map(([n,id]) => `<li><a href="#${id}" data-go="${id}">${n}</a></li>`).join("")}</ul></div>`).join("") +
    `<div><h4>Contate-nos</h4><ul><li>Bolos BWA</li><li><a href="${wa("Olá, Bolos BWA!")}" target="_blank" rel="noopener">WhatsApp</a></li></ul></div>`;
}
document.addEventListener("click", e => {
  const c = e.target.closest("[data-cat]");
  if(c){ e.preventDefault(); cat = c.dataset.cat; term = ""; showWish = false; $("#q").value = ""; renderGrid(); go("cardapio"); return; }
  const g = e.target.closest("[data-go]");
  if(g){ e.preventDefault(); go(g.dataset.go); }
});
$("#burger").onclick = () => { const o = $("#nav").classList.toggle("on"); $("#burger").setAttribute("aria-expanded", o); };
$("#sBtn").onclick = () => { $("#sbar").classList.toggle("on"); $("#q").focus(); };
$("#wBtn").onclick = () => go("w");
const norm = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
let st;
function runSearch(){
  term = norm($("#q").value.trim()); showWish = false; renderGrid();
  if(!term) return;
  const t = $("#grid").firstElementChild;
  if(t){ if(t.classList.contains("card")) t.classList.add("hit"); t.scrollIntoView({behavior:"smooth", block:"center"}); }
}
$("#q").oninput = () => { clearTimeout(st); st = setTimeout(runSearch, 350); };
$("#q").onkeydown = e => { if(e.key === "Enter"){ e.preventDefault(); clearTimeout(st); runSearch(); } };

// ===== Slider =====
let si = 0, timer;
function buildSlides(){
  $("#slides").innerHTML = SLIDES.map((s,i) => `<div class="sl ${i?"":"on"}"><div class="wrap"><div><div class="brand">Bolos BWA</div><br><small>${s.k}</small><h1>${s.t}</h1><p>${s.d}</p><a class="btn" href="#cardapio" data-cat="${s.c}">${s.b}</a></div></div></div>`).join("");
  $("#dots").innerHTML = SLIDES.map((_,i) => `<button aria-label="Slide ${i+1}" data-sl="${i}" class="${i?"":"on"}"></button>`).join("");
  $("#dots").onclick = e => { const b = e.target.closest("[data-sl]"); if(b){ show(+b.dataset.sl); start(); } };
}
function show(i){
  si = i;
  document.querySelectorAll(".sl").forEach((x,k) => x.classList.toggle("on", k===i));
  document.querySelectorAll("#dots button").forEach((x,k) => x.classList.toggle("on", k===i));
}
function start(){ clearInterval(timer); if(!matchMedia("(prefers-reduced-motion:reduce)").matches) timer = setInterval(() => show((si+1) % SLIDES.length), 6000); }

// ===== Produtos =====
function renderGrid(){
  document.querySelectorAll("#tabs button").forEach(b => { const on = !showWish && !term && b.dataset.cat === cat; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
  let list = PRODUCTS.filter(p => (cat==="Todos" || p.c===cat));
  if(term) list = PRODUCTS.filter(p => norm(p.n+" "+p.c+" "+p.d).includes(term));
  if(showWish) list = PRODUCTS.filter(p => wish.has(p.id));
  $("#grid").innerHTML = list.length ? list.map(p => `
   <article class="card ${p.img?"":"noimg"}">
    <button class="heart ${wish.has(p.id)?"on":""}" data-w="${p.id}" aria-label="Favoritar ${p.n}">${wish.has(p.id)?"♥":"♡"}</button>
    ${p.img ? `<div class="th"><img src="${IMGS[p.img]}" alt="${p.n}" loading="lazy"></div>` : ""}
    <div class="inf"><h3>${p.n}</h3><p>${p.d}</p><div class="pr">${brl(p.p)}</div><a class="add" href="${wa("Olá, Bolos BWA! Quero encomendar: "+p.n+" ("+brl(p.p)+")")}" target="_blank" rel="noopener">Pedir pelo WhatsApp</a></div>
   </article>`).join("") : `<p class="none">${showWish ? "Você ainda não favoritou nenhum produto." : term ? "Produto não localizado" : "Em breve teremos novidades nesta categoria."}</p>`;
}
$("#tabs").onclick = e => { const b = e.target.closest("[data-cat]"); if(b){ cat = b.dataset.cat; term = ""; showWish = false; $("#q").value = ""; renderGrid(); } };
$("#grid").onclick = e => {
  const h = e.target.closest("[data-w]");
  if(h){ const id = +h.dataset.w; wish.has(id) ? wish.delete(id) : wish.add(id); $("#wc").textContent = wish.size; renderGrid(); }
};

document.addEventListener("keydown", e => { if(e.key==="Escape") closeNav(); });

// ===== Início =====
buildMenus(); buildSlides(); renderGrid(); start();
$("#wa").href = wa("Olá, Bolos BWA! Gostaria de fazer uma encomenda.");
$("#yr").textContent = `© ${new Date().getFullYear()} Bolos BWA. Todos os direitos reservados.`;
