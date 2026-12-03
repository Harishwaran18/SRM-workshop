(function () {
  'use strict';

  const API_BASE =
    window.SRM_API_BASE ||
    (window.location.protocol === 'file:' ? 'http://localhost:4000/api' : '/api');

  const state = {
    programs: [],
    search: '',
    category: '',
    searchTimer: null
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (char) => {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[char];
    });
  }

  async function request(path, options) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(API_BASE + path, {
        ...options,
        signal: controller.signal,
        headers: { 'content-type': 'application/json', ...(options && options.headers) }
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        const message = payload?.error?.message || `Request failed (${response.status})`;
        throw new Error(message);
      }
      return payload;
    } finally {
      clearTimeout(timer);
    }
  }

  function field(form, name) {
    return form.elements.namedItem(name);
  }

  function setStatus(element, message, tone) {
    if (!element) return;
    element.textContent = message;
    element.classList.remove('hidden', 'text-emerald-400', 'text-rose-400');
    element.classList.add(tone === 'error' ? 'text-rose-400' : 'text-emerald-400');
  }

  function refreshIcons() {
    if (window.lucide) window.lucide.createIcons();
  }

  function toast(message) {
    if (typeof window.showToast === 'function') window.showToast(message);
  }

  async function hydrateStats() {
    const nodes = document.querySelectorAll('.counter-v[data-stat]');
    if (!nodes.length) return;
    try {
      const { data } = await request('/stats');
      const byKey = new Map(data.map((row) => [row.key, row]));
      nodes.forEach((node) => {
        const stat = byKey.get(node.dataset.stat);
        if (!stat) return;
        node.dataset.target = stat.value;
        node.dataset.suffix = stat.suffix || '';
        delete node.dataset.done;
      });
      if (typeof window.initCounters === 'function') window.initCounters();
    } catch (error) {
      console.warn('Stats unavailable:', error.message);
    }
  }

  async function hydrateTicker() {
    const track = document.getElementById('tickerTrack');
    if (!track) return;
    try {
      const { data } = await request('/news?featured=true&limit=8');
      if (!data.length) return;
      const item = (row) =>
        `<span class="text-[10px] font-medium text-white/90 flex items-center gap-1.5"><i data-lucide="${escapeHtml(
          row.icon
        )}" class="w-3 h-3"></i>${escapeHtml(row.title)}</span>`;
      track.innerHTML = [...data, ...data].map(item).join('');
      refreshIcons();
    } catch (error) {
      console.warn('News ticker unavailable:', error.message);
    }
  }

  function programCard(program) {
    const badge = program.badge
      ? `<div class="absolute top-3 right-3 glass rounded-full px-2.5 py-0.5 text-[8px] font-semibold text-emerald-400">${escapeHtml(
          program.badge
        )}</div>`
      : '';
    const exams = (program.entranceExams || [])
      .map(
        (exam) =>
          `<span class="text-[8px] bg-white/5 rounded px-2 py-0.5 text-white/30">${escapeHtml(exam)}</span>`
      )
      .join('');
    return `<div class="cs glass glass-h rounded-2xl overflow-hidden transition-all group">
      <div class="aspect-[16/9] overflow-hidden relative">
        <img src="${escapeHtml(program.imageUrl)}" alt="" loading="lazy" class="w-full h-full object-cover opacity-50 group-hover:opacity-75 group-hover:scale-105 transition-all duration-700">
        ${badge}
      </div>
      <div class="p-5 relative z-10">
        <span class="text-[9px] font-semibold uppercase tracking-[.15em] text-indigo-400 mb-1 block">${escapeHtml(
          program.level
        )} · ${program.durationYears} Years${program.seats ? ` · ${program.seats} Seats` : ''}</span>
        <h3 class="text-sm font-medium mb-1">${escapeHtml(program.title)}</h3>
        <p class="text-[11px] text-white/30 font-light leading-relaxed mb-3">${escapeHtml(
          program.summary
        )}</p>
        <div class="flex gap-2 flex-wrap">${exams}</div>
      </div>
    </div>`;
  }

  async function loadPrograms() {
    const results = document.getElementById('programResults');
    if (!results) return;
    results.innerHTML = '<div class="glass rounded-2xl p-6 text-xs text-white/30">Loading programmes…</div>';
    try {
      const params = new URLSearchParams({ limit: '9' });
      if (state.category) params.set('category', state.category);
      if (state.search) params.set('q', state.search);
      const { data, meta } = await request('/programs?' + params.toString());
      state.programs = data;
      if (!data.length) {
        results.innerHTML =
          '<div class="glass rounded-2xl p-6 text-xs text-white/30">No programmes match that search. Try another keyword or category.</div>';
        return;
      }
      results.innerHTML =
        data.map(programCard).join('') +
        `<p class="md:col-span-2 lg:col-span-3 text-[10px] text-white/25">Showing ${data.length} of ${meta.total} programmes.</p>`;
      refreshIcons();
    } catch (error) {
      results.innerHTML = `<div class="glass rounded-2xl p-6 text-xs text-rose-400/80">Could not load programmes: ${escapeHtml(
        error.message
      )}</div>`;
    }
  }

  function eventCard(event) {
    const date = new Date(event.eventDate + 'T00:00:00');
    const label = Number.isNaN(date.getTime())
      ? event.eventDate
      : date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    return `<div class="stat-card">
      <div class="flex items-center justify-between gap-3 mb-3">
        <span class="text-[9px] font-semibold uppercase tracking-[.15em] text-indigo-400">${escapeHtml(
          event.category || 'Campus'
        )}</span>
        <span class="text-[10px] text-white/30">${escapeHtml(label)}</span>
      </div>
      <h3 class="text-sm font-medium mb-2">${escapeHtml(event.title)}</h3>
      <p class="text-[11px] text-white/30 font-light leading-relaxed mb-4">${escapeHtml(
        event.description
      )}</p>
      <div class="flex items-center gap-1.5 text-[10px] text-white/40"><i data-lucide="map-pin" class="w-3 h-3"></i>${escapeHtml(
        event.location
      )}</div>
    </div>`;
  }

  async function loadEvents() {
    const container = document.getElementById('homeEvents');
    if (!container) return;
    try {
      const { data } = await request('/events?upcoming=true&limit=3');
      if (!data.length) {
        container.innerHTML = '<div class="glass rounded-2xl p-6 text-xs text-white/30">No upcoming events right now.</div>';
        return;
      }
      container.innerHTML = data.map(eventCard).join('');
      refreshIcons();
    } catch (error) {
      container.innerHTML = `<div class="glass rounded-2xl p-6 text-xs text-rose-400/80">Could not load events: ${escapeHtml(
        error.message
      )}</div>`;
    }
  }

  async function populateProgrammeSelect() {
    const select = document.getElementById('enquiryProgram');
    if (!select) return;
    try {
      const { data } = await request('/programs?limit=100');
      data.forEach((program) => {
        const option = document.createElement('option');
        option.value = `${program.level} ${program.title}`;
        option.textContent = `${program.level} · ${program.title}`;
        select.appendChild(option);
      });
    } catch (error) {
      console.warn('Programme list unavailable:', error.message);
    }
  }

  function wireProgramFinder() {
    const search = document.getElementById('programSearch');
    const category = document.getElementById('programCategory');
    if (search) {
      search.addEventListener('input', () => {
        clearTimeout(state.searchTimer);
        state.searchTimer = setTimeout(() => {
          state.search = search.value.trim();
          loadPrograms();
        }, 300);
      });
    }
    if (category) {
      category.addEventListener('change', () => {
        state.category = category.value;
        loadPrograms();
      });
    }
  }

  function wireContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    const status = document.getElementById('contactStatus');
    const button = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const payload = {
        name: field(form, 'name').value.trim(),
        email: field(form, 'email').value.trim(),
        phone: field(form, 'phone').value.trim(),
        interest: field(form, 'interest').value,
        message: field(form, 'message').value.trim()
      };

      if (payload.name.length < 2 || !payload.email || payload.message.length < 5) {
        setStatus(status, 'Please enter your name, a valid email and a message.', 'error');
        return;
      }

      button.disabled = true;
      button.classList.add('opacity-60');
      try {
        const { data } = await request('/contact', {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        form.reset();
        setStatus(status, data.message, 'success');
        toast(data.message);
      } catch (error) {
        setStatus(status, error.message, 'error');
      } finally {
        button.disabled = false;
        button.classList.remove('opacity-60');
      }
    });
  }

  function wireEnquiryForm() {
    const form = document.getElementById('enquiryForm');
    if (!form) return;
    const status = document.getElementById('enquiryStatus');
    const button = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const payload = {
        name: field(form, 'name').value.trim(),
        email: field(form, 'email').value.trim(),
        phone: field(form, 'phone').value.trim(),
        program: field(form, 'program').value,
        qualification: field(form, 'qualification').value.trim(),
        message: field(form, 'message').value.trim()
      };

      if (payload.name.length < 2 || !payload.email) {
        setStatus(status, 'Please enter your name and a valid email.', 'error');
        return;
      }

      button.disabled = true;
      button.classList.add('opacity-60');
      try {
        const { data } = await request('/admissions/enquiry', {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        form.reset();
        setStatus(status, data.message, 'success');
        toast(data.message);
      } catch (error) {
        setStatus(status, error.message, 'error');
      } finally {
        button.disabled = false;
        button.classList.remove('opacity-60');
      }
    });
  }

  function init() {
    wireProgramFinder();
    wireContactForm();
    wireEnquiryForm();
    hydrateStats();
    hydrateTicker();
    loadPrograms();
    loadEvents();
    populateProgrammeSelect();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.SRM = { request, loadPrograms, API_BASE };
})();
