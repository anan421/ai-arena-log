(function () {
  const group = document.querySelector('.arena-share');
  if (!group || !navigator.clipboard || !window.isSecureContext) return;
  const button = group.querySelector('.arena-copy');
  const status = group.querySelector('.arena-share-status');
  const en = group.dataset.lang === 'en';
  button.hidden = false;
  button.addEventListener('click', async function () {
    const url = new URL(group.dataset.url);
    url.searchParams.set('utm_source', 'copy_link');
    url.searchParams.set('utm_medium', 'social');
    url.searchParams.set('utm_campaign', 'arena_share');
    try {
      await navigator.clipboard.writeText(url.href);
      status.textContent = en ? 'Link copied' : '链接已复制';
    } catch (_) {
      status.textContent = en ? 'Could not copy. Use the address bar.' : '复制失败，请使用地址栏。';
    }
  });
})();
