/*
 * Edura Hub — Core Client Application (v2.0)
 * Zero external dependencies · Strict CSP compatible · XSS-safe DOM rendering
 */
(function () {
  'use strict';

  const STORAGE_BOOKMARKS = 'edura_bookmarks_v2';
  const STORAGE_COMPLETED = 'edura_completed_v2';

  function isSafeUrl(url) {
    if (typeof url !== 'string' || !url.trim()) return false;
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }

  function loadStringSet(key) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      return new Set(parsed.filter((v) => typeof v === 'string' && v.length < 64));
    } catch {
      return new Set();
    }
  }

  function saveStringSet(key, set) {
    try {
      window.localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch {
      /* Storage may be unavailable in private browsing */
    }
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (v === undefined || v === null || v === false) return;
        if (k === 'className') {
          node.className = v;
        } else if (k === 'text') {
          node.textContent = v;
        } else if (k.startsWith('aria-') || k.startsWith('data-') || k === 'id' || k === 'role' || k === 'title' || k === 'type' || k === 'href' || k === 'target' || k === 'rel' || k === 'value') {
          node.setAttribute(k, String(v));
        }
      });
    }
    if (Array.isArray(children)) {
      children.forEach((child) => {
        if (child) node.appendChild(child);
      });
    }
    return node;
  }

  function createSvgIcon(paths, size) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', String(size || 15));
    svg.setAttribute('height', String(size || 15));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    paths.forEach((d) => {
      const p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', d);
      svg.appendChild(p);
    });
    return svg;
  }

  const ICONS = {
    pdf: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M16 13H8', 'M16 17H8'],
    notes: ['M4 19.5A2.5 2.5 0 0 1 6.5 17H20', 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'],
    video: ['M23 7l-7 5 7 5V7z', 'M1 5h15v14H1z'],
    practice: ['M9 11l3 3L22 4', 'M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'],
    pyq: ['M12 20h9', 'M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z'],
    bookmark: ['M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'],
    check: ['M20 6L9 17l-5-5'],
    close: ['M18 6L6 18', 'M6 6l12 12'],
    external: ['M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6', 'M15 3h6v6', 'M10 14L21 3']
  };

  function makeExternalLink(href, label, variant, iconKey) {
    if (!isSafeUrl(href)) return null;
    const link = el('a', {
      href: href,
      target: '_blank',
      rel: 'noopener noreferrer',
      className: 'res-link ' + variant
    });
    if (ICONS[iconKey]) link.appendChild(createSvgIcon(ICONS[iconKey], 14));
    link.appendChild(el('span', { text: label }));
    return link;
  }

  function findChapterIndex() {
    const catalog = window.EDURA_CATALOG || {};
    const map = new Map();
    Object.entries(catalog).forEach(([classKey, cls]) => {
      cls.subjects.forEach((subject) => {
        subject.chapters.forEach((ch) => {
          map.set(ch.id, {
            classKey,
            classTitle: cls.title,
            subjectName: subject.name,
            chapter: ch
          });
        });
      });
    });
    return map;
  }

  /* ---------- Global Header & Saved Drawer ---------- */
  const bookmarks = loadStringSet(STORAGE_BOOKMARKS);
  const completed = loadStringSet(STORAGE_COMPLETED);
  const chapterIndex = findChapterIndex();

  function updateSavedCount() {
    document.querySelectorAll('[data-saved-count]').forEach((badge) => {
      badge.textContent = String(bookmarks.size);
    });
  }

  function initNavigation() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navLinks');
    if (toggle && menu) {
      toggle.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });
    }
  }

  function renderSavedDrawer() {
    const body = document.getElementById('savedDrawerBody');
    const clearBtn = document.getElementById('clearSavedBtn');
    if (!body) return;
    body.textContent = '';

    const items = [];
    bookmarks.forEach((id) => {
      const entry = chapterIndex.get(id);
      if (entry) items.push(entry);
    });

    if (clearBtn) clearBtn.disabled = items.length === 0;

    if (items.length === 0) {
      body.appendChild(
        el('div', { className: 'empty-state' }, [
          el('h3', { text: 'No saved chapters yet' }),
          el('p', { text: 'Bookmark chapters inside Class 10, 11, or 12 dashboards to revisit them quickly.' })
        ])
      );
      return;
    }

    items.forEach(({ classKey, classTitle, subjectName, chapter }) => {
      const actions = el('div', { className: 'resource-actions' });
      const openPage = el('a', {
        href: classKey + '.html',
        className: 'btn btn-outline btn-sm',
        text: 'Open ' + classTitle
      });
      actions.appendChild(openPage);
      if (isSafeUrl(chapter.ncertPdf)) {
        actions.appendChild(makeExternalLink(chapter.ncertPdf, 'PDF', 'pdf', 'pdf'));
      }
      const removeBtn = el('button', {
        type: 'button',
        className: 'btn btn-outline btn-sm',
        text: 'Remove'
      });
      removeBtn.addEventListener('click', () => {
        bookmarks.delete(chapter.id);
        saveStringSet(STORAGE_BOOKMARKS, bookmarks);
        updateSavedCount();
        renderSavedDrawer();
        document.dispatchEvent(new CustomEvent('edura:state-changed'));
      });
      actions.appendChild(removeBtn);

      body.appendChild(
        el('div', { className: 'saved-item' }, [
          el('div', { className: 'saved-item-title', text: chapter.chapter + ': ' + chapter.title }),
          el('div', { className: 'saved-item-sub', text: classTitle + ' · ' + subjectName + (chapter.book ? ' · ' + chapter.book : '') }),
          actions
        ])
      );
    });
  }

  function initSavedDrawer() {
    const openBtn = document.getElementById('openSavedBtn');
    const closeBtn = document.getElementById('closeSavedBtn');
    const backdrop = document.getElementById('savedBackdrop');
    const drawer = document.getElementById('savedDrawer');
    const clearBtn = document.getElementById('clearSavedBtn');
    if (!drawer || !backdrop) return;

    function open() {
      renderSavedDrawer();
      backdrop.classList.add('open');
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
    }

    function close() {
      backdrop.classList.remove('open');
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    }

    if (openBtn) openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        bookmarks.clear();
        saveStringSet(STORAGE_BOOKMARKS, bookmarks);
        updateSavedCount();
        renderSavedDrawer();
        document.dispatchEvent(new CustomEvent('edura:state-changed'));
      });
    }
    updateSavedCount();
  }

  /* ---------- Homepage Quick Search ---------- */
  function initHomeSearch() {
    const form = document.getElementById('homeSearchForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('homeSearchInput');
      const clsSelect = document.getElementById('homeSearchClass');
      const targetClass = clsSelect && ['class10', 'class11', 'class12'].includes(clsSelect.value)
        ? clsSelect.value
        : 'class12';
      const query = input ? input.value.trim().slice(0, 80) : '';
      const url = targetClass + '.html' + (query ? '?q=' + encodeURIComponent(query) : '');
      window.location.href = url;
    });
  }

  /* ---------- Class Dashboard (Class 10, 11, 12) ---------- */
  function initDashboard() {
    const root = document.getElementById('dashboardRoot');
    if (!root || !window.EDURA_CATALOG) return;

    const classKey = root.getAttribute('data-class');
    const classData = window.EDURA_CATALOG[classKey];
    if (!classData) return;

    const subjectGrid = document.getElementById('subjectGrid');
    const boardStrip = document.getElementById('boardStrip');
    const bookFilter = document.getElementById('bookFilter');
    const searchInput = document.getElementById('chapterSearch');
    const tabGroup = document.getElementById('resourceTabs');
    const chapterList = document.getElementById('chapterList');
    const resultsMeta = document.getElementById('resultsMeta');
    const progressText = document.getElementById('progressText');
    const progressFill = document.getElementById('progressFill');
    const progressPct = document.getElementById('progressPct');
    const statChapters = document.getElementById('statChapters');
    const statSubjects = document.getElementById('statSubjects');

    const params = new URLSearchParams(window.location.search);
    const initialQuery = (params.get('q') || '').slice(0, 80);
    const requestedSubject = params.get('subject') || '';

    const allClassChapters = classData.subjects.flatMap((s) => s.chapters);
    if (statChapters) statChapters.textContent = String(allClassChapters.length);
    if (statSubjects) statSubjects.textContent = String(classData.subjects.length);

    let activeSubjectId = 'all';
    if (requestedSubject && classData.subjects.some((s) => s.id === requestedSubject)) {
      activeSubjectId = requestedSubject;
    } else if (!initialQuery && classData.subjects.length > 0) {
      activeSubjectId = classData.subjects[0].id;
    }
    let activeBook = 'all';
    let activeResourceType = 'all';
    if (searchInput && initialQuery) {
      searchInput.value = initialQuery;
    }

    function updateProgress() {
      const total = allClassChapters.length;
      const done = allClassChapters.filter((ch) => completed.has(ch.id)).length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      if (progressText) progressText.textContent = done + ' of ' + total + ' chapters marked complete';
      if (progressFill) progressFill.style.width = pct + '%';
      if (progressPct) progressPct.textContent = pct + '%';
    }

    function renderSubjectCards() {
      if (!subjectGrid) return;
      subjectGrid.textContent = '';

      const allCard = el('button', {
        type: 'button',
        className: 'subject-pill' + (activeSubjectId === 'all' ? ' active' : '')
      }, [
        el('div', { className: 'subject-pill-top' }, [
          el('span', { className: 'subject-pill-emoji', text: '📚', 'aria-hidden': 'true' }),
          el('span', { className: 'subject-pill-count', text: allClassChapters.length + ' ch' })
        ]),
        el('span', { className: 'subject-pill-name', text: 'All Subjects' })
      ]);
      allCard.addEventListener('click', () => {
        activeSubjectId = 'all';
        activeBook = 'all';
        renderAll();
      });
      subjectGrid.appendChild(allCard);

      classData.subjects.forEach((subj) => {
        const card = el('button', {
          type: 'button',
          className: 'subject-pill' + (activeSubjectId === subj.id ? ' active' : '')
        }, [
          el('div', { className: 'subject-pill-top' }, [
            el('span', { className: 'subject-pill-emoji', text: subj.emoji, 'aria-hidden': 'true' }),
            el('span', { className: 'subject-pill-count', text: subj.chapters.length + ' ch' })
          ]),
          el('span', { className: 'subject-pill-name', text: subj.name })
        ]);
        card.addEventListener('click', () => {
          activeSubjectId = subj.id;
          activeBook = 'all';
          renderAll();
        });
        subjectGrid.appendChild(card);
      });
    }

    function renderBoardStrip() {
      if (!boardStrip) return;
      boardStrip.textContent = '';
      const activeSubj = classData.subjects.find((s) => s.id === activeSubjectId);

      const copy = el('div', { className: 'board-strip-copy' });
      const links = el('div', { className: 'board-strip-links' });

      if (activeSubj && activeSubj.board) {
        copy.appendChild(el('strong', { text: classData.title + ' ' + activeSubj.name + ' — Official Exam & Study Portals' }));
        copy.appendChild(el('span', { text: activeSubj.description }));
        if (isSafeUrl(activeSubj.board.sqp)) {
          links.appendChild(el('a', { href: activeSubj.board.sqp, target: '_blank', rel: 'noopener noreferrer', className: 'btn btn-dark btn-sm', text: '2026–27 SQP (PDF)' }));
        }
        if (isSafeUrl(activeSubj.board.ms)) {
          links.appendChild(el('a', { href: activeSubj.board.ms, target: '_blank', rel: 'noopener noreferrer', className: 'btn btn-outline btn-sm', text: 'Marking Scheme (PDF)' }));
        }
        if (isSafeUrl(activeSubj.board.portal)) {
          links.appendChild(el('a', { href: activeSubj.board.portal, target: '_blank', rel: 'noopener noreferrer', className: 'btn btn-outline btn-sm', text: activeSubj.board.portalLabel || 'NCERT Portal' }));
        }
        if (isSafeUrl(activeSubj.board.exemplar)) {
          links.appendChild(el('a', { href: activeSubj.board.exemplar, target: '_blank', rel: 'noopener noreferrer', className: 'btn btn-outline btn-sm', text: activeSubj.board.exemplarLabel || 'NCERT Exemplar' }));
        }
        if (isSafeUrl(activeSubj.board.hub)) {
          links.appendChild(el('a', { href: activeSubj.board.hub, target: '_blank', rel: 'noopener noreferrer', className: 'btn btn-primary btn-sm', text: activeSubj.board.hubLabel || 'Course Hub' }));
        }
      } else {
        copy.appendChild(el('strong', { text: classData.title + ' Complete Resource Index' }));
        copy.appendChild(el('span', { text: 'Select a subject card above for official CBSE Sample Question Papers, Marking Schemes, and curated course hubs.' }));
        links.appendChild(el('a', { href: 'https://ncert.nic.in/textbook.php', target: '_blank', rel: 'noopener noreferrer', className: 'btn btn-dark btn-sm', text: 'NCERT Textbooks' }));
        links.appendChild(el('a', { href: 'https://cbseacademic.nic.in/sqp_archive.html', target: '_blank', rel: 'noopener noreferrer', className: 'btn btn-outline btn-sm', text: 'CBSE SQP Archive' }));
      }

      boardStrip.appendChild(copy);
      boardStrip.appendChild(links);
    }

    function getScopedItems() {
      const items = [];
      classData.subjects.forEach((subj) => {
        if (activeSubjectId !== 'all' && subj.id !== activeSubjectId) return;
        subj.chapters.forEach((ch) => {
          items.push({ subject: subj, chapter: ch });
        });
      });
      return items;
    }

    function renderBookFilter() {
      if (!bookFilter) return;
      const scoped = getScopedItems();
      const books = Array.from(new Set(scoped.map((i) => i.chapter.book).filter(Boolean)));
      bookFilter.textContent = '';
      bookFilter.appendChild(el('option', { value: 'all', text: 'All Books / Units' }));
      books.forEach((b) => {
        bookFilter.appendChild(el('option', { value: b, text: b }));
      });
      if (!books.includes(activeBook)) activeBook = 'all';
      bookFilter.value = activeBook;
      bookFilter.hidden = books.length <= 1;
    }

    function matchesResourceType(ch) {
      if (activeResourceType === 'all') return true;
      if (activeResourceType === 'notes') return isSafeUrl(ch.ncertPdf) || isSafeUrl(ch.notesUrl);
      if (activeResourceType === 'video') return isSafeUrl(ch.videoUrl);
      if (activeResourceType === 'practice') return isSafeUrl(ch.practiceUrl);
      if (activeResourceType === 'pyq') return isSafeUrl(ch.pyqUrl);
      return true;
    }

    function renderChapters() {
      if (!chapterList) return;
      chapterList.textContent = '';

      const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const filtered = getScopedItems().filter(({ subject, chapter }) => {
        if (activeBook !== 'all' && chapter.book !== activeBook) return false;
        if (!matchesResourceType(chapter)) return false;
        if (!query) return true;
        const haystack = [subject.name, chapter.chapter, chapter.title, chapter.book, chapter.topics].join(' ').toLowerCase();
        return haystack.includes(query);
      });

      if (resultsMeta) {
        const subjectLabel = activeSubjectId === 'all'
          ? 'All subjects'
          : (classData.subjects.find((s) => s.id === activeSubjectId) || { name: '' }).name;
        resultsMeta.textContent = 'Showing ' + filtered.length + ' chapter' + (filtered.length === 1 ? '' : 's') + ' · ' + subjectLabel;
      }

      if (filtered.length === 0) {
        chapterList.appendChild(
          el('div', { className: 'empty-state' }, [
            el('h3', { text: 'No matching chapters found' }),
            el('p', { text: 'Try clearing your search keyword or switching the resource filter to "All".' })
          ])
        );
        return;
      }

      filtered.forEach(({ subject, chapter }) => {
        const isDone = completed.has(chapter.id);
        const isSaved = bookmarks.has(chapter.id);

        const doneBtn = el('button', {
          type: 'button',
          className: 'icon-btn' + (isDone ? ' active-done' : ''),
          title: isDone ? 'Mark as incomplete' : 'Mark chapter complete',
          'aria-label': (isDone ? 'Mark incomplete: ' : 'Mark complete: ') + chapter.title,
          'aria-pressed': String(isDone)
        });
        doneBtn.appendChild(createSvgIcon(ICONS.check, 16));
        doneBtn.addEventListener('click', () => {
          if (completed.has(chapter.id)) completed.delete(chapter.id);
          else completed.add(chapter.id);
          saveStringSet(STORAGE_COMPLETED, completed);
          updateProgress();
          renderChapters();
        });

        const saveBtn = el('button', {
          type: 'button',
          className: 'icon-btn' + (isSaved ? ' active-bookmark' : ''),
          title: isSaved ? 'Remove bookmark' : 'Save chapter',
          'aria-label': (isSaved ? 'Remove bookmark: ' : 'Bookmark: ') + chapter.title,
          'aria-pressed': String(isSaved)
        });
        saveBtn.appendChild(createSvgIcon(ICONS.bookmark, 15));
        saveBtn.addEventListener('click', () => {
          if (bookmarks.has(chapter.id)) bookmarks.delete(chapter.id);
          else bookmarks.add(chapter.id);
          saveStringSet(STORAGE_BOOKMARKS, bookmarks);
          updateSavedCount();
          renderChapters();
        });

        const metaBadges = [
          el('span', { className: 'ch-badge', text: chapter.chapter }),
          el('span', { className: 'ch-badge subject', text: subject.name })
        ];
        if (chapter.book) {
          metaBadges.push(el('span', { className: 'ch-badge book', text: chapter.book }));
        }

        const actions = el('div', { className: 'resource-actions' });
        const showNotes = activeResourceType === 'all' || activeResourceType === 'notes';
        const showVideo = activeResourceType === 'all' || activeResourceType === 'video';
        const showPractice = activeResourceType === 'all' || activeResourceType === 'practice';
        const showPyq = activeResourceType === 'all' || activeResourceType === 'pyq';

        if (showNotes) {
          const pdfEl = makeExternalLink(chapter.ncertPdf, 'NCERT PDF', 'pdf', 'pdf');
          if (pdfEl) actions.appendChild(pdfEl);
          const notesEl = makeExternalLink(chapter.notesUrl, chapter.notesLabel, 'notes', 'notes');
          if (notesEl) actions.appendChild(notesEl);
        }
        if (showVideo) {
          const videoEl = makeExternalLink(chapter.videoUrl, chapter.videoLabel, 'video', 'video');
          if (videoEl) actions.appendChild(videoEl);
        }
        if (showPractice) {
          const practiceEl = makeExternalLink(chapter.practiceUrl, chapter.practiceLabel, 'practice', 'practice');
          if (practiceEl) actions.appendChild(practiceEl);
        }
        if (showPyq) {
          const pyqEl = makeExternalLink(chapter.pyqUrl, chapter.pyqLabel, 'pyq', 'pyq');
          if (pyqEl) actions.appendChild(pyqEl);
        }

        chapterList.appendChild(
          el('article', { className: 'chapter-card' + (isDone ? ' is-done' : '') }, [
            el('div', { className: 'chapter-top' }, [
              el('div', {}, [
                el('div', { className: 'chapter-meta' }, metaBadges),
                el('h3', { className: 'chapter-title', text: chapter.title }),
                chapter.topics ? el('p', { className: 'chapter-topics', text: chapter.topics }) : null
              ]),
              el('div', { className: 'chapter-controls' }, [doneBtn, saveBtn])
            ]),
            actions
          ])
        );
      });
    }

    function renderAll() {
      renderSubjectCards();
      renderBoardStrip();
      renderBookFilter();
      updateProgress();
      renderChapters();
    }

    if (searchInput) {
      searchInput.addEventListener('input', renderChapters);
    }

    if (bookFilter) {
      bookFilter.addEventListener('change', () => {
        activeBook = bookFilter.value;
        renderChapters();
      });
    }

    if (tabGroup) {
      tabGroup.querySelectorAll('[data-resource-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeResourceType = btn.getAttribute('data-resource-filter') || 'all';
          tabGroup.querySelectorAll('[data-resource-filter]').forEach((b) => {
            b.classList.toggle('active', b === btn);
          });
          renderChapters();
        });
      });
    }

    document.addEventListener('edura:state-changed', () => {
      updateProgress();
      renderChapters();
    });

    renderAll();
  }

  /* ---------- Contact Form Validation ---------- */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const status = document.getElementById('formStatus');
    function showStatus(type, msg) {
      if (!status) return;
      status.className = 'form-status show ' + type;
      status.textContent = msg;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (form.elements.name ? form.elements.name.value : '').trim();
      const message = (form.elements.message ? form.elements.message.value : '').trim();
      const consent = form.elements.privacy ? form.elements.privacy.checked : true;

      if (name.length < 2) {
        return showStatus('error', 'Please enter your full name (at least 2 characters).');
      }
      if (message.length < 10) {
        return showStatus('error', 'Please write a short message (at least 10 characters).');
      }
      if (!consent) {
        return showStatus('error', 'Please confirm the privacy notice before submitting.');
      }

      const subject = form.elements.subject ? form.elements.subject.value : 'Edura Hub Inquiry';
      const issueUrl = 'https://github.com/niteshctz25/Edura_Hub_E-Learning_Website/issues/new?title=' +
        encodeURIComponent('[' + subject + '] ' + name) +
        '&body=' + encodeURIComponent('**Submitted by:** ' + name + '\n\n' + message);

      if (status) {
        status.className = 'form-status show success';
        status.textContent = '';
        status.appendChild(document.createTextNode('Draft ready! '));
        status.appendChild(el('a', {
          href: issueUrl,
          target: '_blank',
          rel: 'noopener noreferrer',
          text: 'Open pre-filled GitHub Issue'
        }));
        status.appendChild(document.createTextNode(' to submit it directly (no personal details are stored by Edura Hub).'));
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initSavedDrawer();
    initHomeSearch();
    initDashboard();
    initContactForm();
  });
})();
