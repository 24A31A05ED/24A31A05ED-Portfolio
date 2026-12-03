(() => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  const toastEl = document.getElementById('toast');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Theme toggle (dark default)
  const savedTheme = localStorage.getItem('yamini_theme_v2');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    htmlEl.setAttribute('data-theme', savedTheme);
  }

  themeToggle?.addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('yamini_theme_v2', next);
  });

  // Mobile menu
  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Animated role typing effect
  const roleEl = document.getElementById('animated-role');
  const roles = [
    'Computer Science Engineering Undergraduate',
    'Aspiring Software Engineer (SDE)',
    'AI/ML Enthusiast',
    'Full-Stack Developer'
  ];

  if (roleEl) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    setInterval(() => {
      const current = roles[roleIdx];
      if (deleting) {
        charIdx--;
        roleEl.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
        }
      } else {
        charIdx++;
        roleEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
        }
      }
    }, 65);
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  // Copy email
  document.querySelectorAll('[data-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-email');
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast('Copied: ' + email);
      } catch {
        showToast(email);
      }
    });
  });

  // Project filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      projectCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        card.classList.toggle('hidden', !(filter === 'all' || cat === filter));
      });
    });
  });

  // Project Case Study Modal (strictly grounded in resume)
  const CASE_STUDIES = {
    medassist: {
      tag: 'AI / Healthcare',
      tagClass: 'tag-ai',
      title: 'MedAssist AI',
      sub: 'Medical Symptom Analysis and Disease Prediction System',
      problem: 'Organizing user-reported symptoms into an accessible digital experience to surface preliminary disease-prediction insights.',
      overview: 'A medical-support project focused on analyzing user-reported symptoms and presenting disease-prediction insights using a full-stack React.js, Node.js, Python ML, and MongoDB architecture.',
      features: [
        'User-reported symptom input and structured analysis workflow.',
        'Disease-prediction insights powered by Python ML logic.',
        'Full-stack web interface built with React.js, Node.js, and MongoDB.'
      ],
      tech: ['React.js', 'Node.js', 'Python', 'ML', 'MongoDB'],
      github: 'https://github.com/24A31A05ED/MedAssist-AI-Medical-Symptom-Analysis-Disease-Prediction-System'
    },
    studymate: {
      tag: 'AI / EdTech',
      tagClass: 'tag-ai',
      title: 'StudyMate AI',
      sub: 'AI-Assisted Study Companion',
      problem: 'Students often juggle separate tools for concept explanations, self-testing quizzes, and revision planning.',
      overview: 'An AI-assisted study companion intended to support learning through explanations, quizzes, and revision planning in one centralized platform.',
      features: [
        'Concept explanations to support self-paced learning.',
        'Interactive quizzes and structured revision planning.',
        'Centralized study activity organization built with React.js, Node.js, and AI/ML.'
      ],
      tech: ['React.js', 'Node.js', 'AI/ML'],
      github: 'https://github.com/24A31A05ED/study-mate-ai'
    },
    ecommerce: {
      tag: 'Full-Stack Web',
      tagClass: 'tag-web',
      title: 'E-Commerce Application',
      sub: 'Product Management & Shopping Platform',
      problem: 'Delivering a cohesive web-based shopping experience with structured product management and core e-commerce interactions.',
      overview: 'A web-based shopping application for browsing products and supporting core e-commerce interactions, built with React.js, Node.js, and MongoDB.',
      features: [
        'Product browsing and user-focused shopping workflows.',
        'Product management capabilities backed by Node.js and MongoDB.'
      ],
      tech: ['React.js', 'Node.js', 'MongoDB'],
      github: 'https://github.com/24A31A05ED/ecommerce'
    },
    ecopulse: {
      tag: 'AI / Sustainability',
      tagClass: 'tag-ai',
      title: 'EcoPulse AI',
      sub: 'Environmental Awareness & Sustainability',
      problem: 'Making environmental awareness and sustainability-related information more accessible through AI-oriented tooling.',
      overview: 'An AI-oriented project addressing environmental awareness and sustainability-related information (listed with title and GitHub reference in resume).',
      features: [
        'Focused on environmental awareness and sustainability-related information.'
      ],
      tech: ['AI/ML'],
      github: 'https://github.com/24A31A05ED/eco-pulse-ai'
    },
    career: {
      tag: 'Frontend Web',
      tagClass: 'tag-web',
      title: 'Career Guidance Advisor',
      sub: 'Interactive Career Exploration Platform',
      problem: 'Helping users navigate career options and discover relevant recommendations without information overload.',
      overview: 'A web-based career guidance platform built with HTML, CSS, and JavaScript to make career information easier to explore and navigate.',
      features: [
        'Structured career option exploration.',
        'Relevant recommendations presented in a clean web interface.'
      ],
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/24A31A05ED/career-guidance'
    },
    taskmanager: {
      tag: 'Productivity App',
      tagClass: 'tag-web',
      title: 'Task Manager',
      sub: 'Activity Recording & Completion Tracking',
      problem: 'Keeping day-to-day tasks organized and monitoring completion status in a single place.',
      overview: 'A task-organization application for recording activities, managing day-to-day tasks, and tracking completion.',
      features: [
        'Activity recording and centralized task list.',
        'Completion monitoring for daily work.'
      ],
      tech: ['Web Application'],
      github: 'https://github.com/24A31A05ED/task-manager'
    },
    snake: {
      tag: 'Interactive UI',
      tagClass: 'tag-web',
      title: 'Snake Game with Music Player',
      sub: 'Browser Game & Integrated Audio Controls',
      problem: 'Combining classic interactive browser gameplay with an integrated audio-playback experience.',
      overview: 'A browser-based Snake game combined with an integrated music-player experience, built using React and Tailwind CSS.',
      features: [
        'Classic browser-based Snake gameplay.',
        'Integrated music-player controls in the same application.'
      ],
      tech: ['React', 'Tailwind CSS'],
      github: 'https://github.com/24A31A05ED/AI-generated-Snake-game-with-React'
    }
  };

  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalSub = document.getElementById('modal-sub');
  const modalProblem = document.getElementById('modal-problem');
  const modalOverview = document.getElementById('modal-overview');
  const modalFeatures = document.getElementById('modal-features');
  const modalTech = document.getElementById('modal-tech');
  const modalGithub = document.getElementById('modal-github');

  function openStudy(key) {
    const data = CASE_STUDIES[key];
    if (!data || !modal) return;

    modalTag.textContent = data.tag;
    modalTag.className = 'tag ' + data.tagClass;
    modalTitle.textContent = data.title;
    modalSub.textContent = data.sub;
    modalProblem.textContent = data.problem;
    modalOverview.textContent = data.overview;
    if (modalGithub && data.github) {
      modalGithub.href = data.github;
    }

    modalFeatures.innerHTML = '';
    data.features.forEach((f) => {
      const li = document.createElement('li');
      li.textContent = f;
      modalFeatures.appendChild(li);
    });

    modalTech.innerHTML = '';
    data.tech.forEach((t) => {
      const li = document.createElement('li');
      li.textContent = t;
      modalTech.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeStudy() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-repo-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  });

  projectCards.forEach((card) => {
    card.addEventListener('click', () => {
      openStudy(card.getAttribute('data-project'));
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openStudy(card.getAttribute('data-project'));
      }
    });
  });

  modalClose?.addEventListener('click', closeStudy);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeStudy();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeStudy();
    }
  });

  // Contact form (mailto fallback)
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    const mailSubject = encodeURIComponent(subject || `Portfolio Inquiry from ${name}`);
    const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:yaminilakshmikantamsetti@gmail.com?subject=${mailSubject}&body=${mailBody}`;

    if (formStatus) {
      formStatus.textContent = 'Opening your email client with your message pre-filled...';
    }
  });
})();
