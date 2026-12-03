// ====== EDITA AQUÍ TUS DATOS ======
const skillGroups = [
  { title: "Android", icon: "🤖", color: "var(--android)",
    items: ["Kotlin", "Jetpack Compose", "MVVM", "Hilt", "Retrofit", "LiveData", "XmlPullParser"] },
  { title: "Flutter", icon: "💙", color: "var(--flutter)",
    items: ["Flutter", "Dart", "BLoC", "Hive", "Clean Architecture"] },
  { title: "Herramientas", icon: "🛠️", color: "var(--grad)",
    items: ["Firebase", "Git", "GitHub", "Inyección de dependencias", "Testing", "APIs REST"] }
];

// platform: "android" o "flutter" (se usa para los filtros y el color de la tarjeta)
// img: opcional. Pon una captura en assets/ (ej. "assets/pokemon.png") y se verá dentro del teléfono.
const projects = [
  { title: "Pokémon App", platform: "flutter", emoji: "⚡", img: "",
    desc: "App Flutter que genera Pokémon aleatorios desde la PokéAPI y guarda tu colección local con Hive. Estructurada con Clean Architecture, inyección de dependencias y pruebas.",
    tags: ["Flutter", "BLoC", "Clean Architecture", "Hive"], link: "https://github.com/chekelon/Pokemon-app" },
  { title: "Ofertas de Trabajo", platform: "android", emoji: "💼", img: "",
    desc: "App Android nativa que descarga un feed XML de ofertas de empleo, lo parsea manualmente y muestra una lista con pantalla de detalle para cada oferta.",
    tags: ["Kotlin", "MVVM", "XmlPullParser", "LiveData"], link: "https://github.com/chekelon/app_Ofertas_Trabajo" },
  { title: "HoroscApp", platform: "android", emoji: "🔮", img: "",
    desc: "App de horóscopos: predicción diaria de cada signo, predicción de la suerte y una sección de quiromancia que usa la cámara del dispositivo.",
    tags: ["Kotlin", "Android", "Cámara"], link: "https://github.com/chekelon/HoroscApp" },
  { title: "TicTacToe", platform: "android", emoji: "⭕", img: "",
    desc: "Juego de 3 en Raya en Android con Hilt y Firebase Realtime Database.",
    tags: ["Kotlin", "Hilt", "Firebase"], link: "https://github.com/chekelon/TicTacToe" },
  { title: "Wines Base", platform: "android", emoji: "🍷", img: "",
    desc: "Listado de vinos en el que puedes guardar tus favoritos.",
    tags: ["Kotlin", "Android"], link: "https://github.com/chekelon/Wines_Base" }
];
// Frases que se escriben solas en el hero: "Desarrollador ___"
const roles = ["móvil", "Android", "Flutter", "Kotlin"];
// ==================================

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---- Habilidades ----
$("#skills").innerHTML = skillGroups.map(g => `
  <div class="skill-group" style="--c:${g.color}">
    <h3><span aria-hidden="true">${g.icon}</span>${g.title}</h3>
    <ul class="chips">${g.items.map(s => `<li>${s}</li>`).join("")}</ul>
  </div>`).join("");

// ---- Proyectos ----
const platformName = { android: "Android", flutter: "Flutter" };
$("#projects").innerHTML = projects.map(p => `
  <article class="project ${p.platform}" data-platform="${p.platform}">
    <div class="preview">
      <span class="platform">${platformName[p.platform]}</span>
      <div class="phone">${p.img
        ? `<img src="${p.img}" alt="Captura de ${p.title}" loading="lazy">`
        : `<span class="emoji" aria-hidden="true">${p.emoji}</span>`}</div>
    </div>
    <div class="project-body">
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
      <div class="project-links">
        <a href="${p.link}" target="_blank" rel="noopener">Ver código →</a>
        ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">Demo ↗</a>` : ""}
      </div>
    </div>
  </article>`).join("");

// Filtros
$("#filters").addEventListener("click", e => {
  const b = e.target.closest(".filter");
  if (!b) return;
  $$(".filter").forEach(f => { f.classList.toggle("active", f === b); f.setAttribute("aria-pressed", f === b); });
  $$(".project").forEach(card => { card.hidden = b.dataset.filter !== "all" && card.dataset.platform !== b.dataset.filter; });
});

$("#year").textContent = new Date().getFullYear();

// ---- Tema claro/oscuro (se recuerda en el navegador) ----
const root = document.documentElement, themeBtn = $("#theme");
function setTheme(t, save) {
  root.dataset.theme = t;
  themeBtn.textContent = t === "dark" ? "🌙" : "☀️";
  $('meta[name="theme-color"]').content = t === "dark" ? "#0a0f1f" : "#f6f8ff";
  if (save) try { localStorage.setItem("theme", t); } catch {}
}
setTheme(root.dataset.theme || "dark", false);
themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true));

// ---- Menú móvil ----
const burger = $("#burger"), menu = $("#menu");
function closeMenu() { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); burger.textContent = "☰"; }
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
  burger.textContent = open ? "✕" : "☰";
});
menu.addEventListener("click", e => { if (e.target.tagName === "A") closeMenu(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

// ---- Texto que se escribe solo ----
const typed = $("#typed");
if (!reducedMotion) {
  let i = 0, j = roles[0].length, deleting = false;
  const tick = () => {
    const word = roles[i];
    if (!deleting) {
      if (j < word.length) { typed.textContent = word.slice(0, ++j); return setTimeout(tick, 110); }
      deleting = true; return setTimeout(tick, 1800);          // pausa con la palabra completa
    }
    if (j > 0) { typed.textContent = word.slice(0, --j); return setTimeout(tick, 60); }
    deleting = false; i = (i + 1) % roles.length; setTimeout(tick, 300);
  };
  tick();
}

// ---- Copiar correo ----
const copyBtn = $("#copy");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.email);
    copyBtn.classList.add("copied");
    copyBtn.querySelector(".copy-label").textContent = "¡Copiado!";
    setTimeout(() => { copyBtn.classList.remove("copied"); copyBtn.querySelector(".copy-label").textContent = "Copiar"; }, 2000);
  } catch { location.href = "mailto:" + copyBtn.dataset.email; }
});

// ---- Barra de progreso + borde del menú al bajar ----
const progress = $("#progress"), nav = $(".nav");
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  nav.classList.toggle("scrolled", scrollY > 10);
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---- Animación al aparecer ----
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
}), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));

// ---- Resaltar la sección actual en el menú ----
const links = [...$$("#menu a")];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => spy.observe(s));
