(function () {
  const search = document.getElementById('arena-search');
  const container = document.getElementById('all-logs');
  const status = document.getElementById('arena-search-status');
  const entries = [...document.querySelectorAll('.post-list > li')].map(el => ({
    el, text: el.textContent.toLowerCase()
  }));
  if (!search || !container || !status || !entries.length) return;
  container.hidden = false;
  const filter = () => {
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let matches = 0;
    entries.forEach(({el, text}) => {
      const match = words.every(word => text.includes(word));
      el.hidden = !match;
      if (match) matches++;
    });
    status.textContent = '显示 ' + matches + ' / ' + entries.length + ' 篇';
  };
  search.addEventListener('input', filter);
  filter();
})();
