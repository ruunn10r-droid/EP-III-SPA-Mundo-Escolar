// router.js – roteador SPA baseado em hash
import { HomeView, ProjetosView, ContatoView } from "./templates.js";
import { enhanceContatoForm } from "./form.js";

function mount(html) {
  const app = document.getElementById("app");
  if (!app) return console.error("Elemento #app não encontrado.");
  app.innerHTML = html;

  // transição
  app.classList.add("view-enter");
  requestAnimationFrame(() => {
    app.classList.add("view-enter-active");
    setTimeout(() => app.classList.remove("view-enter", "view-enter-active"), 240);
  });

  if (location.hash === "#/contato") enhanceContatoForm();
  app.focus();
}

const routes = {
  "#/": HomeView,
  "#/projetos": ProjetosView,
  "#/contato": ContatoView,
};

function resolveRoute() {
  // garante hash padrão
  if (!location.hash) {
    location.replace(location.pathname + location.search + "#/");
    return;
  }
  const hash = location.hash;
  const view = routes[hash];
  if (typeof view !== "function") {
    mount(`<section class="section"><div class="error">Rota inválida: ${hash}</div></section>`);
    return;
  }
  mount(view());
}

export function startRouter() {
  window.addEventListener("hashchange", resolveRoute);
  resolveRoute();
}
