(() => {
  'use strict';
  const params = new URLSearchParams(location.search);

  // Text is the source of truth. Where Industry isn't installed, use the finished
  // heading composition for this page only. Body copy and controls stay live text.
  async function useIndustryTitles(page) {
    if (!document.fonts || !window.ResizeObserver || !window.fetch) return;
    const home = page === 'home';
    const weights = home ? [400,500,600,700] : [700,800];
    const present = new Set();
    await Promise.all(weights.map(async weight => {
      try {
        const faces = await document.fonts.load(weight + ' 1em "LS PRO Industry"', 'Équipe');
        if (faces.some(face => face.status === 'loaded')) present.add(weight);
      } catch { /* Local fonts can be missing or disabled. */ }
    }));
    if (weights.every(w => present.has(w))) return;
    const response = await fetch('assets/titles/headings-' + page + '.svg?v=2027.19', {mode:'same-origin',credentials:'omit',referrerPolicy:'no-referrer'});
    if (!response.ok) return;
    const data = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
    const titles = new Map();
    const key = (weight, text) => weight + '/' + text.trim().replace(/\s+/g, ' ');
    for (const group of data.querySelectorAll('defs > g')) {
      const name = group.querySelector('title')?.textContent;
      const path = group.querySelector('path')?.getAttribute('d');
      const width = Number(group.dataset.width);
      const height = Number(group.dataset.height);
      if (!name || !path || !(width > 0 && height > 0)) continue;
      const id = key(group.dataset.weight, name);
      const options = titles.get(id) || [];
      options.push({width:width / 1000, height:height / 1000, path, offset:group.querySelector('path').getAttribute('transform')});
      titles.set(id,options);
    }
    if (!titles.size) return;
    const selector = home
      ? '.cover h3, .cover h3 span, .cover p, .directory-title > [lang=en], .choice .entry > div, .library-files .file-label > span, .finder-trigger span'
      : '.step-heading h2, .optional h2, #rule-title, #help-label, #help-contact, .deadline strong, .play-movie strong';
    const ns = 'http://www.w3.org/2000/svg';
    const records = [];
    for (const host of document.querySelectorAll(selector)) {
      const weight = Number(getComputedStyle(host).fontWeight);
      if (present.has(weight)) continue;
      for (const text of [...host.childNodes]) {
        if (text.nodeType !== Node.TEXT_NODE || !text.textContent.trim()) continue;
        const name = text.textContent.trim();
        const layouts = titles.get(key(weight,name));
        if (!layouts) continue;
        const box = document.createElement('span');
        const copy = document.createElement('span');
        box.className = 'title-layout';
        copy.className = 'title-text';
        copy.textContent = name;
        const artwork = document.createElementNS(ns, 'svg');
        const outline = document.createElementNS(ns, 'path');
        artwork.setAttribute('aria-hidden','true');
        artwork.setAttribute('focusable','false');
        artwork.setAttribute('fill','currentColor');
        artwork.append(outline);
        box.append(copy,artwork);
        const before = text.textContent.match(/^\s*/)[0];
        const after = text.textContent.match(/\s*$/)[0];
        text.replaceWith(before,box,after);
        // Measure independent containers, never a title that sizes itself to its text.
        const fluid = host.matches('.step-heading h2, .optional h2, #rule-title, .entry > div, .file-label > span, .finder-trigger span, .cover p, .play-movie strong');
        records.push({box,copy,artwork,outline,name,layouts,host,fluid});
      }
    }
    if (!records.length) return;
    function fit() {
      const selections = records.map(({host,fluid,layouts,name,copy}) => {
        if (name !== copy.textContent) return null;
        const em = parseFloat(getComputedStyle(host).fontSize);
        const space = fluid ? host.getBoundingClientRect().width / em : Infinity;
        return layouts.find(l => l.width <= space + .01) ||
          layouts.find(l => l.width * .93 <= space) || null;
      });
      records.forEach((record,index) => {
        const next = selections[index];
        if (record.current === next) return;
        record.current = next;
        const {box,artwork,outline} = record;
        box.classList.toggle('composed',!!next);
        if (!next) return;
        artwork.setAttribute('viewBox','0 0 ' + Math.round(next.width * 1000) + ' ' + Math.round(next.height * 1000));
        artwork.setAttribute('width',next.width+'em');
        artwork.setAttribute('height',next.height+'em');
        outline.setAttribute('d',next.path);
        outline.setAttribute('transform',next.offset);
      });
    }
    fit();
    let frame;
    function update() {
      if (!frame) frame = requestAnimationFrame(() => { frame = null; fit(); });
    }
    const sizing = new ResizeObserver(update);
    const translation = new MutationObserver(update);
    for (const {host,copy,fluid} of records) {
      if (fluid) sizing.observe(host);
      translation.observe(copy,{subtree:true,characterData:true,childList:true});
    }
    window.addEventListener('resize',update,{passive:true});
    document.fonts.ready.then(update);
  }


  function watchArt(root) {
    for (const img of root.querySelectorAll('.art img')) {
      const restore = () => img.parentElement.classList.add('plain');
      img.addEventListener('error', restore, {once:true});
      if (img.complete && !img.naturalWidth) restore();
    }
  }
  function setupHub() {
    watchArt(document);
    setupFinder();
    setupPhotos();
    useIndustryTitles('home').catch(() => {});
  }

  function setupPhotos() {
    const header = document.querySelector('.masthead');
    const controls = header.querySelector('.slides');
    const finder = document.getElementById('finder');
    const toggle = controls.querySelector('.slide-toggle');
    const count = controls.querySelector('.counter');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const saving = !!navigator.connection?.saveData;
    // Vertical focal points for the season photos, in percent of available crop.
    const framing = [45,35,21,29,16,25,23,35,28,18];
    const descriptions = [
      ['Deux coéquipiers de Laval se tapent dans la main', 'Two Laval teammates high-five'],
      ['Les joueuses soulèvent le trophée', 'Players lift the trophy'],
      ['Duel pour le ballon sous les projecteurs', 'A challenge for the ball under the floodlights'],
      ['Deux joueuses se disputent le ballon', 'Two players compete for possession'],
      ['Les capitaines se saluent avant le match', 'The captains greet each other before kickoff'],
      ['Deux adversaires suivent le jeu', 'Two opponents follow the play'],
      ['Accélération sur le terrain', 'A sprint up the field'],
      ['Les coéquipières célèbrent ensemble', 'Teammates celebrate together'],
      ['Les joueurs du CS Trident en pleine course', 'CS Trident players running together'],
      ['Les champions en rouge brandissent la coupe', 'The champions in red hold the cup aloft']
    ];
    const narration = count.querySelector('.photo-description');
    const layer = document.createElement('div');
    layer.className = 'scene';
    layer.setAttribute('aria-hidden', 'true');
    header.prepend(layer);
    let current = 0;
    let requested = 0;
    let timer;
    let version = 0;
    let inView = true;
    let paused = motion.matches || saving;
    function schedule() {
      clearTimeout(timer);
      if (!paused && !document.hidden && inView && !finder.open) {
        timer = setTimeout(() => {
          if (!finder.open && !document.hidden && inView) showPhoto(current + 1);
        }, 8000);
      }
    }
    function togglePlayback(stop) {
      paused = stop;
      controls.classList.toggle('paused', paused);
      toggle.setAttribute('aria-label', paused ? 'Lire le diaporama / Play slides' : 'Mettre en pause / Pause');
      count.setAttribute('aria-live', paused ? 'polite' : 'off');
      if (paused) { version++; requested = current; }
      schedule();
    }
    async function showPhoto(index, direction = 1, attempts = 0) {
      clearTimeout(timer);
      requested = (index + framing.length) % framing.length;
      const next = requested;
      const token = ++version;
      if (next === current && layer.childElementCount) return schedule();
      const image = new Image();
      image.alt = '';
      image.decoding = 'async';
      if (!layer.childElementCount) image.fetchPriority = 'high';
      image.style.objectPosition = '50% ' + framing[next] + '%';
      image.src = 'assets/season/' + String(next + 1).padStart(2,'0') + '.webp';
      try {
        await image.decode();
      } catch {
        if (token !== version) return;
        if (attempts + 1 >= framing.length || (layer.childElementCount && attempts + 2 >= framing.length)) {
          return togglePlayback(true);
        }
        return showPhoto(next + direction, direction, attempts + 1);
      }
      if (token !== version) return;
      current = next;
      const old = layer.lastElementChild;
      // Keep the old frame visible until its replacement has completely faded in.
      layer.append(image);
      if (old && !motion.matches) {
        const animation = image.animate?.([{opacity:0},{opacity:1}], {duration:1150,easing:'ease-in-out'});
        if (animation) animation.finished.then(() => old.remove(), () => old.remove());
        else old.remove();
      } else old?.remove();
      count.querySelector('b').textContent = String(current + 1).padStart(2,'0');
      const english = document.createElement('span');
      english.lang = 'en';
      english.textContent = descriptions[current][1];
      narration.replaceChildren(' · ' + descriptions[current][0] + ' / ', english);
      controls.hidden = false;
      schedule();
    }
    function stepBy(offset) {
      const next = requested + offset;
      togglePlayback(true);
      showPhoto(next, offset);
    }
    controls.querySelector('.slide-prev').addEventListener('click', () => stepBy(-1));
    controls.querySelector('.slide-next').addEventListener('click', () => stepBy(1));
    toggle.addEventListener('click', () => togglePlayback(!paused));
    motion.addEventListener('change', () => { if (motion.matches) togglePlayback(true); });
    document.addEventListener('visibilitychange', schedule);
    finder.addEventListener('close', schedule);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        schedule();
      }).observe(header);
    }
    togglePlayback(paused);
    showPhoto(0);
  }

  // Only search links already available here. Never store the query or put it in the URL.
  function setupFinder() {
    const finder = document.getElementById('finder');
    const open = document.querySelector('.finder-trigger');
    const input = finder.querySelector('input');
    const list = document.getElementById('find-list');
    const status = document.getElementById('find-status');
    const words = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
      .replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,' ').trim();
    const hints = {
      spordle:'inscription registration créer create équipe team member joueur personnel coach chandail saison coupe cup nom name cahier roster',
      sportsai:'Veo Sports AI PlayLab 48 h filmer télécharger download match',
      play:'signer signature feuille match scoresheet line up play alignement lineup',
      matchday:'horaire temps heure coup envoi kickoff countdown schedule',
      approval:'association cahier roster approbation validation statut status',
      discipline:'carton rouge jaune red yellow double expulsion 24 h suspension jotform',
      faq:'aide aide aux clubs dépannage troubleshooting help questions answers'
    };
    const records = [];
    const fold = element => [...element.childNodes].map(child => child.nodeType === 3 ? child.textContent : fold(child)).join(' ').replace(/\s+/g,' ').trim();
    function addRecord(label, links, extra) {
      const caption = document.createElement('h3');
      caption.textContent = label;
      const section = document.createElement('section');
      section.append(caption, ...links);
      list.append(section);
      records.push({section, index:words([label, extra, ...links.map(fold)].join(' '))});
    }
    for (const card of document.querySelectorAll('article.choice')) {
      const links = [...card.querySelectorAll('a.entry')].map(a => a.cloneNode(true));
      const guideId = new URL(links[0].href).searchParams.get('guide');
      const name = card.querySelector('h3');
      addRecord(name.querySelector('img[alt]:not([alt=""])')?.alt || fold(name), links, hints[guideId]);
    }
    for (const file of document.querySelectorAll('.library-files a.file-link, .open-library')) {
      const link = file.cloneNode(true);
      link.className = 'result-file';
      link.removeAttribute('aria-describedby');
      link.querySelector('.file-top')?.remove();
      link.querySelector('.file-symbol')?.remove();
      if (!link.querySelector('.new-window')) link.append(file.querySelector('.new-window').cloneNode(true));
      addRecord('SharePoint', [link], 'documents fichiers files pdf ' + fold(file));
    }
    const empty = document.createElement('p');
    empty.append('Aucun résultat. Essayez un autre mot.');
    const en = document.createElement('span');
    en.lang = 'en';
    en.textContent = 'No results. Try another word.';
    empty.append(en);
    list.append(empty);
    function filter() {
      const keys = words(input.value).split(' ').filter(Boolean);
      let total = 0;
      for (const record of records) {
        record.section.hidden = !keys.every(word => record.index.includes(word));
        if (!record.section.hidden) total++;
      }
      empty.hidden = total !== 0;
      status.textContent = total + (total === 1 ? ' résultat / result' : ' résultats / results');
      list.scrollTop = 0;
    }
    function launch() {
      if (finder.open) return;
      input.value = '';
      filter();
      finder.showModal();
      input.focus({preventScroll:true});
    }
    open.querySelector('kbd').textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K';
    open.addEventListener('click', launch);
    open.hidden = false;
    finder.querySelector('.find-close').addEventListener('click', () => finder.close());
    finder.addEventListener('click', e => {
      if (e.target === finder || e.target.closest('a')) finder.close();
    });
    input.addEventListener('input', filter);
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        finder.close();
      }
    });
    document.addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        launch();
      }
    });
  }


  if (!['guide', 'lang', 'competition'].some(key => params.has(key)) && !/^#step-\d+$/.test(location.hash)) {
    setupHub();
    return;
  }
  document.body.classList.add('reading');

  const lang = params.get('lang') === 'en' ? 'en' : 'fr';
  const fr = lang === 'fr';
  const ui = interfaceText[lang];
  const video = ['sportsai', 'sports-ai', 'playlab'].includes(params.get('guide'));
  const competition = ['cups', 'senior', 'masters'].includes(params.get('competition')) ? 'cups' : 'lspro';
  const topic = params.get('guide');
  const guide = video ? sportsGuide(lang)
    : topic === 'approval' ? approvalGuide(lang)
    : topic === 'play' ? playGuide(lang)
    : topic === 'matchday' ? matchGuide(lang)
    : topic === 'discipline' ? disciplineGuide(lang)
    : topic === 'faq' ? faqGuide(lang,competition) : spordleGuide(lang, competition);
  const naming = teamNaming[lang];
  const registration = guide.id === 'spordle';
  const faq = guide.id === 'faq';
  const nextId = {spordle:'approval', approval:'play', play:'matchday', matchday:'sportsai', sportsai:'discipline', discipline:'spordle', faq:'spordle'}[guide.id];
  const extraId = guide.extra?.anchor || 'download';
  const introHint = guide.hint || (video ? ui.screenHelp : registration ? ui.videoHelp : '');
  const illustration = fr ? 'Démonstration illustrée' : 'Illustrated demonstration';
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
    if ((id === 'spordle' && key) || (id === 'faq' && key === 'cups')) dest.set('competition', key);
    return '?' + dest.toString();
  }
  function link([label, href], classes = '') {
    const isMail = href.startsWith('mailto:');
    const target = isMail ? '' : ' target="_blank" rel="noopener noreferrer"';
    return `<a class="out ${classes}" href="${href}"${target}>${label}${external}</a>`;
  }
  function figure([key, text]) {
    const [file, width, height, x, y, w, h] = screenshots[key];
    return `<figure class="shot ${key}">
      <button type="button" class="preview" aria-label="${ui.expand} · ${text}" aria-haspopup="dialog">
        <svg role="img" aria-label="${text}" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">
          <image width="${width}" height="${height}" href="assets/${file}"/>
        </svg>
      </button>
      <figcaption><span>${text}</span><button class="enlarge" type="button" aria-haspopup="dialog">${enlarge} ${ui.expand}</button></figcaption>
    </figure>`;
  }
  function annotated(key) {
    const {size:[width,height], parts, [lang]:caption} = examples[key];
    // Draw the callouts over the approved crops.
    const group = parts.map(([stem,w,h,x,y,markers]) => `
      <g transform="translate(${x},${y})">
        <rect x="-1" y="-1" width="${w+2}" height="${h+2}" fill="white" stroke="#c5d2de" rx="5"/>
        <image width="${w}" height="${h}" href="assets/screens/${stem}.jpg"/>
        ${markers.map(([mx,my,mw,mh])=>`<g fill="none">
          <rect x="${mx}" y="${my}" width="${mw}" height="${mh}" rx="6" stroke="#141a55" stroke-width="5"/>
          <rect x="${mx}" y="${my}" width="${mw}" height="${mh}" rx="6" stroke="#f0c982" stroke-width="3"/>
        </g>`).join('')}
      </g>`).join('');
    return `<figure class="shot walkthrough-shot">
      <button type="button" class="preview" aria-label="${ui.expand} · ${caption}" aria-haspopup="dialog">
        <svg role="img" aria-label="${caption}" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
          ${group}
        </svg>
      </button>
      <figcaption><span>${caption}</span><button class="enlarge" type="button" aria-haspopup="dialog">${enlarge} ${ui.expand}</button></figcaption>
    </figure>`;
  }
  function movie(id) {
    const {time:{[lang]:time},demo,[lang]:[title,...cues]} = walkthroughs[id];
    const version = ['players', 'staff', 'roster'].includes(id) ? '?v=2027.14'
      : ['details', 'review', 'cups'].includes(id) ? '?v=2027.9' : '';
    const src = 'assets/walkthroughs/' + id + '-' + lang + '.mp4' + version;
    return `<figure class="movie" id="video-${id}">
      <div class="movie-frame demo">
        <video controls playsinline preload="none" width="1280" height="720" aria-label="${title}" aria-describedby="notes-${id}" src="${src}">
          <a href="${src}">${title}</a>
        </video>
        <button type="button" class="play-movie" aria-label="${ui.play} · ${title} · ${time} s">
          <strong><small>${demo ? illustration : 'Spordle ID'}</small>${title}</strong>
          <span>${icon('M8 5v14l11-7z',24)} ${ui.play} <small>${time} s</small></span>
        </button>
        <button class="exit-player" type="button" hidden aria-label="${fr?'Quitter le plein écran':'Exit full screen'}" title="${fr?'Quitter le plein écran':'Exit full screen'}">×</button>
      </div>
      <figcaption><b>${title}${demo ? ` <small>· ${illustration}</small>` : ''}</b>
        <button type="button" class="fullscreen" aria-label="${ui.full} · ${title}">${enlarge} ${ui.full}</button>
      </figcaption>
      <details id="notes-${id}"><summary>${ui.textVersion}</summary>
        <ol>${cues.map(line => `<li>${line}</li>`).join('')}</ol><a class="clip-link" href="${src}" target="_blank" rel="noopener">${ui.openClip} ${external}</a></details>
      <div class="movie-error" hidden role="status">${ui.error} <a href="${src}" target="_blank" rel="noopener">${ui.openClip}</a></div>
    </figure>`;
  }
  function extraViews(groups) {
    return groups.map(([title,info,...keys])=>`<details class="also">
      <summary>${title}</summary><p>${info}</p>${keys.map(annotated).join('')}
    </details>`).join('');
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
  function clockForm() {
    return `<div class="times">
      <label>${fr?'Ligue':'Division'}<select id="division">${Object.keys(matchTiming).map(k=>`<option>${k}</option>`).join('')}</select></label>
      <label>${fr?'Coup d’envoi':'Kickoff'}<input id="kickoff" type="time" value="19:00" required></label>
      <p id="time-note">${fr ? 'Exemple pour un coup d’envoi à 19 h. Modifiez l’heure selon votre horaire.' : 'Example for a 7 pm kickoff. Change the time to match your schedule.'}</p>
    </div>
    <table class="countdown"><caption aria-live="polite"></caption>
      <thead><tr><th scope="col">${fr?'Heure locale':'Local time'}</th><th scope="col">${fr?'Déroulement':'Event'}</th></tr></thead>
      <tbody></tbody></table>`;
  }
  function updateClock() {
    const value = $('#kickoff').value;
    const division = $('#division').value;
    const table = $('.countdown');
    $('#time-note').textContent = value ? (fr ? 'Heure locale du site de match. Vérifiez le protocole officiel de la rencontre.' : 'Use the local time at the venue. Check the official game protocol.')
      : (fr ? 'Entrez une heure de coup d’envoi.' : 'Enter a kickoff time.');
    table.hidden = !value;
    if (!value) return;
    const [hh,mm] = value.split(':').map(Number);
    const date = hh*3600+mm*60;
    $('table.countdown caption').textContent = division+' · '+(fr?'Coup d’envoi à ':'Kickoff at ')+value;
    $('table.countdown tbody').innerHTML = matchEvents(division).map(([before,f,e])=>{
      const seconds = date - before*60;
      const time = (seconds+86400)%86400;
      const prev = seconds<0 ? (fr?'la veille':'previous day') : '';
      const local = number(Math.floor(time/3600))+':'+number(Math.floor(time/60)%60)+(time%60 ? ':30' : '');
      const offset = before === 0.5 ? '−30 s' : before ? '−'+Math.floor(before)+(before%1 ? ' min 30 s' : ' min') : (fr?'Début':'Start');
      return `<tr><th scope="row">${local}${prev ? '<small>'+prev+'</small>' : ''}<small>${offset}</small></th><td>${fr?f:e}</td></tr>`;
    }).join('');
  }
  const helpTitle = fr ? 'Dépannage Spordle' : 'Spordle troubleshooting';
  const helpLabel = key => helpLabels[key][fr ? 0 : 1];
  function helpLinks(keys) {
    return keys.map(key => `<a href="#issue-${key}">${helpLabel(key)}</a>`).join('');
  }
  function helpSearch() {
    const searchIcon = icon('M17 17l4 4M19 10.5A8.5 8.5 0 1 1 2 10.5a8.5 8.5 0 0 1 17 0',21);
    return `<section class="help-search" role="search" aria-labelledby="help-label">
      <div class="search-top"><h2><label id="help-label" for="search">${fr?'Rechercher dans la FAQ':'Search the FAQ'}</label></h2>
      <span id="results" role="status" aria-atomic="true"></span></div>
      <div class="search-bar">${searchIcon}
        <input type="search" id="search" placeholder="${fr?'Joueur, signature…':'Player, signature…'}" maxlength="100" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="privacy">
        <button type="button" id="clear-search" hidden>${fr?'Effacer':'Clear'}</button>
      </div>
      <p id="privacy">${fr?'Recherche sur cet appareil. Évitez les noms et les numéros de membre.':'Search stays on this device. Leave out names and member numbers.'}</p>
      <div class="shortcuts"><h3>${helpTitle}</h3>
        <div>${helpLinks(['member','roster-lock','play-access','sign'])}</div>
      </div>
      <p id="no-results" hidden>${fr?'Essayez un seul mot, comme « chandail » ou « gardien », ou effacez la recherche pour voir toutes les questions.':'Try a single word like “jersey” or “goalkeeper”, or clear the search to see all questions.'}</p>
    </section>`;
  }
  function question([q,a,key,source,screen]) {
    if (!faq) return `<details class="also question"><summary>${q}</summary><p>${a}</p></details>`;
    const article = source && resources[lang][source];
    return `<details class="also question" id="issue-${key}"><summary>${q}</summary>
      <p>${a}</p>
      ${screen ? annotated(screen) : ''}
      <div class="answer-tools">
        ${article ? link(['Spordle · '+article[0],article[1]]) : ''}
        <button type="button" class="copy-answer">${copy}<span aria-live="polite">${fr?'Copier le lien':'Copy link'}</span></button>
      </div>
    </details>`;
  }
  function supportInfo() {
    return `<section class="help-contact" aria-labelledby="help-contact">
      <h2 id="help-contact">${fr?'Le problème persiste ?':'Still stuck?'}</h2>
      <p>${fr?'Pour un dossier de membre ou un droit d’accès, communiquez en privé avec votre club. Pour un problème technique, écrivez à':'For member records or permissions, contact your club privately. For a technical issue, email'} <a href="mailto:support@spordle.com">support@spordle.com</a>.</p>
      <p>${fr?'Indiquez le club, la saison, le numéro du match si pertinent, l’étape et le message d’erreur. Masquez les renseignements personnels sur toute capture. Ne transmettez jamais de mot de passe ni de code de vérification.':'Include your club, season, game number if relevant, the step and the error message. Hide personal details in any screenshot. Never share passwords or verification codes.'}</p>
    </section>`;
  }
  function body(step) {
    const jump = step.jump;
    return [
      step.intro && `<p>${step.intro}</p>`,
      step.items && `<ol>${step.items.map(item => `<li>${item}</li>`).join('')}</ol>`,
      step.access && permissions(step.access),
      step.clock && clockForm(),
      step.qa && step.qa.map(question).join(''),
      step.figure?.[0] === 'names' && figure(step.figure),
      step.fields && fieldTable(step),
      step.photos && `<div class="screens originals ${step.photos.length === 2 ? 'pair' : ''}">${step.photos.map(figure).join('')}</div>`,
      step.screens && `<div class="screens ${step.screens.length === 2 ? 'pair' : ''}">${step.screens.map(annotated).join('')}</div>`,
      step.paired && `<div class="screens pair">${step.paired.map(annotated).join('')}</div>`,
      jump && `<p class="note">${jump[0]} ${jump[1]} <a href="#step-${jump[3]}">${jump[2]}</a>.</p>`,
      step.movies && step.movies.map(movie).join(''),
      step.figure && step.figure[0] !== 'names' && `<details class="also legacy"><summary>${ui.menuShot}</summary>${figure(step.figure)}</details>`,
      step.more && extraViews(step.more),
      step.tip && `<p class="note">${step.tip}</p>`,
      step.action && link(step.action, 'action'),
      step.action?.[1] === portals.help && '<a class="mail" href="mailto:info@sportsai.ca">info@sportsai.ca</a>'
    ].filter(Boolean).join('');
  }
  function renderStep(step, i) {
    return `<section class="step" id="step-${i+1}" aria-labelledby="title-${step.id}" tabindex="-1">
      <div class="step-heading"><span class="number">${number(i + 1)}</span><h2 id="title-${step.id}">${step.title}</h2></div>
      ${i === 0 && introHint ? `<p class="media-hint">${introHint}</p>` : ''}
      ${body(step)}
      ${faq ? '' : `<label class="check"><input type="checkbox" value="${step.id}" aria-label="${ui.complete} · ${step.title}"><span>${ui.complete}</span></label>`}
    </section>`;
  }
  const shortList = guide.steps.map((step, i) => [number(i + 1), step.nav, 'step-' + (i + 1)]);
  if (guide.extra) shortList.push(['↓', guide.extra.nav || ui.download, extraId]);
  const languageLink = guideLink(guide.id, fr ? 'en' : 'fr', competition);
  const currentCompetition = registration ? competitions[competition].label[lang] : '';

  document.documentElement.lang = lang + '-CA';
  document.title = [guide.title, guide.name, currentCompetition || 'LS PRO'].join(' | ');
  $('meta[name="description"]').content = guide.intro;
  $('.skip').textContent = ui.skip;
  $('#tools').innerHTML = `<a class="home-link" href="./#guides">${back}<span>${ui.home}</span></a>
    <a id="language" lang="${fr ? 'en' : 'fr'}" hreflang="${fr ? 'en' : 'fr'}" href="${languageLink}">${fr ? 'English' : 'Français'}</a>`;
  // The fixed artwork uses Industry Black. Keep the title text for assistive technology, print and asset failures.
  const displays = {
    spordle: [[9958, 928], [8118, 928]],
    approval: [[11272, 1952], [7196, 1952]],
    play: [[6950, 1952], [8665, 928]],
    matchday: [[7421, 928], [5421, 928]],
    sportsai: [[8335, 1952], [6849, 1952]],
    discipline: [[8984, 1952], [10710, 928]],
    faq: [[10240, 928], [9285, 1952]],
  };
  const [tw, th] = displays[guide.id][fr ? 0 : 1];
  // Carry the directory's artwork into the guide before replacing the directory.
  const guideCard = document.querySelector('.choice a[href^="?guide=' + guide.id + '&"]')?.closest('.choice');
  const guideArt = guideCard?.querySelector('.cover > img, .cover > svg');
  document.body.dataset.guide = guide.id;
  const heroAction = guide.portal ? link(guide.portal, 'primary')
    : faq ? '<a href="#search" class="out primary">' + (fr ? 'Rechercher' : 'Search') + icon('M17 17l4 4M19 10.5A8.5 8.5 0 1 1 2 10.5a8.5 8.5 0 0 1 17 0') + '</a>'
    : '<a href="#step-2" class="out primary">' + (fr ? 'Calculer le décompte' : 'Match countdown') + icon('M12 4v16m-6-6 6 6 6-6') + '</a>';
  $('#intro').innerHTML = `<div>
    <p class="kicker">${guide.name} &nbsp;·&nbsp; ${ui.season}</p>
    <h1><span class="art" style="--width:${tw/1000}em"><img src="assets/titles/${guide.id}-${lang}.svg" width="${tw}" height="${th}" alt=""><span>${guide.title}</span></span></h1><p class="description">${guide.intro}</p>
    </div>${heroAction}`;
  if (guideArt) {
    guideArt.classList.add('guide-art');
    guideArt.setAttribute('aria-hidden','true');
    $('#intro').append(guideArt);
  }
  watchArt($('#intro'));
  $('#main').className = 'wrap layout';
  $('#main').innerHTML = `
    <aside class="panel">
      <label class="small-title" for="guide-picker">Guide</label>
      <select id="guide-picker">${Object.entries(guideNames).filter(([id]) => faq || id !== 'faq').map(([id,name])=>
        `<option value="${id}" ${id===guide.id?'selected':''}>${name[lang]}</option>`).join('')}</select>
      ${!registration ? '' : `<label class="small-title" for="competition">${ui.competition}</label>
      <select id="competition">${Object.entries(competitions).map(([key, item]) =>
        `<option value="${key}" ${key === competition ? 'selected' : ''}>${item.label[lang]}</option>`).join('')}</select>`}
      <p class="scope">${guide.scope}</p>
      <div class="sidebar-tools">
        ${faq ? '' : `<div class="tracker">
          <div class="tracker-heading"><strong>${ui.yourProgress}</strong><span id="count" aria-live="polite"></span></div>
          <progress id="progress" aria-label="${ui.yourProgress}" max="${guide.steps.length}" value="0"></progress>
        </div>`}
        <nav aria-label="${ui.nav}">${shortList.map(([n,t,id]) => `<a href="#${id}"><span>${n}</span>${t}</a>`).join('')}</nav>
        <select id="jump" aria-label="${ui.jump}"><option value="">${ui.jump}</option>${shortList.map(([n,t,id]) =>
          `<option value="${id}">${n} · ${t}</option>`).join('')}</select>
        <div class="tool-row"><button type="button" id="print">${printer} ${ui.print}</button>${faq ? '' : `<button type="button" id="reset">${ui.reset}</button>`}</div>
        ${faq ? '' : `<p class="storage">${ui.progress}</p>`}
      </div>
    </aside>
    <div class="content">
      <p class="print-scope">${currentCompetition ? currentCompetition + ' · ' : ''}${guide.scope}</p>
      ${registration ? `<section class="name-rule" aria-labelledby="rule-title">
        <h2 id="rule-title">${naming.title}</h2>
        <p>${naming.display}</p>
        <p>${naming.sample}</p>
        <dl>${naming.fields.map(field => `<div><dt>${field}</dt><dd>${teamNaming.example}</dd></div>`).join('')}</dl>
        <a href="#step-3">${naming.link} ↓</a>
      </section>` : ''}
      ${guide.deadline ? `<div class="deadline"><strong>${guide.deadline[0]}</strong><div><b>${guide.deadline[1]}</b><p>${guide.deadline[2]}</p>${guide.extra ? `<a class="file-jump" href="#download">${ui.shortcut} ↓</a>` : ''}</div></div>` : ''}
      ${faq ? helpSearch() : ''}
      ${guide.steps.map(renderStep).join('')}
      ${faq ? supportInfo() : ''}
      ${faq ? '' : `<p class="finish" role="status" hidden>${guide.finish}</p>`}
      ${guide.extra ? `<section class="step optional" id="${extraId}" tabindex="-1">
        <p class="kicker">${guide.extra.label}</p><h2>${guide.extra.title}</h2>${body(guide.extra)}
      </section>` : ''}
      <a class="related" href="${guideLink(nextId, lang)}"><div><small>${ui.related}</small>${guideNames[nextId][lang]}</div>${icon('M4 12h16m-7-7 7 7-7 7', 22)}</a>
    </div>
    <dialog aria-labelledby="image-description"><div class="dialog-top"><p id="image-description"></p>
    <button type="button" id="zoom" aria-pressed="false">Zoom +</button>
    <button type="button" id="close">${ui.close} ×</button></div><div class="large-shot"></div></dialog>`;
  $('#footer').innerHTML = `<a href="./#guides">${ui.home}</a><strong>LS PRO · Soccer Québec</strong><a href="#top">${ui.top} ↑</a>`;

  useIndustryTitles(guide.id + '-' + lang).catch(() => {});

  // The same checklist works in either language. Separate scopes keep Cup and league progress independent.
  const key = 'lspro:2027:v1:' + (registration ? 'spordle:' + competition : guide.id);
  const storageError = () => { if ($('.storage')) $('.storage').textContent = ui.failed; };
  let saved = [];
  try {
    const value = faq ? [] : JSON.parse(localStorage.getItem(key) || '[]');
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
  if (!faq) progress(false);
  $('#reset')?.addEventListener('click', () => {
    if (!window.confirm(ui.resetAsk)) return;
    checkboxes.forEach(box => { box.checked = false; });
    progress(true);
  });
  $('#print').addEventListener('click', () => window.print());

  const printDetails = new Set();
  window.addEventListener('beforeprint', () => {
    for (const detail of document.querySelectorAll('details.also:not(.legacy):not([open])')) {
      printDetails.add(detail);
      detail.open = true;
    }
  });
  window.addEventListener('afterprint', () => {
    for (const detail of printDetails) detail.open = false;
    printDetails.clear();
  });
  if ($('#kickoff')) {
    const example = $('#time-note').textContent;
    updateClock();
    $('#time-note').textContent = example;
    $('#kickoff').addEventListener('input', updateClock);
    $('#division').addEventListener('change', updateClock);
  }
  $('#guide-picker').addEventListener('change', e => {
    location.assign(guideLink(e.target.value,lang));
  });
  $('#competition')?.addEventListener('change', e => {
    const step = activeSection();
    location.assign(guideLink('spordle', lang, e.target.value) + step);
  });
  $('#jump').addEventListener('change', e => {
    if (e.target.value) location.hash = e.target.value;
    e.target.value = '';
  });
  const anchors = shortList.map(([, , id]) => '#' + id);
  const chapters = anchors.map(id => $(id));
  const questions = [...document.querySelectorAll('.question[id]')];
  const currentQuestion = () => questions.find(item => '#' + item.id === location.hash);
  function activeSection() {
    const issue = currentQuestion();
    if (issue?.open && !issue.hidden) return location.hash;
    if (window.scrollY <= 120) return anchors.includes(location.hash) ? location.hash : '';
    return visibleChapter() || (anchors.includes(location.hash) ? location.hash : '');
  }
  // Use one reading position for the navigation, the step badge and language changes.
  function visibleChapter() {
    const visible = chapters.filter(section => !section.hidden);
    if (!visible.length) return '';
    const point = Math.min(innerHeight * .36, 280);
    const atEnd = window.scrollY > 0 && window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const current = atEnd ? visible.at(-1) : visible.filter(section => section.getBoundingClientRect().top <= point).at(-1);
    return '#' + (current || visible[0]).id;
  }
  function highlightStep(hash) {
    for (const anchor of document.querySelectorAll('aside nav a')) {
      const current = anchor.hash === hash;
      document.getElementById(anchor.hash.slice(1))?.classList.toggle('current',current);
      if (current) anchor.setAttribute('aria-current', 'location');
      else anchor.removeAttribute('aria-current');
    }
  }
  function syncSection() {
    const issue = currentQuestion();
    const hash = issue ? '#' + issue.closest('.step').id : anchors.includes(location.hash) ? location.hash : '';
    $('#language').href = languageLink + (issue ? location.hash : hash);
    highlightStep(hash || visibleChapter());
  }
  function revealSection() {
    const issue = currentQuestion();
    const section = issue || (anchors.includes(location.hash) && $(location.hash));
    if (section && faq) {
      resetFilter();
      if (issue) issue.open = true;
    }
    syncSection();
    if (section) document.fonts.ready.then(() => {
      if ('#' + section.id !== location.hash) return;
      if (issue) issue.querySelector('summary').focus({preventScroll:true});
      section.scrollIntoView({behavior:'instant'});
    });
  }
  function normalizeText(text) {
    return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
      .replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,' ').trim();
  }
  let resetFilter;
  if (faq) {
    const input = $('#search');
    const clear = $('#clear-search');
    const sections = [...document.querySelectorAll('.step')];
    const entries = guide.steps.flatMap(s => s.qa);
    const index = questions.map((item,i) => {
      const key = entries[i][2];
      const section = item.closest('.step').querySelector('h2');
      const heading = section.id === 'title-registration' ? 'Spordle ID'
        : section.id === 'title-play' ? 'Spordle Play' : section.textContent;
      const label = helpLabels[key]?.[fr ? 0 : 1] || '';
      const topics = normalizeText([heading,item.querySelector('summary').textContent,label,entries[i][5]].join(' '));
      const title = topics.split(' ');
      return [title, title.concat(normalizeText(item.querySelector('p').textContent).split(' '))];
    });
    const fillers = new Set((fr ? 'a au aux d de des du l la le les un une en est je mon ma et dans pour pas ne plus par que qui sur ou il y'
      : 'a am an and at do for how i in is it my of on or our the to what why').split(' '));
    function filter(value) {
      const query = normalizeText(value).split(' ').filter(Boolean);
      const terms = query.filter(w => !fillers.has(w));
      const words = terms.length ? terms : query;
      const matches = tokens => words.every(word => tokens.some(term => term.startsWith(word) ||
        (word.length > 4 && word.endsWith('s') && term === word.slice(0,-1))));
      const titlesMatch = index.some(([title]) => matches(title));
      let total = 0;
      questions.forEach((item,i) => {
        item.hidden = !matches(index[i][titlesMatch ? 0 : 1]);
        if (!item.hidden) total++;
      });
      for (const section of sections) section.hidden = !section.querySelector('.question:not([hidden])');
      clear.hidden = !value;
      $('#results').textContent = total + (total === 1 ? ' question' : ' questions');
      $('#no-results').hidden = total > 0;
      $('.shortcuts').hidden = words.length > 0;
      highlightStep(visibleChapter());
    }
    resetFilter = () => {
      input.value = '';
      filter('');
    };
    // The location contains only a guide topic, never the visitor's search.
    function remember(hash) {
      if (location.hash !== hash) history.replaceState(null, '', location.pathname + location.search + hash);
      syncSection();
    }
    input.addEventListener('input', () => {
      if (location.hash) remember('');
      filter(input.value);
    });
    clear.addEventListener('click', () => {
      resetFilter();
      input.focus();
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape' && input.value) {
        e.preventDefault();
        resetFilter();
      }
    });
    // Print the entire FAQ, even when the on-screen list is filtered.
    window.addEventListener('beforeprint', () => filter(''));
    window.addEventListener('afterprint', () => filter(input.value));
    for (const item of questions) {
      const hash = '#' + item.id;
      const summary = item.querySelector('summary');
      summary.addEventListener('click', () => {
        if (!item.open) remember(hash);
        else if (currentQuestion() === item) remember('');
      });
      const button = item.querySelector('.copy-answer');
      const label = button.querySelector('span');
      const original = label.textContent;
      let timer;
      button.addEventListener('click', async () => {
        const url = new URL(guideLink('faq',lang,competition) + hash, location.href);
        try {
          await navigator.clipboard.writeText(url.href);
          label.textContent = ui.copied;
          clearTimeout(timer);
          timer = setTimeout(() => { label.textContent = original; }, 2200);
        } catch {
          let address = item.querySelector('.answer-url');
          if (!address) {
            address = document.createElement('input');
            address.className = 'answer-url';
            address.readOnly = true;
            address.setAttribute('aria-label',ui.copyFail);
            address.value = url.href;
            item.append(address);
          }
          label.textContent = ui.copyFail;
          address.focus();
          address.select();
        }
      });
    }
    for (const jump of document.querySelectorAll('.shortcuts a, nav a')) {
      jump.addEventListener('click', () => {
        if (jump.hash === location.hash) revealSection();
        else resetFilter();
      });
    }
    filter(input.value);
  }
  revealSection();
  window.addEventListener('hashchange', revealSection);
  // Follow the visible chapter without adding entries to browser history.
  let ticking = false;
  function followProgress() {
    ticking = false;
    const hash = visibleChapter();
    const active = document.querySelector('aside nav [aria-current]');
    if ((active?.hash || '') !== hash) highlightStep(hash);
  }
  window.addEventListener('scroll', () => {
    if (!ticking) requestAnimationFrame(followProgress);
    ticking = true;
  }, {passive:true});
  window.addEventListener('resize', followProgress, {passive:true});
  $('#language').addEventListener('click', () => {
    $('#language').href = languageLink + activeSection();
  });

  // The text title and play target stay available until the user starts a clip.
  // Every clip can also be played in the native player, including on iOS.
  const players = [...document.querySelectorAll('.movie video')];
  for (const player of players) {
    const box = player.closest('.movie');
    const start = box.querySelector('.play-movie');
    const full = box.querySelector('.fullscreen');
    const report = () => { box.querySelector('.movie-error').hidden = false; };
    const play = () => {
      if (player.ended) player.currentTime = 0;
      player.play().catch(err => {
        if (err.name !== 'AbortError') report();
      });
    };
    player.controls = false;
    player.addEventListener('error', report);
    player.addEventListener('play', () => {
      players.forEach(other => { if (other !== player) other.pause(); });
      player.controls = true;
      start.hidden = true;
      box.querySelector('.movie-error').hidden = true;
    });
    player.addEventListener('ended', () => {
      if (box.classList.contains('expanded') || document.fullscreenElement || player.webkitDisplayingFullscreen) return;
      player.controls = false;
      start.hidden = false;
    });
    start.addEventListener('click', () => {
      player.controls = true;
      play();
      player.focus({preventScroll:true});
    });
    const frame = player.closest('.movie-frame');
    const closePlayer = frame.querySelector('.exit-player');
    let wasNative = false;
    function collapse() {
      if (!box.classList.contains('expanded')) return;
      box.classList.remove('expanded');
      document.documentElement.classList.remove('watching');
      closePlayer.hidden = true;
      frame.removeAttribute('role');
      frame.removeAttribute('aria-modal');
      frame.removeAttribute('aria-label');
      wasNative = false;
      if (player.ended) {
        player.controls = false;
        start.hidden = false;
      }
      full.focus({preventScroll:true});
    }
    function leave() {
      if (document.fullscreenElement === frame && document.exitFullscreen) {
        document.exitFullscreen().catch(collapse);
      } else if (document.webkitFullscreenElement === frame && document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
      collapse();
    }
    function syncFull() {
      if (document.fullscreenElement === frame || document.webkitFullscreenElement === frame) wasNative = true;
      else if (wasNative) collapse();
    }
    document.addEventListener('fullscreenchange',syncFull);
    document.addEventListener('webkitfullscreenchange',syncFull);
    closePlayer.addEventListener('click',leave);
    frame.addEventListener('keydown',e=>{
      if (!box.classList.contains('expanded')) return;
      if (e.key==='Escape') {
        e.preventDefault();
        leave();
      }
      if (e.key==='Tab' && ((e.target===closePlayer && !e.shiftKey) || (e.target===player && e.shiftKey))) {
        e.preventDefault();
        (e.shiftKey ? closePlayer : player).focus({preventScroll:true});
      }
    });
    full.addEventListener('click', async () => {
      // Keep the same playing element and its current time in embedded browsers.
      box.classList.add('expanded');
      document.documentElement.classList.add('watching');
      frame.setAttribute('role','dialog');
      frame.setAttribute('aria-modal','true');
      frame.setAttribute('aria-label',player.getAttribute('aria-label'));
      closePlayer.hidden = false;
      player.controls = true;
      if (player.paused) play();
      closePlayer.focus({preventScroll:true});
      try {
        if (frame.requestFullscreen && document.fullscreenEnabled) await frame.requestFullscreen();
        else if (frame.webkitRequestFullscreen && document.webkitFullscreenEnabled) await frame.webkitRequestFullscreen();
      } catch {
        // The full-window layout remains usable if this browser denies native full screen.
      }
    });
  }

  const dialog = $('dialog');
  for (const trigger of document.querySelectorAll('.shot button')) {
    trigger.addEventListener('click', () => {
      const shot = trigger.closest('figure');
      $('#image-description').textContent = shot.querySelector('figcaption span').textContent;
      const zoomed = shot.querySelector('svg').cloneNode(true);
      $('.large-shot').replaceChildren(zoomed);
      dialog.classList.toggle('narrow', zoomed.viewBox.baseVal.width < 560);
      dialog.classList.toggle('original', !!shot.closest('.originals'));
      dialog.classList.toggle('portrait', shot.classList.contains('approval-validation'));
      dialog.classList.remove('magnified');
      $('#zoom').setAttribute('aria-pressed','false');
      $('#zoom').textContent = 'Zoom +';
      dialog.showModal();
      $('.large-shot').scrollTo(0,0);
    });
  }
  $('#zoom').addEventListener('click', () => {
    const large = $('.large-shot');
    const magnified = dialog.classList.toggle('magnified');
    $('#zoom').setAttribute('aria-pressed',String(magnified));
    $('#zoom').textContent = magnified ? 'Zoom −' : 'Zoom +';
    const highlight = large.querySelector('rect[stroke="#f0c982"]');
    if (magnified && highlight) {
      const target = highlight.getBoundingClientRect();
      const view = large.getBoundingClientRect();
      large.scrollBy(target.left + target.width/2 - view.left - view.width/2, target.top + target.height/2 - view.top - view.height/2);
    } else if (magnified && dialog.classList.contains('portrait')) {
      // The first warning starts below the comment box in the tall Spordle capture.
      large.scrollTo((large.scrollWidth - large.clientWidth) / 2, large.scrollHeight * .34);
    } else large.scrollTo(0,0);
  });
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

