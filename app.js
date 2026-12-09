(() => {
  'use strict';

  const site = window.EXELIUM_SITE || {};
  const sector = site.sectors?.[document.body.dataset.sector];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wideScreen = window.matchMedia('(min-width: 900px)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const root = document.documentElement;
  const motionToggle = document.getElementById('motion-toggle');
  const revealElements = [...document.querySelectorAll('[data-reveal]')];
  const tiltCards = [...document.querySelectorAll('.tilt-card')];
  const heroVisuals = [...document.querySelectorAll('.hero-visual')];
  let motionPaused = false;
  let revealObserver = null;
  let scrollFrame = 0;
  let tiltFrame = 0;
  const pendingTilts = new Map();
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const motionAllowed = () => !reducedMotion.matches && !motionPaused;

  function reveal(element) {
    element.classList.add('is-visible');
    revealObserver?.unobserve(element);
  }

  // Un élément recevant le focus reste visible, même avant son entrée à l'écran.
  document.addEventListener('focusin', (event) => {
    if (!(event.target instanceof Element)) return;
    for (let element = event.target; element; element = element.parentElement) {
      if (element.matches('[data-reveal]')) reveal(element);
    }
  });

  function resetTilt(card) {
    pendingTilts.delete(card);
    ['--tilt-x', '--tilt-y', '--shine-x', '--shine-y'].forEach((property) => {
      card.style.removeProperty(property);
    });
  }

  function resetMovement() {
    if (scrollFrame) cancelAnimationFrame(scrollFrame);
    if (tiltFrame) cancelAnimationFrame(tiltFrame);
    scrollFrame = 0;
    tiltFrame = 0;
    pendingTilts.clear();
    root.style.removeProperty('--scroll-progress');
    heroVisuals.forEach((element) => element.style.removeProperty('--parallax-y'));
    tiltCards.forEach(resetTilt);
  }

  function updateScrollMovement() {
    scrollFrame = 0;
    if (!motionAllowed() || !wideScreen.matches) return;
    const scrollable = root.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? clamp(window.scrollY / scrollable, 0, 1) : 0;
    root.style.setProperty('--scroll-progress', String(progress));
    heroVisuals.forEach((element) => {
      const bounds = element.getBoundingClientRect();
      const range = (window.innerHeight + bounds.height) / 2;
      const offset = window.innerHeight / 2 - (bounds.top + bounds.height / 2);
      const displacement = range > 0 ? clamp(offset / range, -1, 1) * 16 : 0;
      element.style.setProperty('--parallax-y', `${displacement.toFixed(2)}px`);
    });
  }

  function requestScrollMovement() {
    if (!scrollFrame && motionAllowed() && wideScreen.matches) {
      scrollFrame = requestAnimationFrame(updateScrollMovement);
    }
  }

  function syncMotion() {
    const active = motionAllowed();
    const canReveal = active && 'IntersectionObserver' in window;
    root.classList.toggle('motion-ready', canReveal);
    root.classList.toggle('motion-paused', !active);
    if (motionToggle) {
      motionToggle.setAttribute('aria-pressed', String(!active));
      motionToggle.textContent = active ? 'Animations : actives' : 'Animations : en pause';
      motionToggle.disabled = reducedMotion.matches;
      if (reducedMotion.matches) {
        motionToggle.title = 'Les animations respectent la préférence de mouvement réduit de votre appareil.';
      } else {
        motionToggle.removeAttribute('title');
      }
    }
    revealObserver?.disconnect();
    if (canReveal) {
      if (!revealObserver) {
        revealObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) reveal(entry.target);
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
      }
      revealElements.forEach((element) => {
        if (!element.classList.contains('is-visible')) revealObserver.observe(element);
      });
    }
    resetMovement();
    requestScrollMovement();
  }

  motionToggle?.addEventListener('click', () => {
    if (reducedMotion.matches) return;
    motionPaused = !motionPaused;
    syncMotion();
  });

  function onMediaChange(media, listener) {
    if (typeof media.addEventListener === 'function') media.addEventListener('change', listener);
    else media.addListener(listener);
  }

  onMediaChange(reducedMotion, syncMotion);
  onMediaChange(wideScreen, syncMotion);
  onMediaChange(finePointer, syncMotion);
  window.addEventListener('scroll', requestScrollMovement, { passive: true });
  window.addEventListener('resize', requestScrollMovement, { passive: true });
  window.addEventListener('load', requestScrollMovement, { once: true });

  tiltCards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (!motionAllowed() || !finePointer.matches || !wideScreen.matches || event.pointerType !== 'mouse') return;
      const bounds = card.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = clamp((event.clientX - bounds.left) / bounds.width, 0, 1);
      const y = clamp((event.clientY - bounds.top) / bounds.height, 0, 1);
      pendingTilts.set(card, { x, y });
      if (tiltFrame) return;
      tiltFrame = requestAnimationFrame(() => {
        tiltFrame = 0;
        if (!motionAllowed() || !finePointer.matches || !wideScreen.matches) {
          tiltCards.forEach(resetTilt);
          return;
        }
        pendingTilts.forEach(({ x, y }, element) => {
          element.style.setProperty('--tilt-x', `${((0.5 - y) * 6).toFixed(2)}deg`);
          element.style.setProperty('--tilt-y', `${((x - 0.5) * 6).toFixed(2)}deg`);
          element.style.setProperty('--shine-x', `${(x * 100).toFixed(1)}%`);
          element.style.setProperty('--shine-y', `${(y * 100).toFixed(1)}%`);
        });
        pendingTilts.clear();
      });
    }, { passive: true });
    card.addEventListener('pointerleave', () => resetTilt(card));
    card.addEventListener('pointercancel', () => resetTilt(card));
  });

  syncMotion();

  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const serviceCards = [...document.querySelectorAll('.service-card[data-category]')];
  const filterStatus = document.getElementById('filter-status');

  function applyFilter(value) {
    let visibleCount = 0;
    serviceCards.forEach((card) => {
      const visible = value === 'all' || card.dataset.category === value;
      card.hidden = !visible;
      if (visible) visibleCount++;
    });
    filterButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === value));
    });
    if (filterStatus) {
      filterStatus.setAttribute('role', 'status');
      filterStatus.textContent = `${visibleCount} prestation${visibleCount === 1 ? '' : 's'} affichée${visibleCount === 1 ? '' : 's'}.`;
    }
    requestScrollMovement();
  }

  if (filterButtons.length && serviceCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => applyFilter(button.dataset.filter || 'all'));
    });
    const initialFilter = filterButtons.find((button) => button.getAttribute('aria-pressed') === 'true');
    applyFilter(initialFilter?.dataset.filter || 'all');
  }

  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.getElementById('main-nav');

  function closeMenu(returnFocus = false) {
    if (!menuToggle || !mainNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
    mainNav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    if (returnFocus) menuToggle.focus();
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
      mainNav.classList.toggle('is-open', isOpen);
      document.body.classList.toggle('menu-open', isOpen);
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMenu());
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu(true);
      }
    });
  }

  const serviceSelect = document.getElementById('service');
  const dialog = document.getElementById('service-dialog');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogDescription = document.getElementById('dialog-description');
  const dialogBenefits = document.getElementById('dialog-benefits');
  const dialogIncludes = document.getElementById('dialog-includes');
  const dialogAudience = document.getElementById('dialog-audience');
  const dialogExample = document.getElementById('dialog-example');
  const dialogQuestions = document.getElementById('dialog-questions');
  const dialogContact = document.getElementById('dialog-contact');
  let selectedService = null;
  let dialogReturnFocus = null;

  function goToContact(service) {
    if (serviceSelect && service) {
      serviceSelect.value = service.id;
      serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
    }
    closeMenu();
    document.getElementById('contact')?.scrollIntoView({
      behavior: motionAllowed() ? 'smooth' : 'instant',
      block: 'start'
    });
  }

  function fillList(element, values) {
    if (!element) return;
    element.replaceChildren(...(Array.isArray(values) ? values : []).map((value) => {
      const item = document.createElement('li');
      item.textContent = String(value);
      return item;
    }));
  }

  if (sector && dialog && dialogTitle) {
    if (dialogDescription) dialog.setAttribute('aria-describedby', 'dialog-description');
    document.querySelectorAll('.service-details[data-service], .scene-service-open[data-service]').forEach((trigger) => {
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.setAttribute('aria-controls', dialog.id);
      trigger.addEventListener('click', (event) => {
        const service = sector.services.find((item) => item.id === trigger.dataset.service);
        if (!service) return;
        event.preventDefault();
        selectedService = service;

        if (typeof dialog.showModal !== 'function') {
          goToContact(service);
          serviceSelect?.focus({ preventScroll: true });
          return;
        }

        dialogTitle.textContent = service.title;
        if (dialogDescription) {
          dialogDescription.replaceChildren(...String(service.detail || '').split(/\n\s*\n/).filter(Boolean).map((text) => {
            const paragraph = document.createElement('p');
            paragraph.textContent = text;
            return paragraph;
          }));
        }
        fillList(dialogBenefits, service.benefits);
        fillList(dialogIncludes, service.includes);
        fillList(dialogQuestions, service.questions);
        if (dialogAudience) dialogAudience.textContent = service.audience || '';
        if (dialogExample) dialogExample.textContent = service.exemple || service.example || '';
        dialogReturnFocus = trigger;
        dialog.showModal();
      });
    });

    dialog.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom;
      if (outside) dialog.close();
    });

    // Le dialogue natif prend en charge le focus modal et la touche Échap.
    dialog.addEventListener('close', () => {
      if (dialogReturnFocus?.isConnected) dialogReturnFocus.focus({ preventScroll: true });
      dialogReturnFocus = null;
    });

    dialogContact?.addEventListener('click', () => {
      dialogReturnFocus = serviceSelect;
      dialog.close();
      goToContact(selectedService);
    });
  }

  const form = document.getElementById('quote-form');
  const status = document.getElementById('form-status');
  const fallback = document.getElementById('email-fallback');
  const preview = document.getElementById('email-preview');
  const openEmail = document.getElementById('open-email');
  const copyRequest = document.getElementById('copy-request');

  if (!form || !sector || !status || !fallback || !preview || !openEmail) return;

  const requiredTextFields = [...form.querySelectorAll('input[required]:not([type="email"]), textarea[required]')];
  function validateRequiredText() {
    requiredTextFields.forEach(field => field.setCustomValidity(field.value.trim() ? '' : 'Merci de renseigner ce champ.'));
  }
  requiredTextFields.forEach(field => field.addEventListener('input', () => field.setCustomValidity('')));

  function prepareRequest() {
    const data = new FormData(form);
    const field = (name) => String(data.get(name) || '').trim();
    const service = sector.services.find((item) => item.id === field('service'));
    const activityName = sector.fullName || sector.label;
    const subject = `[${activityName}] ${service?.title || 'Projet à définir'}`;
    const body = [
      `Bonjour ${site.brand || 'EXELIUM CORP.'},`,
      '',
      `Je souhaite échanger au sujet du projet suivant.`,
      '',
      `Activité : ${activityName}`,
      `Prestation : ${service?.title || 'À définir ensemble'}`,
      '',
      `Nom : ${field('name')}`,
      `Email : ${field('email')}`,
      `Téléphone : ${field('phone') || 'Non renseigné'}`,
      `Commune : ${field('location') || 'Non renseignée'}`,
      '',
      'Mon projet :',
      field('message')
    ].join('\n');

    openEmail.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    preview.value = `Destinataire : ${site.email}\nObjet : ${subject}\n\n${body}`;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    validateRequiredText();
    if (!form.reportValidity()) return;
    prepareRequest();
    fallback.hidden = false;
    status.textContent = 'Votre email est préparé. Relisez-le et envoyez-le depuis votre messagerie. Si elle ne s’ouvre pas, copiez la demande ci-dessous.';
    openEmail.click();
  });

  // La prévisualisation reste à jour si la demande est modifiée après préparation.
  const refreshPreparedRequest = () => {
    if (!fallback.hidden) prepareRequest();
  };
  form.addEventListener('input', refreshPreparedRequest);
  form.addEventListener('change', refreshPreparedRequest);

  openEmail.addEventListener('click', (event) => {
    validateRequiredText();
    if (!form.reportValidity()) {
      event.preventDefault();
      return;
    }
    prepareRequest();
  });

  copyRequest?.addEventListener('click', async () => {
    prepareRequest();
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(preview.value);
      status.textContent = 'La demande a été copiée. Collez-la dans votre messagerie pour la relire et l’envoyer.';
    } catch {
      preview.focus();
      preview.select();
      preview.setSelectionRange(0, preview.value.length);
      status.textContent = 'Le texte est sélectionné. Utilisez la commande Copier, puis collez-le dans votre messagerie.';
    }
  });
})();
