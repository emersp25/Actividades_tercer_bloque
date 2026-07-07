document.addEventListener('DOMContentLoaded', () => {

  /* ============ DATA (sin cambios respecto a la versión anterior) ============ */

  const timelineData = [
    { date:'6 de julio', sort:'07-06', title:'Seminario', desc:'Sesión de seminario docente.', resp:'Prof. Raúl', cat:'admin', icon:'📋' },
    { date:'7 de julio', sort:'07-07', title:'Seminario', desc:'Sesión de seminario docente.', resp:'Prof. Raúl', cat:'admin', icon:'📋' },
    { date:'10 de julio', sort:'07-10', title:'Envío de reportes de tareas', desc:'Reporte a los grupos de WhatsApp de cada grado.', resp:'Todos los maestros', cat:'admin', icon:'📨' },
    { date:'13 de julio', sort:'07-13b', title:'Grabación · Talent Show', desc:'Primaria 7:30–8:30 (Miss Débora, Miss Elisa) · Básicos 8:30–9:00 (Prof. Emerson, Miss Carmen) · Diversificado 9:00–10:00 (Prof. Raúl, Miss Celeste).', resp:'Comisiones por nivel', cat:'talent', icon:'🎬' },
    { date:'13 al 17 de julio', sort:'07-13a', title:'Parciales de Tercer Bloque', desc:'Evaluaciones parciales para todos los niveles.', resp:'Todos los niveles', cat:'academico', icon:'📝', tag:'Evaluación' },
    { date:'14 de julio', sort:'07-14', title:'Seminario', desc:'Sesión de seminario docente.', resp:'Prof. Raúl', cat:'admin', icon:'📋' },
    { date:'16 de julio', sort:'07-16a', title:'Entrega de videos', desc:'Cada comisión entrega su material a Miss Yoli.', resp:'Comisiones', cat:'talent', icon:'🎬' },
    { date:'16 de julio', sort:'07-16b', title:'Seminario', desc:'Sesión de seminario docente.', resp:'Prof. Raúl', cat:'admin', icon:'📋' },
    { date:'17 de julio', sort:'07-17', title:'Festival', desc:'Festival institucional con la participación de todos los niveles.', resp:'Todos los maestros', cat:'evento', icon:'⭐' },
    { date:'21 de julio', sort:'07-21', title:'Grabación · Candidatas Elim', desc:'Primaria 7:30–8:30 (Miss Elisa, Miss Mariana) · Básicos 8:30–9:00 (Prof. Edgar, Miss Rosa) · Diversificado 9:00–10:00 (Miss Débora, Miss Keny). Comisión de Miss Ingrid, Miss Melanie y Miss Keny arregla el lugar y asigna un valor bíblico a cada candidata.', resp:'Comisión de elección', cat:'talent', icon:'🎬' },
    { date:'22 de julio', sort:'07-22', title:'Entrega de evaluaciones', desc:'Entrega al correo institucional del colegio.', resp:'Todos los maestros', cat:'academico', icon:'📝' },
    { date:'24 de julio', sort:'07-24', title:'Envío de reportes de tareas', desc:'Reporte a los grupos de WhatsApp de cada grado.', resp:'Todos los maestros', cat:'admin', icon:'📨' },
    { date:'30 de julio', sort:'07-30', title:'Talent Show', desc:'Presentación oficial de candidatas.', resp:'Todos los maestros', cat:'evento', icon:'⭐' },
    { date:'4 de agosto', sort:'08-04', title:'Instalación del programa MINEDUC', desc:'Instalación del sistema para la evaluación diagnóstica del Ministerio de Educación (graduandos).', resp:'Prof. Emerson, Miss Débora', cat:'academico', icon:'💻' },
    { date:'5 de agosto', sort:'08-05', title:'Evaluación Diagnóstica MINEDUC', desc:'Aplicación oficial para graduandos.', resp:'Ministerio de Educación', cat:'academico', icon:'📝', tag:'No reprogramable' },
    { date:'6, 7, 10 y 11 de agosto', sort:'08-06', title:'Evaluaciones de Tercer Bloque', desc:'Evaluaciones finales de bloque para todos los niveles.', resp:'Todos los niveles', cat:'academico', icon:'📝', tag:'Evaluación' },
    { date:'7 de agosto', sort:'08-07', title:'Envío de reportes de tareas', desc:'Reporte a los grupos de WhatsApp de cada grado.', resp:'Todos los maestros', cat:'admin', icon:'📨' },
    { date:'14 de agosto', sort:'08-14', title:'Elección Princesita y Señorita Elim', desc:'Coronación con especificaciones detalladas en hoja anexa.', resp:'Comisiones organizadoras', cat:'evento', icon:'👑' },
    { date:'21 de agosto', sort:'08-21', title:'Envío de reportes de tareas', desc:'Reporte a los grupos de WhatsApp de cada grado.', resp:'Todos los maestros', cat:'admin', icon:'📨' },
  ];

  const gradSteps = [
    { date:'4 de agosto', title:'Instalación del programa MINEDUC', desc:'Preparación técnica para la evaluación diagnóstica.', resp:'Prof. Emerson · Miss Débora' },
    { date:'5 de agosto', title:'Evaluación Diagnóstica MINEDUC', desc:'Fecha oficial del Ministerio de Educación.', resp:'No se puede reprogramar', alert:true },
    { date:'17 al 20 de agosto', title:'Laboratorios', desc:'Sesiones de laboratorio asignadas por materia.', resp:'Maestros asignados' },
    { date:'24 de agosto', title:'Inicio de práctica supervisada', desc:'Arranque oficial de la práctica del último año.', resp:'Graduandos' },
  ];

  const honorData = [
    { name:'Concurso de Canto', pts:3, color:'var(--navy)' },
    { name:'Concurso de Biblia', pts:3, color:'var(--teal)' },
    { name:'Concurso de Poesía', pts:3, color:'var(--gold)' },
    { name:'Concurso de Ortografía', pts:3, color:'var(--coral)' },
    { name:'Talent Show', pts:3, color:'#8B6BFF' },
    { name:'Festival', pts:20, color:'var(--navy-deep)' },
  ];

  const comisiones = [
    { title:'Grabación de videos', date:'13 de julio', resp:'Miss Ingrid, Miss Melanie, Miss Keny' },
    { title:'Presentación de candidatas', date:'30 de julio', resp:'Miss Liss, Prof. César, Miss Yesi' },
    { title:'Deporte', date:'14 de agosto', resp:'Miss Carmen, Miss Vanessa' },
    { title:'Fantasía', date:'14 de agosto', resp:'Miss Kimberly, Miss Fátima' },
    { title:'Indumentaria Maya', date:'14 de agosto', resp:'Miss Rosa, Miss Fernanda, Miss Yesi' },
    { title:'Gala', date:'14 de agosto', resp:'Miss Liss, Miss Mariana' },
    { title:'Jurado calificador', date:'14 de agosto', resp:'Prof. Otto, Miss Yesi, Miss Helen' },
    { title:'Decoración del escenario', date:'14 de agosto', resp:'Prof. Edgar, Prof. Raúl, Miss Celeste, Miss Helen, Miss Bibi, Miss Fátima, Miss Carmen' },
    { title:'Coreografía primaria', date:'14 de agosto', resp:'Miss Melanie, Miss Ingrid' },
    { title:'Coreografía básicos y diversificado', date:'14 de agosto', resp:'Miss Débora, Miss Elisa' },
  ];

  /* ============ NAV (menú móvil pantalla completa) ============ */
  const navToggle = document.getElementById('navToggle');
  const mainnav = document.getElementById('mainnav');
  navToggle.addEventListener('click', () => {
    const isOpen = mainnav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  mainnav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mainnav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }));

  /* ============ SCROLL PROGRESS ============ */
  const rail = document.getElementById('progressRail');
  const onScroll = () => {
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const max = h.scrollHeight - h.clientHeight;
    rail.style.width = max > 0 ? `${(scrolled / max) * 100}%` : '0%';
  };
  document.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  /* ============ HERO STATS ============ */
  const heroStats = document.getElementById('heroStats');
  const stats = [
    { num:'19', label:'actividades programadas', accent:'' },
    { num:'4', label:'días de evaluación de bloque', accent:'coral' },
    { num:'35', label:'puntos en juego · concursos cívicos', accent:'gold' },
    { num:'14 ago', label:'Elección Princesita y Srta. Elim', accent:'navy' },
  ];
  heroStats.innerHTML = stats.map(s => `
    <div class="stat-card ${s.accent ? 'accent-' + s.accent : ''}">
      <span class="stat-num">${s.num}</span>
      <span class="stat-label">${s.label}</span>
    </div>`).join('');

  /* ============ TIMELINE ============ */
  const timelineEl = document.getElementById('timeline');
  const sorted = [...timelineData].sort((a,b) => a.sort.localeCompare(b.sort));

  function renderTimeline(){
    timelineEl.innerHTML = sorted.map(item => `
      <div class="tl-item cat-${item.cat}" data-cat="${item.cat}">
        <span class="tl-dot"></span>
        <div class="tl-card">
          <div class="tl-icon" aria-hidden="true">${item.icon}</div>
          <div class="tl-body">
            <span class="tl-date">${item.date}</span>
            <h3 class="tl-title">${item.title}</h3>
            <p class="tl-desc">${item.desc}</p>
            <span class="tl-resp">${item.resp}</span>
            ${item.tag ? `<span class="tl-tag">${item.tag}</span>` : ''}
          </div>
        </div>
      </div>`).join('');
  }
  renderTimeline();

  // Scroll-driven reveal: cada tarjeta aparece con fade + deslizamiento al entrar en viewport
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold:0.15, rootMargin:'0px 0px -60px 0px' });
  document.querySelectorAll('.tl-item').forEach(el => revealObserver.observe(el));

  // Filtros: transición fluida de opacidad/escala antes de ocultar
  const filters = document.getElementById('filters');
  filters.addEventListener('click', (e) => {
    const chip = e.target.closest('.filter-chip');
    if(!chip) return;
    filters.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    const f = chip.dataset.filter;
    document.querySelectorAll('.tl-item').forEach(el => {
      const show = f === 'todas' || el.dataset.cat === f;
      el.classList.toggle('is-filtered-out', !show);
    });
  });

  /* ============ GRADUANDOS — línea de progreso horizontal interactiva ============ */
  const gradProgressEl = document.getElementById('gradProgress');

  function renderGradProgress(){
    const line = document.createElement('div');
    line.className = 'grad-line';
    line.innerHTML = gradSteps.slice(0, -1).map(() => `<div class="grad-line-seg"><span></span></div>`).join('');

    const nodes = document.createElement('div');
    nodes.className = 'grad-nodes';
    nodes.innerHTML = gradSteps.map((s, i) => `
      <div class="grad-step ${s.alert ? 'is-alert' : ''}" data-index="${i}" tabindex="0" role="button" aria-expanded="false">
        <span class="grad-node-num">${i + 1}</span>
        <span class="grad-step-date">${s.date}</span>
        <h4>${s.title}</h4>
        <div class="grad-step-body">
          <p>${s.desc}</p>
          <p class="grad-step-resp">${s.resp}</p>
          ${s.alert ? `<span class="grad-alert-badge">No reprogramable</span>` : ''}
        </div>
      </div>`).join('');

    gradProgressEl.appendChild(line);
    gradProgressEl.appendChild(nodes);
  }
  renderGradProgress();

  function setActiveStep(index){
    const steps = gradProgressEl.querySelectorAll('.grad-step');
    const segs = gradProgressEl.querySelectorAll('.grad-line-seg');
    steps.forEach((step, i) => {
      const isActive = i === index;
      step.classList.toggle('is-active', isActive);
      step.setAttribute('aria-expanded', String(isActive));
    });
    // Marca como "completado" (línea rellena) todo tramo previo al paso activo
    segs.forEach((seg, i) => seg.classList.toggle('is-filled', i < index));
  }

  gradProgressEl.addEventListener('click', (e) => {
    const step = e.target.closest('.grad-step');
    if(!step) return;
    const i = Number(step.dataset.index);
    const wasActive = step.classList.contains('is-active');
    setActiveStep(wasActive ? -1 : i);
  });
  gradProgressEl.addEventListener('keydown', (e) => {
    if(e.key !== 'Enter' && e.key !== ' ') return;
    const step = e.target.closest('.grad-step');
    if(!step) return;
    e.preventDefault();
    step.click();
  });

  /* ============ CUADRO DE HONOR — donut animado + tooltip ============ */
  const total = honorData.reduce((a,b) => a + b.pts, 0);
  const donut = document.getElementById('honorDonut');
  const tooltip = document.getElementById('donutTooltip');
  const R = 92, C = 2 * Math.PI * R;
  let offsetAcc = 0;
  const segEls = [];

  honorData.forEach((seg, i) => {
    const frac = seg.pts / total;
    const len = frac * C;
    const circle = document.createElementNS('http://www.w3.org/2000/svg','circle');
    circle.setAttribute('cx','110'); circle.setAttribute('cy','110'); circle.setAttribute('r', String(R));
    circle.classList.add('donut-seg');
    circle.dataset.index = String(i);
    circle.style.stroke = seg.color;
    circle.style.strokeDasharray = `0 ${C}`;
    circle.style.strokeDashoffset = String(-offsetAcc);
    donut.appendChild(circle);
    segEls.push(circle);
    offsetAcc += len;

    // Anima el llenado tras el primer paint
    requestAnimationFrame(() => requestAnimationFrame(() => {
      circle.style.strokeDasharray = `${len} ${C - len}`;
    }));
  });

  function showTooltip(index, targetEl){
    donut.classList.add('has-hover');
    segEls.forEach(s => s.classList.toggle('is-active', Number(s.dataset.index) === index));
    legendEl.querySelectorAll('li').forEach(li => li.classList.toggle('is-active', Number(li.dataset.index) === index));
    const seg = honorData[index];
    const pct = Math.round((seg.pts / total) * 100);
    tooltip.innerHTML = `<strong>${seg.name}</strong> · ${seg.pts} pts (${pct}%)`;
    tooltip.classList.add('is-visible');
  }
  function hideTooltip(){
    donut.classList.remove('has-hover');
    segEls.forEach(s => s.classList.remove('is-active'));
    legendEl.querySelectorAll('li').forEach(li => li.classList.remove('is-active'));
    tooltip.classList.remove('is-visible');
  }
  segEls.forEach(circle => {
    circle.addEventListener('mouseenter', () => showTooltip(Number(circle.dataset.index)));
    circle.addEventListener('mouseleave', hideTooltip);
  });

  const legendEl = document.getElementById('honorLegend');
  legendEl.innerHTML = honorData.map((seg, i) => `
    <li data-index="${i}">
      <span class="legend-dot" style="background:${seg.color}"></span>
      <span class="legend-name">${seg.name}</span>
      <span class="legend-pts">${seg.pts} pts</span>
    </li>`).join('');
  legendEl.querySelectorAll('li').forEach(li => {
    li.addEventListener('mouseenter', () => showTooltip(Number(li.dataset.index)));
    li.addEventListener('mouseleave', hideTooltip);
  });

  /* ============ ELECCIÓN ELIM — flip cards ============ */
  const comEl = document.getElementById('comisionesGrid');
  comEl.innerHTML = comisiones.map(c => `
    <div class="flip-card" tabindex="0" role="button" aria-label="${c.title}, toca para ver encargadas">
      <div class="flip-card-inner">
        <div class="flip-front">
          <div>
            <span class="com-date">${c.date}</span>
            <h4>${c.title}</h4>
          </div>
          <span class="flip-hint">Toca para ver encargadas ↻</span>
        </div>
        <div class="flip-back">
          <span>Encargadas</span>
          <p>${c.resp}</p>
        </div>
      </div>
    </div>`).join('');

  comEl.addEventListener('click', (e) => {
    const card = e.target.closest('.flip-card');
    if(!card) return;
    card.classList.toggle('is-flipped');
  });
  comEl.addEventListener('keydown', (e) => {
    if(e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.flip-card');
    if(!card) return;
    e.preventDefault();
    card.classList.toggle('is-flipped');
  });

});
