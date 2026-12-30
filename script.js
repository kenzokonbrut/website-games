// ===== EDIT DATA DI SINI =====
const CONFIG = {
  email: "",      // contoh: "halo@riski.loc.cc"
  github: "https://github.com/kenzokonbrut",
  instagram: "https://instagram.com/kenzokonbrut",
  whatsapp: ""    // contoh: "https://wa.me/62xxxxxxxxxx"
};
const SKILLS = [["HTML","code"],["CSS","palette"],["JavaScript","braces"],["Python","terminal"],["Node.js","server"],["Git & GitHub","git-branch"],["Web Development","globe"]];
const PROJECTS = [1,2,3].map(n => ({
  name:["Proyek "+n,"Project "+n], desc:["Tempat untuk proyek berikutnya.","A slot for an upcoming project."],
  tech:"—", status:["Segera hadir","Coming soon"], demo:"", code:""
}));
// =============================
const $ = s => document.querySelector(s);
let en = false;
const link = (url,label) => url ? `<a class="btn" href="${url}" target="_blank" rel="noopener">${label}</a>` : `<span class="btn off" aria-disabled="true">${label}</span>`;
const icons = () => window.lucide && lucide.createIcons();
function render(){
  const i = +en;
  $("#skillList").innerHTML = SKILLS.map(([n,ic]) => `<div class="card"><i data-lucide="${ic}"></i><h3>${n}</h3></div>`).join("");
  $("#projectList").innerHTML = PROJECTS.map(p => `<article class="card"><p class="status">${p.status[i]}</p><h3>${p.name[i]}</h3><p>${p.desc[i]}</p><p>Tech: ${p.tech}</p><br>${link(p.demo,"Live Demo")} ${link(p.code,"Source Code")}</article>`).join("");
  $("#social").innerHTML = link(CONFIG.email && "mailto:"+CONFIG.email,"Email")+link(CONFIG.github,"GitHub")+link(CONFIG.instagram,"Instagram")+link(CONFIG.whatsapp,"WhatsApp");
  icons();
}
const texts = [...document.querySelectorAll("[data-en]")];
texts.forEach(e => e.dataset.id = e.textContent);
$("#lang").onclick = () => {
  en = !en; texts.forEach(e => e.textContent = en ? e.dataset.en : e.dataset.id);
  $("#lang").textContent = en ? "ID" : "EN"; document.documentElement.lang = en ? "en" : "id"; $("#status").textContent = ""; render();
};
const nav = $("#nav"), menu = $("#menu");
const toggle = o => { nav.classList.toggle("open",o); menu.setAttribute("aria-expanded",o); };
menu.onclick = () => toggle(!nav.classList.contains("open"));
nav.querySelectorAll("a").forEach(a => a.onclick = () => toggle(false));
addEventListener("scroll", () => $("#top").classList.toggle("show", scrollY > 500));
document.documentElement.classList.add("js");
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")));
document.querySelectorAll(".reveal").forEach(s => io.observe(s));
$("#form").onsubmit = ev => {
  ev.preventDefault();
  const f = ev.target, s = $("#status");
  if (!f.checkValidity()) { s.textContent = en ? "Fill in your name, a valid email and at least 10 characters." : "Isi nama, email yang valid, dan pesan minimal 10 karakter."; return; }
  if (!CONFIG.email) { s.textContent = en ? "Email isn’t set up yet. Please use Instagram." : "Email belum tersedia. Silakan hubungi lewat Instagram."; return; }
  const d = new FormData(f);
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Pesan dari "+d.get("nama"))}&body=${encodeURIComponent(d.get("pesan")+"\n\n"+d.get("email"))}`;
  s.textContent = en ? "Opening your email app…" : "Membuka aplikasi email…";
};
render();
