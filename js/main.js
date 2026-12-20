/* ==========================================================================
   Eduardo Teixeira — Portfólio v2
   Interações leves, sem dependências: menu mobile, reveal on scroll, link
   ativo, efeito de digitação, pétalas em canvas e envio AJAX do formulário.
   ========================================================================== */

(function () {
  'use strict';

  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function t(key, fallback) {
    if (window.PortfolioI18n && typeof window.PortfolioI18n.t === 'function') {
      return window.PortfolioI18n.t(key);
    }
    return fallback;
  }

  /* ------------------------------------------------------------------ *
   * Menu mobile
   * ------------------------------------------------------------------ */

  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const main = document.getElementById('conteudo');
  const footer = document.querySelector('.site-footer');

  function setPageInert(isInert) {
    if (main) main.inert = isInert;
    if (footer) footer.inert = isInert;
  }

  function openMenu() {
    if (!header || !mobileMenu || !navToggle) return;
    header.classList.add('menu-open');
    mobileMenu.classList.add('is-open');
    mobileMenu.removeAttribute('aria-hidden');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', t('menu.close', 'Fechar menu'));
    document.body.classList.add('menu-locked');
    setPageInert(true);

    const firstLink = mobileMenu.querySelector('a');
    if (firstLink) {
      window.setTimeout(function () {
        firstLink.focus({ preventScroll: true });
      }, 60);
    }
  }

  function closeMenu(restoreFocus) {
    if (!header || !mobileMenu || !navToggle) return;
    const wasOpen = mobileMenu.classList.contains('is-open');
    header.classList.remove('menu-open');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', t('menu.open', 'Abrir menu'));
    document.body.classList.remove('menu-locked');
    setPageInert(false);

    if (wasOpen && restoreFocus && navToggle) {
      navToggle.focus({ preventScroll: true });
    }
  }

  if (header && mobileMenu && navToggle) {
    navToggle.addEventListener('click', function () {
      if (mobileMenu.classList.contains('is-open')) {
        closeMenu(false);
      } else {
        openMenu();
      }
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu(false);
      });
    });

    document.addEventListener('click', function (event) {
      if (
        mobileMenu.classList.contains('is-open') &&
        !header.contains(event.target)
      ) {
        closeMenu(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        closeMenu(true);
      }
    });

    const desktopQuery = window.matchMedia('(min-width: 981px)');
    const handleDesktopChange = function (event) {
      if (event.matches) closeMenu(false);
    };
    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleDesktopChange);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  /* ------------------------------------------------------------------ *
   * Header ao rolar + botão voltar ao topo
   * ------------------------------------------------------------------ */

  const toTop = document.querySelector('.to-top');

  function onScroll() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
    if (toTop) {
      toTop.classList.toggle('is-visible', window.scrollY > 700);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * Link ativo na navegação
   * ------------------------------------------------------------------ */

  const navLinks = Array.from(
    document.querySelectorAll('.nav-links a[href^="#"], .mobile-menu a[href^="#"]')
  );
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function setActiveSection(id) {
    navLinks.forEach(function (link) {
      const isMatch = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ------------------------------------------------------------------ *
   * Reveal on scroll (com stagger por grupo)
   * ------------------------------------------------------------------ */

  const revealElements = Array.from(document.querySelectorAll('[data-reveal]'));

  document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
    const items = Array.from(group.querySelectorAll('[data-reveal]'));
    items.forEach(function (item, index) {
      item.style.setProperty('--reveal-delay', Math.min(index * 70, 420) + 'ms');
    });
  });

  if (revealElements.length) {
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
      );

      revealElements.forEach(function (element) {
        revealObserver.observe(element);
      });
    } else {
      revealElements.forEach(function (element) {
        element.classList.add('is-visible');
      });
    }
  }

  window.__portfolioRevealReady = true;
  root.classList.remove('reveal-ready');

  /* ------------------------------------------------------------------ *
   * Efeito de máquina de escrever
   * ------------------------------------------------------------------ */

  const typewriter = document.getElementById('typewriter');
  let typewriterTimer = 0;
  let typewriterToken = 0;

  function startTypewriter() {
    if (!typewriter) return;

    typewriterToken += 1;
    const token = typewriterToken;
    window.clearTimeout(typewriterTimer);

    const words = (typewriter.dataset.words || typewriter.textContent || '')
      .split('|')
      .map(function (word) { return word.trim(); })
      .filter(Boolean);

    if (!words.length) return;

    typewriter.textContent = words[0];

    if (prefersReducedMotion || words.length === 1) return;

    let wordIndex = 0;
    let charIndex = words[0].length;
    let deleting = false;

    const tick = function () {
      if (token !== typewriterToken) return;

      const word = words[wordIndex];
      typewriter.textContent = word.slice(0, charIndex);

      let delay = deleting ? 45 : 75;

      if (!deleting && charIndex === word.length) {
        delay = 2200;
        deleting = true;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 350;
      } else {
        charIndex += deleting ? -1 : 1;
      }

      typewriterTimer = window.setTimeout(tick, delay);
    };

    typewriterTimer = window.setTimeout(tick, 1800);
  }

  startTypewriter();

  document.addEventListener('portfolio:languagechange', function () {
    startTypewriter();

    if (navToggle) {
      const menuOpen = mobileMenu && mobileMenu.classList.contains('is-open');
      navToggle.setAttribute(
        'aria-label',
        menuOpen ? t('menu.close', 'Fechar menu') : t('menu.open', 'Abrir menu')
      );
    }

    const formStatus = document.querySelector('.form-status');
    if (formStatus) {
      formStatus.textContent = '';
      formStatus.classList.remove('is-success', 'is-error');
    }
  });

  /* ------------------------------------------------------------------ *
   * Pétalas de sakura em canvas (decorativo, pausa quando oculto)
   * ------------------------------------------------------------------ */

  const petalsCanvas = document.getElementById('petals');

  if (petalsCanvas && !prefersReducedMotion) {
    const ctx = petalsCanvas.getContext('2d');

    if (ctx) {
      let width = 0;
      let height = 0;
      let petals = [];
      let animationId = 0;
      let lastTime = 0;

      const palette = [
        '255, 143, 171',
        '255, 182, 193',
        '255, 99, 132',
        '255, 214, 224'
      ];

      function createPetal(initial) {
        const size = 3.5 + Math.random() * 5.5;
        return {
          x: Math.random() * width,
          y: initial ? Math.random() * height : -20,
          size: size,
          speed: 0.35 + Math.random() * 0.9,
          drift: (Math.random() - 0.5) * 0.45,
          sway: Math.random() * Math.PI * 2,
          swaySpeed: 0.006 + Math.random() * 0.012,
          swayAmplitude: 0.35 + Math.random() * 0.8,
          rotation: Math.random() * Math.PI,
          rotationSpeed: (Math.random() - 0.5) * 0.02,
          alpha: 0.25 + Math.random() * 0.45,
          color: palette[Math.floor(Math.random() * palette.length)]
        };
      }

      function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        width = window.innerWidth;
        height = window.innerHeight;
        petalsCanvas.width = Math.floor(width * dpr);
        petalsCanvas.height = Math.floor(height * dpr);
        petalsCanvas.style.width = width + 'px';
        petalsCanvas.style.height = height + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = width < 640 ? 12 : width < 1100 ? 18 : 26;
        petals = Array.from({ length: count }, function () {
          return createPetal(true);
        });
      }

      function drawPetal(petal) {
        ctx.save();
        ctx.translate(petal.x, petal.y);
        ctx.rotate(petal.rotation);
        ctx.fillStyle = 'rgba(' + petal.color + ', ' + petal.alpha + ')';
        ctx.beginPath();
        ctx.moveTo(0, -petal.size);
        ctx.bezierCurveTo(
          petal.size * 1.1, -petal.size * 0.6,
          petal.size * 0.9, petal.size * 0.6,
          0, petal.size
        );
        ctx.bezierCurveTo(
          -petal.size * 0.9, petal.size * 0.6,
          -petal.size * 1.1, -petal.size * 0.6,
          0, -petal.size
        );
        ctx.fill();
        ctx.restore();
      }

      function frame(now) {
        const delta = Math.min((now - lastTime) / 16.67, 3);
        lastTime = now;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < petals.length; i++) {
          const petal = petals[i];
          petal.y += petal.speed * delta;
          petal.sway += petal.swaySpeed * delta;
          petal.x += Math.sin(petal.sway) * petal.swayAmplitude * delta + petal.drift * delta;
          petal.rotation += petal.rotationSpeed * delta;

          if (petal.y > height + 30 || petal.x < -40 || petal.x > width + 40) {
            const fresh = createPetal(false);
            petals[i] = fresh;
          }

          drawPetal(petal);
        }

        animationId = window.requestAnimationFrame(frame);
      }

      function start() {
        window.cancelAnimationFrame(animationId);
        lastTime = performance.now();
        animationId = window.requestAnimationFrame(frame);
      }

      resize();
      start();

      let resizeTimeout = 0;
      window.addEventListener('resize', function () {
        window.clearTimeout(resizeTimeout);
        resizeTimeout = window.setTimeout(function () {
          resize();
        }, 150);
      });

      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          window.cancelAnimationFrame(animationId);
        } else {
          start();
        }
      });
    }
  }

  /* ------------------------------------------------------------------ *
   * Formulário de contato (Formspree) com envio via fetch
   * ------------------------------------------------------------------ */

  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', async function (event) {
      event.preventDefault();

      if (typeof contactForm.reportValidity === 'function' && !contactForm.reportValidity()) {
        return;
      }

      const status = contactForm.querySelector('.form-status');
      const submitButton = contactForm.querySelector('button[type="submit"]');
      const originalLabel = submitButton ? submitButton.innerHTML : '';

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = t('form.sending', 'Enviando...');
      }

      if (status) {
        status.textContent = '';
        status.classList.remove('is-success', 'is-error');
      }

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' }
        });

        if (!response.ok) {
          let detail = '';
          try {
            const data = await response.json();
            if (data && Array.isArray(data.errors)) {
              detail = data.errors.map(function (error) { return error.message; }).join(', ');
            }
          } catch (error) {
            detail = '';
          }
          throw new Error(detail || 'Falha no envio do formulário.');
        }

        contactForm.reset();

        if (status) {
          status.textContent = t(
            'form.success',
            'Mensagem enviada! Obrigado pelo contato — respondo o mais breve possível.'
          );
          status.classList.add('is-success');
        }
      } catch (error) {
        if (status) {
          status.textContent = t(
            'form.error',
            'Não consegui enviar agora. Tente novamente ou escreva para teixeira_wifi@hotmail.com.'
          );
          status.classList.add('is-error');
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = originalLabel;
        }
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * Ano do rodapé
   * ------------------------------------------------------------------ */

  document.querySelectorAll('[data-year]').forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });
})();
