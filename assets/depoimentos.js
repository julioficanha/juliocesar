// Depoimentos hospedados no próprio site: o vídeo só carrega quando a pessoa toca,
// sem link para o YouTube. Uso: <button class="play" data-k="gabriel"> dentro de .dep
(function () {
  const base = (document.currentScript && document.currentScript.src.replace(/depoimentos\.js.*$/, '')) || '../assets/';
  const todos = () => document.querySelectorAll('.dep video');
  document.querySelectorAll('.dep .play[data-k]').forEach((b) => b.addEventListener('click', () => {
    const v = document.createElement('video');
    v.src = base + 'depoimentos/' + b.dataset.k + '.mp4';
    v.poster = base + 'depoimentos/' + b.dataset.k + '.webp';
    v.controls = true; v.playsInline = true; v.preload = 'auto';
    v.setAttribute('playsinline', '');
    v.setAttribute('controlsList', 'nodownload noplaybackrate noremoteplayback');
    v.disablePictureInPicture = true;
    v.setAttribute('aria-label', b.getAttribute('aria-label'));
    v.addEventListener('contextmenu', (e) => e.preventDefault());
    v.addEventListener('play', () => todos().forEach((o) => { if (o !== v) o.pause(); }));
    b.replaceWith(v);
    v.play().catch(() => {});
  }));
})();
