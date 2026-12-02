(() => {
  'use strict';

  const WA_NUMBER = '5588999037582';
  const WA_TEXT = 'Olá! Vim pelo site e gostaria de agendar uma avaliação com o Dr. Yuri Carneiro.';
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}`;

  // Botões de agendamento: WhatsApp com mensagem personalizada
  document.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = waUrl;
    a.target = '_blank';
    a.rel = 'noopener';
  });
  document.querySelectorAll('[data-wa-plain]').forEach((a) => {
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // Menu móvel
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('menu');
  const setMenu = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.sr').textContent = open ? 'Fechar menu' : 'Abrir menu';
    nav.classList.toggle('is-open', open);
  };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setMenu(false); btn.focus(); }
  });
  window.matchMedia('(min-width: 1021px)').addEventListener('change', () => setMenu(false));

  // Item de navegação ativo
  const links = [...nav.querySelectorAll('a[href^="#"]:not(.btn)')];
  const map = new Map(links.map((l) => [l.getAttribute('href').slice(1), l]));
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) => l.removeAttribute('aria-current'));
        const link = map.get(en.target.id);
        if (link) link.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
    spy.observe(document.querySelector('.hero'));

    // Entrada suave dos elementos
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = document.querySelectorAll('[data-reveal]');
    if (reduce) {
      items.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      items.forEach((el, i) => {
        el.style.transitionDelay = `${(i % 4) * 70}ms`;
        io.observe(el);
      });
    }
  } else {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
  }

  // Política de privacidade
  const dlg = document.getElementById('privacidade');
  document.querySelectorAll('[data-open-privacy]').forEach((b) =>
    b.addEventListener('click', () => (dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', ''))));
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
})();
