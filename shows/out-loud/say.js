(() => {
  const root = document.documentElement;
  root.classList.add('js');

  // Number the words so a change of voice runs through them in reading order.
  document.querySelectorAll('.story .v').forEach((el, i) => el.style.setProperty('--i', i));

  // Wobbly words: screen readers get the whole word, the eye gets the letters.
  document.querySelectorAll('.story .wob').forEach(el => {
    const word = el.textContent;
    const whole = Object.assign(document.createElement('span'), { className: 'sr', textContent: word });
    const eye = document.createElement('span');
    eye.setAttribute('aria-hidden', 'true');
    [...word].forEach((ch, n) => {
      const c = document.createElement('span');
      c.className = 'c';
      c.textContent = ch;
      c.style.setProperty('--n', n);
      eye.append(c);
    });
    el.replaceChildren(whole, eye);
  });

  // No single word may be wider than its page, however loud it gets.
  const words = document.querySelectorAll('.story .v, h1.big .v');
  const fit = () => {
    words.forEach(el => {
      el.style.setProperty('--fit', 1);
      const box = el.closest('p, h1').clientWidth;
      let scale = 1;
      for (let pass = 0; pass < 3 && el.offsetWidth > box; pass++) {
        scale *= box / el.offsetWidth * 0.98;
        el.style.setProperty('--fit', scale.toFixed(3));
      }
    });
  };

  const voice = document.querySelector('.voice');
  if (voice) {
    const story = document.querySelector('.story');
    const status = voice.querySelector('[role=status]');
    voice.hidden = false;
    voice.addEventListener('click', e => {
      const button = e.target.closest('button');
      if (!button) return;
      const on = button.getAttribute('aria-pressed') !== 'true';
      voice.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(on && b === button)));
      const name = on ? button.dataset.voice : '';
      // Measure the new voice without transitions, then let the words move to it.
      const before = story.dataset.voice || '';
      story.classList.add('still');
      story.dataset.voice = name;
      fit();
      story.dataset.voice = before;
      void story.offsetWidth;
      story.classList.remove('still');
      void story.offsetWidth;
      story.dataset.voice = name;
      status.textContent = !on ? 'The story is set as written.' : name === 'quiet' ? 'The story is set quietly.' : 'The story is set loudly.';
    });
  }

  document.fonts.ready.then(fit);
  let width = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; fit(); } });

  document.querySelectorAll('form').forEach(form => {
    const said = form.querySelector('.said');
    form.addEventListener('submit', e => {
      e.preventDefault();
      said.textContent = form.classList.contains('gift')
        ? `Thank you. You chose $${new FormData(form).get('amt')}. No payment was taken, because Out Loud is made up.`
        : 'Thank you. Nothing has been sent or saved, because Out Loud is made up.';
    });
    form.addEventListener('input', () => { said.textContent = ''; });
  });
})();
