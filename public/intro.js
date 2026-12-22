// Préloader : une seule fois par visite, jamais si l'animation est réduite ou si le lien mène droit à un plat.
// Chargé avant l'affichage pour éviter un flash. Sans JavaScript, le site s'affiche directement.
(function () {
  var h = document.documentElement;
  try {
    if (sessionStorage.getItem('ososo-intro') || location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    sessionStorage.setItem('ososo-intro', '1');
  } catch (e) { return; }
  h.classList.add('intro');
  var lance = false;
  function lever() { h.classList.add('leve'); dispatchEvent(new Event('intro-fin')); setTimeout(function () { h.classList.remove('intro', 'joue', 'leve'); }, 700); }
  function jouer() { if (lance) return; lance = true; h.classList.add('joue'); setTimeout(lever, 1550); }
  addEventListener('DOMContentLoaded', function () {
    var img = document.querySelector('.intro-logo img');
    if (img && img.decode) img.decode().then(jouer, jouer);
    setTimeout(jouer, 1500); // connexion lente : on n'attend pas plus
  });
})();
