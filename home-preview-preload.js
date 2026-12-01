(() => {
  const preview = document.querySelector('#home-preview-preload');
  if (!preview || (location.hash && location.hash !== '#top')) return;
  if (new URLSearchParams(location.search).has('entry')) return;
  if (!matchMedia(preview.dataset.media).matches) return;

  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.fetchPriority = 'high';
  link.href = preview.content;
  document.head.append(link);
})();
