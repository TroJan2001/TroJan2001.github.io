// GitHub Pages treats /trojanatlas and /TrojanAtlas as two addresses. Send every other spelling to the real one.
(() => {
  const m = location.pathname.match(/^\/trojanatlas(\/.*)?$/i);
  if (!m || location.pathname.startsWith('/TrojanAtlas')) return;
  // Every page address on TrojanAtlas is lowercase after the name.
  location.replace('/TrojanAtlas' + (m[1] || '/').toLowerCase() + location.search + location.hash);
})();
