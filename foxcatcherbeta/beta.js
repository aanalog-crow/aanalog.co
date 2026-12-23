(() => {
  const dialog = document.querySelector('dialog');
  const photos = dialog.querySelector('.fc-photos');
  const panel = document.querySelector('#fc-globe-slot .fc-map');
  const slot = document.getElementById('fc-globe-slot');
  const back = dialog.querySelector('[data-home]');
  const download = document.querySelector('a.download');
  const filename = download.getAttribute('href').split('/').pop();
  document.getElementById('verify').textContent = 'pkgutil --check-signature ~/Downloads/' + filename;

  // Use the updater's published digest only when it matches this page's installer.
  async function showDigest() {
    const digest = document.getElementById('digest');
    try {
      const { version, sha256 } = await (await fetch('./latest.json', { cache: 'no-cache' })).json();
      if (filename !== 'Foxcatcher-Beta-' + version + '.pkg' || !/^[0-9a-f]{64}$/.test(sha256)) return;
      digest.querySelector('code').textContent = sha256;
      digest.hidden = false;
    } catch {
      digest.hidden = true;
    }
  }
  function show(view) {
    const topic = dialog.querySelector('[data-topic="' + view + '"]');
    dialog.querySelectorAll('[data-topic]').forEach((item) => (item.hidden = item !== topic));
    photos.hidden = topic.tagName !== 'FIGURE';
    photos
      .querySelectorAll('button')
      .forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
    if (view === 'world') topic.querySelector('.fc-stage').append(panel);
    else if (!slot.contains(panel)) slot.append(panel);
    if (view === 'signature') showDigest();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }
  document
    .querySelectorAll('[data-view]')
    .forEach((button) => button.addEventListener('click', () => show(button.dataset.view)));
  back.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (!slot.contains(panel)) slot.append(panel);
  });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const b = dialog.getBoundingClientRect();
    if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom)
      dialog.close();
  });
  function openQuestion() {
    const question = document.getElementById(location.hash.slice(1));
    if (question?.matches('.more details')) question.open = true;
  }
  openQuestion();
  window.addEventListener('hashchange', openQuestion);
})();
