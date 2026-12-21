/**
 * Saborê — Interações da landing page
 * Módulos: navbar, menu mobile, reveal, filtro de cardápio, carrinho, FAQ, formulário.
 */
(() => {
  'use strict';

  // ---------------------------
  // Navbar: estilo ao rolar
  // ---------------------------
  const initNavbar = () => {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const onScroll = () => {
      const scrolled = window.scrollY > 20;
      navbar.classList.toggle('bg-white/90', scrolled);
      navbar.classList.toggle('backdrop-blur', scrolled);
      navbar.classList.toggle('shadow-soft', scrolled);
      navbar.classList.toggle('border-b', scrolled);
      navbar.classList.toggle('border-ink/5', scrolled);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  };

  // ---------------------------
  // Menu mobile
  // ---------------------------
  const initMobileMenu = () => {
    const btn = document.getElementById('menuBtn');
    const menu = document.getElementById('mobileMenu');
    if (!btn || !menu) return;

    const setOpen = (open) => {
      menu.classList.toggle('hidden', !open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    };

    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    // Fecha ao navegar por um link
    menu.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
  };

  // ---------------------------
  // Reveal on scroll
  // ---------------------------
  const initReveal = () => {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    // Respeita preferência por menos movimento
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
  };

  // ---------------------------
  // Demonstração: filtro de categorias
  // ---------------------------
  const initMenuFilter = () => {
    const buttons = document.querySelectorAll('.cat-btn');
    const items = document.querySelectorAll('.menu-item');
    if (!buttons.length || !items.length) return;

    const setActive = (activeBtn) => {
      const category = activeBtn.dataset.cat;

      buttons.forEach((btn) => {
        const isActive = btn === activeBtn;
        btn.classList.toggle('bg-brand-500', isActive);
        btn.classList.toggle('text-white', isActive);
        btn.classList.toggle('bg-brand-50', !isActive);
        btn.classList.toggle('text-ink/60', !isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      items.forEach((item) => {
        const show = category === 'todos' || item.dataset.cat === category;
        item.classList.toggle('hidden', !show);
        item.classList.toggle('flex', show);
      });
    };

    buttons.forEach((btn) => btn.addEventListener('click', () => setActive(btn)));
  };

  // ---------------------------
  // Demonstração: carrinho simulado
  // ---------------------------
  const initDemoCart = () => {
    const countEl = document.getElementById('cartCount');
    const addButtons = document.querySelectorAll('.add-btn');
    if (!countEl || !addButtons.length) return;

    let count = 0;

    addButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        count += 1;
        countEl.textContent = `${count} ${count === 1 ? 'item' : 'itens'}`;

        // Feedback visual rápido
        const original = btn.textContent;
        btn.textContent = '✓';
        btn.disabled = true;
        window.setTimeout(() => {
          btn.textContent = original;
          btn.disabled = false;
        }, 700);
      });
    });
  };

  // ---------------------------
  // FAQ: um item aberto por vez
  // ---------------------------
  const initFaq = () => {
    const items = document.querySelectorAll('.faq');
    if (!items.length) return;

    items.forEach((detail) => {
      detail.addEventListener('toggle', () => {
        if (!detail.open) return;
        items.forEach((other) => {
          if (other !== detail) other.open = false;
        });
      });
    });
  };

  // ---------------------------
  // Formulário CTA (demonstração)
  // ---------------------------
  const initCtaForm = () => {
    const form = document.getElementById('ctaForm');
    const msg = document.getElementById('formMsg');
    if (!form || !msg) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = new FormData(form).get('email');

      // Simulação de envio (substituir por integração real)
      msg.textContent = `Pronto! Enviamos um link para ${email} criar seu cardápio. ✓`;
      msg.classList.remove('hidden');
      form.reset();
    });
  };

  // ---------------------------
  // Inicialização
  // ---------------------------
  const init = () => {
    initNavbar();
    initMobileMenu();
    initReveal();
    initMenuFilter();
    initDemoCart();
    initFaq();
    initCtaForm();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
