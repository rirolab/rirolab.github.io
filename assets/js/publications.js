(() => {
  const root = document.querySelector('.pub-library');
  const tools = root.querySelector('.pub-tools');
  const form = tools.querySelector('form');
  const fields = form.elements;
  const groups = [...root.querySelectorAll('.pub-year')];
  const normalize = value => value.toLowerCase().normalize('NFKD').replace(/[\s\p{P}\p{M}]+/gu, '');
  const records = [...root.querySelectorAll('.pub-record')].map(row => ({
    row,
    year: row.dataset.year || 'Year not specified',
    type: row.dataset.type,
    venue: row.dataset.venue,
    search: normalize([row.querySelector('h3').textContent, row.querySelector('.pub-authors').textContent,
      row.dataset.venue, row.dataset.full].join(' '))
  }));

  const years = new Set(records.map(record => record.year));
  [...years].sort((a, b) => (Number(b) || 0) - (Number(a) || 0))
    .forEach(year => fields.year.add(new Option(year, year)));
  const venues = new Set(records.map(record => record.venue).filter(Boolean));
  [...venues].sort((a,b) => a.localeCompare(b)).forEach(name => fields.venue.add(new Option(name, name)));

  function filter(updateUrl) {
    const terms = fields.q.value.trim().split(/\s+/).map(normalize);
    let count = 0;
    for (const record of records) {
      const match = ['year', 'type', 'venue'].every(key => !fields[key].value || record[key] === fields[key].value)
        && terms.every(term => record.search.includes(term));
      record.row.hidden = !match;
      if (match) count++;
    }
    for (const group of groups) {
      const n = group.querySelectorAll('.pub-record:not([hidden])').length;
      group.hidden = !n;
      group.querySelector('h2 span').textContent = n;
    }
    tools.querySelector('[role="status"]').textContent = count
      ? count + (count === 1 ? ' publication' : ' publications') : 'No matching publications';
    if (updateUrl) {
      const url = new URL(location.href);
      for (const [key, value] of new FormData(form)) {
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      url.hash = '';
      history.replaceState(null, '', url);
    }
  }

  function restore() {
    const query = new URLSearchParams(location.search);
    for (const field of fields) {
      field.value = query.get(field.name) || '';
      if (field.selectedIndex === -1) field.selectedIndex = 0;
    }
    filter(false);
  }
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', () => filter(true));
  tools.querySelector('button').addEventListener('click', () => {
    form.reset();
    filter(true);
    fields.q.focus();
  });
  window.addEventListener('popstate', restore);
  tools.hidden = false;
  restore();

  for (const button of root.querySelectorAll('.pub-links button')) {
    const source = button.nextElementSibling;
    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(source.textContent);
        button.textContent = 'Copied';
        setTimeout(() => { button.textContent = 'BibTeX'; }, 1800);
      } catch {
        source.hidden = false;
        const range = document.createRange();
        range.selectNodeContents(source);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    });
  }

  const viewer = root.querySelector('dialog');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const previews = [...root.querySelectorAll('.pub-visual video')];
  const visible = new Set();
  const paused = new Set();
  const autoplay = () => !motion.matches && !navigator.connection?.saveData;
  function sync(video) {
    if (!visible.has(video) || viewer.open || document.hidden) video.pause();
    else if (!paused.has(video) && autoplay()) video.play().catch(() => {});
  }
  const refresh = () => previews.forEach(sync);
  const observer = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= .2) visible.add(entry.target);
      else visible.delete(entry.target);
      sync(entry.target);
    }
  }, { threshold: .2 });
  for (const video of previews) {
    const button = video.closest('.pub-visual').querySelector('button');
    button.hidden = false;
    function showState() {
      button.textContent = video.paused ? '▶' : 'Ⅱ';
      button.setAttribute('aria-label', video.paused ? 'Play preview' : 'Pause preview');
    }
    video.addEventListener('play', showState);
    video.addEventListener('pause', showState);
    button.addEventListener('click', () => {
      if (video.paused) {
        paused.delete(video);
        video.play().catch(() => {});
      } else {
        paused.add(video);
        video.pause();
      }
    });
    if (observer) observer.observe(video);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) viewer.querySelector('video')?.pause();
    refresh();
  });
  motion.addEventListener('change', () => {
    if (motion.matches) previews.forEach(video => video.pause());
    else refresh();
  });

  if (!viewer.showModal) return;
  const stage = viewer.querySelector('div');
  for (const link of root.querySelectorAll('.pub-visual a')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      const media = link.querySelector('img, video').cloneNode();
      media.removeAttribute('width');
      media.removeAttribute('height');
      media.removeAttribute('loading');
      if (media.tagName === 'IMG') media.src = link.href;
      stage.replaceChildren(media);
      viewer.querySelector('p').textContent = link.closest('article').querySelector('h3').textContent;
      viewer.showModal();
      refresh();
      if (media.tagName === 'VIDEO') {
        media.controls = true;
        media.muted = true;
        if (autoplay()) media.play().catch(() => {});
      }
    });
  }
  viewer.querySelector('button').onclick = () => viewer.close();
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => {
    stage.querySelector('video')?.pause();
    stage.replaceChildren();
    refresh();
  });
})();
