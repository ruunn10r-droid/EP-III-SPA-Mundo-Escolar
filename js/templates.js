// templates.js – views da SPA
export function HomeView() {
  return `
    <section class="section">
      <h2>Bem-vindo ao <span class="brand-text">Mundo Escolar</span></h2>
      <p class="help">SPA mínima em JavaScript puro, sem recarregar a página. Navegue pelos links acima.</p>
      <div class="grid grid--3">
        <article class="card"><h3>Material didático</h3><p>PDFs, listas e simulados.</p></article>
        <article class="card"><h3>Projetos</h3><p>Trabalhos, feiras e oficinas.</p></article>
        <article class="card"><h3>Transparência</h3><p>Prestação de contas e governança.</p></article>
      </div>
    </section>
  `;
}

export function ProjetosView() {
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

export function ContatoView() {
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
