/**
 * EL FAIZANI AYA — Portfolio
 * Edit translations and content in the `translations` and `content` objects below.
 */

(function () {
  'use strict';

  /* ==========================================
     TRANSLATIONS — Edit all UI text here
     ========================================== */
  const translations = {
    en: {
      loaderText: 'Loading experience',
      navAbout: 'About',
      navEducation: 'Education',
      navSkills: 'Skills',
      navExperience: 'Experience',
      navGallery: 'Creative Showcase',
      navCertifications: 'Certifications',
      navContact: 'Contact',
      langFluent: 'Fluent',
      langIntermediate: 'Intermediate',
      heroGreeting: "Hello, I'm",
      heroRolePrefix: 'I am a',
      heroDesc: 'Digital professional combining technical and marketing skills. Independent, organized, and results-oriented.',
      heroCtaShowcase: 'Creative Showcase',
      heroCtaContact: 'Get In Touch',
      heroStatYears: 'Years Experience',
      heroStatLang: 'Languages',
      heroStatSkills: 'Core Skills',
      heroBadge: 'Available for work',
      heroScroll: 'Scroll',
      aboutTag: 'About Me',
      aboutTitle: 'Crafting Digital Experiences',
      aboutIntro: 'A digital professional combining technical and marketing skills.',
      aboutSummary: 'Independent, organized, and results-oriented, I have expertise in web development, digital communication, and social media management. Trilingual in French, English, and Arabic, with a good command of Turkish.',
      aboutGoalsTitle: 'Career Goals',
      aboutTimelineTitle: 'My Journey',
      aboutInterestsTitle: 'Interests',
      educationTag: 'Education',
      educationTitle: 'Academic Background',
      skillsTag: 'Skills',
      skillsTitle: 'Skills Dashboard',
      experienceTag: 'Experience',
      experienceTitle: 'Professional Journey',
      galleryTag: 'Portfolio',
      galleryTitle: 'Creative Showcase',
      galleryAll: 'All',
      certificationsTag: 'Certifications',
      certificationsTitle: 'Credentials & Diplomas',
      certDownload: 'Download',
      contactTag: 'Contact',
      contactTitle: "Let's Work Together",
      contactDesc: 'Ready to bring your digital vision to life? Reach out anytime.',
      contactEmailLabel: 'Email',
      contactPhoneLabel: 'Phone',
      footerRights: 'All rights reserved.',
      footerTop: 'Back to top',
      expAchievements: 'Key Achievements',
      expResponsibilities: 'Responsibilities',
      skillCategories: {
        technical: 'Technical Skills',
        marketing: 'Marketing Skills',
        design: 'Design Skills',
        soft: 'Soft Skills'
      },
      galleryCategories: {
        all: 'All',
        web: 'Web Design',
        social: 'Social Media',
        graphic: 'Graphic Design'
      },
      typingRoles: [
        'Digital Marketer',
        'Full-Stack Developer',
        'Social Media Manager',
        'Content Creator',
        'Unity Game Developer'
      ]
    },
    fr: {
      loaderText: 'Chargement de l\'expérience',
      navAbout: 'À propos',
      navEducation: 'Formation',
      navSkills: 'Compétences',
      navExperience: 'Expérience',
      navGallery: 'Vitrine créative',
      navCertifications: 'Certifications',
      navContact: 'Contact',
      langFluent: 'Courant',
      langIntermediate: 'Intermédiaire',
      heroGreeting: 'Bonjour, je suis',
      heroRolePrefix: 'Je suis',
      heroDesc: 'Profil digital alliant compétences techniques et marketing. Autonome, organisée et orientée résultats.',
      heroCtaShowcase: 'Vitrine créative',
      heroCtaContact: 'Me contacter',
      heroStatYears: 'Années d\'expérience',
      heroStatLang: 'Langues',
      heroStatSkills: 'Compétences clés',
      heroBadge: 'Disponible',
      heroScroll: 'Défiler',
      aboutTag: 'À propos',
      aboutTitle: 'Créer des Expériences Digitales',
      aboutIntro: 'Profil digital alliant compétences techniques et marketing.',
      aboutSummary: 'Autonome, organisée et orientée résultats, je maîtrise le développement web, la communication digitale et les réseaux sociaux. Trilingue en français, anglais et arabe, avec une bonne maîtrise du turc.',
      aboutGoalsTitle: 'Objectifs professionnels',
      aboutTimelineTitle: 'Mon parcours',
      aboutInterestsTitle: 'Centres d\'intérêt',
      educationTag: 'Formation',
      educationTitle: 'Parcours académique',
      skillsTag: 'Compétences',
      skillsTitle: 'Tableau de compétences',
      experienceTag: 'Expérience',
      experienceTitle: 'Parcours professionnel',
      galleryTag: 'Portfolio',
      galleryTitle: 'Vitrine créative',
      galleryAll: 'Tout',
      certificationsTag: 'Certifications',
      certificationsTitle: 'Diplômes & Certifications',
      certDownload: 'Télécharger',
      contactTag: 'Contact',
      contactTitle: 'Travaillons ensemble',
      contactDesc: 'Prête à donner vie à votre vision digitale ? Contactez-moi à tout moment.',
      contactEmailLabel: 'Email',
      contactPhoneLabel: 'Téléphone',
      footerRights: 'Tous droits réservés.',
      footerTop: 'Retour en haut',
      expAchievements: 'Réalisations clés',
      expResponsibilities: 'Responsabilités',
      skillCategories: {
        technical: 'Compétences techniques',
        marketing: 'Compétences marketing',
        design: 'Compétences design',
        soft: 'Soft skills'
      },
      galleryCategories: {
        all: 'Tout',
        web: 'Web Design',
        social: 'Réseaux sociaux',
        graphic: 'Design graphique'
      },
      typingRoles: [
        'Marketeuse Digital',
        'Développeuse Full-Stack',
        'Community Manager',
        'Créatrice de contenu',
        'Développeuse Unity'
      ]
    }
  };

  /* ==========================================
     CONTENT DATA — Edit CV content here
     ========================================== */
  const content = {
    aboutGoals: {
      en: [
        'Lead innovative digital marketing campaigns for global brands',
        'Build full-stack web applications with modern technologies',
        'Grow and engage online communities across social platforms',
        'Combine creative design with data-driven marketing strategies'
      ],
      fr: [
        'Piloter des campagnes de marketing digital innovantes',
        'Développer des applications web full-stack avec des technologies modernes',
        'Développer et animer des communautés en ligne sur les réseaux sociaux',
        'Allier design créatif et stratégies marketing data-driven'
      ]
    },
    aboutTimeline: {
      en: [
        { year: '2020 - 2021', text: 'Baccalaureate in Physical Sciences — AL MANAL' },
        { year: '2021 - 2023', text: 'Started Full-Stack Web Development — ISTA NTIC SYBA' },
        { year: '2023', text: 'Video Game Development Internship — SETAPP STUDIO' },
        { year: '2023', text: 'Administrative Assistant — NotionCall' },
        { year: '2024 - 2025', text: 'Excellence Degree in Digital Marketing — FSJES KS' }
      ],
      fr: [
        { year: '2020 - 2021', text: 'Baccalauréat Sciences Physiques — AL MANAL' },
        { year: '2021 - 2023', text: 'Début du développement web Full-Stack — ISTA NTIC SYBA' },
        { year: '2023', text: 'Stage en développement de jeux vidéo — SETAPP STUDIO' },
        { year: '2023', text: 'Assistante administrative — NotionCall' },
        { year: '2024 - 2025', text: 'Licence d\'excellence en Marketing Digital — FSJES KS' }
      ]
    },
    interests: {
      en: [
        { icon: '🏇', title: 'Sports', desc: 'Horseback riding & basketball' },
        { icon: '🎨', title: 'Design', desc: 'Digital content creation' },
        { icon: '✈', title: 'Travel', desc: 'Cultural exploration' },
        { icon: '🎵', title: 'Music', desc: 'Guitar & piano' }
      ],
      fr: [
        { icon: '🏇', title: 'Sport', desc: 'Équitation & basketball' },
        { icon: '🎨', title: 'Design', desc: 'Création de contenu digital' },
        { icon: '✈', title: 'Voyage', desc: 'Découverte culturelle' },
        { icon: '🎵', title: 'Musique', desc: 'Guitare & piano' }
      ]
    },
    education: {
      en: [
        {
          period: '2024 – 2025',
          degree: 'Excellence Degree in Digital Marketing and Social Media Management',
          school: 'FSJES KS',
          desc: 'Advanced training in digital strategy, social media management, and marketing analytics.'
        },
        {
          period: '2021 – 2023',
          degree: 'Specialized Technician Diploma — Digital Development: Full-Stack Web',
          school: 'ISTA NTIC SYBA',
          desc: 'Comprehensive full-stack web development including front-end, back-end, and database management.'
        },
        {
          period: '2020 – 2021',
          degree: 'Baccalaureate in Physical Sciences, French Option',
          school: 'AL MANAL',
          desc: 'Scientific foundation with French-language curriculum.'
        }
      ],
      fr: [
        {
          period: '2024 – 2025',
          degree: 'Licence d\'excellence en Marketing Digital et Management des Médias Sociaux',
          school: 'FSJES KS',
          desc: 'Formation avancée en stratégie digitale, gestion des réseaux sociaux et analyse marketing.'
        },
        {
          period: '2021 – 2023',
          degree: 'Diplôme Technicien Spécialisé — Développement Digital : Web Full Stack',
          school: 'ISTA NTIC SYBA',
          desc: 'Développement web full-stack complet incluant front-end, back-end et gestion de bases de données.'
        },
        {
          period: '2020 – 2021',
          degree: 'Baccalauréat Sciences Physiques Option Français',
          school: 'AL MANAL',
          desc: 'Formation scientifique avec cursus en langue française.'
        }
      ]
    },
    skills: {
      technical: [
        { name: { en: 'Full-Stack Web Development', fr: 'Développement Web Full-Stack' }, level: 85 },
        { name: { en: 'Unity Game Development', fr: 'Développement Unity' }, level: 75 },
        { name: { en: 'HTML / CSS / JavaScript', fr: 'HTML / CSS / JavaScript' }, level: 90 },
        { name: { en: 'Database Management', fr: 'Gestion de bases de données' }, level: 80 }
      ],
      marketing: [
        { name: { en: 'Content Strategy', fr: 'Stratégie de contenu' }, level: 90 },
        { name: { en: 'Community Management', fr: 'Community management' }, level: 88 },
        { name: { en: 'Google Analytics', fr: 'Google Analytics' }, level: 82 },
        { name: { en: 'Meta Business Suite', fr: 'Meta Business Suite' }, level: 85 }
      ],
      design: [
        { name: { en: 'Canva', fr: 'Canva' }, level: 92 },
        { name: { en: 'Figma', fr: 'Figma' }, level: 80 },
        { name: { en: 'Visual Content Creation', fr: 'Création de contenu visuel' }, level: 88 },
        { name: { en: 'Brand Identity', fr: 'Identité de marque' }, level: 78 }
      ],
      soft: [
        { name: { en: 'Team Spirit', fr: 'Esprit d\'équipe' }, level: 95 },
        { name: { en: 'Leadership', fr: 'Leadership' }, level: 88 },
        { name: { en: 'Organization', fr: 'Organisation' }, level: 92 },
        { name: { en: 'Multilingual Communication', fr: 'Communication multilingue' }, level: 90 }
      ],
      circles: [
        { name: { en: 'English', fr: 'Anglais' }, level: 'fluent' },
        { name: { en: 'French', fr: 'Français' }, level: 'fluent' },
        { name: { en: 'Arabic', fr: 'Arabe' }, level: 'fluent' },
        { name: { en: 'Turkish', fr: 'Turc' }, level: 'intermediate' }
      ]
    },
    experience: {
      en: [
        {
          position: 'Video Game Development Intern',
          company: 'SETAPP STUDIO',
          duration: 'Feb 2023 – Mar 2023',
          responsibilities: [
            'Design, development, and recreation of three video games',
            'Performance optimization for smooth gameplay',
            'Graphic and sound integration using Unity'
          ],
          achievements: [
            'Successfully delivered 3 complete game prototypes',
            'Optimized game performance for mobile platforms',
            'Integrated custom graphics and audio assets'
          ]
        },
        {
          position: 'Administrative Assistant',
          company: 'NotionCall',
          duration: 'Nov 2022 – Jul 2023',
          responsibilities: [
            'Organized and managed potential client databases for partner companies',
            'Scheduled appointments and coordinated work calendars',
            'Designed visual content for social media (posts, stories) on Instagram and Facebook',
            'Responded to incoming messages on social media and via email',
            'Researched prospects on LinkedIn, prepared and sent personalized invitations & messages',
            'Prepared payrolls and calculated monthly salaries',
            'Handled administrative follow-up and filing of internal documents'
          ],
          achievements: [
            'Managed multi-company client databases efficiently',
            'Created engaging social media visual content',
            'Built prospect pipeline through LinkedIn outreach',
            'Streamlined administrative document management'
          ]
        }
      ],
      fr: [
        {
          position: 'Stagiaire en Développement de Jeux Vidéo',
          company: 'SETAPP STUDIO',
          duration: '02/2023 – 03/2023',
          responsibilities: [
            'Conception, développement et recréation de 3 jeux vidéo',
            'Optimisation des performances pour un gameplay fluide',
            'Intégration graphique et sonore avec Unity'
          ],
          achievements: [
            'Livraison réussie de 3 prototypes de jeux complets',
            'Optimisation des performances pour plateformes mobiles',
            'Intégration d\'assets graphiques et audio personnalisés'
          ]
        },
        {
          position: 'Assistante administrative',
          company: 'NotionCall',
          duration: '11/2022 – 07/2023',
          responsibilities: [
            'Organisation et gestion des bases de données clients potentiels pour les entreprises partenaires',
            'Planification des rendez-vous et coordination des emplois du temps',
            'Conception de supports visuels pour les réseaux sociaux (posts, stories) sur Instagram et Facebook',
            'Réponse aux messages entrants sur les réseaux sociaux et par email',
            'Recherche de prospects sur LinkedIn, préparation et envoi d\'invitations & messages personnalisés',
            'Préparation des bulletins de paie et calculs des salaires mensuels',
            'Suivi administratif et classement des documents internes'
          ],
          achievements: [
            'Gestion efficace des bases de données multi-entreprises',
            'Création de contenus visuels engageants pour les réseaux sociaux',
            'Construction d\'un pipeline de prospects via LinkedIn',
            'Optimisation de la gestion documentaire administrative'
          ]
        }
      ]
    },
    certifications: {
      en: [
        { title: 'Excellence Degree — Digital Marketing & Social Media', issuer: 'FSJES KS', year: '2024 – 2025', file: 'assets/documents/diploma-marketing.pdf', icon: '🎓' },
        { title: 'Specialized Technician — Full-Stack Web Development', issuer: 'ISTA NTIC SYBA', year: '2021 – 2023', file: 'assets/documents/diploma-webdev.pdf', icon: '💻' },
        { title: 'Baccalaureate — Physical Sciences', issuer: 'AL MANAL', year: '2020 – 2021', file: 'assets/documents/bac-sciences.pdf', icon: '📜' }
      ],
      fr: [
        { title: 'Licence d\'excellence — Marketing Digital & Médias Sociaux', issuer: 'FSJES KS', year: '2024 – 2025', file: 'assets/documents/diploma-marketing.pdf', icon: '🎓' },
        { title: 'Technicien Spécialisé — Développement Web Full-Stack', issuer: 'ISTA NTIC SYBA', year: '2021 – 2023', file: 'assets/documents/diploma-webdev.pdf', icon: '💻' },
        { title: 'Baccalauréat — Sciences Physiques', issuer: 'AL MANAL', year: '2020 – 2021', file: 'assets/documents/bac-sciences.pdf', icon: '📜' }
      ]
    }
  };

  /* ==========================================
     STATE
     ========================================== */
  const GALLERY_DIR = 'assets/images/photos';
  const VIDEO_EXT = /\.(mp4|webm|mov)$/i;

  let currentLang = localStorage.getItem('portfolio-lang') || 'en';
  let typingIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingTimeout;
  let lightboxIndex = 0;
  let galleryItems = [];
  let filteredGallery = [];
  let activeGalleryFilter = 'all';

  /* ==========================================
     DOM REFS
     ========================================== */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  /* ==========================================
     GALLERY — loads from assets/images/photos/
     ========================================== */
  function isVideoFile(filename) {
    return VIDEO_EXT.test(filename);
  }

  function getCategoriesFromFilename(filename) {
    const name = filename.toLowerCase();
    if (name.includes('sm-gd')) return ['social', 'graphic'];
    if (name.startsWith('ws')) return ['web'];
    if (name.startsWith('sm')) return ['social'];
    if (name.startsWith('gd')) return ['graphic'];
    return ['graphic'];
  }

  function getCaptionForCategories(categories) {
    const has = (cat) => categories.includes(cat);
    if (has('social') && has('graphic')) {
      return { en: 'Social Media & Graphic Design', fr: 'Réseaux sociaux & Design graphique' };
    }
    if (has('web')) return { en: 'Web Design', fr: 'Web Design' };
    if (has('social')) return { en: 'Social Media', fr: 'Réseaux sociaux' };
    if (has('graphic')) return { en: 'Graphic Design', fr: 'Design graphique' };
    return { en: 'Creative Work', fr: 'Travail créatif' };
  }

  function buildGalleryItem(file) {
    const categories = getCategoriesFromFilename(file);
    return {
      file,
      src: `${GALLERY_DIR}/${encodeURIComponent(file)}`,
      type: isVideoFile(file) ? 'video' : 'image',
      categories,
      caption: getCaptionForCategories(categories)
    };
  }

  async function loadGalleryItems() {
    let files = window.GALLERY_FILES || [];

    if (!files.length) {
      try {
        const res = await fetch(`${GALLERY_DIR}/manifest.json`);
        if (res.ok) {
          const data = await res.json();
          files = data.files || [];
        }
      } catch (err) {
        console.warn('Gallery manifest could not be loaded.', err);
      }
    }

    galleryItems = files.map(buildGalleryItem);
    applyGalleryFilter(activeGalleryFilter);
  }

  function applyGalleryFilter(filter) {
    activeGalleryFilter = filter;
    filteredGallery = filter === 'all'
      ? [...galleryItems]
      : galleryItems.filter((item) => item.categories.includes(filter));
  }

  function getGalleryMediaHtml(item) {
    const alt = item.caption[currentLang];
    if (item.type === 'video') {
      return `<video src="${item.src}" muted loop playsinline preload="metadata" aria-label="${alt}"></video>
              <span class="gallery__video-badge" aria-hidden="true">▶</span>`;
    }
    return `<img src="${item.src}" alt="${alt}" loading="lazy">`;
  }

  /* ==========================================
     LANGUAGE SYSTEM
     ========================================== */
  function t(key) {
    const keys = key.split('.');
    let val = translations[currentLang];
    for (const k of keys) {
      val = val?.[k];
    }
    return val ?? key;
  }

  function applyTranslations() {
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) el.textContent = val;
    });
    $('#langCurrent').textContent = currentLang.toUpperCase();
    document.documentElement.lang = currentLang;
    renderDynamicContent();
    restartTyping();
  }

  function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'fr' : 'en';
    localStorage.setItem('portfolio-lang', currentLang);
    applyTranslations();
  }

  /* ==========================================
     DYNAMIC CONTENT RENDERING
     ========================================== */
  function renderDynamicContent() {
    renderAboutGoals();
    renderAboutTimeline();
    renderInterests();
    renderEducation();
    renderSkills();
    renderExperience();
    renderGalleryFilters();
    renderGallery();
    renderCertifications();
  }

  function renderAboutGoals() {
    const goals = content.aboutGoals[currentLang];
    $('#aboutGoals').innerHTML = goals.map((g) => `<li>${g}</li>`).join('');
  }

  function renderAboutTimeline() {
    const items = content.aboutTimeline[currentLang];
    $('#aboutTimeline').innerHTML = items.map((item) => `
      <div class="timeline__item">
        <span class="timeline__year">${item.year}</span>
        <p class="timeline__text">${item.text}</p>
      </div>
    `).join('');
  }

  function renderInterests() {
    const items = content.interests[currentLang];
    $('#interestsGrid').innerHTML = items.map((item) => `
      <div class="interest-card reveal reveal--scale">
        <span class="interest-card__icon">${item.icon}</span>
        <h4 class="interest-card__title">${item.title}</h4>
        <p class="interest-card__desc">${item.desc}</p>
      </div>
    `).join('');
    observeReveals($('#interestsGrid').querySelectorAll('.reveal'));
  }

  function renderEducation() {
    const items = content.education[currentLang];
    $('#educationTimeline').innerHTML = items.map((item, i) => `
      <div class="edu-card reveal" style="transition-delay:${i * 0.1}s">
        <div class="edu-card__period">${item.period}</div>
        <div>
          <h3 class="edu-card__degree">${item.degree}</h3>
          <p class="edu-card__school">${item.school}</p>
          <p class="edu-card__desc">${item.desc}</p>
        </div>
      </div>
    `).join('');
    observeReveals($('#educationTimeline').querySelectorAll('.reveal'));
  }

  function renderSkills() {
    const cats = ['technical', 'marketing', 'design', 'soft'];
    const catLabels = translations[currentLang].skillCategories;

    let html = cats.map((cat) => {
      const skills = content.skills[cat];
      const tags = skills.map((s) => `
        <span class="skill-tag">${s.name[currentLang]}</span>
      `).join('');
      return `
        <div class="skill-category reveal">
          <h3 class="skill-category__title">${catLabels[cat]}</h3>
          <div class="skill-tags">${tags}</div>
        </div>
      `;
    }).join('');

    const langTags = content.skills.circles.map((c) => {
      const levelKey = c.level === 'fluent' ? 'langFluent' : 'langIntermediate';
      const levelClass = c.level === 'fluent' ? 'lang-item__level--fluent' : 'lang-item__level--intermediate';
      return `
        <div class="lang-item">
          <span class="lang-item__name">${c.name[currentLang]}</span>
          <span class="lang-item__level ${levelClass}">${t(levelKey)}</span>
        </div>
      `;
    }).join('');

    html += `
      <div class="skill-category reveal">
        <h3 class="skill-category__title">${currentLang === 'en' ? 'Languages' : 'Langues'}</h3>
        <div class="lang-list">${langTags}</div>
      </div>
    `;

    $('#skillsDashboard').innerHTML = html;
    observeReveals($('#skillsDashboard').querySelectorAll('.reveal'));
  }

  function renderExperience() {
    const items = content.experience[currentLang];
    $('#experienceList').innerHTML = items.map((item, i) => `
      <div class="exp-card reveal" style="transition-delay:${i * 0.15}s">
        <div class="exp-card__header">
          <div>
            <h3 class="exp-card__position">${item.position}</h3>
            <p class="exp-card__company">${item.company}</p>
          </div>
          <span class="exp-card__duration">${item.duration}</span>
        </div>
        <p class="exp-card__achievements-title">${t('expResponsibilities')}</p>
        <ul class="exp-card__list">
          ${item.responsibilities.map((r) => `<li>${r}</li>`).join('')}
        </ul>
        <p class="exp-card__achievements-title">${t('expAchievements')}</p>
        <ul class="exp-card__list">
          ${item.achievements.map((a) => `<li>${a}</li>`).join('')}
        </ul>
      </div>
    `).join('');
    observeReveals($('#experienceList').querySelectorAll('.reveal'));
  }

  function renderGalleryFilters() {
    const cats = translations[currentLang].galleryCategories;
    const filters = Object.entries(cats);
    $('#galleryFilters').innerHTML = filters.map(([key, label]) => `
      <button class="gallery__filter${key === activeGalleryFilter ? ' active' : ''}" data-filter="${key}">${label}</button>
    `).join('');

    $$('.gallery__filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.gallery__filter').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        applyGalleryFilter(btn.dataset.filter);
        lightboxIndex = 0;
        renderGallery();
      });
    });
  }

  function renderGallery() {
    if (!galleryItems.length) {
      $('#galleryMasonry').innerHTML = `<p class="gallery__empty">${currentLang === 'en' ? 'Add media files to assets/images/photos/ and run list-files.cjs' : 'Ajoutez vos fichiers dans assets/images/photos/ puis exécutez list-files.cjs'}</p>`;
      return;
    }

    $('#galleryMasonry').innerHTML = filteredGallery.map((item, i) => `
      <div class="gallery__item reveal${item.type === 'video' ? ' gallery__item--video' : ''}" data-index="${i}" style="transition-delay:${(i % 3) * 0.08}s">
        ${getGalleryMediaHtml(item)}
        <div class="gallery__overlay"><span>${item.caption[currentLang]}</span></div>
      </div>
    `).join('');

    observeReveals($('#galleryMasonry').querySelectorAll('.reveal'));

    $$('.gallery__item').forEach((item) => {
      item.addEventListener('click', () => {
        lightboxIndex = parseInt(item.dataset.index, 10);
        openLightbox();
      });
    });
  }

  function renderCertifications() {
    const items = content.certifications[currentLang];
    $('#certificationsGrid').innerHTML = items.map((c) => `
      <div class="cert-card reveal reveal--scale">
        <div class="cert-card__icon">${c.icon}</div>
        <h3 class="cert-card__title">${c.title}</h3>
        <p class="cert-card__issuer">${c.issuer}</p>
        <p class="cert-card__year">${c.year}</p>
        <a href="${c.file}" class="cert-card__download magnetic" data-magnetic download>${t('certDownload')} ↓</a>
      </div>
    `).join('');
    observeReveals($('#certificationsGrid').querySelectorAll('.reveal'));
    initMagnetic($('#certificationsGrid').querySelectorAll('[data-magnetic]'));
  }

  /* ==========================================
     TYPING EFFECT
     ========================================== */
  function restartTyping() {
    clearTimeout(typingTimeout);
    typingIndex = 0;
    charIndex = 0;
    isDeleting = false;
    typeEffect();
  }

  function typeEffect() {
    const roles = translations[currentLang].typingRoles;
    const current = roles[typingIndex % roles.length];
    const el = $('#typingText');
    if (!el) return;

    if (!isDeleting) {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        typingTimeout = setTimeout(() => { isDeleting = true; typeEffect(); }, 2000);
        return;
      }
    } else {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        typingIndex++;
      }
    }
    typingTimeout = setTimeout(typeEffect, isDeleting ? 40 : 80);
  }

  /* ==========================================
     ANIMATIONS & INTERACTIONS
     ========================================== */
  function observeReveals(elements) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    elements.forEach((el) => observer.observe(el));
  }

  function initScrollReveal() {
    observeReveals($$('.reveal'));
  }

  function initIntroLoader() {
    document.body.classList.add('loading');
    setTimeout(() => {
      $('#introLoader').classList.add('hidden');
      document.body.classList.remove('loading');
      initScrollReveal();
    }, 2200);
  }

  function initCustomCursor() {
    const cursor = $('#cursor');
    const follower = $('#cursorFollower');
    if (!cursor || window.matchMedia('(max-width: 768px)').matches) return;

    let mx = 0, my = 0, fx = 0, fy = 0;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top = my + 'px';
    });

    function animateFollower() {
      fx += (mx - fx) * 0.12;
      fy += (my - fy) * 0.12;
      follower.style.left = fx + 'px';
      follower.style.top = fy + 'px';
      requestAnimationFrame(animateFollower);
    }
    animateFollower();

    const hoverTargets = 'a, button, .gallery__item, .project-card, .magnetic';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) {
        cursor.classList.add('hover');
        follower.classList.add('hover');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) {
        cursor.classList.remove('hover');
        follower.classList.remove('hover');
      }
    });
  }

  function initMagnetic(elements) {
    if (window.matchMedia('(max-width: 768px)').matches) return;
    elements.forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  function initTiltCards(cards) {
    if (window.matchMedia('(max-width: 768px)').matches) return;
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  function initParticles() {
    const canvas = $('#particlesCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let w, h;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }

    function createParticles() {
      particles = [];
      const count = Math.min(60, Math.floor(w * h / 18000));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 2 + 0.5,
          dx: (Math.random() - 0.5) * 0.4,
          dy: (Math.random() - 0.5) * 0.4,
          opacity: Math.random() * 0.4 + 0.1
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(52, 73, 102, ${p.opacity * 0.35})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > w) p.dx *= -1;
        if (p.y < 0 || p.y > h) p.dy *= -1;
      });
      requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    draw();
    window.addEventListener('resize', () => { resize(); createParticles(); });
  }

  function initScrollProgress() {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      $('#scrollProgress').style.width = progress + '%';
    });
  }

  function initHeader() {
    const header = $('#header');
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  function initNav() {
    const toggle = $('#navToggle');
    const menu = $('#navMenu');

    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', menu.classList.contains('open'));
    });

    $$('.nav__link').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        menu.classList.remove('open');
      });
    });

    const sections = $$('section[id]');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 120) {
          current = section.getAttribute('id');
        }
      });
      $$('.nav__link').forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
      });
    });
  }

  function initBackToTop() {
    const btn = $('#backToTop');
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 500);
    });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initParallax() {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      $$('.floating-shape').forEach((shape, i) => {
        shape.style.transform = `translateY(${scrollY * (0.05 + i * 0.02)}px)`;
      });
      const heroVisual = $('.hero__visual');
      if (heroVisual && scrollY < window.innerHeight) {
        heroVisual.style.transform = `translateY(${scrollY * 0.15}px)`;
      }
    });
  }

  function initLightbox() {
    const lightbox = $('#lightbox');
    const img = $('#lightboxImg');
    const video = $('#lightboxVideo');
    const caption = $('#lightboxCaption');

    function showMedia() {
      const item = filteredGallery[lightboxIndex];
      if (!item) return;
      caption.textContent = item.caption[currentLang];

      if (item.type === 'video') {
        img.hidden = true;
        img.removeAttribute('src');
        video.hidden = false;
        video.src = item.src;
        video.load();
        video.play().catch(() => {});
      } else {
        video.hidden = true;
        video.pause();
        video.removeAttribute('src');
        img.hidden = false;
        img.src = item.src;
        img.alt = item.caption[currentLang];
      }
    }

    window.openLightbox = function () {
      showMedia();
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    function closeLightbox() {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      video.pause();
    }

    $('#lightboxClose').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    $('#lightboxPrev').addEventListener('click', () => {
      lightboxIndex = (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length;
      showMedia();
    });

    $('#lightboxNext').addEventListener('click', () => {
      lightboxIndex = (lightboxIndex + 1) % filteredGallery.length;
      showMedia();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') {
        lightboxIndex = (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length;
        showMedia();
      }
      if (e.key === 'ArrowRight') {
        lightboxIndex = (lightboxIndex + 1) % filteredGallery.length;
        showMedia();
      }
    });
  }

  /* ==========================================
     INIT
     ========================================== */
  async function init() {
    $('#year').textContent = new Date().getFullYear();
    await loadGalleryItems();
    applyTranslations();
    initIntroLoader();
    initCustomCursor();
    initMagnetic($$('[data-magnetic]'));
    initTiltCards($$('[data-tilt]'));
    initParticles();
    initScrollProgress();
    initHeader();
    initNav();
    initBackToTop();
    initParallax();
    initLightbox();

    $('#langSwitch').addEventListener('click', toggleLanguage);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { init(); });
  } else {
    init();
  }
})();
