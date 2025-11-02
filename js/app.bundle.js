// ===== templates =====
function HomeView() {
  return `
    <section class="section">
      <h2>Bem-vindo ao <span class="brand-text">Mundo Escolar</span></h2>
      <div class="grid grid--3">
        <article class="card"><h3>Material didático</h3><p>PDFs, listas e simulados.</p></article>
        <article class="card"><h3>Projetos</h3><p>Trabalhos, feiras e oficinas.</p></article>
        <article class="card"><h3>Transparência</h3><p>Prestação de contas e governança.</p></article>
      </div>
    </section>
  `;
}
function ProjetosView() {
  return `
    <section class="section">
      <h2>Projetos em destaque</h2>
      <div class="grid grid--3">
        <article class="card"><h3>Robótica</h3><p>Protótipos com Arduino.</p></article>
        <article class="card"><h3>Ciências</h3><p>Experimentos acessíveis.</p></article>
        <article class="card"><h3>Artes</h3><p>Exposições e oficinas.</p></article>
      </div>
    </section>
  `;
}
function ContatoView() {
  return `
    <section class="section">
      <h2>Fale conosco</h2>
      <form id="contato-form" novalidate class="card" autocomplete="on">
        <div class="grid">
          <label>Nome completo*
            <input class="input" type="text" name="nome" id="nome" required minlength="3" placeholder="Seu nome" />
            <small class="help" id="help-nome">Mínimo 3 caracteres.</small>
          </label>
          <label>E-mail*
            <input class="input" type="email" name="email" id="email" required placeholder="voce@email.com" />
            <small class="help" id="help-email">Use um e-mail válido.</small>
          </label>
          <label>Telefone
            <input class="input" type="tel" name="telefone" id="telefone" placeholder="(11) 90000-0000" />
            <small class="help" id="help-telefone">Apenas números e DDD.</small>
          </label>
          <label>Assunto*
            <select class="input" name="assunto" id="assunto" required>
              <option value="">Selecione...</option>
              <option>Orçamento</option>
              <option>Parceria</option>
              <option>Suporte</option>
            </select>
            <small class="help" id="help-assunto">Selecione um assunto.</small>
          </label>
          <label>Mensagem*
            <textarea class="input" name="mensagem" id="mensagem" rows="5" required minlength="10" placeholder="Descreva sua necessidade"></textarea>
            <small class="help" id="help-mensagem">Mínimo 10 caracteres.</small>
          </label>
        </div>
        <div class="grid" style="margin-top: var(--s-2)">
          <button type="submit" class="btn">Enviar</button>
          <button type="button" id="limpar" class="btn btn--ghost">Limpar</button>
        </div>
        <div id="feedback" aria-live="polite" style="margin-top:var(--s-2)"></div>
      </form>
    </section>
  `;
}

// ===== storage (localStorage helpers) =====
const STORAGE_KEY = "meu-projeto-spa:contato";
function saveFormState(data){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }catch(_){ } }
function loadFormState(){ try{ const raw=localStorage.getItem(STORAGE_KEY); return raw?JSON.parse(raw):null; }catch(_){ return null; } }
function clearFormState(){ try{ localStorage.removeItem(STORAGE_KEY); }catch(_){ } }

// ===== form (validação) =====
function setError(input, msg){
  input.classList.add("input--error");
  const help = document.getElementById("help-" + input.id);
  if (help) help.textContent = msg;
}
function clearError(input){
  input.classList.remove("input--error");
  const help = document.getElementById("help-" + input.id);
  if (help){
    if (!help.dataset.default) help.dataset.default = help.textContent;
    help.textContent = help.dataset.default;
  }
}
function emailValid(email){ return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email); }
function phoneSanitize(v){ return (v||"").replace(/\D/g,""); }
function enhanceContatoForm(){
  const form = document.getElementById("contato-form");
  if (!form) return;

  const saved = loadFormState();
  if (saved){ ["nome","email","telefone","assunto","mensagem"].forEach(k => { if (saved[k] && form[k]) form[k].value = saved[k]; }); }

  form.addEventListener("input", () => {
    const data = Object.fromEntries(new FormData(form).entries());
    data.telefone = phoneSanitize(data.telefone);
    saveFormState(data);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form;
    [f.nome,f.email,f.telefone,f.assunto,f.mensagem].forEach(el => el && clearError(el));
    let ok = true;

    if (!f.nome.value.trim() || f.nome.value.trim().length < 3){ setError(f.nome,"Informe seu nome com pelo menos 3 letras."); ok=false; }
    if (!emailValid(f.email.value.trim())){ setError(f.email,"E-mail inválido (ex: nome@dominio.com)."); ok=false; }
    if (f.telefone.value && phoneSanitize(f.telefone.value).length < 10){ setError(f.telefone,"Telefone incompleto. Informe DDD + número."); ok=false; }
    if (!f.assunto.value){ setError(f.assunto,"Selecione um assunto."); ok=false; }
    if (!f.mensagem.value.trim() || f.mensagem.value.trim().length < 10){ setError(f.mensagem,"Mensagem muito curta. Diga um pouco mais."); ok=false; }

    const inconsistente = f.mensagem.value.toLowerCase().includes("orçamento") && f.assunto.value !== "Orçamento";
    if (inconsistente){ setError(f.assunto,"Assunto não condiz com a mensagem (parece orçamento)."); ok=false; }

    const feedback = document.getElementById("feedback");
    if (!ok){
      feedback.innerHTML = `<p class="error">Revise os campos destacados. Há inconsistências.</p>`;
      const first = form.querySelector(".input--error"); if (first) first.focus();
      return;
    }
    setTimeout(() => { feedback.innerHTML = `<p class="success">Formulário enviado com sucesso. Obrigado!</p>`; form.reset(); clearFormState(); }, 400);
  });

  const limpar = document.getElementById("limpar");
  if (limpar){ limpar.addEventListener("click", () => { form.reset(); clearFormState(); const fb = document.getElementById("feedback"); if (fb) fb.innerHTML = ""; }); }
}

// ===== router (hash-based) =====
const routes = {
  "#/": HomeView,
  "#/projetos": ProjetosView,
  "#/contato": ContatoView
};
function mount(html){
  const app = document.getElementById("app");
  if (!app) return;
  app.innerHTML = html;
  app.classList.add("view-enter");
  requestAnimationFrame(() => {
    app.classList.add("view-enter-active");
    setTimeout(() => app.classList.remove("view-enter","view-enter-active"), 240);
  });
  if (location.hash === "#/contato") enhanceContatoForm();
  app.focus();
}
function resolveRoute(){
  if (!location.hash){
    location.replace(location.pathname + location.search + "#/");
    return;
  }
  const view = routes[location.hash];
  mount(typeof view === "function" ? view() : `<section class="section"><div class="error">Rota inválida: ${location.hash}</div></section>`);
}
function startRouter(){
  addEventListener("hashchange", resolveRoute);
  resolveRoute();
}

// ===== app (bootstrap) =====
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const backToTop = document.getElementById("back-to-top");
  if (backToTop){
    const update = () => { backToTop.hidden = window.scrollY < 160; };
    update();
    window.addEventListener("scroll", update);
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const THEME_KEY = "meu-projeto-spa:theme";
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  document.body.setAttribute("data-theme", savedTheme);

  const toggle = document.getElementById("toggle-theme");
  if (toggle){
    toggle.setAttribute("aria-pressed", String(savedTheme === "light"));
    toggle.addEventListener("click", () => {
      const next = document.body.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.body.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
      toggle.setAttribute("aria-pressed", String(next === "light"));
    });
  }

  startRouter();
});
