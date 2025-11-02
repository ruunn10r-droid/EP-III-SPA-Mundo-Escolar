// form.js – validação de consistência e UX do formulário
e.preventDefault();
const f = form; // atalho


// limpa estados prévios
[f.nome, f.email, f.telefone, f.assunto, f.mensagem].forEach(el => el && clearError(el));


let ok = true;


if (!f.nome.value.trim() || f.nome.value.trim().length < 3) {
setError(f.nome, "Informe seu nome com pelo menos 3 letras.");
ok = false;
}


if (!emailValid(f.email.value.trim())) {
setError(f.email, "E-mail inválido (ex: nome@dominio.com). ");
ok = false;
}


if (f.telefone.value && phoneSanitize(f.telefone.value).length < 10) {
setError(f.telefone, "Telefone incompleto. Informe DDD + número.");
ok = false;
}


if (!f.assunto.value) {
setError(f.assunto, "Selecione um assunto.");
ok = false;
}


if (!f.mensagem.value.trim() || f.mensagem.value.trim().length < 10) {
setError(f.mensagem, "Mensagem muito curta. Diga um pouco mais.");
ok = false;
}


const inconsistencia =
f.nome.value && f.mensagem.value &&
f.mensagem.value.toLowerCase().includes("orçamento") && f.assunto.value !== "Orçamento";


if (inconsistencia) {
setError(f.assunto, "Assunto não condiz com a mensagem (parece orçamento).");
ok = false;
}


const feedback = document.getElementById("feedback");


if (!ok) {
feedback.innerHTML = `<p class="error">Revise os campos destacados. Há inconsistências.</p>`;
// foca no primeiro erro
const firstError = form.querySelector('.input--error');
if (firstError) firstError.focus();
return;
}


// simulando envio
setTimeout(() => {
feedback.innerHTML = `<p class="success">Formulário enviado com sucesso. Obrigado!</p>`;
form.reset();
clearFormState();
}, 400);
;


// botão limpar
const limpar = document.getElementById("limpar");
if (limpar) {
limpar.addEventListener("click", () => {
form.reset();
clearFormState();
document.getElementById("feedback").innerHTML = "";
});
}

import { saveFormState, loadFormState, clearFormState } from "./storage.js";

function setError(input, msg) {
  input.classList.add("input--error");
  const help = document.getElementById("help-" + input.id);
  if (help) help.textContent = msg;
}

function clearError(input) {
  input.classList.remove("input--error");
  const help = document.getElementById("help-" + input.id);
  if (help) {
    // guarda o texto original uma única vez para poder restaurar
    if (!help.dataset.default) help.dataset.default = help.textContent;
    help.textContent = help.dataset.default;
  }
}

function emailValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function phoneSanitize(v) {
  return (v || "").replace(/\D/g, "");
}

export function enhanceContatoForm() {
  const form = document.getElementById("contato-form");
  if (!form) return;

  const saved = loadFormState();
  if (saved) {
    ["nome","email","telefone","assunto","mensagem"].forEach(k => {
      if (saved[k] && form[k]) form[k].value = saved[k];
    });
  }

  form.addEventListener("input", () => {
    const data = Object.fromEntries(new FormData(form).entries());
    data.telefone = phoneSanitize(data.telefone);
    saveFormState(data);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form;

    [f.nome, f.email, f.telefone, f.assunto, f.mensagem].forEach(el => el && clearError(el));

    let ok = true;

    if (!f.nome.value.trim() || f.nome.value.trim().length < 3) {
      setError(f.nome, "Informe seu nome com pelo menos 3 letras.");
      ok = false;
    }

    if (!emailValid(f.email.value.trim())) {
      setError(f.email, "E-mail inválido (ex: nome@dominio.com).");
      ok = false;
    }

    if (f.telefone.value && phoneSanitize(f.telefone.value).length < 10) {
      setError(f.telefone, "Telefone incompleto. Informe DDD + número.");
      ok = false;
    }

    if (!f.assunto.value) {
      setError(f.assunto, "Selecione um assunto.");
      ok = false;
    }

    if (!f.mensagem.value.trim() || f.mensagem.value.trim().length < 10) {
      setError(f.mensagem, "Mensagem muito curta. Diga um pouco mais.");
      ok = false;
    }

    const inconsistente =
      f.nome.value && f.mensagem.value &&
      f.mensagem.value.toLowerCase().includes("orçamento") &&
      f.assunto.value !== "Orçamento";

    if (inconsistente) {
      setError(f.assunto, "Assunto não condiz com a mensagem (parece orçamento).");
      ok = false;
    }

    const feedback = document.getElementById("feedback");

    if (!ok) {
      feedback.innerHTML = `<p class="error">Revise os campos destacados. Há inconsistências.</p>`;
      const firstError = form.querySelector(".input--error");
      if (firstError) firstError.focus();
      return;
    }

    setTimeout(() => {
      feedback.innerHTML = `<p class="success">Formulário enviado com sucesso. Obrigado!</p>`;
      form.reset();
      clearFormState();
    }, 400);
  });

  const limpar = document.getElementById("limpar");
  if (limpar) {
    limpar.addEventListener("click", () => {
      form.reset();
      clearFormState();
      const fb = document.getElementById("feedback");
      if (fb) fb.innerHTML = "";
    });
  }
}
