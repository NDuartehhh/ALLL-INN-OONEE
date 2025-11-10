// Simulação simples de comportamento (sem backend)

const input = document.getElementById('prompt');
const btn   = document.getElementById('btnGerar');
const remainingEl = document.getElementById('remaining');
const stemsEl = document.getElementById('stems');

let remaining = 2700;
let stems = 2;

// Atualiza contador de caracteres restantes
input.addEventListener('input', () => {
  const left = 2700 - input.value.length;
  remaining = left < 0 ? 0 : left;
  remainingEl.textContent = remaining;
});

// Simula clique em "Gerar"
btn.addEventListener('click', (e) => {
  e.preventDefault();
  if (!input.value.trim()) {
    btn.classList.add('animate-pulse');
    setTimeout(() => btn.classList.remove('animate-pulse'), 700);
    return;
  }
  btn.disabled = true;
  btn.textContent = 'Gerando...';

  // mock de geração
  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = 'Gerar';
    input.value = '';
    remainingEl.textContent = 2700;
    alert('Prévia de música gerada! (simulação)');
  }, 1200);
});

// (Opcional) clique no chip da esquerda para variar “stems”
document.querySelector('.chip').addEventListener('click', () => {
  stems = stems === 2 ? 4 : stems === 4 ? 8 : 2;
  stemsEl.textContent = stems;
});
