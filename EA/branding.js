// Simulação simples (sem backend)
const input = document.getElementById('prompt');
const btn   = document.getElementById('btnGerar');
const remainingEl = document.getElementById('remaining');
const stemsEl = document.getElementById('stems');

let stems = 2;

input.addEventListener('input', () => {
  const left = 2700 - input.value.length;
  remainingEl.textContent = left < 0 ? 0 : left;
});

btn.addEventListener('click', async (e) => {
  e.preventDefault();
  if (!input.value.trim()) {
    btn.classList.add('animate-pulse');
    setTimeout(() => btn.classList.remove('animate-pulse'), 700);
    return;
  }
  btn.disabled = true;
  btn.textContent = 'Gerando...';

  try {
    const resp = await fetch('branding.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: new URLSearchParams({ prompt: input.value })
    });
    await resp.text();
  } catch(e){}

  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = 'Gerar';
    input.value = '';
    remainingEl.textContent = 2700;
    alert('Brief de branding gerado! (simulação)');
  }, 900);
});

// Alternar valor do primeiro chip
document.querySelector('.chip').addEventListener('click', () => {
  stems = stems === 2 ? 4 : stems === 4 ? 8 : 2;
  stemsEl.textContent = stems;
});
