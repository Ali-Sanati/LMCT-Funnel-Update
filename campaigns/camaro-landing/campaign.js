(() => {
  const root = document.querySelector('.zl');
  const clock = root.querySelector('.clock');
  const units = clock.querySelectorAll('b');
  const closingTime = Date.parse('2027-01-19T20:00:00+11:00');
  const selections = root.querySelectorAll('.pricing-card');

  function updateClock() {
    const seconds = Math.max(0, Math.ceil((closingTime - Date.now()) / 1000));
    if (!seconds) {
      clock.hidden = true;
      root.querySelector('#close-copy').textContent = 'Entries closed';
      root.querySelector('.intro').textContent = 'Entries for this giveaway have closed.';
      selections.forEach(link => {
        link.removeAttribute('href');
        link.setAttribute('aria-disabled', 'true');
        link.textContent = 'Entries closed';
      });
      root.querySelectorAll('a.go').forEach(link => {
        link.href = '#draw';
        link.textContent = 'Draw details';
      });
      root.querySelector('dialog').close();
      return;
    }
    const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
      Math.floor(seconds / 60) % 60, seconds % 60];
    units.forEach((unit, i) => {
      unit.textContent = String(values[i]).padStart(2, '0');
    });
    clock.hidden = false;
    setTimeout(updateClock, 1000);
  }
  updateClock();

  const thumbs = [...root.querySelectorAll('.thumbs button')];
  const photo = root.querySelector('#photo');
  let current = 0;
  function showPhoto(index) {
    current = (index + thumbs.length) % thumbs.length;
    const button = thumbs[current];
    const image = button.querySelector('img');
    photo.src = image.src;
    photo.alt = image.alt;
    root.querySelector('.gallery figcaption').textContent = button.getAttribute('aria-label');
    thumbs.forEach((thumb, i) => thumb.setAttribute('aria-pressed', String(i === current)));
  }
  thumbs.forEach((thumb, index) => thumb.addEventListener('click', () => showPhoto(index)));
  root.querySelector('.prev').addEventListener('click', () => showPhoto(current - 1));
  root.querySelector('.next').addEventListener('click', () => showPhoto(current + 1));
  root.querySelector('.gallery').addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
    if (event.key === 'ArrowRight') showPhoto(current + 1);
  });

  root.querySelector('[href="#eligible"]').addEventListener('click', () => {
    root.querySelector('#eligible').open = true;
  });

  // Local design preview only. ClickFunnels uses the links' native popup actions.
  const preview = root.querySelector('dialog');
  if (preview && location.protocol === 'file:') {
    selections.forEach(link => link.addEventListener('click', event => {
      event.preventDefault();
      if (Date.now() >= closingTime) return;
      const card = link.closest('.tier');
      const title = card.querySelector('h3').textContent;
      const price = card.querySelector('.tier-head strong').textContent;
      const lines = [title + ' · ' + price + ' once', ...Array.from(card.querySelectorAll('.inset p'), p => p.textContent)];
      const summary = preview.querySelector('.summary');
      summary.replaceChildren();
      lines.forEach(line => {
        const row = document.createElement('div');
        row.textContent = line;
        summary.append(row);
      });
      preview.showModal();
    }));
  }
})();
