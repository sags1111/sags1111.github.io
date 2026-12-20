(function () {
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const yearEl = document.getElementById('year');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const savedTheme = localStorage.getItem('sagar-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  html.setAttribute('data-theme', savedTheme || (prefersDark ? 'dark' : 'light'));

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('sagar-theme', next);
    });
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Filter projects
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      cards.forEach((c) => {
        c.classList.toggle('hidden', filter !== 'all' && c.getAttribute('data-category') !== filter);
      });
    });
  });

  // Modal content
  const details = {
    sensannotate: {
      tag: 'MSc Project · Computer Vision & Image Segmentation',
      title: 'SensAnnotate — Human-in-the-Loop AI Image Segmentation Tool',
      body: `
        <h4>What I Built</h4>
        <p>SensAnnotate is my Master's project at Aalen University focused on detecting, segmenting, and anonymizing sensitive visual data (such as faces, license plates, text, and custom objects) in images and videos.</p>
        <h4>Technical Implementation</h4>
        <ul>
          <li><strong>Multi-Model Pipeline:</strong> Paired YOLO object detection with SAM2 for pixel-accurate segmentation masks, along with CLIP and OCR for text and semantic checks.</li>
          <li><strong>Large-Image Fixes:</strong> Handled high-resolution image resizing properly so SAM2 mask inference stays accurate without breaking coordinates.</li>
          <li><strong>Reviewer Controls:</strong> Built uncertain-region filtering, direct mask redrawing, group and track editing, and undo/redo history so reviewers can fix mistakes quickly.</li>
          <li><strong>Anonymization &amp; Export:</strong> Added blur/pixelation privacy tools and COCO-format export that keeps human edits separate from raw model predictions.</li>
        </ul>
      `
    },
    'ai-db': {
      tag: 'BI & Local LLM Analytics',
      title: 'AI Database Intelligence Dashboard',
      body: `
        <h4>What I Built</h4>
        <p>A self-service analytics dashboard that lets non-technical users explore SQLite databases by typing plain-English questions instead of writing SQL.</p>
        <h4>Key Parts</h4>
        <ul>
          <li><strong>Local LLM (Ollama):</strong> Converts natural-language questions into SQL locally without relying on paid external APIs.</li>
          <li><strong>SQLiteAdapter:</strong> Inspects database schemas automatically and provides a consistent interface for any connected SQLite database.</li>
          <li><strong>Visuals &amp; Insights:</strong> Automatically generates Plotly charts from query results and walks through question understanding, data analysis, and a readable summary.</li>
        </ul>
      `
    },
    fakenews: {
      tag: 'Machine Learning & NLP',
      title: 'Fake News Detection & NLP Analysis',
      body: `
        <h4>What I Built</h4>
        <p>An NLP classification and text analysis pipeline trained on roughly 45,000 news articles to separate reliable news from fake news and explain why a prediction was made.</p>
        <h4>Evaluation &amp; Interpretability</h4>
        <ul>
          <li><strong>Model Comparison:</strong> Benchmarked Logistic Regression, Naïve Bayes, and Random Forest with TF-IDF; Logistic Regression reached ~99% accuracy.</li>
          <li><strong>Metrics:</strong> Evaluated using confusion matrices, ROC curves, and precision-recall curves.</li>
          <li><strong>Explainability:</strong> Added LIME for local prediction explanations, VADER for sentiment analysis, spaCy for Named Entity Recognition (NER), and LDA topic modeling across 8 themes.</li>
        </ul>
      `
    },
    token: {
      tag: 'Full-Stack Web Application',
      title: 'Online Token Management System',
      body: `
        <h4>What I Built</h4>
        <p>A web-based token and booking management system built with Node.js and MongoDB to organize customer queues and administrative records.</p>
        <h4>Core Features</h4>
        <ul>
          <li>User authentication and data encryption to keep booking data secure.</li>
          <li>Real-time views for tracking booking activity and user interactions.</li>
          <li>Full CRUD administrative dashboard for creating, reading, updating, and deleting records.</li>
        </ul>
      `
    }
  };

  const modal = document.getElementById('projectModal');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const closeModal = document.getElementById('closeModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  function openModal(id) {
    const item = details[id];
    if (!item || !modal) return;
    modalTag.textContent = item.tag;
    modalTitle.textContent = item.title;
    modalBody.innerHTML = item.body;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function hideModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-modal').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.getAttribute('data-project')));
  });
  if (closeModal) closeModal.addEventListener('click', hideModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', hideModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) hideModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideModal(); });

  // Copy email
  const copyBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  if (copyBtn && toast) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email');
      try { await navigator.clipboard.writeText(email); } catch {}
      toast.textContent = 'Copied: ' + email;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2200);
    });
  }
})();
