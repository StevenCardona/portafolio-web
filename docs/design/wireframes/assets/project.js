/* Project page wireframe: one template for every featured project, filled from the data (project.html?p=<slug>).
   The same studio as the home, but every monitor talks about this project. */
(() => {
  const { projects, areas, technologies } = window.PORTFOLIO;
  const featured = projects.filter((project) => project.featured);
  const slug = new URLSearchParams(location.search).get('p');
  const index = Math.max(0, featured.findIndex((project) => project.slug === slug));
  const project = featured[index];
  const next = featured[(index + 1) % featured.length];
  const isStill = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const image = (name) => `assets/projects/${name}.webp`;

  const stack = areas
    .map((area) => [area.label, project.tech.filter((id) => technologies[id][1] === area.id).map((id) => technologies[id][0])])
    .filter(([, names]) => names.length);

  const about = `
    <h3>El problema</h3><p>${project.problem}</p>
    <h3>La solución</h3><p>${project.solution}</p>
    <h3>Qué hace</h3><ul>${project.does.map((text) => `<li>${text}</li>`).join('')}</ul>
    <h3>Para quién</h3><p>${project.audience}.</p>
    <h3>El objetivo</h3><p>${project.goal}</p>`;
  const inside = `
    <ol class="flow">${project.flow.map(([name, detail]) => `<li><b>${name}</b>${detail}</li>`).join('')}</ol>
    <dl class="stack">${stack.map(([area, names]) => `<div><dt>${area}</dt><dd>${names.join(', ')}</dd></div>`).join('')}</dl>`;
  const insideTitle = 'Cómo está hecho';

  /* The blocks after the monitors. A block without content in details.js is not shown. */
  const details = window.DETAILS[project.slug];
  const points = (entries, className) => entries.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join('').replace(/^/, `<${className === 'steps' ? 'ol' : 'ul'} class="${className}">`) + (className === 'steps' ? '</ol>' : '</ul>');
  const blocks = [
    ['por-dentro', 'Míralo por dentro', project.shots.length ? `<div class="shot-grid">${project.shots.map(([file, caption, kind]) => `
      <figure class="${kind === 'phone' ? 'is-phone' : ''}"><img src="${image(file)}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure>`).join('')}</div>`
      : '<p class="lead">Aquí van las capturas de la aplicación en uso. La imagen de esta página es de su diseño.</p>'],
    ['como-funciona', 'Cómo funciona', points(details.how, 'steps')],
    ['arquitectura', 'Arquitectura', `<ol class="layers">${details.parts.map(([name, technology, text]) => `<li><div class="layer-box"><h3>${name}</h3><p>${technology}</p></div><p>${text}</p></li>`).join('')}</ol>`],
    ['tecnologias', 'Tecnologías', `<dl class="tools">${details.tools.map(([names, use]) => `<div><dt>${names}</dt><dd>${use}</dd></div>`).join('')}</dl>`],
    details.ai && ['ia', 'La IA', points(details.ai, 'points')],
    ['calidad', 'Calidad y seguridad', points(details.quality, 'points')],
  ].filter(Boolean);

  document.title = `${project.name}, proyecto de Steven Cardona`;
  document.documentElement.style.setProperty('--chapter', project.color[0]);
  document.documentElement.style.setProperty('--chapter-accent', project.color[1]);
  UI.renderChrome();
  render();
  document.documentElement.classList.toggle('is-still', isStill);
  markIndex();

  function render() {
    document.querySelector('main').innerHTML = `
      <section class="hero hero-project" id="inicio" aria-label="${project.name}">
        <div class="hero-scene">
          <div class="stage" aria-hidden="true">
            <div class="screen screen-left screen-project">
              <div class="pane pane-about"><h2>El proyecto</h2>${about}</div>
              <div class="pane pane-inside"><h2>${insideTitle}</h2>${inside}</div>
            </div>
            <div class="screen screen-right screen-project"><div class="pane"><h2>${insideTitle}</h2>${inside}</div></div>
            <div class="screen screen-main">
              <div class="panel panel-ai"><p class="panel-title">${project.name}</p><p>${project.tagline}</p></div>
              <div class="panel panel-checks"><p class="panel-title">${project.status}</p><p>${UI.kindOf(project)}</p></div>
            </div>
            <div class="showcase showcase-project ${project.phone ? 'has-phone' : ''}">
              <img class="showcase-web" src="${image(project.image)}" alt="">
              ${project.phone ? `<div class="showcase-phone"><img src="${image(project.phone)}" alt=""></div>` : ''}
            </div>
            <img class="stage-image" src="assets/studio/scene.webp" alt="" width="2736" height="1536">
            <img class="stage-image stage-person" src="assets/studio/person.webp" alt="" width="2736" height="1536">
          </div>
          <div class="hero-shade"></div>
          <div class="hero-copy">
            <div class="hero-top"><h1>${project.name}</h1><p class="hero-role">${project.tagline}</p></div>
            <div class="hero-bottom">
              ${UI.projectActions(project, { withDetails: false })}
              <dl class="facts">
                <div><dt>Para quién</dt><dd>${project.audience}</dd></div>
                <div><dt>${project.status}</dt><dd>${UI.kindOf(project)}</dd></div>
                <div class="facts-tech"><dt>Tecnologías</dt><dd>${UI.techBadges(project, 5)}</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section class="sheet wrap" aria-label="Sobre ${project.name}">
        <div><h2>El proyecto</h2>${about}</div>
        <div><h2>${insideTitle}</h2>${inside}</div>
      </section>

      <section class="section case" data-scene="city" aria-label="Detalles de ${project.name}">
        <div class="wrap case-layout">
          <nav class="case-index" aria-label="Secciones del proyecto"><ol>${blocks.map(([id, title]) => `<li><a href="#${id}">${title}</a></li>`).join('')}</ol></nav>
          <div>${blocks.map(([id, title, content]) => `<section class="case-block" id="${id}" aria-labelledby="${id}-title"><h2 id="${id}-title">${title}</h2>${content}</section>`).join('')}</div>
        </div>
      </section>

      <a class="next-project" href="${UI.projectPage(next)}" style="--chapter:${next.color[0]};--chapter-accent:${next.color[1]}">
        <div class="wrap"><div><span>Siguiente proyecto</span><strong>${next.name}</strong><p>${next.tagline}</p></div><img src="${image(next.image)}" alt="" loading="lazy" width="1440" height="900"></div>
      </a>
      ${UI.footer()}`;
  }

  /* The side index marks the block that crosses the upper part of the window */
  function markIndex() {
    const index = document.querySelector('.case-index');
    const links = [...index.querySelectorAll('a')];
    const mark = (id) => links.forEach((link) => {
      const isCurrent = link.hash === `#${id}`;
      link.setAttribute('aria-current', String(isCurrent));
      if (isCurrent && index.scrollWidth > index.clientWidth) { index.scrollTo({ left: link.offsetLeft - 20, behavior: isStill ? 'auto' : 'smooth' }); }
    });
    mark(blocks[0][0]);
    const observer = new IntersectionObserver((entries) => entries.filter((entry) => entry.isIntersecting).forEach((entry) => mark(entry.target.id)), { rootMargin: '-30% 0px -69% 0px' });
    document.querySelectorAll('.case-block').forEach((block) => observer.observe(block));
  }

  const studio = createStudio([
    { target: 'left', large: [0.7, 0.96], small: [0.98, 0.84] },
    window.innerWidth <= 860 ? { target: 'left', large: [0.7, 0.96], small: [0.98, 0.84] } : { target: 'right', large: [0.8, 0.92], small: [0.97, 0.6] },
  ]);
  if (isStill) { addEventListener('resize', studio.measure); return; }

  UI.startScroll();
  document.fonts.ready.then(() => {
    const { camera, place, measure, isSmall } = studio;
    UI.revealLines('.hero-top h1', { scrollTrigger: null, duration: 1.1 });
    gsap.from('.hero-role, .hero-bottom', { opacity: 0, y: 18, duration: 0.9, stagger: 0.12, delay: 0.25, ease: 'power3.out' });

    const move = (position, duration, ease = 'power2.inOut') => ({ position, duration, ease, onUpdate: place });
    const hero = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.hero', pin: true, scrub: 0.6, start: 'top top', end: () => `+=${innerHeight * (isSmall() ? 3.8 : 4)}`, onRefresh: measure } });
    hero.to(camera, move(1, 13, 'power2.out'), 0)
      .to(camera, move(2, 15), 36)
      .to(camera, move(3, 18, 'power2.in'), 74)
      .to('.hero-copy', { autoAlpha: 0, y: -60, duration: 5 }, 1)
      .to('.hero-shade', { opacity: 0, duration: 7 }, 2)
      .to({}, { duration: 8 }, 92);
    if (isSmall()) { hero.to('.pane-about', { autoAlpha: 0, duration: 5 }, 37).fromTo('.pane-inside', { autoAlpha: 0 }, { autoAlpha: 1, duration: 5 }, 43); }

    UI.moveScenery();
    document.querySelectorAll('.case-block h2, .next-project strong').forEach((heading) => UI.revealLines(heading));
    document.querySelectorAll('.shot-grid figure').forEach((figure) => {
      gsap.from(figure, { y: 70, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: figure, start: 'top 85%' } });
    });
    document.querySelectorAll('.steps li, .points li, .layers li').forEach((entry) => {
      gsap.from(entry, { y: 32, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: entry, start: 'top 88%' } });
    });
    ScrollTrigger.refresh();
    document.documentElement.dataset.ready = 'true';
  });
})();
