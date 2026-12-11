(function () {
  'use strict';

  var storageKey = 'portrait-site-language';
  // 日本語・英語に加え、対応するゲームのページだけ韓国語・繁体字中国語がある
  var languages = ['ja', 'en', 'ko', 'zh-Hant'];
  var pageLanguage = languages.indexOf(document.documentElement.lang) >= 0
    ? document.documentElement.lang
    : 'ja';

  function readPreference() {
    try {
      var value = window.localStorage.getItem(storageKey);
      return languages.indexOf(value) >= 0 ? value : null;
    } catch (error) {
      return null;
    }
  }

  function savePreference(language) {
    try {
      window.localStorage.setItem(storageKey, language);
    } catch (error) {
      // Language selection still works through normal links when storage is unavailable.
    }
  }

  document.querySelectorAll('[data-language-choice]').forEach(function (link) {
    link.addEventListener('click', function () {
      savePreference(this.dataset.languageChoice);

      var target = new URL(this.href);
      target.search = window.location.search;
      target.hash = window.location.hash;
      this.href = target.href;
    });
  });

  if (document.body.dataset.languageSource === 'top') {
    savePreference(pageLanguage);
    return;
  }

  if (document.body.dataset.inheritLanguage !== 'true') return;

  var preferredLanguage = readPreference();
  if (!preferredLanguage || preferredLanguage === pageLanguage) return;

  var languageChoice = document.querySelector(
    '[data-language-choice="' + preferredLanguage + '"]'
  );
  if (!languageChoice) return;

  var target = new URL(languageChoice.href);
  target.search = window.location.search;
  target.hash = window.location.hash;
  window.location.replace(target.pathname + target.search + target.hash);
})();
