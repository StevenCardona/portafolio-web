/* Home wireframe: fills the sections from the data and creates one main movement per section. */
(() => {
  const { projects } = window.PORTFOLIO;
  const { aiTools, skills, learning, career, certificates } = window.PROFILE;
  const featured = projects.filter((project) => project.featured);
  const find = (selector, root = document) => root.querySelector(selector);
  const findAll = (selector, root = document) => [...root.querySelectorAll(selector)];
  const isStill = matchMedia('(prefers-reduced-motion: reduce)').matches;

  UI.renderChrome();
  renderHero();
  renderSections();
  UI.createExplorer(find('#explorer'), { limit: 18, animate: !isStill });
  document.documentElement.classList.toggle('is-still', isStill);

  function renderHero() {
    find('.panel-ai').innerHTML = `<p class="panel-title">Mis herramientas de IA</p><ul>${aiTools.map(([logo, name, use]) => `<li>${logo ? `<img src="assets/brand/ai-${logo}.svg" alt="">` : UI.icon.chip}<span><b>${name}</b>${use}</span></li>`).join('')}</ul>`;
    find('.showcase-grid').innerHTML = featured.map((project) => `<img src="assets/projects/${project.image}.webp" alt="">`).join('');
    find('.hero-bottom .actions').innerHTML = `<a class="button" href="#proyectos">${UI.icon.projects}Ver proyectos</a>${UI.cvMenu()}`;
  }

  function renderSections() {
    find('.track').innerHTML = featured.map((project) => `
      <article class="chapter" id="${project.slug}" style="--chapter:${project.color[0]};--chapter-accent:${project.color[1]}">
        <div class="chapter-copy">
          <p class="chapter-meta">${UI.kindOf(project)}, ${project.status.toLowerCase()}</p>
          <h3 class="chapter-name">${project.name}</h3>
          <p class="chapter-tagline">${project.tagline}</p>
          <p class="chapter-text">${project.problem}</p>
          <p class="chapter-text">${project.solution}</p>
          <p class="chapter-audience"><b>Para quién</b> ${project.audience}.</p>
          ${UI.techBadges(project, 13)}
          ${UI.projectActions(project)}
        </div>
        <div class="chapter-media">
          <div class="chapter-screen"><img src="assets/projects/${project.image}.webp" alt="${project.alt}" width="1440" height="900"></div>
          ${project.phone ? `<div class="chapter-phone"><img src="assets/projects/${project.phone}.webp" alt="${project.name} en el celular" width="520" height="1125"></div>` : ''}
          ${project.isDesign ? '<p class="chapter-note">Imagen del diseño. La captura real está pendiente.</p>' : ''}
        </div>
      </article>`).join('');
    find('.chapter-index').innerHTML = featured.map((project) => `<button type="button" data-chapter="${project.slug}">${project.name}</button>`).join('');

    find('.skill-list').innerHTML = skills.map(([name, text, tools, where]) => `
      <article class="skill"><h3>${name}</h3><div><p>${text}</p><p class="proof">Lo he usado en ${where}.</p></div>${UI.badges(tools)}</article>`).join('');
    find('.learning ul').innerHTML = learning.map(([name, text]) => `<li><h4>${name}</h4><p>${text}</p></li>`).join('');

    find('.companies').innerHTML = career.map(renderCompany).join('');
    find('.certificate-list').innerHTML = certificates.map(([name, institution, date]) => `<li>${UI.notice('certificate', `<span class="certificate-sheet">${UI.icon.check}<strong>${name}</strong></span><span class="certificate-foot">${institution}<small>${date}</small></span>`, 'certificate')}</li>`).join('');

    find('.contact-bottom').innerHTML = `
      <a class="contact-mail" href="mailto:${UI.contact.email}">${UI.contact.email}</a>
      <div class="actions">
        ${UI.external(UI.contact.whatsapp, `${UI.icon.whatsapp}WhatsApp`, 'button')}
        ${UI.external(UI.contact.linkedin, `${UI.icon.linkedin}LinkedIn`, 'button button-ghost')}
        ${UI.external(UI.contact.github, `${UI.icon.github}GitHub`, 'button button-ghost')}
        ${UI.download('es', `${UI.icon.file}CV en español`, 'button button-ghost')}
        ${UI.download('en', `${UI.icon.file}CV en inglés`, 'button button-ghost')}
      </div>`;
    find('#footer').innerHTML = UI.footer();
  }

  /* Like LinkedIn: one company, its total time, and every role inside it */
  function renderCompany({ company, place, roles }) {
    const starts = roles.map((role) => role.start).sort();
    const isCurrent = roles.some((role) => !role.end);
    const end = isCurrent ? undefined : roles.map((role) => role.end).sort().at(-1);
    return `<article class="company">
      <header><h3>${company}</h3><p>${formatDuration(starts[0], end)}</p><p class="company-place">${place}</p></header>
      <ol class="roles">${roles.map((role) => `
        <li class="role">
          <h4>${role.title}</h4>
          <p class="role-date">${formatMonth(role.start)} a ${role.end ? formatMonth(role.end) : 'hoy'}, ${formatDuration(role.start, role.end)}</p>
          <p class="role-summary">${role.summary}</p>
          <ul class="role-points">${role.points.map((point) => `<li>${point}</li>`).join('')}</ul>
          ${role.tech.length ? UI.badges(role.tech) : ''}
        </li>`).join('')}</ol>
    </article>`;
  }

  function formatMonth(month) {
    const [year, number] = month.split('-').map(Number);
    return new Date(year, number - 1, 1).toLocaleDateString('es-CO', { month: 'long', year: 'numeric' });
  }

  /* Both months count, as LinkedIn does: March to May is 3 months */
  function formatDuration(start, end) {
    const [startYear, startMonth] = start.split('-').map(Number);
    const today = new Date();
    const [endYear, endMonth] = end ? end.split('-').map(Number) : [today.getFullYear(), today.getMonth() + 1];
    const total = (endYear - startYear) * 12 + endMonth - startMonth + 1;
    const years = Math.floor(total / 12), months = total % 12;
    const parts = [];
    if (years) { parts.push(`${years} ${years === 1 ? 'año' : 'años'}`); }
    if (months) { parts.push(`${months} ${months === 1 ? 'mes' : 'meses'}`); }
    return parts.join(' y ');
  }

  const studio = createStudio([
    { target: 'left', large: [0.46, 0.96], small: [0.9, 0.5], shift: 0.2, drop: 0.22 },
    { target: 'assistant', large: [0.4, 0.86], small: [0.9, 0.46], shift: 0.2, drop: 0.24 },
    { target: 'right', large: [0.54, 0.84], small: [1.52, 0.5], shift: 0.19, smallShift: 0.287, drop: 0.26 },
  ]);
  let goToChapter = () => {};
  if (isStill) { addEventListener('resize', studio.measure); return; }

  /* ---------- Motion ---------- */
  const lenis = UI.startScroll();
  const { revealLines } = UI;

  document.fonts.ready.then(() => {
    revealLines('.hero-top h1', { scrollTrigger: null, duration: 1.1 });
    gsap.from('.hero-role, .hero-phrase, .hero-bottom', { opacity: 0, y: 18, duration: 0.9, stagger: 0.12, delay: 0.25, ease: 'power3.out' });
    createHero();

    const media = gsap.matchMedia();
    media.add('(min-width: 861px)', createGallery);
    media.add('(max-width: 860px)', () => {
      findAll('.chapter').forEach((chapter) => gsap.from(find('.chapter-media', chapter), { y: 60, scale: 0.94, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: chapter, start: 'top 72%' } }));
    });

    findAll('.skills-intro h2, .skill h3, .learning h3, .explorer-head h2, .career-aside h2, .company header h3, .studies-grid h2, .contact h2').forEach((heading) => revealLines(heading));
    findAll('.skill .badges').forEach((list) => gsap.from(list.children, { opacity: 0, y: 14, duration: 0.5, stagger: 0.03, ease: 'power2.out', scrollTrigger: { trigger: list, start: 'top 88%' } }));
    findAll('.roles').forEach((list) => {
      const line = document.createElement('li');
      line.className = 'roles-line';
      line.setAttribute('role', 'presentation');
      list.prepend(line);
      gsap.from(line, { scaleY: 0, ease: 'none', scrollTrigger: { trigger: list, start: 'top 62%', end: 'bottom 62%', scrub: 0.4 } });
    });
    findAll('.role').forEach((role) => ScrollTrigger.create({ trigger: role, start: 'top 62%', once: true, onEnter: () => role.classList.add('is-on') }));
    gsap.from('.certificate-list li', { y: 70, opacity: 0, rotation: 1.5, duration: 0.9, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.certificate-list', start: 'top 82%' } });
    gsap.fromTo('.contact .backdrop img', { yPercent: -14, scale: 1.14 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom bottom', scrub: true } });

    /* Night to dawn: the page takes the colour of the section that crosses the middle of the window */
    UI.moveScenery();
    findAll('[data-tone]').forEach((section, index, all) => {
      const paint = (target) => gsap.to('.scenery', { backgroundColor: getComputedStyle(document.documentElement).getPropertyValue(target.dataset.tone).trim(), duration: 0.9, overwrite: 'auto' });
      ScrollTrigger.create({ trigger: section, start: 'top 55%', onEnter: () => paint(section), onLeaveBack: () => paint(all[Math.max(0, index - 1)]) });
    });
    /* The gallery melts into the night on both edges instead of ending in a line */
    gsap.fromTo('.featured', { '--melt-top': '55%' }, { '--melt-top': '0%', ease: 'none', scrollTrigger: { trigger: '#proyectos', start: 'top 100%', end: 'top 12%', scrub: true } });
    gsap.fromTo('.featured', { '--melt-bottom': '0%' }, { '--melt-bottom': '70%', ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.skills', start: 'top 100%', end: 'top 20%', scrub: true } });
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    openHash();
    document.documentElement.dataset.ready = 'true';
  });

  /* Three introductions, one per monitor, and then into the projects. The first one is on screen after one or two gestures. */
  function createHero() {
    const { camera, place, measure, isSmall } = studio;
    const captions = findAll('.hero-captions article');
    const move = (position, duration, ease = 'power2.inOut') => ({ position, duration, ease, onUpdate: place });
    const hero = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.hero', pin: true, scrub: 0.6, start: 'top top', end: () => `+=${innerHeight * (isSmall() ? 4.2 : 4.8)}`, onRefresh: measure } });
    hero.to(camera, move(1, 11, 'power2.out'), 0)
      .to(camera, move(2, 11), 27)
      .to(camera, move(3, 13), 49)
      .to(camera, move(4, 21, 'power2.in'), 74)
      .to('.hero-copy', { autoAlpha: 0, y: -60, duration: 5 }, 1)
      .to('.hero-shade', { opacity: 0, duration: 7 }, 2)
      .to('.hero-captions', { opacity: 1, duration: 4 }, 6)
      .to('.hero-captions', { opacity: 0, duration: 4 }, 73)
      .to({}, { duration: 5 }, 95);
    [[7, 26], [34, 48], [58, 72]].forEach(([enter, exit], index) => {
      hero.fromTo(captions[index], { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 4, ease: 'power2.out' }, enter)
        .to(captions[index], { opacity: 0, y: -24, duration: 3, ease: 'power2.in' }, exit);
    });

    /* Only the monitor of each stop is readable; the others go dark so nothing competes with the text */
    const lights = { left: '.screen-left > *', assistant: '.panel-ai', checks: '.panel-checks', showcase: '.showcase', right: '.screen-right > *' };
    const light = (names, at, value) => names.forEach((name) => hero.to(lights[name], { opacity: value, duration: 6 }, at));
    light(['assistant', 'checks', 'showcase', 'right'], 2, 0.07);
    light(['left'], 27, 0.07);
    light(['assistant'], 29, 1);
    light(['assistant'], 49, 0.07);
    light(['right'], 52, 1);
    light(['showcase'], 72, 1);
    light(['right'], 74, 0.3);
  }

  /* A link such as home.html#askai lands on that chapter, also when the gallery is horizontal */
  function openHash() {
    const target = location.hash && find(location.hash);
    if (!target) { return; }
    const isChapter = target.classList.contains('chapter') && !studio.isSmall();
    if (isChapter) { goToChapter(featured.findIndex((project) => project.slug === target.id), true); } else { lenis.scrollTo(target, { immediate: true, force: true }); }
  }

  function createGallery() {
    const track = find('.track');
    const chapters = findAll('.chapter');
    const buttons = findAll('.chapter-index button');
    const distance = () => track.scrollWidth - innerWidth;
    const move = gsap.to(track, {
      x: () => -distance(), ease: 'none',
      scrollTrigger: {
        trigger: '.featured', pin: true, scrub: 0.6, start: 'top top', end: () => `+=${distance()}`, invalidateOnRefresh: true,
        onUpdate: (self) => mark(Math.round(self.progress * (chapters.length - 1))),
      },
    });
    const mark = (current) => buttons.forEach((button, index) => button.setAttribute('aria-current', String(index === current)));
    goToChapter = (index, immediate = false) => {
      const { start, end } = move.scrollTrigger;
      lenis.scrollTo(start + ((end - start) * index) / (chapters.length - 1), { immediate, force: true });
    };
    const onClick = (event) => goToChapter(buttons.indexOf(event.currentTarget));
    const onFocus = (event) => {
      const index = chapters.indexOf(event.currentTarget);
      if (!event.target.matches(':focus-visible')) { return; }
      /* After the browser's own jump to the focused element, which knows nothing about the horizontal track */
      setTimeout(() => goToChapter(index, true), 30);
    };
    mark(0);
    buttons.forEach((button) => button.addEventListener('click', onClick));
    chapters.forEach((chapter, index) => {
      chapter.addEventListener('focusin', onFocus);
      if (index === 0) { return; }
      const enter = { trigger: chapter, containerAnimation: move, start: 'left right', end: 'left left', scrub: true };
      gsap.from(find('.chapter-screen', chapter), { xPercent: 22, scale: 0.9, ease: 'none', scrollTrigger: { ...enter, end: 'left 12%' } });
      gsap.from(find('.chapter-name', chapter), { xPercent: 30, ease: 'none', scrollTrigger: { ...enter, end: 'left 35%' } });
      if (find('.chapter-phone', chapter)) { gsap.from(find('.chapter-phone', chapter), { yPercent: 40, ease: 'none', scrollTrigger: { ...enter } }); }
    });
    return () => {
      buttons.forEach((button) => button.removeEventListener('click', onClick));
      chapters.forEach((chapter) => chapter.removeEventListener('focusin', onFocus));
    };
  }
})();
