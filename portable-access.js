(() => {
  'use strict';

  const KEY = 'nexo-music-name';
  document.body.classList.add('auth-ready');
  document.body.classList.remove('auth-required');

  const saved = (() => {
    try { return localStorage.getItem(KEY) || ''; } catch (_) { return ''; }
  })();

  const overlay = document.createElement('div');
  overlay.className = 'portable-gate';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.innerHTML = `
    <form class="portable-box">
      <div class="portable-mark">NEXO <span>MUSIC</span></div>
      <h1>Seu acervo, seu estúdio.</h1>
      <p>Digite seu nome para começar. Esta cópia é uma versão portátil do NEXO MUSIC e não usa login ou e-mail.</p>
      <label for="portableName">Como podemos chamar você?</label>
      <input id="portableName" name="name" type="text" autocomplete="name" maxlength="80" placeholder="Seu nome" required>
      <button type="submit">Abrir NEXO MUSIC</button>
      <button type="button" id="portableContinue" class="portable-guest">Continuar sem login</button>
      <small>O nome fica salvo apenas neste dispositivo.</small>
    </form>`;
  document.body.appendChild(overlay);

  const form = overlay.querySelector('form');
  const input = overlay.querySelector('#portableName');
  const guestButton = overlay.querySelector('#portableContinue');
  const welcome = document.querySelector('#welcomeUser');

  guestButton.addEventListener('click', () => {
    if (welcome) welcome.textContent = 'Modo visitante';
    overlay.remove();
  });

  function applyName(name) {
    const clean = String(name || '').trim().replace(/\s+/g, ' ').slice(0, 80);
    if (clean.length < 2) {
      input.setCustomValidity('Digite pelo menos 2 caracteres.');
      input.reportValidity();
      return false;
    }
    input.setCustomValidity('');
    try { localStorage.setItem(KEY, clean); } catch (_) {}
    if (welcome) welcome.textContent = `Olá, ${clean.split(/\s+/)[0]}`;
    overlay.remove();
    return true;
  }

  if (saved) {
    input.value = saved;
    applyName(saved);
  } else {
    requestAnimationFrame(() => input.focus());
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    applyName(input.value);
  });
})();
