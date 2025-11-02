// app.js – bootstrap da aplicação
import { startRouter } from "./router.js";

// Só roda quando o DOM estiver pronto
document.addEventListener("DOMContentLoaded", () => {
  // ano dinâmico no rodapé
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // botão voltar ao topo
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    const updateBtn = () => { backToTop.hidden = window.scrollY < 160; };
    updateBtn();
    window.addEventListener("scroll", updateBtn);
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // tema claro/escuro persistente
  const THEME_KEY = "meu-projeto-spa:theme";
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  document.body.setAttribute("data-theme", savedTheme);

  const toggle = document.getElementById("toggle-theme");
  if (toggle) {
    toggle.setAttribute("aria-pressed", String(savedTheme === "light"));
    toggle.addEventListener("click", () => {
      const next = document.body.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.body.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
      toggle.setAttribute("aria-pressed", String(next === "light"));
    });
  }

  // inicia SPA
  startRouter();
});
