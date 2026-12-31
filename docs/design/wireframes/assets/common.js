/* Shared pieces of the wireframes: icons, navigation bar, project cards, technology filter, notices, smooth scroll. */
window.UI = (() => {
  const { contact, areas, technologies, groups, projects } = window.PORTFOLIO;
  const line = (paths) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

  const icon = {
    chip: line('<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9.5 2.5V6m5-3.5V6m-5 12v3.5m5-3.5v3.5M2.5 9.5H6m-3.5 5H6m12-5h3.5m-3.5 5h3.5"/>'),
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM2.8 9.8h4.36V21.5H2.8ZM9.9 9.8h4.18v1.6h.06c.58-1.05 2-2.1 4.1-2.1 4.4 0 5.2 2.75 5.2 6.4v5.8h-4.35v-5.1c0-1.25-.03-2.85-1.8-2.85-1.8 0-2.08 1.35-2.08 2.75v5.2H9.9Z" transform="translate(-1 -.5)"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3.5 6.5 8.5 7 8.5-7"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2.5H6.5A1.5 1.5 0 0 0 5 4v16a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 20V7.5Z"/><path d="M14 2.5v5h5M12 11v6m-2.5-2.5L12 17l2.5-2.5"/></svg>',
    projects: line('<rect x="3" y="4" width="18" height="12.5" rx="2"/><path d="M8.5 20.5h7M12 16.5v4"/>'),
    person: line('<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.7-6 7.5-6s6.7 2 7.5 6"/>'),
    play: line('<circle cx="12" cy="12" r="9.2"/><path d="M10 8.5v7l5.7-3.5Z"/>'),
    details: line('<path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15"/><circle cx="12" cy="12" r="2.6"/>'),
    lock: line('<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>'),
    check: line('<circle cx="12" cy="9.5" r="6"/><path d="m8.7 14.7-1.2 6.3L12 18.5l4.5 2.5-1.2-6.3M9.7 9.6l1.7 1.7 3-3.2"/>'),
  };

  const pending = {
    english: 'La versión en inglés se diseña después de aprobar estas pantallas.',
    certificate: 'Aquí se abre el PDF o la imagen del certificado. Falta el archivo.',
  };

  const external = (href, label, className = '') => `<a class="${className}" href="${href}" target="_blank" rel="noopener">${label}</a>`;
  const notice = (key, label, className = '', extra = '') => `<button type="button" class="${className}" data-notice="${key}" ${extra}>${label}</button>`;
  const download = (language, label, className = '') => `<a class="${className}" href="${contact.cv[language]}" download>${label}</a>`;
  const projectPage = (project) => `project.html?p=${project.slug}`;

  function showNotice(text) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('p');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      document.body.append(toast);
    }
    toast.textContent = text;
    toast.classList.add('is-visible');
    clearTimeout(showNotice.timer);
    showNotice.timer = setTimeout(() => toast.classList.remove('is-visible'), 5000);
  }

  /* The only navigation of the site: a bar on the right, at the bottom on phones */
  function renderChrome() {
    const base = document.body.dataset.page === 'home' ? '' : 'home.html';
    const quick = [
      `<a href="${base}#proyectos">${icon.projects}<span>Proyectos</span></a>`,
      `<a href="${base}#contacto">${icon.person}<span>Contacto</span></a>`,
      external(contact.github, `${icon.github}<span>GitHub</span>`, 'is-apart'),
      external(contact.linkedin, `${icon.linkedin}<span>LinkedIn</span>`),
      external(contact.whatsapp, `${icon.whatsapp}<span>WhatsApp</span>`),
      `<a href="mailto:${contact.email}">${icon.mail}<span>Correo</span></a>`,
      notice('english', '<img src="assets/brand/flag-us.webp" alt="" width="22" height="16"><span>English</span>', 'is-apart', 'lang="en"'),
    ].join('');

    document.body.insertAdjacentHTML('afterbegin', `
      <a class="skip" href="#contenido">Saltar al contenido</a>
      <nav class="quick" aria-label="Principal">${quick}</nav>`);

    const closeMenus = (event) => document.querySelectorAll('.cv-menu[open]').forEach((menu) => { if (!event || !menu.contains(event.target)) { menu.open = false; } });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { closeMenus(); } });
    document.addEventListener('click', (event) => {
      closeMenus(event);
      const target = event.target.closest('[data-notice]');
      if (target) { showNotice(pending[target.dataset.notice]); }
    });
  }

  const cvMenu = () => `
    <details class="cv-menu">
      <summary class="button button-ghost">${icon.file}Descargar CV</summary>
      <div class="cv-options">${download('es', 'En español <small>PDF</small>')}${download('en', 'En inglés <small>PDF</small>')}</div>
    </details>`;

  const canShowCode = (project) => project.repo && project.group !== 'client';

  /* Details open in a new tab. Demo when it is online, GitHub when the code is public. Clients never show code. */
  function projectActions(project, { style = 'button', withDetails = project.featured } = {}) {
    const hidden = `<span class="sr-only"> de ${project.name}</span>`;
    const isButton = style === 'button';
    const actions = [];
    const add = (href, iconName, label) => {
      const isFirst = actions.length === 0;
      actions.push(external(href, `${icon[iconName]}<span>${label}${hidden}</span>`, isButton ? `button ${isFirst ? '' : 'button-ghost'}` : 'text-link'));
    };
    if (withDetails) { add(projectPage(project), 'details', isButton ? 'Ver detalles del proyecto' : 'Ver detalles'); }
    if (project.demo) { add(project.demo, 'play', 'Ver demo'); }
    if (canShowCode(project)) { add(project.repo, 'github', 'Ver en GitHub'); }
    if (project.isPrivate) { actions.push(`<span class="private">${icon.lock}Código privado</span>`); }
    return `<div class="actions">${actions.join('')}</div>`;
  }

  const badges = (names, rest = 0) => `<ul class="badges">${names.map((name) => `<li>${name}</li>`).join('')}${rest > 0 ? `<li class="is-more">y ${rest} más</li>` : ''}</ul>`;
  const techBadges = (project, limit = 99) => badges(project.tech.slice(0, limit).map((id) => technologies[id][0]), project.tech.length - limit);
  const kindOf = (project) => project.kind || groups[project.group];

  function projectCard(project) {
    const cover = project.image
      ? `<img src="assets/projects/${project.image}.webp" alt="${project.alt}" loading="lazy" width="1440" height="900">`
      : `<span aria-hidden="true">${project.name}</span>`;
    return `<li class="card" data-slug="${project.slug}">
      <div class="card-cover ${project.image ? '' : 'is-type'}">${cover}</div>
      <div class="card-body">
        <div class="card-heading"><h3>${project.name}</h3><p>${kindOf(project)}</p></div>
        <p class="card-summary">${project.summary || project.solution}</p>
        ${techBadges(project, 6)}
        ${projectActions(project, { style: 'link' })}
      </div></li>`;
  }

  /* One list, many entry points: a project counts under every technology it uses. */
  function createExplorer(root, { limit = Infinity, animate = false } = {}) {
    const countOf = (id) => projects.filter((project) => project.tech.includes(id)).length;
    const filters = areas.map((area) => {
      const options = Object.entries(technologies)
        .filter(([, [, areaId]]) => areaId === area.id)
        .map(([id, [label]]) => `<button type="button" aria-pressed="false" data-tech="${id}">${label} <span>${countOf(id)}</span></button>`).join('');
      return `<div class="filter-row"><h3>${area.label}</h3><div>${options}</div></div>`;
    }).join('');

    root.innerHTML = `<div class="filters" role="group" aria-label="Filtrar por tecnología">
        <div class="filter-row filter-all"><button type="button" aria-pressed="true" data-tech="">Todas <span>${projects.length}</span></button></div>${filters}</div>
      <p class="explorer-status" role="status"></p>
      <ul class="cards">${projects.map(projectCard).join('')}</ul>
      <div class="explorer-more"><button type="button" class="button button-ghost">${icon.projects}Ver los ${projects.length} proyectos</button></div>`;

    const status = root.querySelector('[role=status]');
    const more = root.querySelector('.explorer-more');
    const cards = [...root.querySelectorAll('.card')];
    const buttons = [...root.querySelectorAll('[data-tech]')];
    let isComplete = false;

    function apply(id, isFirst = false) {
      const matches = projects.filter((project) => !id || project.tech.includes(id));
      const isShort = !id && !isComplete && matches.length > limit;
      const visible = new Set((isShort ? matches.slice(0, limit) : matches).map((project) => project.slug));
      const canAnimate = animate && !isFirst && window.Flip;
      const state = canAnimate ? Flip.getState(cards) : null;
      cards.forEach((card) => { card.hidden = !visible.has(card.dataset.slug); });
      more.hidden = !isShort;
      buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.tech === id)));
      const amount = `${matches.length} ${matches.length === 1 ? 'proyecto' : 'proyectos'}`;
      status.textContent = id ? `${amount} con ${technologies[id][0]}` : isShort ? `${visible.size} de ${amount}` : amount;
      if (canAnimate) {
        Flip.from(state, {
          duration: 0.6, ease: 'power3.inOut', absolute: true, nested: true,
          onEnter: (items) => gsap.fromTo(items, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.45, delay: 0.15 }),
          onLeave: (items) => gsap.to(items, { opacity: 0, scale: 0.94, duration: 0.25 }),
          onComplete: () => window.ScrollTrigger && ScrollTrigger.refresh(),
        });
      }
    }

    root.querySelector('.filters').addEventListener('click', (event) => {
      const button = event.target.closest('[data-tech]');
      if (button) { apply(button.dataset.tech); }
    });
    more.querySelector('button').addEventListener('click', () => {
      isComplete = true;
      apply('');
      cards[limit].querySelector('a')?.focus({ preventScroll: true });
    });
    apply('', true);
  }

  const footer = () => `<footer class="footer"><p>Steven Cardona</p><p>La escena del estudio se generó con IA. Los proyectos son reales.</p></footer>`;

  /* One background for the whole page: fixed pictures that dissolve into each other while the sections pass over them */
  function moveScenery() {
    document.querySelectorAll('[data-scene]').forEach((section) => {
      const layer = document.querySelector(`.scenery [data-layer=${section.dataset.scene}]`);
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: section, start: 'top 95%', end: 'bottom 5%', scrub: true } })
        .fromTo(layer, { yPercent: -5 }, { yPercent: 5, duration: 100 }, 0)
        .fromTo(layer, { opacity: 0 }, { opacity: getComputedStyle(layer).getPropertyValue('--strength').trim(), duration: 24 }, 0)
        .to(layer, { opacity: 0, duration: 24 }, 76);
    });
  }

  /* Smooth scroll shared by the pages */
  function startScroll() {
    gsap.registerPlugin(ScrollTrigger, SplitText, Flip);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const lenis = new Lenis({ anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    window.lenis = lenis;
    return lenis;
  }

  function revealLines(element, options = {}) {
    SplitText.create(element, {
      type: 'lines', mask: 'lines', autoSplit: true,
      onSplit: (split) => gsap.from(split.lines, { yPercent: 108, duration: 1, stagger: 0.09, ease: 'expo.out', scrollTrigger: { trigger: element, start: 'top 86%' }, ...options }),
    });
  }

  return { download, moveScenery, icon, contact, external, notice, projectPage, renderChrome, cvMenu, projectActions, badges, techBadges, kindOf, createExplorer, footer, startScroll, revealLines };
})();
