const SUPPORTED = ['en', 'zh_CN'];

function loadMessages(lang) {
  return fetch(chrome.runtime.getURL(`_locales/${lang}/messages.json`)).then(r => r.json());
}

function updateTexts(messages) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const msg = messages[key] && messages[key].message;
    if (!msg) return;
    if (el.tagName === 'TITLE') {
      document.title = msg;
    } else {
      el.textContent = msg;
    }
  });
}

function setLang(lang) {
  chrome.storage.local.set({ lang }, () => {
    loadMessages(lang).then(messages => {
      updateTexts(messages);
      const next = lang === 'en' ? 'zh_CN' : 'en';
      const toggle = document.getElementById('toggle-lang');
      if (toggle) {
        toggle.onclick = () => setLang(next);
      }
    });
  });
}

function initLang() {
  chrome.storage.local.get('lang', data => {
    let lang = data.lang || chrome.i18n.getUILanguage();
    if (!SUPPORTED.includes(lang)) lang = 'en';
    loadMessages(lang).then(messages => {
      updateTexts(messages);
      const next = lang === 'en' ? 'zh_CN' : 'en';
      const toggle = document.getElementById('toggle-lang');
      if (toggle) {
        toggle.onclick = () => setLang(next);
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', initLang);
