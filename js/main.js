(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Mobil menyu
  const burger = $('.burger');
  const menu = $('#menu');
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Menyunu bağla' : 'Menyunu aç');
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.top')) setMenu(false); });

  // Menyuda aktiv bölmə
  const links = $$('a', menu);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const link = links.find((a) => a.hash === '#' + en.target.id);
      if (en.isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-45% 0px -54% 0px' });
  $$('main section[id]').forEach((s) => spy.observe(s));

  // Çertyoj xətlərinin çəkilməsi
  $$('.sheet .a').forEach((el, i) => {
    el.setAttribute('pathLength', '1');
    el.style.animationDelay = i * 45 + 'ms';
  });

  // Layihə filtri
  const list = $('.projects');
  const cards = $$('.project');
  const buttons = $$('[data-filter]');
  buttons.forEach((btn) => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn));
    cards.forEach((c) => { c.hidden = f !== 'all' && c.dataset.cat !== f; });
    const shown = cards.filter((c) => !c.hidden).length;
    list.classList.toggle('two', shown === 2);
    $('#count').textContent = shown + ' layihə göstərilir';
  }));

  // Xidmətdən formaya keçid: layihə növü əvvəlcədən seçilir
  $$('[data-service]').forEach((a) => a.addEventListener('click', () => { $('#nov').value = a.dataset.service; }));

  // Forma (demo: məlumat heç yerə göndərilmir)
  const form = $('#form');
  const rules = {
    ad: (v) => (v.trim().length >= 3 ? '' : 'Adınızı və soyadınızı yazın.'),
    tel: (v) => (/^\+?\d{9,15}$/.test(v.replace(/[\s()-]/g, '')) ? '' : 'Nömrəni tam yazın, məsələn: +994 50 000 00 00'),
  };
  const check = (id) => {
    const input = $('#' + id);
    const msg = rules[id](input.value);
    $('#' + id + '-e').textContent = msg;
    input.setAttribute('aria-invalid', Boolean(msg));
    return !msg;
  };
  Object.keys(rules).forEach((id) => $('#' + id).addEventListener('input', (e) => {
    if (e.target.getAttribute('aria-invalid') === 'true') check(id);
  }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = Object.keys(rules).filter((id) => !check(id));
    $('#status').textContent = '';
    if (bad.length) { $('#' + bad[0]).focus(); return; }
    form.reset();
    $('#status').textContent = 'Forma düzgün dolduruldu. Bu, demo sayt olduğu üçün sorğu heç yerə göndərilmədi.';
  });
})();
