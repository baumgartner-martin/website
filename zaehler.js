// Zählt einen Seitenaufruf mit dem eigenen Zähler. Übertragen werden nur der Seitenname und die Website, von der man kommt.
// Eigenes Gerät nicht mitzählen: einmal https://martin-baumgartner.com/#nicht-zaehlen öffnen (rückgängig: #wieder-zaehlen).
(function () {
  if (!/^(www\.)?martin-baumgartner\.com$/.test(location.hostname)) return;
  try {
    if (location.hash === '#nicht-zaehlen') { localStorage.setItem('nichtZaehlen', '1'); alert('Dieses Gerät wird nicht mehr mitgezählt.'); }
    if (location.hash === '#wieder-zaehlen') { localStorage.removeItem('nichtZaehlen'); alert('Dieses Gerät wird wieder mitgezählt.'); }
    if (localStorage.getItem('nichtZaehlen')) return;
  } catch (e) {}
  var seite = location.pathname.replace(/^\//, '').replace(/\.html$/, '') || 'index', her = '';
  try { her = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
  fetch('https://super-sunset.com/zaehler/z.php', { method: 'POST', mode: 'no-cors', credentials: 'omit', referrerPolicy: 'origin', keepalive: true, body: seite + '|' + her }).catch(function () {});
})();
