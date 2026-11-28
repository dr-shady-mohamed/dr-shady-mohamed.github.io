/* ==========================================================================
   Gallery & Lightbox System (Zero Duplicate Photos)
   ========================================================================== */

const GalleryController = {
  items: [],
  currentIndex: 0,
  activeFilter: 'all',

  init(eventsData) {
    this.buildGalleryItems(eventsData);
    this.renderGalleryGrid();
    this.setupLightboxEvents();
  },

  buildGalleryItems(eventsData) {
    const list = [];
    const seenSrcs = new Set();

    eventsData.forEach(ev => {
      const photos = ev.photos || [ev.coverImage];
      photos.forEach(photoPath => {
        if (!seenSrcs.has(photoPath)) {
          seenSrcs.add(photoPath);
          list.push({
            src: photoPath,
            title: ev.title,
            category: ev.categoryKey,
            categoryName: ev.categoryName,
            date: ev.date,
            eventId: ev.id
          });
        }
      });
    });
    this.items = list;
  },

  renderGalleryGrid(filter = 'all') {
    this.activeFilter = filter;
    const gridEl = document.getElementById('gallery-grid-container');
    if (!gridEl) return;

    const lang = App.currentLang || 'ar';
    const filtered = filter === 'all' 
      ? this.items 
      : this.items.filter(item => item.category === filter);

    gridEl.innerHTML = filtered.map((item, idx) => `
      <div class="gallery-item" data-idx="${idx}" onclick="GalleryController.openLightbox(${idx})">
        <img class="gallery-thumb" src="${item.src}" alt="${item.title[lang]}" loading="lazy">
        <div class="gallery-overlay">
          <div class="gallery-caption">${item.title[lang]}</div>
          <span style="font-size: 0.75rem; color: var(--gold-light);">${item.date}</span>
        </div>
      </div>
    `).join('');
  },

  filterGallery(catKey, btnEl) {
    document.querySelectorAll('.gallery-filter-btn').forEach(btn => btn.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    this.renderGalleryGrid(catKey);
  },

  openLightbox(index) {
    const filtered = this.activeFilter === 'all' 
      ? this.items 
      : this.items.filter(item => item.category === this.activeFilter);

    if (index < 0 || index >= filtered.length) return;
    this.currentIndex = index;

    const modal = document.getElementById('lightbox-modal');
    const imgEl = document.getElementById('lightbox-img');
    const captionEl = document.getElementById('lightbox-caption');

    const item = filtered[this.currentIndex];
    const lang = App.currentLang || 'ar';

    imgEl.src = item.src;
    captionEl.innerHTML = `<strong>${item.title[lang]}</strong> <span style="display:block; font-size:0.8rem; color:#CBD5E1;">${item.date} (${this.currentIndex + 1} / ${filtered.length})</span>`;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  openLightboxBySrc(src, title) {
    const idx = this.items.findIndex(item => item.src === src);
    if (idx !== -1) {
      this.activeFilter = 'all';
      this.openLightbox(idx);
    } else {
      const modal = document.getElementById('lightbox-modal');
      const imgEl = document.getElementById('lightbox-img');
      const captionEl = document.getElementById('lightbox-caption');

      imgEl.src = src;
      captionEl.innerHTML = `<strong>${title || ''}</strong>`;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  },

  closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) modal.classList.remove('open');
    document.body.style.overflow = '';
  },

  prevImage() {
    const filtered = this.activeFilter === 'all' 
      ? this.items 
      : this.items.filter(item => item.category === this.activeFilter);

    if (this.currentIndex > 0) {
      this.openLightbox(this.currentIndex - 1);
    } else {
      this.openLightbox(filtered.length - 1);
    }
  },

  nextImage() {
    const filtered = this.activeFilter === 'all' 
      ? this.items 
      : this.items.filter(item => item.category === this.activeFilter);

    if (this.currentIndex < filtered.length - 1) {
      this.openLightbox(this.currentIndex + 1);
    } else {
      this.openLightbox(0);
    }
  },

  setupLightboxEvents() {
    window.addEventListener('keydown', (e) => {
      const modal = document.getElementById('lightbox-modal');
      if (!modal || !modal.classList.contains('open')) return;

      if (e.key === 'Escape') this.closeLightbox();
      if (e.key === 'ArrowLeft') {
        if (App.currentLang === 'ar') this.nextImage();
        else this.prevImage();
      }
      if (e.key === 'ArrowRight') {
        if (App.currentLang === 'ar') this.prevImage();
        else this.nextImage();
      }
    });
  }
};
