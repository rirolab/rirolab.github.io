(() => {
  const page = document.querySelector('.awards-page');
  const dialog = page.querySelector('dialog');
  if (!dialog.showModal) return;

  const image = dialog.querySelector('img');
  page.querySelectorAll('.award-photo').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.alt = link.querySelector('img').alt;
      image.src = link.href;
      dialog.showModal();
    });
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
})();
