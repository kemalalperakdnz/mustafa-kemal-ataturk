/**
 * ATATÜRK WEB SİTESİ — Ana JavaScript
 */

(function () {
  'use strict';

  // ---- Veri ----
  const CHRONOLOGY = window.ATATURK_CHRONOLOGY || { periods: [], totalEvents: 0 };
  let timelineActivePeriod = 'all';
  let timelineSearchQuery = '';
  const TIMELINE_INITIAL_LIMIT = 15;
  const TIMELINE_LOAD_STEP = 40;
  let timelineVisibleLimit = TIMELINE_INITIAL_LIMIT;

  const PRINCIPLES = [
    { icon: 'bi-building', title: 'Cumhuriyetçilik', desc: 'Egemenlik kayıtsız şartsız milletindir. Halk kendi kaderini kendi belirler.' },
    { icon: 'bi-flag-fill', title: 'Milliyetçilik', desc: 'Türk milletinin bağımsızlık ve bütünlük idealini esas alır.' },
    { icon: 'bi-people', title: 'Halkçılık', desc: 'Milletin tüm fertlerinin eşit hak ve sorumluluklarla topluma katılımını savunur.' },
    { icon: 'bi-balance-scale', title: 'Laiklik', desc: 'Din ve devlet işlerinin ayrılması; akıl ve bilimin rehberliğinde ilerleme.' },
    { icon: 'bi-graph-up-arrow', title: 'Devletçilik', desc: 'Ekonomik kalkınmada devletin düzenleyici ve yönlendirici rolü.' },
    { icon: 'bi-lightning-charge', title: 'İnkılapçılık', desc: 'Çağdaş medeniyetler seviyesine ulaşmak için sürekli yenileşme ve ilerleme.' }
  ];

  const REFORMS = [
    {
      id: 'siyasi', label: 'Siyasi', title: 'Siyasi İnkılaplar',
      items: [
        'Saltanatın kaldırılması (1922)',
        'Cumhuriyet\'in ilanı (1923)',
        'Halifeliğin kaldırılması (1924)',
        'Çok partili hayata geçiş denemeleri',
        'Kadınlara seçme ve seçilme hakkı (1934)',
        'Anayasa inkılapları'
      ]
    },
    {
      id: 'hukuk', label: 'Hukuk', title: 'Hukuk İnkılapları',
      items: [
        'Medeni Kanun\'un kabulü (1926)',
        'Ceza Kanunu\'nun modernleştirilmesi',
        'Kadın-erkek eşitliğinin yasal güvence altına alınması',
        'Laik hukuk sisteminin kurulması',
        'Şer\'i mahkemelerin kaldırılması'
      ]
    },
    {
      id: 'egitim', label: 'Eğitim', title: 'Eğitim İnkılapları',
      items: [
        'Tevhid-i Tedrisat Kanunu (1924)',
        'Latin alfabesine geçiş (1928)',
        'Millet Mektepleri\'nin açılması',
        'Üniversite reformu (1933)',
        'Kız çocuklarının eğitim hakkı',
        'Türk Tarih ve Dil Kurumları\'nın kurulması'
      ]
    },
    {
      id: 'sosyal', label: 'Sosyal', title: 'Sosyal İnkılaplar',
      items: [
        'Şapka Kanunu (1925)',
        'Tekke ve zaviyelerin kapatılması',
        'Takvim, saat ve ölçü birimlerinin değiştirilmesi',
        'Soyadı Kanunu (1934)',
        'Kadın haklarının genişletilmesi',
        'Toplumsal modernleşme hareketleri'
      ]
    },
    {
      id: 'ekonomi', label: 'Ekonomi', title: 'Ekonomik İnkılaplar',
      items: [
        'İzmir İktisat Kongresi (1923)',
        'Devletçilik ilkesinin uygulanması',
        'Sanayi planlarının hazırlanması',
        'Demiryolu ve altyapı yatırımları',
        'Tarım ve kooperatifçiliğin desteklenmesi',
        'Büyük ekonomik kuruluşların temeli'
      ]
    }
  ];

  const QUOTES = [
    { text: 'Hayatta en hakiki mürşit ilimdir, fendir.', author: 'Mustafa Kemal Atatürk' },
    { text: 'Yurtta sulh, cihanda sulh.', author: 'Mustafa Kemal Atatürk' },
    { text: 'Egemenlik kayıtsız şartsız milletindir.', author: 'Mustafa Kemal Atatürk' },
    { text: 'Gençler! Sizler ihtiyarlarımızdan aldığınız mirası koruyacak ve yükselteceksiniz.', author: 'Mustafa Kemal Atatürk' },
    { text: 'Milletleri kurtaranlar yalnız ve ancak öğretmenlerdir.', author: 'Mustafa Kemal Atatürk' },
    { text: 'Türk kadını, milletimizin her türlü faaliyet ve çalışmalarında erkeğine omuz omuza verecektir.', author: 'Mustafa Kemal Atatürk' },
    { text: 'Vatanını en çok seven, görevini en iyi yapandır.', author: 'Mustafa Kemal Atatürk' },
    { text: 'Biz cahil değiliz, cahil bırakılmayız.', author: 'Mustafa Kemal Atatürk' },
    { text: 'Din, Allah ile kul arasındaki bağdır. Devlet işlerine karışamaz.', author: 'Mustafa Kemal Atatürk' },
    { text: 'Ne mutlu Türküm diyene!', author: 'Mustafa Kemal Atatürk' }
  ];

  const WORKS = [
    {
      id: 'nutuk',
      icon: 'bi-book-half',
      title: 'Nutuk',
      year: '1927',
      tag: 'Başyapıt',
      desc: 'Türkiye Büyük Millet Meclisi\'nde 15–20 Ekim 1927 tarihlerinde okunan, Kurtuluş Savaşı\'nın destansı anlatımı. Yaklaşık 36 saat süren bu konuşma, Millî Mücadele\'nin tam kronolojisini ve Cumhuriyet\'in kuruluş felsefesini içerir.',
      highlights: ['Kurtuluş Savaşı kronolojisi', 'Millî egemenlik', 'İnkılapların temelleri', 'Çağdaş uygarlık hedefi']
    },
    {
      id: 'geometri',
      icon: 'bi-rulers',
      title: 'Geometri',
      year: '1937',
      tag: 'Eğitim',
      desc: 'Atatürk\'ün öğrencilere yönelik kaleme aldığı geometri ders kitabı. Bilimin ve aklın rehberliğinde eğitim anlayışının somut bir örneğidir; Türkçe terminolojinin geliştirilmesine de katkı sağlamıştır.',
      highlights: ['Öğrencilere yönelik', 'Bilim ve akıl vurgusu', 'Türkçe terimler', 'Eğitim inkılabının ürünü']
    },
    {
      id: 'hasbihal',
      icon: 'bi-chat-square-quote',
      title: 'Zabit ve Kumandan ile Hasbıhal',
      year: '1918',
      tag: 'Askerî',
      desc: '1914–1918 yıllarında yazılan, subay ve komutanlara yönelik diyalog tarzındaki eser. Askerî eğitim, komuta sorumluluğu ve vatan savunması üzerine derinlikli düşünceler içerir.',
      highlights: ['Komuta sorumluluğu', 'Askerî eğitim', 'Vatan savunması', 'Subaylara rehber']
    },
    {
      id: 'cumali',
      icon: 'bi-journal-text',
      title: 'Cumalı Ordugâhı',
      year: '1909',
      tag: 'Askerî Not',
      desc: '30 Ağustos – 8 Eylül 1909 tarihlerinde Cumalı Ordugâhı\'nda yapılan askerî manevra sırasında tutulan not ve krokilerden oluşan eser. Atatürk\'ün erken dönem askerî gözlemlerini yansıtır.',
      highlights: ['Askerî manevra notları', 'Krokiler', 'Erken dönem', 'Selanik\'te yayımlandı']
    }
  ];

  const LETTERS = [
    {
      date: '22 Mayıs 1919',
      title: 'Samsun Raporu',
      type: 'Telgraf',
      excerpt: '...Millete, ordunun ve halkın birlik olup hâkimiyet esasını, Türklük duygusunu hedef kabul etmiş olduğunu arz ederim.',
      context: 'Samsun\'a çıkışın ardından Sadaret\'e gönderilen rapor; Millî Mücadele\'nin ilk resmî belgelerinden biridir.'
    },
    {
      date: '22 Haziran 1919',
      title: 'Amasya Genelgesi',
      type: 'Genelge',
      excerpt: 'Vatanın bütünlüğü, milletin bağımsızlığı tehlikededir. Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.',
      context: 'Millî mücadelenin programını ortaya koyan tarihî genelge; bağımsızlık ilkesinin temel ifadesidir.'
    },
    {
      date: '9 Temmuz 1919',
      title: 'Askerlikten İstifa Genelgesi',
      type: 'Genelge',
      excerpt: '...Bundan sonra mukaddes millî gayemiz için her türlü fedakârlıkla çalışmak üzere sine-i millette bir ferd-i mücahit suretiyle bulunmakta olduğumu arz ve ilan ederim.',
      context: 'Erzurum\'da yayımlanan genelge; Atatürk\'ün milletin içinde mücadeleye devam kararını ilan etmesidir.'
    },
    {
      date: '7 Ekim 1919',
      title: 'Heyet-i Temsiliye Beyannamesi',
      type: 'Beyanname',
      excerpt: 'En ağır tarihî şartlar altında bile millî vakarından zerre kadar ayrılmamış olan milletimizin bundan sonra da aynı tarz ve harekette sabit kalacağından şüphe yoktur.',
      context: 'Milletin iradesine ve bağımsızlığa olan güvenin ifadesi; dünyaya yönelik bir mesaj niteliğindedir.'
    },
    {
      date: '1 Eylül 1922',
      title: 'Ordular! İlk Hedefiniz Akdeniz\'dir',
      type: 'Beyanname',
      excerpt: 'Ordular! İlk hedefiniz Akdeniz\'dir, ileri!',
      context: 'Büyük Taarruz sonrası orduya yönelik tarihî emir; zaferin taçlanması yolunda milletin coşkusunu simgeler.'
    },
    {
      date: '5 Eylül 1938',
      title: 'Vasiyetname',
      type: 'Vasiyet',
      excerpt: 'Vazifelerimi ifa ederken içimde duyduğum tek kuvvet, milletime olan derin sevgi ve bağlılığımdır. Cumhuriyet\'in şerefli bayrağı, ebediyen dalgalanacaktır.',
      context: 'Dolmabahçe Sarayı\'nda yazılan vasiyetname; millet sevgisi ve Cumhuriyet\'e bağlılığın özüdür.'
    }
  ];

  const MEMORIAL_CANDLE_COUNT = 36;
  const SILENCE_DURATION = 60;
  let silenceInterval = null;
  let countdownInterval = null;

  // ---- Galeri Durumu ----
  let allImages = [];
  let filteredImages = [];
  let currentPage = 1;
  let perPage = 48;
  let currentLightboxIndex = 0;
  let lightboxModal = null;
  let lightboxZoom = 1;
  let isPanning = false;
  let panStart = { x: 0, y: 0 };
  let panOffset = { x: 0, y: 0 };
  let cachedManifest = null;
  let galleryEventsBound = false;
  let lightboxZoomInitialized = false;

  const ZOOM_MIN = 1;
  const ZOOM_MAX = 4;
  const ZOOM_STEP = 0.35;

  // ---- DOM Hazır ----
  document.addEventListener('DOMContentLoaded', init);

  async function init() {
    initPreloader();
    initNavbar();
    initBackToTop();
    initCounters();
    renderTimeline();
    initTimelineControls();
    renderPrinciples();
    renderReforms();
    renderQuotes();
    renderWorks();
    initMemorial();
    initAOS();
    setCurrentYear();
    await initGallery();
    initSmoothScroll();
  }

  // ---- Preloader ----
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
      setTimeout(() => preloader.classList.add('hidden'), 800);
    });
  }

  // ---- Navbar ----
  function initNavbar() {
    const nav = document.getElementById('mainNav');
    const links = nav.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id], header[id]');

    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);

      let current = '';
      sections.forEach(section => {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) {
          current = section.getAttribute('id');
        }
      });

      links.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    });
  }

  // ---- Back to Top ----
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 500);
    });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Sayaç Animasyonu ----
  function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(target * eased).toLocaleString('tr-TR');
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  // ---- Timeline ----
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeSearch(str) {
    return String(str || '')
      .toLocaleLowerCase('tr-TR')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function eventMatchesQuery(event, query) {
    if (!query) return true;
    const haystack = normalizeSearch([
      event.year,
      event.date,
      event.title,
      event.desc
    ].filter(Boolean).join(' '));
    return haystack.includes(query);
  }

  function getFilteredPeriods() {
    const query = normalizeSearch(timelineSearchQuery.trim());
    return CHRONOLOGY.periods
      .filter(period => timelineActivePeriod === 'all' || period.id === timelineActivePeriod)
      .map(period => ({
        ...period,
        events: period.events.filter(event => eventMatchesQuery(event, query))
      }))
      .filter(period => period.events.length > 0);
  }

  function countPeriodEvents(periods) {
    return periods.reduce((n, period) => n + period.events.length, 0);
  }

  function resetTimelineLimit() {
    timelineVisibleLimit = TIMELINE_INITIAL_LIMIT;
  }

  function isTimelineSearchActive() {
    return Boolean(timelineSearchQuery.trim());
  }

  function getLimitedPeriods(periods, limit) {
    if (limit === Infinity) {
      return periods;
    }

    let remaining = limit;
    const result = [];

    for (const period of periods) {
      if (remaining <= 0) break;

      if (period.events.length <= remaining) {
        result.push(period);
        remaining -= period.events.length;
      } else {
        result.push({
          ...period,
          events: period.events.slice(0, remaining),
          isPartial: true
        });
        remaining = 0;
      }
    }

    return result;
  }

  function renderTimelineEvent(event) {
    const dateLabel = event.date && event.date !== event.title ? event.date : '';
    const showTitle = event.title && event.title !== event.desc && event.title !== dateLabel;
    const body = event.desc || event.title || '';

    return `
      <article class="timeline-item">
        <div class="timeline-dot" aria-hidden="true"></div>
        <div class="timeline-content">
          <div class="timeline-meta">
            <span class="timeline-year">${escapeHtml(event.year)}</span>
            ${dateLabel ? `<span class="timeline-date">${escapeHtml(dateLabel)}</span>` : ''}
          </div>
          ${showTitle ? `<h4 class="timeline-event-title">${escapeHtml(event.title)}</h4>` : ''}
          <p class="timeline-desc">${escapeHtml(body)}</p>
        </div>
      </article>
    `;
  }

  function renderTimelinePeriod(period) {
    const partialNote = period.isPartial
      ? '<p class="timeline-period-more">Bu dönemin kalan olayları için devam edin…</p>'
      : '';

    return `
      <section class="timeline-period" id="timeline-period-${period.id}" aria-labelledby="timeline-heading-${period.id}">
        <header class="timeline-period-header">
          <h3 class="timeline-period-title" id="timeline-heading-${period.id}">${escapeHtml(period.label)}</h3>
          ${period.subtitle ? `<p class="timeline-period-subtitle">${escapeHtml(period.subtitle)}</p>` : ''}
          <span class="timeline-period-count">${period.events.length} olay</span>
        </header>
        <div class="timeline-period-events">
          ${period.events.map(renderTimelineEvent).join('')}
        </div>
        ${partialNote}
      </section>
    `;
  }

  function updateTimelineContinueButton(shownCount, totalCount) {
    const actions = document.getElementById('timelineActions');
    const label = document.getElementById('timelineContinueLabel');
    const wrapper = document.querySelector('.timeline-wrapper');
    if (!actions || !label) return;

    const hasMore = shownCount < totalCount;
    actions.classList.toggle('d-none', !hasMore || totalCount === 0);
    wrapper?.classList.toggle('timeline-wrapper--collapsed', hasMore && totalCount > TIMELINE_INITIAL_LIMIT);

    if (hasMore) {
      const remaining = totalCount - shownCount;
      const nextBatch = Math.min(remaining, TIMELINE_LOAD_STEP);
      label.textContent = remaining > nextBatch
        ? `Devam Et (${nextBatch} olay daha)`
        : `Devam Et (${remaining} olay)`;
    }
  }

  function updateTimelineStats(shownCount, totalCount) {
    const stats = document.getElementById('timelineStats');
    if (!stats) return;

    const allTotal = CHRONOLOGY.totalEvents || CHRONOLOGY.periods.reduce((n, p) => n + p.events.length, 0);
    const periodLabel = timelineActivePeriod === 'all'
      ? 'Tüm dönemler'
      : (CHRONOLOGY.periods.find(p => p.id === timelineActivePeriod)?.label || timelineActivePeriod);

    if (isTimelineSearchActive()) {
      stats.textContent = `${shownCount.toLocaleString('tr-TR')} / ${totalCount.toLocaleString('tr-TR')} sonuç · ${periodLabel}`;
    } else if (shownCount < totalCount) {
      stats.textContent = `${shownCount.toLocaleString('tr-TR')} / ${totalCount.toLocaleString('tr-TR')} olay gösteriliyor · ${periodLabel}`;
    } else if (timelineActivePeriod === 'all') {
      stats.textContent = `${allTotal.toLocaleString('tr-TR')} olay · 1881 – 1938 · 4 dönem`;
    } else {
      stats.textContent = `${totalCount.toLocaleString('tr-TR')} olay · ${periodLabel}`;
    }
  }

  function renderTimeline() {
    const container = document.getElementById('timelineItems');
    const empty = document.getElementById('timelineEmpty');
    if (!container) return;

    const filtered = getFilteredPeriods();
    const totalCount = countPeriodEvents(filtered);
    const effectiveLimit = isTimelineSearchActive() ? Infinity : timelineVisibleLimit;
    const displayed = getLimitedPeriods(filtered, effectiveLimit);
    const shownCount = countPeriodEvents(displayed);

    container.innerHTML = displayed.map(renderTimelinePeriod).join('');
    if (empty) {
      empty.classList.toggle('d-none', totalCount > 0);
    }
    updateTimelineStats(shownCount, totalCount);
    updateTimelineContinueButton(shownCount, totalCount);
  }

  function initTimelineControls() {
    const filters = document.getElementById('timelinePeriodFilters');
    const search = document.getElementById('timelineSearch');
    if (!filters || !CHRONOLOGY.periods.length) return;

    filters.innerHTML = `
      <button type="button" class="timeline-filter-btn active" data-period="all">Tümü</button>
      ${CHRONOLOGY.periods.map(period => `
        <button type="button" class="timeline-filter-btn" data-period="${escapeHtml(period.id)}">${escapeHtml(period.label)}</button>
      `).join('')}
    `;

    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('.timeline-filter-btn');
      if (!btn) return;
      timelineActivePeriod = btn.dataset.period;
      filters.querySelectorAll('.timeline-filter-btn').forEach(b => b.classList.toggle('active', b === btn));
      resetTimelineLimit();
      renderTimeline();
    });

    if (search) {
      let debounce;
      search.addEventListener('input', () => {
        clearTimeout(debounce);
        debounce = setTimeout(() => {
          timelineSearchQuery = search.value;
          resetTimelineLimit();
          renderTimeline();
        }, 180);
      });
    }

    const continueBtn = document.getElementById('timelineContinueBtn');
    if (continueBtn) {
      continueBtn.addEventListener('click', () => {
        const filtered = getFilteredPeriods();
        const beforeCount = countPeriodEvents(getLimitedPeriods(filtered, timelineVisibleLimit));
        timelineVisibleLimit += TIMELINE_LOAD_STEP;
        renderTimeline();
        const items = document.querySelectorAll('#timelineItems .timeline-item');
        items[beforeCount]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  // ---- İlkeler ----
  function renderPrinciples() {
    const grid = document.getElementById('principlesGrid');
    grid.innerHTML = PRINCIPLES.map((p, i) => `
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="${i * 80}">
        <article class="principle-card">
          <div class="principle-icon"><i class="bi ${p.icon}"></i></div>
          <h4>${p.title}</h4>
          <p>${p.desc}</p>
        </article>
      </div>
    `).join('');
  }

  // ---- İnkılaplar ----
  function renderReforms() {
    const tabs = document.getElementById('reformTabs');
    const content = document.getElementById('reformTabContent');

    tabs.innerHTML = REFORMS.map((r, i) => `
      <li class="nav-item" role="presentation">
        <button class="nav-link ${i === 0 ? 'active' : ''}" id="tab-${r.id}" data-bs-toggle="pill"
          data-bs-target="#panel-${r.id}" type="button" role="tab">${r.label}</button>
      </li>
    `).join('');

    content.innerHTML = REFORMS.map((r, i) => `
      <div class="tab-pane fade ${i === 0 ? 'show active' : ''}" id="panel-${r.id}" role="tabpanel">
        <div class="reform-panel">
          <h3>${r.title}</h3>
          <p>Atatürk'ün önderliğinde gerçekleştirilen ${r.label.toLowerCase()} alanındaki köklü dönüşümler, 
          Türkiye'nin çağdaş medeniyetler seviyesine ulaşmasının temelini oluşturmuştur.</p>
          <ul class="reform-list">
            ${r.items.map(item => `<li><i class="bi bi-star-fill"></i><span>${item}</span></li>`).join('')}
          </ul>
        </div>
      </div>
    `).join('');
  }

  // ---- Sözler ----
  function renderQuotes() {
    const slides = document.getElementById('quoteSlides');
    slides.innerHTML = QUOTES.map((q, i) => `
      <div class="carousel-item ${i === 0 ? 'active' : ''}">
        <div class="quote-slide">
          <blockquote>"${q.text}"</blockquote>
          <cite>— ${q.author}</cite>
        </div>
      </div>
    `).join('');
  }

  // ---- Eserler & Mektuplar ----
  function renderWorks() {
    const tabs = document.getElementById('worksTabs');
    const grid = document.getElementById('worksGrid');
    const lettersList = document.getElementById('lettersList');
    if (!tabs || !grid || !lettersList) return;

    tabs.innerHTML = `
      <li class="nav-item" role="presentation">
        <button class="nav-link active" id="works-tab-eserler" data-bs-toggle="pill"
          data-bs-target="#tab-eserler" type="button" role="tab">
          <i class="bi bi-book me-1"></i>Eserler
        </button>
      </li>
      <li class="nav-item" role="presentation">
        <button class="nav-link" id="works-tab-mektuplar" data-bs-toggle="pill"
          data-bs-target="#tab-mektuplar" type="button" role="tab">
          <i class="bi bi-envelope-paper me-1"></i>Mektuplar &amp; Telgraflar
        </button>
      </li>
    `;

    grid.innerHTML = WORKS.map((work, i) => `
      <div class="col-md-6" data-aos="fade-up" data-aos-delay="${i * 80}">
        <article class="work-card ${work.id === 'nutuk' ? 'work-card--featured' : ''}">
          <div class="work-card-header">
            <div class="work-card-icon"><i class="bi ${work.icon}"></i></div>
            <div>
              <span class="work-card-year">${work.year}</span>
              <span class="work-card-tag">${work.tag}</span>
            </div>
          </div>
          <h3 class="work-card-title">${work.title}</h3>
          <p class="work-card-desc">${work.desc}</p>
          <ul class="work-card-highlights">
            ${work.highlights.map(h => `<li><i class="bi bi-dot"></i>${h}</li>`).join('')}
          </ul>
        </article>
      </div>
    `).join('');

    lettersList.innerHTML = LETTERS.map((letter, i) => `
      <article class="letter-card" data-aos="fade-up" data-aos-delay="${(i % 4) * 60}">
        <div class="letter-card-meta">
          <span class="letter-date">${letter.date}</span>
          <span class="letter-type">${letter.type}</span>
        </div>
        <h3 class="letter-title">${letter.title}</h3>
        <blockquote class="letter-excerpt">"${letter.excerpt}"</blockquote>
        <p class="letter-context">${letter.context}</p>
      </article>
    `).join('');
  }

  // ---- 10 Kasım Anma ----
  function isMemorialDay() {
    const now = new Date();
    return now.getMonth() === 10 && now.getDate() === 10;
  }

  function getNextMemorialMoment() {
    const now = new Date();
    let target = new Date(now.getFullYear(), 10, 10, 9, 5, 0);
    if (now >= target) {
      target = new Date(now.getFullYear() + 1, 10, 10, 9, 5, 0);
    }
    return target;
  }

  function padTime(n) {
    return String(n).padStart(2, '0');
  }

  function updateMemorialCountdown() {
    const todayEl = document.getElementById('memorialToday');
    const countdownEl = document.getElementById('memorialCountdown');
    if (!todayEl || !countdownEl) return;

    if (isMemorialDay()) {
      todayEl.classList.remove('d-none');
      countdownEl.classList.add('d-none');
      return;
    }

    todayEl.classList.add('d-none');
    countdownEl.classList.remove('d-none');

    const diff = getNextMemorialMoment() - Date.now();
    if (diff <= 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const daysEl = document.getElementById('cdDays');
    const hoursEl = document.getElementById('cdHours');
    const minutesEl = document.getElementById('cdMinutes');
    const secondsEl = document.getElementById('cdSeconds');

    if (daysEl) daysEl.textContent = days.toLocaleString('tr-TR');
    if (hoursEl) hoursEl.textContent = padTime(hours);
    if (minutesEl) minutesEl.textContent = padTime(minutes);
    if (secondsEl) secondsEl.textContent = padTime(seconds);
  }

  function getLitCandleCount() {
    return parseInt(sessionStorage.getItem('memorialCandles') || '0', 10);
  }

  function setLitCandleCount(count) {
    sessionStorage.setItem('memorialCandles', String(count));
  }

  function renderCandles() {
    const grid = document.getElementById('candleGrid');
    const counter = document.getElementById('candleCounter');
    if (!grid) return;

    const lit = getLitCandleCount();
    grid.innerHTML = Array.from({ length: MEMORIAL_CANDLE_COUNT }, (_, i) => `
      <button type="button"
        class="candle ${i < lit ? 'candle--lit' : ''}"
        data-index="${i}"
        aria-label="${i < lit ? 'Yanan mum' : 'Sönmüş mum'}"
        ${i < lit ? 'disabled' : ''}>
        <span class="candle-body"></span>
        <span class="candle-flame" aria-hidden="true"></span>
      </button>
    `).join('');

    if (counter) {
      counter.textContent = lit === 0
        ? 'Henüz mum yakılmadı'
        : `${lit.toLocaleString('tr-TR')} mum yanıyor`;
    }

    grid.querySelectorAll('.candle:not(.candle--lit)').forEach(btn => {
      btn.addEventListener('click', () => lightNextCandle());
    });
  }

  function lightNextCandle() {
    const lit = getLitCandleCount();
    if (lit >= MEMORIAL_CANDLE_COUNT) return;
    setLitCandleCount(lit + 1);
    renderCandles();
  }

  function startSilence() {
    const overlay = document.getElementById('silenceOverlay');
    const timerEl = document.getElementById('silenceTimer');
    if (!overlay || !timerEl) return;

    let remaining = SILENCE_DURATION;
    overlay.classList.remove('d-none');
    document.body.style.overflow = 'hidden';
    timerEl.textContent = '01:00';

    clearInterval(silenceInterval);
    silenceInterval = setInterval(() => {
      remaining -= 1;
      const m = Math.floor(remaining / 60);
      const s = remaining % 60;
      timerEl.textContent = `${padTime(m)}:${padTime(s)}`;
      if (remaining <= 0) endSilence();
    }, 1000);
  }

  function endSilence() {
    clearInterval(silenceInterval);
    silenceInterval = null;
    const overlay = document.getElementById('silenceOverlay');
    if (overlay) overlay.classList.add('d-none');
    document.body.style.overflow = '';
  }

  function initMemorial() {
    renderCandles();
    updateMemorialCountdown();
    clearInterval(countdownInterval);
    countdownInterval = setInterval(updateMemorialCountdown, 1000);

    document.getElementById('lightCandleBtn')?.addEventListener('click', lightNextCandle);
    document.getElementById('silenceBtn')?.addEventListener('click', startSilence);
    document.getElementById('silenceCancelBtn')?.addEventListener('click', endSilence);

    document.getElementById('silenceOverlay')?.addEventListener('click', (e) => {
      if (e.target.id === 'silenceOverlay') endSilence();
    });
  }

  // ---- AOS ----
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({ duration: 800, once: true, offset: 80 });
    }
  }

  // ---- Yıl ----
  function setCurrentYear() {
    const el = document.getElementById('currentYear');
    if (el) el.textContent = new Date().getFullYear();
  }

  // ---- Galeri ----
  function encodePath(path) {
    return path.split('/').map(part => encodeURIComponent(part)).join('/');
  }

  function sanitizeFilename(name) {
    return (name || 'ataturk.jpg').replace(/[<>:"/\\|?*\u0000-\u001f]/g, '_');
  }

  function showDownloadToast(message, isError) {
    let toast = document.getElementById('downloadToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'downloadToast';
      toast.className = 'download-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.toggle('is-error', !!isError);
    toast.classList.add('visible');
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => toast.classList.remove('visible'), 2800);
  }

  function dataUrlToBlob(dataUrl) {
    const parts = dataUrl.split(',');
    const mime = parts[0].match(/:(.*?);/)[1];
    const binary = atob(parts[1]);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }

  function canvasToBlobSync(img, filename) {
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    canvas.getContext('2d').drawImage(img, 0, 0);
    const ext = (filename.split('.').pop() || 'jpg').toLowerCase();
    const mime = ext === 'png' ? 'image/png' : 'image/jpeg';
    return dataUrlToBlob(canvas.toDataURL(mime, ext === 'png' ? undefined : 0.95));
  }

  function triggerBlobDownload(blob, filename) {
    if (!blob?.size) return false;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = sanitizeFilename(filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 20000);
    return true;
  }

  function downloadViaServerApi(rawPath, safeName) {
    if (!window.location.protocol.startsWith('http')) return false;
    const apiUrl = new URL('api/download', window.location.href);
    apiUrl.searchParams.set('path', rawPath);
    const link = document.createElement('a');
    link.href = apiUrl.href;
    link.download = safeName;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
    return true;
  }

  function ensureGalleryImgLoaded(imgEl) {
    if (!imgEl) return null;
    if (!imgEl.getAttribute('src') && imgEl.dataset.src) {
      imgEl.src = imgEl.dataset.src;
    }
    return (imgEl.complete && imgEl.naturalWidth > 0) ? imgEl : null;
  }

  function downloadViaCanvas(rawPath, safeName, imgElement) {
    const absoluteSrc = new URL(encodePath(rawPath), window.location.href).href;
    const readyImg = ensureGalleryImgLoaded(imgElement);

    if (readyImg) {
      try {
        const blob = canvasToBlobSync(readyImg, safeName);
        if (triggerBlobDownload(blob, safeName)) {
          showDownloadToast('İndiriliyor: ' + safeName);
          return true;
        }
      } catch (err) {
        console.warn('Canvas indirme:', err);
      }
    }

    const img = imgElement || new Image();
    if (!img.getAttribute('src')) img.src = absoluteSrc;

    if (img.complete && img.naturalWidth > 0) {
      try {
        const blob = canvasToBlobSync(img, safeName);
        if (triggerBlobDownload(blob, safeName)) {
          showDownloadToast('İndiriliyor: ' + safeName);
          return true;
        }
      } catch (err) {
        console.warn('Canvas indirme:', err);
      }
    } else {
      img.onload = () => {
        try {
          const blob = canvasToBlobSync(img, safeName);
          if (triggerBlobDownload(blob, safeName)) {
            showDownloadToast('İndiriliyor: ' + safeName);
          } else {
            showDownloadToast('İndirme başarısız. baslat.bat ile siteyi açın.', true);
          }
        } catch (err) {
          showDownloadToast('İndirme başarısız. baslat.bat ile siteyi açın.', true);
        }
      };
      img.onerror = () => showDownloadToast('Görsel yüklenemedi.', true);
      if (!imgElement) img.src = absoluteSrc;
      showDownloadToast('Görsel hazırlanıyor…');
      return true;
    }

    return false;
  }

  function downloadImage(rawPath, filename, imgElement) {
    const safeName = sanitizeFilename(filename);

    if (window.location.protocol.startsWith('http')) {
      if (downloadViaServerApi(rawPath, safeName)) {
        showDownloadToast('İndiriliyor: ' + safeName);
        return;
      }
    }

    if (downloadViaCanvas(rawPath, safeName, imgElement)) return;

    showDownloadToast('İndirme için baslat.bat dosyasını çalıştırın.', true);
  }

  async function loadManifest() {
    if (cachedManifest) return cachedManifest;

    if (window.IMAGES_MANIFEST) {
      cachedManifest = window.IMAGES_MANIFEST;
      return cachedManifest;
    }

    try {
      const url = new URL('js/images-manifest.json', window.location.href).href;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Manifest HTTP ${res.status}`);
      let text = await res.text();
      if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
      cachedManifest = JSON.parse(text);
      return cachedManifest;
    } catch (err) {
      if (window.IMAGES_MANIFEST) {
        cachedManifest = window.IMAGES_MANIFEST;
        return cachedManifest;
      }
      throw err;
    }
  }

  async function initGallery() {
    const grid = document.getElementById('galleryGrid');
    grid.innerHTML = `
      <div class="gallery-loading">
        <div class="lightbox-spinner"></div>
        <p>Galeri yükleniyor…</p>
      </div>`;

    try {
      const data = await loadManifest();
      allImages = data.images || [];
      filteredImages = [...allImages];

      if (allImages.length === 0) {
        grid.innerHTML = '<p class="gallery-empty">Galeride görüntülenecek fotoğraf bulunamadı.</p>';
        return;
      }

      const totalEl = document.getElementById('galleryTotal');
      if (totalEl) totalEl.textContent = allImages.length.toLocaleString('tr-TR');

      lightboxModal = new bootstrap.Modal(document.getElementById('lightboxModal'));
      if (!lightboxZoomInitialized) {
        initLightboxZoom();
        lightboxZoomInitialized = true;
      }

      renderGalleryPage();
      if (!galleryEventsBound) {
        bindGalleryEvents();
        galleryEventsBound = true;
      }
    } catch (err) {
      console.error('Galeri yüklenemedi:', err);
      const isFileProtocol = window.location.protocol === 'file:';
      grid.innerHTML = `
        <div class="gallery-error">
          <i class="bi bi-exclamation-triangle"></i>
          <p>Galeri yüklenirken bir hata oluştu.</p>
          ${isFileProtocol ? '<p class="gallery-error-hint">Sayfayı doğrudan dosyadan açtığınız için galeri yüklenemiyor. Proje klasöründe <code>python -m http.server 8080</code> çalıştırıp <strong>http://localhost:8080</strong> adresini açın.</p>' : ''}
          <button type="button" class="btn btn-primary btn-sm" id="galleryRetry">Tekrar Dene</button>
        </div>`;
      document.getElementById('galleryRetry')?.addEventListener('click', initGallery);
    }
  }

  function bindGalleryEvents() {
    document.getElementById('gallerySearch').addEventListener('input', debounce(e => {
      const query = e.target.value.toLowerCase().trim();
      filteredImages = query
        ? allImages.filter(img => img.name.toLowerCase().includes(query))
        : [...allImages];
      currentPage = 1;
      renderGalleryPage();
    }, 300));

    document.getElementById('galleryPerPage').addEventListener('change', e => {
      perPage = parseInt(e.target.value, 10);
      currentPage = 1;
      renderGalleryPage();
    });

    document.querySelectorAll('[data-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-view]').forEach(b => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-pressed', b === btn);
        });
        document.getElementById('galleryGrid').classList.toggle('masonry', btn.dataset.view === 'masonry');
      });
    });

    document.getElementById('lightboxPrev').addEventListener('click', () => navigateLightbox(-1));
    document.getElementById('lightboxNext').addEventListener('click', () => navigateLightbox(1));

    document.addEventListener('keydown', e => {
      const modal = document.getElementById('lightboxModal');
      if (!modal.classList.contains('show')) return;
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
      if (e.key === 'ArrowRight') navigateLightbox(1);
      if (e.key === 'Escape') lightboxModal.hide();
      if (e.key === '+' || e.key === '=') { e.preventDefault(); changeLightboxZoom(ZOOM_STEP); }
      if (e.key === '-') { e.preventDefault(); changeLightboxZoom(-ZOOM_STEP); }
      if (e.key === '0') resetLightboxView();
    });
  }

  function renderGalleryPage() {
    const grid = document.getElementById('galleryGrid');
    const totalPages = Math.ceil(filteredImages.length / perPage) || 1;
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * perPage;
    const pageImages = filteredImages.slice(start, start + perPage);

    grid.innerHTML = pageImages.map((img, i) => {
      const globalIndex = start + i;
      const src = encodePath(img.src);
      return `
        <article class="gallery-item loading" role="listitem" data-index="${globalIndex}" tabindex="0"
          aria-label="Atatürk fotoğrafı ${globalIndex + 1}">
          <img data-src="${src}" alt="Atatürk fotoğraf ${globalIndex + 1}" loading="lazy">
          <div class="gallery-item-overlay">
            <span class="gallery-item-num">#${globalIndex + 1}</span>
            <div class="gallery-item-actions">
              <button type="button" class="gallery-action-btn gallery-zoom-btn" data-index="${globalIndex}" aria-label="Büyüt">
                <i class="bi bi-zoom-in"></i>
              </button>
              <button type="button" class="gallery-action-btn gallery-dl-btn" data-index="${globalIndex}" aria-label="İndir">
                <i class="bi bi-download"></i>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    lazyLoadImages();
    bindGalleryClicks();
    renderPagination(totalPages);
  }

  function lazyLoadImages() {
    const images = document.querySelectorAll('#galleryGrid img[data-src]');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          img.onload = () => img.closest('.gallery-item')?.classList.remove('loading');
          img.onerror = () => {
            const item = img.closest('.gallery-item');
            item?.classList.remove('loading');
            item?.classList.add('gallery-item-error');
            img.alt = 'Görsel yüklenemedi';
          };
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '250px' });

    images.forEach(img => observer.observe(img));
  }

  function bindGalleryClicks() {
    document.querySelectorAll('.gallery-item').forEach(item => {
      const open = () => openLightbox(parseInt(item.dataset.index, 10));
      item.addEventListener('click', e => {
        if (e.target.closest('.gallery-item-actions')) return;
        open();
      });
      item.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    document.querySelectorAll('.gallery-zoom-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        openLightbox(parseInt(btn.dataset.index, 10));
      });
    });

    document.querySelectorAll('.gallery-dl-btn').forEach(btn => {
      btn.addEventListener('mousedown', e => {
        e.stopPropagation();
        const itemImg = btn.closest('.gallery-item')?.querySelector('img');
        if (itemImg?.dataset.src && !itemImg.getAttribute('src')) {
          itemImg.src = itemImg.dataset.src;
        }
      });

      btn.addEventListener('click', e => {
        e.stopPropagation();
        e.preventDefault();
        e.stopImmediatePropagation();
        const imgData = filteredImages[parseInt(btn.dataset.index, 10)];
        if (!imgData) return;
        const itemImg = btn.closest('.gallery-item')?.querySelector('img');
        downloadImage(imgData.src, imgData.name, itemImg);
      });
    });
  }

  function renderPagination(totalPages) {
    const pagination = document.getElementById('galleryPagination');
    if (totalPages <= 1) {
      pagination.innerHTML = '';
      return;
    }

    let html = '';
    html += `<li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
      <a class="page-link" href="#" data-page="${currentPage - 1}" aria-label="Önceki">&laquo;</a></li>`;

    const pages = getPaginationRange(currentPage, totalPages);
    pages.forEach(p => {
      if (p === '...') {
        html += '<li class="page-item disabled"><span class="page-link">…</span></li>';
      } else {
        html += `<li class="page-item ${p === currentPage ? 'active' : ''}">
          <a class="page-link" href="#" data-page="${p}">${p}</a></li>`;
      }
    });

    html += `<li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
      <a class="page-link" href="#" data-page="${currentPage + 1}" aria-label="Sonraki">&raquo;</a></li>`;

    pagination.innerHTML = html;

    pagination.querySelectorAll('[data-page]').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const page = parseInt(link.dataset.page, 10);
        if (page >= 1 && page <= totalPages) {
          currentPage = page;
          renderGalleryPage();
          document.getElementById('galeri').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function getPaginationRange(current, total) {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const pages = [1];
    if (current > 3) pages.push('...');
    for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
      pages.push(i);
    }
    if (current < total - 2) pages.push('...');
    pages.push(total);
    return pages;
  }

  function openLightbox(index) {
    currentLightboxIndex = index;
    resetLightboxView();
    updateLightboxImage();
    lightboxModal.show();
  }

  function navigateLightbox(direction) {
    currentLightboxIndex += direction;
    if (currentLightboxIndex < 0) currentLightboxIndex = filteredImages.length - 1;
    if (currentLightboxIndex >= filteredImages.length) currentLightboxIndex = 0;
    resetLightboxView();
    updateLightboxImage();
  }

  function updateLightboxImage() {
    const imgData = filteredImages[currentLightboxIndex];
    if (!imgData) return;

    const lightboxImg = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const loader = document.getElementById('lightboxLoader');
    const src = encodePath(imgData.src);

    loader.classList.add('active');
    lightboxImg.classList.remove('loaded');

    lightboxImg.onload = () => {
      loader.classList.remove('active');
      lightboxImg.classList.add('loaded');
    };
    lightboxImg.onerror = () => {
      loader.classList.remove('active');
      lightboxImg.alt = 'Görsel yüklenemedi';
    };

    lightboxImg.src = src;
    lightboxImg.alt = `Atatürk fotoğraf ${currentLightboxIndex + 1}`;
    lightboxTitle.textContent = `Atatürk — #${currentLightboxIndex + 1}`;
    lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${filteredImages.length} · ${imgData.name}`;
  }

  function initLightboxZoom() {
    const stage = document.getElementById('lightboxStage');
    const img = document.getElementById('lightboxImage');
    const modal = document.getElementById('lightboxModal');

    document.getElementById('lightboxZoomIn').addEventListener('click', () => changeLightboxZoom(ZOOM_STEP));
    document.getElementById('lightboxZoomOut').addEventListener('click', () => changeLightboxZoom(-ZOOM_STEP));
    document.getElementById('lightboxZoomReset').addEventListener('click', resetLightboxView);

    document.getElementById('lightboxFullscreen').addEventListener('click', () => {
      const el = modal.querySelector('.modal-content');
      if (!document.fullscreenElement) {
        el.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
    });

    document.getElementById('lightboxDownload').addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const imgData = filteredImages[currentLightboxIndex];
      if (!imgData) return;
      const lightboxImg = document.getElementById('lightboxImage');
      downloadImage(imgData.src, imgData.name, lightboxImg);
    });

    img.addEventListener('dblclick', () => {
      if (lightboxZoom > 1) resetLightboxView();
      else setLightboxZoom(2.2);
    });

    stage.addEventListener('wheel', e => {
      if (!modal.classList.contains('show')) return;
      e.preventDefault();
      changeLightboxZoom(e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP);
    }, { passive: false });

    img.addEventListener('mousedown', e => {
      if (lightboxZoom <= 1) return;
      isPanning = true;
      panStart = { x: e.clientX - panOffset.x, y: e.clientY - panOffset.y };
      stage.classList.add('is-panning');
    });

    window.addEventListener('mousemove', e => {
      if (!isPanning) return;
      panOffset = { x: e.clientX - panStart.x, y: e.clientY - panStart.y };
      applyLightboxTransform();
    });

    window.addEventListener('mouseup', () => {
      isPanning = false;
      stage.classList.remove('is-panning');
    });

    modal.addEventListener('hidden.bs.modal', resetLightboxView);
  }

  function changeLightboxZoom(delta) {
    setLightboxZoom(lightboxZoom + delta);
  }

  function setLightboxZoom(value) {
    lightboxZoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(value * 100) / 100));
    if (lightboxZoom === 1) panOffset = { x: 0, y: 0 };
    applyLightboxTransform();
    document.getElementById('lightboxStage').classList.toggle('is-zoomed', lightboxZoom > 1);
  }

  function resetLightboxView() {
    lightboxZoom = 1;
    panOffset = { x: 0, y: 0 };
    applyLightboxTransform();
    document.getElementById('lightboxStage')?.classList.remove('is-zoomed', 'is-panning');
  }

  function applyLightboxTransform() {
    const img = document.getElementById('lightboxImage');
    img.style.transform = `translate(${panOffset.x}px, ${panOffset.y}px) scale(${lightboxZoom})`;
  }

  // ---- Smooth Scroll ----
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', e => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
          const navMenu = document.getElementById('navMenu');
          if (navMenu.classList.contains('show')) {
            bootstrap.Collapse.getInstance(navMenu)?.hide();
          }
        }
      });
    });
  }

  // ---- Yardımcı ----
  function debounce(fn, delay) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }
})();
