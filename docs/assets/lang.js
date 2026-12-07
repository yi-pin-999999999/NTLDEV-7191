// Language toggle: Chinese (default) / English. The choice is kept in
// localStorage across pages and can be forced with ?lang=en or ?lang=zh.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('lang-toggle');

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'en' ? 'en' : 'zh-Hant');
    document.title = document.body.getAttribute('data-title-' + lang);
    btn.textContent = lang === 'en' ? '中文' : 'EN';
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  var fromUrl = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  apply(fromUrl === 'en' || fromUrl === 'zh' ? fromUrl : (saved === 'en' ? 'en' : 'zh'));

  btn.addEventListener('click', function () {
    apply(root.getAttribute('data-lang') === 'en' ? 'zh' : 'en');
  });
})();
