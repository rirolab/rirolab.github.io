(() => {
  const archive = document.querySelector('.news-page');
  const input = archive.querySelector('input');
  const normalize = text => text.toLowerCase().replace(/\s+/g, ' ').trim();
  const years = [...archive.querySelectorAll('.lab-news')].map(section => ({
    section,
    jump: archive.querySelector('a[href="#' + section.id + '"]'),
    count: section.querySelector('h2 span'),
    rows: [...section.querySelectorAll('li')].map(row => {
      const extra = row.querySelector('details');
      const text = [...row.querySelectorAll('time, .news-undated, p, .news-coverage a')]
        .map(element => element.textContent).join(' ');
      return { row, text: normalize(text), extra, outlets: normalize(extra?.querySelector('div').textContent || '') };
    })
  }));
  function filter() {
    const query = normalize(input.value);
    let total = 0;
    for (const { section, jump, count, rows } of years) {
      let matches = 0;
      for (const { row, text, extra, outlets } of rows) {
        if (extra) {
          if (query && !extra.hasAttribute('data-expanded')) extra.dataset.expanded = extra.open;
          if (query) extra.open = outlets.includes(query);
          else if (extra.hasAttribute('data-expanded')) {
            extra.open = extra.dataset.expanded === 'true';
            delete extra.dataset.expanded;
          }
        }
        row.hidden = !text.includes(query);
        if (!row.hidden) matches++;
      }
      section.hidden = jump.hidden = matches === 0;
      count.textContent = matches;
      total += matches;
    }
    archive.querySelector('.news-status').textContent = !query ? '' :
      total ? total + (total === 1 ? ' result' : ' results') : 'No matching news';
  }
  input.hidden = false;
  input.addEventListener('input', filter);
  filter();
})();
