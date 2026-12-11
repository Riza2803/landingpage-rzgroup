/**
 * RZ Group - Static Landing Page Engine
 * - Merender konten dari window.RZ_DATA (js/data.js)
 * - Navigasi mobile aksesibel (Escape, restore focus, resize reset)
 * - Lenis inertial smooth scroll disinkronkan ke GSAP ticker
 * - GSAP + ScrollTrigger reveal dan parallax scroll berbasis GPU transform
 * - Motion (motion.dev) micro-interaction untuk tombol, kartu cepat, dan mobile drawer
 */
(function () {
  'use strict';

  const data = window.RZ_DATA;
  if (!data) return;

  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const supportsFineHover = () =>
    Boolean(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  const hasGSAP = () => typeof window.gsap !== 'undefined';
  const hasScrollTrigger = () => typeof window.ScrollTrigger !== 'undefined';
  const hasLenis = () => typeof window.Lenis !== 'undefined';
  const hasMotion = () =>
    typeof window.Motion !== 'undefined' && typeof window.Motion.animate === 'function';

  let lenisInstance = null;

  /* ------------------------------------------------------------------------
     Helpers & Inline SVG Icons
     ------------------------------------------------------------------------ */

  function esc(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    if (typeof url !== 'string' || !url.trim()) return null;
    const trimmed = url.trim();
    if (
      trimmed.startsWith('https://') ||
      trimmed.startsWith('http://') ||
      trimmed.startsWith('mailto:') ||
      trimmed.startsWith('#') ||
      trimmed.startsWith('./') ||
      trimmed.startsWith('/')
    ) {
      return trimmed;
    }
    return null;
  }

  function formatRupiah(amount) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  const ICONS = {
    laptop:
      '<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/>',
    code:
      '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
    smartphone:
      '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    external:
      '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    screen:
      '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
    battery:
      '<path d="M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2"/><path d="M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1"/><path d="m11 7-3 5h4l-3 5"/><line x1="22" x2="22" y1="11" y2="13"/>',
    os:
      '<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',
    wrench:
      '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    package:
      '<path d="M12 22v-9"/><path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z"/><path d="M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13"/><path d="M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z"/>',
    imageOff:
      '<line x1="2" x2="22" y1="2" y2="22"/><path d="M10.41 10.41a2 2 0 1 1-2.83-2.83"/><line x1="13.5" x2="6" y1="13.5" y2="21"/><line x1="18" x2="21" y1="12" y2="15"/><path d="M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59"/><path d="M21 15V5a2 2 0 0 0-2-2H9"/>',
    whatsapp:
      '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    instagram:
      '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
    portfolio:
      '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  };

  function iconSvg(name, sizeClass = '') {
    const body = ICONS[name] || '';
    return `<svg class="icon ${sizeClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  /* ------------------------------------------------------------------------
     Render Sections from window.RZ_DATA
     ------------------------------------------------------------------------ */

  function renderServices() {
    const primaryWrap = document.getElementById('services-primary');
    const secondaryWrap = document.getElementById('services-secondary');
    if (!primaryWrap || !secondaryWrap) return;

    const primaryLines = data.businessLines.filter((l) => l.priority === 'primary');
    const secondaryLine = data.businessLines.find((l) => l.priority === 'secondary');

    primaryWrap.innerHTML = primaryLines
      .map((line) => {
        const isDark = line.surface === 'dark';
        const href = safeUrl(line.ctaHref) || '#contact';
        const logoSrc = safeUrl(line.logo);
        const pricingHtml = line.pricingNote
          ? `<p class="service-pricing-note">${esc(line.pricingNote)}</p>`
          : '';
        const mediaBadge = logoSrc
          ? `<span class="brand-tile ${isDark ? 'brand-tile--dark' : ''}">
              <img src="${esc(logoSrc)}" alt="${esc(line.logoAlt || `Logo ${line.name}`)}" width="64" height="64" decoding="async" />
            </span>`
          : `<span class="icon-box ${isDark ? 'icon-box--dark' : ''}">${iconSvg(line.icon)}</span>`;
        return `
          <article class="service-card ${isDark ? 'service-card--dark surface-dark' : ''}" data-reveal-item>
            <div>
              <div class="service-card-top">
                <div class="service-card-id">
                  ${mediaBadge}
                  <span class="code-label">${esc(line.code)}</span>
                </div>
                <span class="badge ${isDark ? 'badge--dark' : ''}">
                  <span class="status-dot" aria-hidden="true"></span>
                  ${esc(line.statusLabel)}
                </span>
              </div>

              <h3 class="service-title">${esc(line.name)}</h3>
              <p class="service-subtitle">${esc(line.subtitle)}</p>
              <p class="service-desc">${esc(line.description)}</p>

              <ul class="service-checklist">
                ${line.services
                  .map(
                    (srv) => `
                  <li class="check-item">
                    ${iconSvg('check', 'icon--sm')}
                    <span>${esc(srv)}</span>
                  </li>`,
                  )
                  .join('')}
              </ul>
            </div>

            <div class="service-card-foot">
              ${pricingHtml}
              <a href="${esc(href)}" class="btn ${isDark ? 'btn--light' : 'btn--dark'}">
                ${esc(line.ctaLabel)}
              </a>
            </div>
          </article>
        `;
      })
      .join('');

    if (secondaryLine) {
      const href = safeUrl(secondaryLine.ctaHref) || '#rz-second';
      const secLogoSrc = safeUrl(secondaryLine.logo);
      const secBadge = secLogoSrc
        ? `<span class="brand-tile brand-tile--sm">
            <img src="${esc(secLogoSrc)}" alt="${esc(secondaryLine.logoAlt || `Logo ${secondaryLine.name}`)}" width="56" height="56" decoding="async" />
          </span>`
        : `<span class="icon-box icon-box--sm">${iconSvg(secondaryLine.icon)}</span>`;
      secondaryWrap.innerHTML = `
        <article class="service-band">
          <div class="service-band-info">
            <div class="service-card-id">
              ${secBadge}
              <span class="code-label">${esc(secondaryLine.code)}</span>
              <span class="badge badge--muted">${esc(secondaryLine.statusLabel)}</span>
            </div>
            <h3 class="service-title service-title--band">${esc(secondaryLine.name)}</h3>
            <p class="service-subtitle">${esc(secondaryLine.subtitle)}</p>
            <p class="service-desc">${esc(secondaryLine.description)}</p>
          </div>

          <ul class="service-band-list">
            ${secondaryLine.services
              .map(
                (srv) => `
              <li class="check-item">
                ${iconSvg('check', 'icon--sm')}
                <span>${esc(srv)}</span>
              </li>`,
              )
              .join('')}
          </ul>

          <div class="service-band-cta">
            <a href="${esc(href)}" class="btn btn--outline-light">
              ${esc(secondaryLine.ctaLabel)}
            </a>
          </div>
        </article>
      `;
    }
  }

  function renderProjects() {
    const featuredWrap = document.getElementById('projects-featured');
    const gridWrap = document.getElementById('projects-grid');
    if (!featuredWrap || !gridWrap) return;

    const featured = data.projects.find((p) => p.featured) || data.projects[0];
    const others = data.projects.filter((p) => !featured || p.id !== featured.id);

    if (featured) {
      const href = safeUrl(featured.url);
      const imgSrc = safeUrl(featured.image);
      const mediaHtml = imgSrc
        ? `<img
            src="${esc(imgSrc)}"
            alt="${esc(featured.imageAlt)}"
            width="${Number(featured.imageWidth) || 512}"
            height="${Number(featured.imageHeight) || 512}"
            decoding="async"
            class="${featured.imageFit === 'contain' ? 'project-logo-img' : 'parallax-img'}"
          />`
        : `<div class="media-placeholder">${iconSvg('imageOff', 'icon--lg')}<span>Pratinjau proyek belum tersedia</span></div>`;

      featuredWrap.innerHTML = `
        <article class="project-featured">
          <div class="project-featured-media">
            ${mediaHtml}
            ${featured.imageNote ? `<p class="project-media-note">${esc(featured.imageNote)}</p>` : ''}
          </div>
          <div class="project-featured-body">
            <div>
              <div class="project-meta">
                <span class="badge">${esc(featured.category)}</span>
                <span class="project-client">${esc(featured.client)}</span>
              </div>
              <h3 class="project-title">${esc(featured.name)}</h3>
              <p class="project-desc">${esc(featured.description)}</p>
              <ul class="tag-list project-tags" aria-label="Technology stack ${esc(featured.name)}">
                ${featured.techStack.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}
              </ul>
            </div>
            <div class="project-foot">
              ${
                href
                  ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(featured.urlLabel || 'Lihat Proyek')}: ${esc(featured.name)}" class="btn btn--dark">
                      <span>${esc(featured.urlLabel || 'Lihat Proyek')}</span>
                      ${iconSvg('external', 'icon--sm')}
                    </a>`
                  : `<span class="project-status">${esc(featured.statusNote || 'URL proyek belum tersedia')}</span>`
              }
            </div>
          </div>
        </article>
      `;
    }

    gridWrap.innerHTML = others
      .map((project) => {
        const href = safeUrl(project.url);
        const imgSrc = safeUrl(project.image);
        return `
          <article class="project-card" data-reveal-item>
            <div class="parallax-frame" data-parallax-frame>
              ${
                imgSrc
                  ? `<img
                      src="${esc(imgSrc)}"
                      alt="${esc(project.imageAlt)}"
                      width="${Number(project.imageWidth) || 1024}"
                      height="${Number(project.imageHeight) || 640}"
                      decoding="async"
                      class="parallax-img"
                      data-parallax-img
                    />`
                  : `<div class="media-placeholder">${iconSvg('imageOff', 'icon--lg')}<span>Pratinjau proyek belum tersedia</span></div>`
              }
            </div>

            <div class="project-card-body">
              <div>
                <div class="project-meta">
                  <span class="badge">${esc(project.category)}</span>
                  <span class="project-client">${esc(project.client)}</span>
                </div>
                <h3 class="project-title project-title--card">${esc(project.name)}</h3>
                <p class="project-desc">${esc(project.description)}</p>
                <ul class="tag-list project-tags" aria-label="Technology stack ${esc(project.name)}">
                  ${project.techStack.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}
                </ul>
              </div>
              <div class="project-foot">
                ${
                  href
                    ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(project.urlLabel || 'Lihat Proyek')}: ${esc(project.name)}" class="btn btn--dark">
                        <span>${esc(project.urlLabel || 'Lihat Proyek')}</span>
                        ${iconSvg('external', 'icon--sm')}
                      </a>`
                    : `<span class="project-status">${esc(project.statusNote || 'URL proyek belum tersedia')}</span>`
                }
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderDocumentation() {
    const wrap = document.getElementById('docs-grid');
    if (!wrap) return;

    wrap.innerHTML = data.serviceDocumentations
      .map((doc) => {
        const imgSrc = safeUrl(doc.image);
        return `
          <article class="doc-card" data-reveal-item>
            <div class="doc-media">
              ${
                imgSrc
                  ? `<img src="${esc(imgSrc)}" alt="${esc(doc.imageAlt || doc.title)}" width="576" height="432" decoding="async" />`
                  : `<div class="media-placeholder">
                      <span class="icon-box icon-box--lg">${iconSvg(doc.icon)}</span>
                      <span>Foto dokumentasi belum tersedia</span>
                    </div>`
              }
              <span class="doc-number">${esc(doc.number)}</span>
            </div>

            <div class="doc-body">
              <div>
                <p class="doc-cat">${esc(doc.category)}</p>
                <h3 class="doc-title">${esc(doc.title)}</h3>
                <p class="doc-summary">${esc(doc.summary)}</p>
              </div>
              <div class="doc-meta">
                <span>${esc(doc.deviceExample)}</span>
                ${doc.capturedAt ? `<span>${esc(doc.capturedAt)}</span>` : ''}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderSecond() {
    const introEl = document.getElementById('second-intro');
    const offeringsEl = document.getElementById('second-offerings');
    const badgeEl = document.getElementById('second-stock-badge');
    const catalogEl = document.getElementById('second-catalog');
    if (!offeringsEl || !badgeEl || !catalogEl) return;

    const sec = data.rzSecond;
    if (introEl) introEl.textContent = sec.intro;

    offeringsEl.innerHTML = sec.offerings
      .map(
        (item) => `
        <li class="offering-item">
          <h3 class="offering-title">${esc(item.title)}</h3>
          <p class="offering-detail">${esc(item.detail)}</p>
        </li>`,
      )
      .join('');

    const available = (sec.products || []).filter((p) => p && p.available);
    const req = sec.requestService || {};
    badgeEl.textContent =
      available.length === 0
        ? req.badgeLabel || 'Pre-Order / Request Unit'
        : `${available.length} unit tersedia`;

    if (available.length === 0) {
      const ctaHref = safeUrl(req.ctaHref) || 'https://wa.me/6285601546289';
      const isExternal = ctaHref.startsWith('http');
      const stepsHtml = Array.isArray(req.steps) && req.steps.length
        ? `<ol class="request-steps">
            ${req.steps
              .map(
                (step, idx) => `
              <li class="request-step">
                <span class="request-step-num">${String(idx + 1).padStart(2, '0')}</span>
                <span class="request-step-text">${esc(step)}</span>
              </li>`,
              )
              .join('')}
          </ol>`
        : '';

      catalogEl.innerHTML = `
        <div class="request-panel">
          <div class="request-panel-head">
            <span class="icon-box icon-box--lg">${iconSvg('package', 'icon--lg')}</span>
            <div>
              <h4 class="request-panel-title">${esc(req.heading || 'Pencarian & Pemesanan Unit Bekas Sesuai Bujet')}</h4>
              <p class="request-panel-desc">${esc(req.description || '')}</p>
            </div>
          </div>
          ${stepsHtml}
          <div class="request-panel-action">
            <a href="${esc(ctaHref)}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ''} class="btn btn--dark">
              <span>${esc(req.ctaLabel || 'Ajukan Pencarian Unit via WhatsApp')}</span>
              ${isExternal ? iconSvg('external', 'icon--sm') : ''}
            </a>
          </div>
        </div>
      `;
      return;
    }

    catalogEl.innerHTML = `
      <div class="products-grid">
        ${available
          .map((product) => {
            const imgSrc = safeUrl(product.image);
            return `
              <article class="product-card">
                <div class="product-media">
                  ${
                    imgSrc
                      ? `<img src="${esc(imgSrc)}" alt="${esc(product.imageAlt || product.name)}" width="800" height="600" decoding="async" />`
                      : `<div class="media-placeholder">${iconSvg('imageOff', 'icon--lg')}<span>Foto unit belum tersedia</span></div>`
                  }
                </div>
                <div class="product-body">
                  <div>
                    <div class="project-meta">
                      <span class="badge">${esc(product.category)}</span>
                      <span class="project-client">${esc(product.condition)}</span>
                    </div>
                    <h4 class="product-name">${esc(product.name)}</h4>
                    <p class="product-price">${esc(formatRupiah(product.priceIdr))}</p>
                    <p class="product-desc">${esc(product.description)}</p>
                    <ul class="tag-list product-specs">
                      ${(product.specs || []).map((s) => `<li class="tag">${esc(s)}</li>`).join('')}
                    </ul>
                  </div>
                  <div class="product-foot">
                    ${product.warrantyNote ? `<p class="product-warranty">${esc(product.warrantyNote)}</p>` : ''}
                    <a href="#contact" class="btn btn--dark btn--full">Tanyakan unit ini</a>
                  </div>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function renderWhyAndAbout() {
    const whyEl = document.getElementById('why-list');
    if (whyEl) {
      whyEl.innerHTML = data.advantages
        .map(
          (item) => `
          <li class="why-row" data-reveal-item>
            <span class="why-num">${esc(item.number)}</span>
            <h3 class="why-title">${esc(item.title)}</h3>
            <p class="why-desc">${esc(item.description)}</p>
          </li>`,
        )
        .join('');
    }

    const leadEl = document.getElementById('about-lead');
    const parasEl = document.getElementById('about-paragraphs');
    const factsEl = document.getElementById('about-facts');

    if (leadEl) leadEl.textContent = data.about.lead;
    if (parasEl) {
      parasEl.innerHTML = data.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
    }
    if (factsEl) {
      factsEl.innerHTML = data.about.facts
        .map(
          (fact) => `
          <div class="fact-row">
            <dt class="fact-label">${esc(fact.label)}</dt>
            <dd class="fact-value">${esc(fact.value)}</dd>
          </div>`,
        )
        .join('');
    }
  }

  function renderContactAndFooter() {
    const headlineEl = document.getElementById('contact-headline');
    const descEl = document.getElementById('contact-description');
    const gridEl = document.getElementById('contact-grid');
    if (headlineEl) headlineEl.textContent = data.contact.headline;
    if (descEl) descEl.textContent = data.contact.description;

    if (gridEl) {
      gridEl.innerHTML = data.contact.channels
        .map((channel) => {
          const href = safeUrl(channel.url);
          return `
            <div class="contact-card" data-reveal-item>
              <div>
                <div class="contact-card-top">
                  <span class="contact-icon">${iconSvg(channel.id)}</span>
                  ${channel.isPlaceholder ? '<span class="badge badge--dark">Segera hadir</span>' : ''}
                </div>
                <h3 class="contact-label">${esc(channel.label)}</h3>
                <p class="contact-value">${esc(channel.displayValue)}</p>
                <p class="contact-desc">${esc(channel.description)}</p>
              </div>
              <div class="contact-foot">
                ${
                  href
                    ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer" class="btn btn--light btn--full">
                        <span>${esc(channel.actionLabel)}</span>
                        ${iconSvg('external', 'icon--sm')}
                      </a>`
                    : `<span aria-disabled="true" class="btn btn--disabled btn--full">Tautan belum diisi</span>`
                }
              </div>
            </div>
          `;
        })
        .join('');
    }

    const linesEl = document.getElementById('footer-lines');
    if (linesEl) {
      linesEl.innerHTML = data.businessLines
        .map((line) => {
          const href = safeUrl(line.ctaHref) || '#services';
          return `
            <li>
              <a href="${esc(href)}" class="footer-line-link">
                <span class="footer-line-name">${esc(line.name)}</span>
                <span class="footer-line-sub">${esc(line.subtitle)}</span>
              </a>
            </li>`;
        })
        .join('');
    }

    const channelsEl = document.getElementById('footer-channels');
    if (channelsEl) {
      channelsEl.innerHTML = data.contact.channels
        .map((channel) => {
          const href = safeUrl(channel.url);
          return href
            ? `<li><a href="${esc(href)}" target="_blank" rel="noopener noreferrer" class="footer-link">${esc(channel.label)}</a></li>`
            : `<li><span class="footer-muted">${esc(channel.label)} (belum tersedia)</span></li>`;
        })
        .join('');
    }

    const yearEl = document.getElementById('copyright-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     Accessible Mobile Drawer & Active Nav Tracking
     ------------------------------------------------------------------------ */

  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileTemplate = document.getElementById('mobile-nav-template');
    const openIcon = document.getElementById('icon-menu-open');
    const closeIcon = document.getElementById('icon-menu-close');
    if (!toggleBtn || !mobileNav || !openIcon || !closeIcon) return;

    const setOpen = (isOpen, restoreFocus = false) => {
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute(
        'aria-label',
        isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi',
      );
      openIcon.classList.toggle('is-hidden', isOpen);
      closeIcon.classList.toggle('is-hidden', !isOpen);

      if (isOpen) {
        if (mobileTemplate && mobileNav.children.length === 0) {
          mobileNav.appendChild(mobileTemplate.content.cloneNode(true));
          mobileNav.querySelectorAll('[data-mobile-nav-link]').forEach((link) => {
            link.addEventListener('click', () => setOpen(false));
          });
        }
        mobileNav.classList.remove('is-hidden');
        if (!prefersReducedMotion() && hasMotion()) {
          try {
            window.Motion.animate(
              mobileNav,
              { opacity: [0, 1], y: [-10, 0] },
              { duration: 0.24, easing: [0.22, 1, 0.36, 1] },
            );
          } catch (_) {
            /* fallback: instant display */
          }
        }
      } else {
        mobileNav.classList.add('is-hidden');
        if (mobileTemplate) {
          mobileNav.innerHTML = '';
        }
        if (restoreFocus) toggleBtn.focus();
      }
    };

    toggleBtn.addEventListener('click', () => {
      const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setOpen(!currentlyOpen);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setOpen(false, true);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768 && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
      }
    });
  }

  function initActiveNav() {
    const header = document.getElementById('site-header');
    const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
    const trackedMap = {
      home: 'home',
      services: 'services',
      documentation: 'services',
      'rz-second': 'services',
      projects: 'projects',
      'why-rz': 'about',
      about: 'about',
      contact: 'contact',
    };
    const sections = Object.keys(trackedMap)
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const setScrolled = () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    setScrolled();
    window.addEventListener('scroll', setScrolled, { passive: true });

    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const setActive = (id) => {
      navLinks.forEach((link) => {
        const matches = link.getAttribute('data-nav-link') === id;
        link.classList.toggle('is-active', matches);
        if (matches) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActive(trackedMap[visible[0].target.id] || visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     Lenis Smooth Scroll + Anchor Interception
     ------------------------------------------------------------------------ */

  function initSmoothScroll() {
    const headerHeight = 76;

    if (!prefersReducedMotion() && hasLenis()) {
      lenisInstance = new window.Lenis({
        duration: 1.05,
        lerp: 0.09,
        smoothWheel: true,
        touchMultiplier: 1.3,
      });

      if (hasGSAP() && hasScrollTrigger()) {
        lenisInstance.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => {
          if (lenisInstance) lenisInstance.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => {
          if (!lenisInstance) return;
          lenisInstance.raf(time);
          window.requestAnimationFrame(raf);
        };
        window.requestAnimationFrame(raf);
      }
    }

    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();

      if (lenisInstance && !prefersReducedMotion()) {
        lenisInstance.scrollTo(target, { offset: -headerHeight });
      } else {
        const targetTop =
          hash === '#home'
            ? 0
            : Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight);
        window.scrollTo({
          top: targetTop,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      }

      if (hash === '#main-content') {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }

      // Jaga kolom URL tetap bersih tanpa fragment #section
      if (window.location.hash && window.history && window.history.replaceState) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    });

    // Bersihkan fragment #section bila halaman dibuka lewat tautan ber-hash
    if (window.location.hash && window.history && window.history.replaceState) {
      window.addEventListener(
        'load',
        () => {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        },
        { once: true },
      );
    }
  }

  /* ------------------------------------------------------------------------
     GSAP + ScrollTrigger Reveals & Parallax Scroll
     ------------------------------------------------------------------------ */

  function initGSAPAnimations() {
    if (prefersReducedMotion() || !hasGSAP()) return;

    const gsap = window.gsap;
    const hasST = hasScrollTrigger();
    if (hasST) gsap.registerPlugin(window.ScrollTrigger);

    // 1. Hero crisp staggered entrance (content remains visible at opacity 1 on load)
    const heroItems = document.querySelectorAll('[data-hero-reveal]');
    if (heroItems.length) {
      gsap.from(heroItems, {
        y: 12,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }

    const heroShot = document.getElementById('hero-shot-img');
    if (heroShot) {
      gsap.fromTo(
        heroShot,
        { scale: 1.05 },
        { scale: 1, duration: 0.9, ease: 'power2.out', clearProps: 'transform' },
      );
    }

    if (!hasST) return;

    // 2. Top reading progress bar
    const progressBar = document.getElementById('scroll-progress-bar');
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    }

    // 3. Parallax scroll layers (GPU transform only)
    const heroGlow = document.getElementById('hero-glow');
    if (heroGlow) {
      gsap.to(heroGlow, {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const heroVisual = document.getElementById('hero-visual');
      if (heroVisual) {
        gsap.to(heroVisual, {
          y: -32,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      const slowWrap = document.querySelector('[data-parallax-slow]');
      if (slowWrap) {
        gsap.fromTo(
          slowWrap,
          { y: 18 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: '#why-rz',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }

      const aboutCard = document.querySelector('[data-parallax-card]');
      if (aboutCard) {
        gsap.fromTo(
          aboutCard,
          { y: 20 },
          {
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: '#about',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }
    });

    // Internal screenshot image parallax inside overflow-hidden 16:10 frames
    document.querySelectorAll('[data-parallax-frame]').forEach((frame) => {
      const img = frame.querySelector('[data-parallax-img]');
      if (!img) return;
      gsap.fromTo(
        img,
        { scale: 1.04, yPercent: -2 },
        {
          scale: 1.04,
          yPercent: 2,
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    });

    // 4. Subtle scroll-triggered settle (never hides initial content with opacity: 0)
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 14,
        duration: 0.5,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      });
    });

    document.querySelectorAll('[data-reveal-group]').forEach((group) => {
      const items = group.querySelectorAll('[data-reveal-item]');
      if (!items.length) return;
      gsap.from(items, {
        y: 14,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: group,
          start: 'top 92%',
          once: true,
        },
      });
    });
  }

  /* ------------------------------------------------------------------------
     Motion (motion.dev) Tactile Micro-Interactions
     ------------------------------------------------------------------------ */

  function initMotionMicroInteractions() {
    if (prefersReducedMotion() || !supportsFineHover() || !hasMotion()) return;

    const animate = window.Motion.animate;
    const interactiveEls = document.querySelectorAll('.btn:not([aria-disabled="true"]), .hero-quick-card');

    interactiveEls.forEach((el) => {
      el.addEventListener('pointerenter', () => {
        try {
          animate(el, { y: -2 }, { duration: 0.2, easing: [0.22, 1, 0.36, 1] });
        } catch (_) {
          /* ignore */
        }
      });

      el.addEventListener('pointerleave', () => {
        try {
          animate(el, { y: 0, scale: 1 }, { duration: 0.22, easing: [0.22, 1, 0.36, 1] });
        } catch (_) {
          /* ignore */
        }
      });

      el.addEventListener('pointerdown', () => {
        try {
          animate(el, { scale: 0.98 }, { duration: 0.1 });
        } catch (_) {
          /* ignore */
        }
      });

      el.addEventListener('pointerup', () => {
        try {
          animate(el, { scale: 1 }, { duration: 0.16, easing: [0.22, 1, 0.36, 1] });
        } catch (_) {
          /* ignore */
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  function boot() {
    renderServices();
    renderProjects();
    renderDocumentation();
    renderSecond();
    renderWhyAndAbout();
    renderContactAndFooter();

    initMobileMenu();
    initActiveNav();
    initSmoothScroll();
    initGSAPAnimations();
    initMotionMicroInteractions();

    window.addEventListener('load', () => {
      if (hasScrollTrigger()) {
        window.ScrollTrigger.refresh();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
