// storage.js – utilitários de localStorage


const KEY = "meu-projeto-spa:contato";


export function saveFormState(data) {
try {
localStorage.setItem(KEY, JSON.stringify(data));
} catch (_) { /* quota exceeded ou navegação privada */ }
}


export function loadFormState() {
try {
const raw = localStorage.getItem(KEY);
return raw ? JSON.parse(raw) : null;
} catch (_) { return null; }
}


export function clearFormState() {
try { localStorage.removeItem(KEY); } catch (_) {}
}