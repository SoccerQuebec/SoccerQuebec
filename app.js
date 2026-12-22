(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  if (!['guide', 'lang', 'competition'].some(key => params.has(key)) && !/^#step-\d+$/.test(location.hash)) return;

  const lang = params.get('lang') === 'en' ? 'en' : 'fr';
  const fr = lang === 'fr';
  const ui = interfaceText[lang];
  const video = ['sportsai', 'sports-ai', 'playlab'].includes(params.get('guide'));
  const competition = ['cups', 'senior', 'masters'].includes(params.get('competition')) ? 'cups' : 'lspro';
  const guide = video ? sportsGuide(lang) : spordleGuide(lang, competition);
  const number = n => String(n).padStart(2, '0');
  const $ = selector => document.querySelector(selector);
  const checkboxes = [];
  const icon = (path, size = 18) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
  const external = icon('M7 17 17 7M7 7h10v10');
  const back = icon('M20 12H4m7-7-7 7 7 7');
  const printer = icon('M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h1');
  const enlarge = icon('M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5', 16);
  const copy = icon('M9 8h11v13H9zM15 5V3H4v13h2', 16);
  // No URL values or storage content are interpolated into HTML. Editorial markup lives in guide-data.js.
  function guideLink(id, language, key) {
    const dest = new URLSearchParams({guide: id, lang: language});
    if (id === 'spordle' && key) dest.set('competition', key);
    return '?' + dest.toString();
  }
  function link([label, href], classes = '') {
    const isMail = href.startsWith('mailto:');
    const target = isMail ? '' : ' target="_blank" rel="noopener noreferrer"';
    return `<a class="out ${classes}" href="${href}"${target}>${label}${external}</a>`;
  }
  function figure([key, text]) {
    const [file, width, height, x, y, w, h] = screenshots[key];
    // Use an SVG viewport to show just the referenced controls from the original annex.
    return `<figure class="shot ${key}">
      <button type="button" class="preview" aria-label="${ui.expand} · ${text}" aria-haspopup="dialog">
        <svg role="img" aria-label="${text}" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">
          <image width="${width}" height="${height}" href="assets/${file}"/>
        </svg>
      </button>
      <figcaption><span>${text}</span><button class="enlarge" type="button" aria-haspopup="dialog">${enlarge} ${ui.expand}</button></figcaption>
    </figure>`;
  }
  function fieldTable(step) {
    return `<table><thead><tr>${step.headings.map(t => `<th scope="col">${t}</th>`).join('')}</tr></thead>
      <tbody>${step.fields.map(([key, value, hint]) =>
        `<tr><th scope="row">${key}</th><td><b>${value}</b><span>${hint}</span></td></tr>`).join('')}</tbody></table>`;
  }
  function permissions([email, role, other, access, editor]) {
    return `<dl class="access">
      <div><dt>${email}</dt><dd><span id="invite-email">operations@sportsai.ca</span>
      <button type="button" id="copy" aria-live="polite">${copy} ${ui.copy}</button></dd></div>
      <div><dt>${role}</dt><dd>${other}</dd></div>
      <div><dt>${access}</dt><dd>${editor}</dd></div>
    </dl>`;
  }
  function body(step) {
    const jump = step.jump;
    return [
      step.intro && `<p>${step.intro}</p>`,
      step.items && `<ol>${step.items.map(item => `<li>${item}</li>`).join('')}</ol>`,
      step.access && permissions(step.access),
      step.fields && fieldTable(step),
      step.figure && figure(step.figure),
      jump && `<p class="note"><b>${jump[0]}</b> ${jump[1]} <a href="#step-${jump[3]}">${jump[2]}</a>.</p>`,
      step.tip && `<p class="note">${step.tip}</p>`,
      step.action && link(step.action, 'action'),
      step.action?.[1] === portals.help && '<a class="mail" href="mailto:info@sportsai.ca">info@sportsai.ca</a>'
    ].filter(Boolean).join('');
  }
  function renderStep(step, i) {
    return `<section class="step" id="step-${i+1}" aria-labelledby="title-${step.id}" tabindex="-1">
      <div class="step-heading"><span class="number">${number(i + 1)}</span><h2 id="title-${step.id}">${step.title}</h2></div>
      ${body(step)}
      <label class="check"><input type="checkbox" value="${step.id}" aria-label="${ui.complete} · ${step.title}"><span>${ui.complete}</span></label>
    </section>`;
  }
  const shortList = guide.steps.map((step, i) => [number(i + 1), step.nav, 'step-' + (i + 1)]);
  if (guide.extra) shortList.push(['↓', ui.download, 'download']);
  const languageLink = guideLink(guide.id, fr ? 'en' : 'fr', competition);
  const currentCompetition = video ? '' : competitions[competition].label[lang];

  document.documentElement.lang = lang + '-CA';
  document.title = [guide.title, guide.name, currentCompetition || 'LS PRO'].join(' | ');
  $('meta[name="description"]').content = guide.intro;
  $('.skip').textContent = ui.skip;
  $('#tools').innerHTML = `<a class="home-link" href="./">${back}<span>${ui.home}</span></a>
    <a id="language" lang="${fr ? 'en' : 'fr'}" hreflang="${fr ? 'en' : 'fr'}" href="${languageLink}">${fr ? 'English' : 'Français'}</a>`;
  $('#intro').innerHTML = `<div>
    <p class="kicker">${guide.name} &nbsp;·&nbsp; ${ui.season}</p>
    <h1>${guide.title}</h1><p class="description">${guide.intro}</p>
    </div>${link(guide.portal, 'primary')}`;
  $('#main').className = 'wrap layout';
  $('#main').innerHTML = `
    <aside>
      ${video ? '' : `<label class="small-title" for="competition">${ui.competition}</label>
      <select id="competition">${Object.entries(competitions).map(([key, item]) =>
        `<option value="${key}" ${key === competition ? 'selected' : ''}>${item.label[lang]}</option>`).join('')}</select>`}
      <p class="scope">${guide.scope}</p>
      <div class="sidebar-tools">
        <div class="tracker">
          <div class="tracker-heading"><strong>${ui.yourProgress}</strong><span id="count" aria-live="polite"></span></div>
          <progress id="progress" aria-label="${ui.yourProgress}" max="${guide.steps.length}" value="0"></progress>
        </div>
        <nav aria-label="${ui.nav}">${shortList.map(([n,t,id]) => `<a href="#${id}"><span>${n}</span>${t}</a>`).join('')}</nav>
        <select id="jump" aria-label="${ui.jump}"><option value="">${ui.jump}</option>${shortList.map(([n,t,id]) =>
          `<option value="${id}">${n} · ${t}</option>`).join('')}</select>
        <div class="tool-row"><button type="button" id="print">${printer} ${ui.print}</button><button type="button" id="reset">${ui.reset}</button></div>
        <p class="storage">${ui.progress}</p>
      </div>
    </aside>
    <div class="content">
      <p class="print-scope">${currentCompetition ? currentCompetition + ' · ' : ''}${guide.scope}</p>
      ${guide.deadline ? `<div class="deadline"><strong>${guide.deadline[0]}</strong><div><b>${guide.deadline[1]}</b><p>${guide.deadline[2]}</p><a class="file-jump" href="#download">${ui.shortcut} ↓</a></div></div>` : ''}
      ${guide.steps.map(renderStep).join('')}
      <p class="finish" role="status" hidden>${guide.finish}</p>
      ${guide.extra ? `<section class="step optional" id="download" tabindex="-1">
        <p class="kicker">${guide.extra.label}</p><h2>${guide.extra.title}</h2>${body(guide.extra)}
      </section>` : ''}
      <section class="resources"><h2>${ui.help}</h2>
        <div>${guide.links.map(k => link(resources[lang][k])).join('')}</div>
        <p>${guide.source}</p>
      </section>
      <a class="related" href="${guideLink(video ? 'spordle' : 'sportsai', lang)}"><div><small>${ui.related}</small>${video ? ui.switchTeam : ui.switchVideo}</div>${icon('M4 12h16m-7-7 7 7-7 7', 22)}</a>
    </div>
    <dialog aria-labelledby="image-description"><div class="dialog-top"><p id="image-description"></p>
    <button type="button" id="close">${ui.close} ×</button></div><div class="large-shot"></div></dialog>`;
  $('#footer').innerHTML = `<a href="./">${ui.home}</a><strong>LS PRO · Soccer Québec</strong><a href="#intro">${ui.top} ↑</a>`;

  // The same checklist works in either language. Separate scopes keep Cup and league progress independent.
  const key = 'lspro:2027:v1:' + (video ? 'sportsai' : 'spordle:' + competition);
  const storageError = () => { $('.storage').textContent = ui.failed; };
  let saved = [];
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(value)) saved = value;
  } catch { storageError(); }

  function progress(write) {
    const complete = checkboxes.filter(box => box.checked).map(box => box.value);
    $('#count').textContent = complete.length + ' / ' + checkboxes.length;
    $('#progress').value = complete.length;
    $('.finish').hidden = complete.length !== checkboxes.length;
    $('#reset').disabled = !complete.length;
    checkboxes.forEach((box, index) => {
      box.closest('.step').classList.toggle('done', box.checked);
      $('nav a[href="#step-' + (index + 1) + '"]').classList.toggle('done', box.checked);
    });
    if (write) {
      try { localStorage.setItem(key, JSON.stringify(complete)); } catch { storageError(); }
    }
  }

  for (const box of document.querySelectorAll('.check input')) {
    box.checked = saved.includes(box.value);
    checkboxes.push(box);
    box.addEventListener('change', () => progress(true));
  }
  progress(false);
  $('#reset').addEventListener('click', () => {
    if (!window.confirm(ui.resetAsk)) return;
    checkboxes.forEach(box => { box.checked = false; });
    progress(true);
  });
  $('#print').addEventListener('click', () => window.print());

  $('#competition')?.addEventListener('change', e => {
    location.assign(guideLink('spordle', lang, e.target.value));
  });
  $('#jump').addEventListener('change', e => {
    if (e.target.value) location.hash = e.target.value;
    e.target.value = '';
  });
  const anchors = shortList.map(([, , id]) => '#' + id);
  function syncSection() {
    const hash = anchors.includes(location.hash) ? location.hash : '';
    $('#language').href = languageLink + hash;
    for (const anchor of document.querySelectorAll('nav a')) {
      if (anchor.hash === hash) anchor.setAttribute('aria-current', 'location');
      else anchor.removeAttribute('aria-current');
    }
  }
  syncSection();
  window.addEventListener('hashchange', syncSection);
  if (anchors.includes(location.hash)) {
    const section = $(location.hash);
    document.fonts.ready.then(() => {
      if ('#' + section.id === location.hash) section.scrollIntoView({behavior: 'instant'});
    });
  }
  $('#language').addEventListener('click', () => {
    const visible = anchors.find(hash => {
      const rect = $(hash).getBoundingClientRect();
      return rect.top < innerHeight * 0.4 && rect.bottom > 0;
    });
    if (window.scrollY > 120 && visible) $('#language').href = languageLink + visible;
  });

  const dialog = $('dialog');
  for (const trigger of document.querySelectorAll('.shot button')) {
    trigger.addEventListener('click', () => {
      const shot = trigger.closest('figure');
      $('#image-description').textContent = shot.querySelector('figcaption span').textContent;
      $('.large-shot').replaceChildren(shot.querySelector('svg').cloneNode(true));
      dialog.showModal();
    });
  }
  $('#close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

  $('#copy')?.addEventListener('click', async e => {
    const button = e.currentTarget;
    try {
      await navigator.clipboard.writeText($('#invite-email').textContent);
      button.textContent = ui.copied;
    } catch {
      const range = document.createRange();
      range.selectNodeContents($('#invite-email'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = ui.copyFail;
    }
  });
})();

