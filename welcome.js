(() => {
  'use strict';
  const languages = ['en', 'es', 'pt'];
  const preferenceKey = 'jg3d-language';
  const confirmedKey = 'jg3d-language-confirmed-v1';
  const labels = {
    en: 'Continue without changing language',
    es: 'Continuar sin cambiar el idioma',
    pt: 'Continuar sem alterar o idioma'
  };
  const read = (storage, key) => { try { return window[storage].getItem(key); } catch { return null; } };
  const save = (storage, key, value) => { try { window[storage].setItem(key, value); } catch { /* Language controls work when storage is unavailable. */ } };
  const currentLanguage = () => document.documentElement.lang.toLowerCase().split('-')[0];
  function remember(language) {
    if (languages.includes(language)) save('localStorage', preferenceKey, language);
    save('localStorage', confirmedKey, '1');
    save('sessionStorage', confirmedKey, '1');
  }
  function removePreviewQuery() {
    const url = new URL(window.location.href);
    if (!url.searchParams.has('welcome')) return;
    url.searchParams.delete('welcome');
    window.history.replaceState(null, '', url.href);
  }
  function init() {
    const root = document.documentElement;
    const base = new URL('./', window.location.href);
    const t = { close: labels[currentLanguage()] || labels.en };
    // Keep the existing language controls and catalog listeners as the source of truth.
    document.querySelectorAll('.language-selector [data-language]').forEach(control => {
      control.addEventListener('click', () => remember(control.dataset.language));
    });
    if (typeof HTMLDialogElement === 'undefined') return;
    const force = new URLSearchParams(window.location.search).get('welcome') === '1';
    if (!force && (read('localStorage', confirmedKey) === '1' || read('sessionStorage', confirmedKey) === '1')) return;

    const dialog = document.createElement('dialog');
    dialog.className = 'welcome-dialog';
    dialog.setAttribute('aria-labelledby', 'welcome-title');
    dialog.setAttribute('aria-describedby', 'welcome-instruction');
    dialog.innerHTML = `
      <div class="welcome-card">
        <button type="button" class="welcome-close" aria-label="${t.close}"><span aria-hidden="true">×</span></button>
        <img class="welcome-logo" src="${new URL('assets/jg3d-logo.png', base).href}" alt="JG3D Works" width="130">
        <p class="welcome-eyebrow"><span aria-hidden="true"></span> AUTOMOTIVE 3D DESIGN</p>
        <h2 id="welcome-title">Welcome.</h2>
        <p class="welcome-greeting"><span lang="es">Bienvenido.</span> <span aria-hidden="true">/</span> <span lang="pt-BR">Bem-vindo.</span></p>
        <p id="welcome-instruction"><span lang="es">Elegí tu idioma</span><span lang="pt-BR">Escolha seu idioma</span><span lang="en">Choose your language</span></p>
        <nav class="welcome-languages" aria-label="Idioma / Language">
          <button type="button" data-welcome-language="es" lang="es"><span class="welcome-code" aria-hidden="true">ES</span><span>Español</span><svg class="welcome-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" stroke-width="1.5"/></svg></button>
          <button type="button" data-welcome-language="pt" lang="pt-BR"><span class="welcome-code" aria-hidden="true">PT</span><span>Português</span><svg class="welcome-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" stroke-width="1.5"/></svg></button>
          <button type="button" data-welcome-language="en" lang="en"><span class="welcome-code" aria-hidden="true">EN</span><span>English</span><svg class="welcome-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" stroke-width="1.5"/></svg></button>
        </nav>
        <p class="welcome-note">
          <span lang="es">Recordamos tu idioma. Podés cambiarlo desde el menú.</span>
          <span lang="pt-BR">Seu idioma fica salvo. Você pode alterá-lo pelo menu.</span>
          <span lang="en">We’ll remember your language. Change it in the menu.</span>
        </p>
      </div>`;

    const previousFocus = document.activeElement;
    function dismiss() {
      remember(currentLanguage());
      removePreviewQuery();
      dialog.close();
    }
    dialog.querySelector('.welcome-close').addEventListener('click', dismiss);
    dialog.addEventListener('cancel', () => {
      remember(currentLanguage());
      removePreviewQuery();
    });
    dialog.addEventListener('close', () => {
      root.classList.remove('welcome-is-open');
      dialog.remove();
      if (previousFocus instanceof HTMLElement && previousFocus !== document.body) previousFocus.focus();
    });
    dialog.querySelectorAll('[data-welcome-language]').forEach(button => {
      button.addEventListener('click', () => {
        const language = button.dataset.welcomeLanguage;
        const control = document.querySelector('.nav-actions [data-language="' + language + '"]');
        if (!control) return;
        control.click();
        dismiss();
        control.focus({ preventScroll: true });
      });
    });
    document.body.appendChild(dialog);
    root.classList.add('welcome-is-open');
    dialog.showModal();
    const preferred = languages.includes(currentLanguage()) ? currentLanguage() : 'en';
    dialog.querySelector('[data-welcome-language="' + preferred + '"]').focus();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
