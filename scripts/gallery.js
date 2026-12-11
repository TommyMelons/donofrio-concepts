(() => {
  const links = [...document.querySelectorAll('[data-gallery] a')];
  if (!links.length || !window.HTMLDialogElement) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.innerHTML = '<button class="lb-close" type="button" aria-label="Close">Close</button><button class="lb-prev" type="button" aria-label="Previous photo">&larr;</button><img alt=""><button class="lb-next" type="button" aria-label="Next photo">&rarr;</button><p class="lb-count"></p>';
  document.body.append(dialog);
  const img = dialog.querySelector('img');
  const count = dialog.querySelector('.lb-count');
  let i = 0;
  const show = (n) => {
    i = (n + links.length) % links.length;
    img.src = links[i].href;
    img.alt = links[i].querySelector('img').alt;
    count.textContent = `${i + 1} / ${links.length}`;
  };
  links.forEach((a, n) => a.addEventListener('click', (e) => { e.preventDefault(); show(n); dialog.showModal(); }));
  dialog.querySelector('.lb-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.lb-prev').addEventListener('click', () => show(i - 1));
  dialog.querySelector('.lb-next').addEventListener('click', () => show(i + 1));
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
})();
