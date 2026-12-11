// アプリ詳細ページの動画欄: 押されたときだけ YouTube プレーヤーを読み込む
(function () {
  document.querySelectorAll('[data-app-movie]').forEach(function (box) {
    var trigger = box.querySelector('.app-movie-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', function () {
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(box.dataset.ytId) + '?autoplay=1&rel=0&playsinline=1';
      iframe.title = box.dataset.ytTitle || 'YouTube';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      box.replaceChildren(iframe);
      iframe.focus();
    });
  });
})();
