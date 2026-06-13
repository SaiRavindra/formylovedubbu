/* ==========================================================================
   OUR MEMORY UNIVERSE — SCRIPT
   ========================================================================== */

// Configurable Settings
const CONFIG = {
  secretPassword: "dubbu", // Password to unlock the secret letter
  typingSpeed: 50,           // Speed of typewriter effect in ms
  starCount: 150,            // Number of stars on canvas
  shootingStarInterval: 6000 // Interval for shooting stars in ms
};

// Data Arrays
const TIMELINE_DATA = [
    {
    date: "1-11-2020",
    title: "Proposal Day ❤️",
    desc: "Dubbu aa rooju nenu na daaggara unna feeling ani kalipi edina kani unte dubbu tho leda only ni memories tho ani decide ani prospose chesa ammma cant forget it amma"
  },
  {
    date: "30-03-2021",
    title: "First Hug 🤗",
    desc: "first time amma oka body oka body kalliste edo teliyalli feeeling chuttu ni fragance and  aura best feeling for me always amma"
  },

  {
    date: "03-05-2021",
    title: "First Kiss 💋",
    desc: " Dubbbu ni lips ni chudame chala baga untayi enka ee rooju manam kisss dubbbbu assaalu aroju i was unable to talk amma ni sweetness na body antha poyindi amma"
  },
  {
    date: "1-06-2021",
    title: "Ice Cream Date 🍦",
    desc: "Dubbu nenu munde ice cream tinne vanni edo ala unda that day ... nitho tinnaa abbaaa chinna chinna things amma   nitho cheste chalu chala special and memorable "
  }
  // {
  //   date: "18-05-2022",
  //   title: "First Movie 🎬",
  //   desc: ""
  // }
];

const REASONS_DATA = [
  "Your beautiful, radiant smile.",
  "The kind and gentle way you look at me.",
  "How you laugh at my silly, terrible jokes.",
  "Your immense kindness to animals and strangers.",
  "The way your hand fits perfectly in mine.",
  "Your cooking videos that never fail to put a smile on my face.",
  "How you make even simple grocery trips feel like an adventure.",
  "Your endless patience when I am being quirky.",
  "The sweet 'good morning' texts that start my day off right.",
  "Your support for my biggest and wildest dreams.",
  "How genuinely you care about my family and friends.",
  "The cozy, warm, and safe feeling of your hugs.",
  "How you remember the tiny details I mention in passing.",
  "Your passion for the things you love.",
  "How you inspire me to be a better person every single day.",
  "The cute, silly faces you make when trying to cheer me up.",
  "Your calming voice when I feel anxious or overwhelmed.",
  "The way you tuck your hair behind your ears when focusing.",
  "How you willingly share your favorite snacks with me.",
  "The sweet scent of your perfume that lingers.",
  "Your beautiful heart that always chooses kindness.",
  "How you dance around the room when you are happy.",
  "Your honesty and how completely I can trust you.",
  "How you support me and lift me up when I am down.",
  "The adorable nicknames you give me.",
  "How you listen to my long rants without interrupting.",
  "Your effortless style and how stunning you always look.",
  "The cute way you sneeze.",
  "How you hold my hand a little tighter when crossing streets.",
  "Your vibrant, positive energy that is so contagious.",
  "How you act as my biggest cheerleader in life.",
  "The text spam you send me when you miss me.",
  "Your expressive, beautiful eyes.",
  "How we can talk for hours about absolutely nothing.",
  "The comfortable silence we share without feeling awkward.",
  "The sweet, warm voice notes you leave for me.",
  "How you gently push me to face my fears.",
  "The sparkling look in your eyes when you laugh heartily.",
  "Your determination to overcome any challenge in your way.",
  "The funny memes you tag me in to make me smile.",
  "How you always know exactly what to say when I'm stressed.",
  "Your soft, warm hands.",
  "How you celebrate my small achievements as if they were huge wins.",
  "The gentle forehead kisses that make me feel safe.",
  "Your unique, witty sense of humor.",
  "How you make me feel protected in a chaotic world.",
  "The way you appreciate the small beauty in everyday life.",
  "Your adventurous, free spirit.",
  "How you make me feel loved just by being yourself.",
  "The beautiful future you build in my mind simply by being in my present."
];

const HER_GALLERY_DATA = [
  { src: "assets/her-photos/her_1.jpg", caption: "That look in your eyes makes my heart skip a beat. ✨" },
  { src: "assets/her-photos/her_2.jpg", caption: "Soft eyes, warm heart, endless charm. ✨" },
  { src: "assets/her-photos/her_3.jpg", caption: "Cute, charming, and completely unforgettable. ❤️" },
  { src: "assets/her-photos/her_4.jpg", caption: "You carry grace without even trying. 🌸" },
  { src: "assets/her-photos/her_5.jpg", caption: "Shining brighter than all the stars in the night sky. 🌟" },
  { src: "assets/her-photos/her_6.jpg", caption: "The cutest girl in all universe's. 💫" },
  { src: "assets/her-photos/her_7.jpg", caption: "My favorite view, today and forever. 💖" },
  { src: "assets/her-photos/her_8.jpg", caption: "Pure elegance and grace in traditional wear. ✨" },
  { src: "assets/her-photos/her_9.jpg", caption: "Lost in the lights, but my eyes are only on you. 💡❤️" }
];

const TOGETHER_GALLERY_DATA = [
  
  { src: "assets/together/IMG-20221031-WA0013.jpg", caption: "" },
  { src: "assets/together/IMG-20221031-WA0016.jpg", caption: "" },
  { src: "assets/together/IMG_20221025_120135_0169.jpg", caption: "" },
  { src: "assets/together/IMG-20221011-WA0005.jpg", caption: "" }
];

//"Nuvvu ila navvinappudu, naa day automatic ga better aipothundi."

//
const POLAROID_WALL_DATA = [
  {
    src: "assets/snapss/Snapchat-1029874284.mp4",
    mode: "😊 Blushing Mode",
    caption: "nuvvu ela manchi filter ni cute ni bagachupinche filter select cheste an heart ki chala problem"
  },
  {
    src: "assets/snapss/Snapchat-1205741699.mp4",
    mode: " Dance Mode",
    caption: "Assalu ela ammaaa ee snap ki rewatch valuee matram infinity dubbuuu"
  },
  {
    src: "assets/snapss/Snapchat-1232599264.mp4",
    mode: "🧸 Brushing  Mode",
    caption: "nenu pakka ala brush epiyali amma"
  },
  {
    src: "assets/snapss/Snapchat-1277626689.mp4",
    mode: "😊 Study Mode",
    caption: "you can always do it amma."
  },
  {
    src: "assets/snapss/Snapchat-1415109438.mp4",
    mode: "😂 Comedy Mode",
    caption: "Ee snap choosina prathi sari nenu malli navvuthane untanu assalu emian dailouge aa amma super aassaluu u make everyone smile amma"
  },
  {
    src: "assets/snapss/Snapchat-386131056.mp4",
    mode: "🧸 cat beat",
    caption: "emi chedam cheppu amma aa cat niiii?"
  },
  {
    src: "assets/snapss/Snapchat-777480197.mp4",
    mode: "😊 Eating Mode",
    caption: "Nuvvu ela cute ga adigite tinindi kuda arigipotundi amma"
  },
  {
    src: "assets/snapss/Snapchat-924087384.mp4",
    mode: "Eye lashes",
    caption: "chala baga unnayi amma dubbubbu"
  }
];

// App State
const state = {
  loaderHidden: false,
  heroTyped: false,
  unsaidTyped: false,
  promiseTyped: false,
  lifetimeAnimated: false,
  finalTyped: false,
  polaroidRotations: []
};

/* ==========================================================================
   INITIALIZATION & LOADERS
   ========================================================================== */
window.addEventListener('load', () => {
  // Hide Loading Screen
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('fade-out');
    state.loaderHidden = true;
    
    // Start Hero Typewriter
    typeWriter('typewriter-hero', 'You & Me ✨', CONFIG.typingSpeed, () => {
      state.heroTyped = true;
    });
  }, 1000);

  // Initialize Elements
  initStarryCanvas();
  renderTimeline();
  renderReasonsGrid();
  renderHerGallery();
  renderTogetherGallery();
  initModals();
  initLightbox();
  initPasscodeForm();
  initScrollEffects();
  initNavigation();
  initRelationshipCounter();
  initLastLetter();
});

/* ==========================================================================
   STARRY CANVAS BACKGROUND
   ========================================================================== */
function initStarryCanvas() {
  const canvas = document.getElementById('stars-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let shootingStars = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
  }

  function initStars() {
    stars = [];
    for (let i = 0; i < CONFIG.starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.5,
        twinkleSpeed: Math.random() * 0.05 + 0.01,
        alpha: Math.random(),
        baseAlpha: Math.random() * 0.5 + 0.3
      });
    }
  }

  function spawnShootingStar() {
    shootingStars.push({
      x: Math.random() * canvas.width * 0.8,
      y: Math.random() * canvas.height * 0.4,
      length: Math.random() * 80 + 40,
      speed: Math.random() * 10 + 10,
      angle: Math.PI / 6 + Math.random() * (Math.PI / 12),
      alpha: 1
    });
  }

  // Periodic shooting stars
  setInterval(() => {
    if (document.visibilityState === 'visible') {
      spawnShootingStar();
    }
  }, CONFIG.shootingStarInterval);

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Subtle background nebula glows
    const gradient = ctx.createRadialGradient(
      canvas.width / 2, canvas.height / 2, 0,
      canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height)
    );
    gradient.addColorStop(0, '#311870');
    gradient.addColorStop(0.5, '#1e1145');
    gradient.addColorStop(1, '#130a2e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw & Twinkle Stars
    stars.forEach(star => {
      star.alpha += star.twinkleSpeed;
      if (star.alpha > 1 || star.alpha < 0) {
        star.twinkleSpeed = -star.twinkleSpeed;
      }
      ctx.fillStyle = `rgba(248, 250, 252, ${Math.max(0.1, Math.min(star.alpha, star.baseAlpha))})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw Shooting Stars
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const s = shootingStars[i];
      
      ctx.strokeStyle = `rgba(236, 72, 153, ${s.alpha})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      const endX = s.x + Math.cos(s.angle) * s.length;
      const endY = s.y + Math.sin(s.angle) * s.length;
      ctx.lineTo(endX, endY);
      ctx.stroke();

      // Move shooting star
      s.x += Math.cos(s.angle) * s.speed;
      s.y += Math.sin(s.angle) * s.speed;
      s.alpha -= 0.02;

      if (s.alpha <= 0 || s.x > canvas.width || s.y > canvas.height) {
        shootingStars.splice(i, 1);
      }
    }

    requestAnimationFrame(draw);
  }

  // Adjust coordinates on scroll to give a subtle parallax
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    stars.forEach(star => {
      // Parallax effect: deeper stars move slower
      star.y = (star.y + star.size * 0.05) % canvas.height;
    });
  });

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  draw();
}

/* ==========================================================================
   TYPEWRITER UTILITY
   ========================================================================== */
function typeWriter(elementId, text, speed, callback) {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  element.innerHTML = '';
  let i = 0;
  
  function typing() {
    if (i < text.length) {
      const char = text.charAt(i);
      if (char === '\n') {
        element.innerHTML += '<br>';
      } else {
        element.innerHTML += char;
      }
      i++;
      setTimeout(typing, speed);
    } else if (callback) {
      callback();
    }
  }
  typing();
}

/* ==========================================================================
   TIMELINE CONTROLLER
   ========================================================================== */
function renderTimeline() {
  const container = document.getElementById('timeline-container');
  if (!container) return;

  container.innerHTML = TIMELINE_DATA.map((item, index) => `
    <div class="timeline-item timeline-reveal" id="timeline-item-${index}">
      <div class="timeline-dot"></div>
      <div class="glass-card timeline-card">
        <div class="${index % 2 === 0 ? 'card-glow-purple' : 'card-glow-pink'}"></div>
        <div class="timeline-date">${item.date}</div>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="timeline-desc">${item.desc}</p>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   50 REASONS GRID BUILDER
   ========================================================================== */
function renderReasonsGrid() {
  const grid = document.getElementById('reasons-grid');
  if (!grid) return;

  grid.innerHTML = REASONS_DATA.map((reason, index) => `
    <div class="reason-card reason-reveal" data-index="${index}">
      <div class="reason-card-inner">
        <div class="reason-front">
          <span class="reason-number">#${index + 1}</span>
          <span class="reason-front-icon">${index % 2 === 0 ? '💖' : '❤️'}</span>
        </div>
        <div class="reason-back">
          <p class="reason-text">${reason}</p>
        </div>
      </div>
    </div>
  `).join('');

  // Mobile flip trigger on click
  document.querySelectorAll('.reason-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });
  });
}

/* ==========================================================================
   HER GALLERY MASONRY RENDERER
   ========================================================================== */
function renderHerGallery() {
  const masonry = document.getElementById('her-masonry');
  if (!masonry) return;

  masonry.innerHTML = HER_GALLERY_DATA.map((img, index) => `
    <div class="masonry-item gallery-reveal" data-src="${img.src}" data-caption="${img.caption}">
      <img src="${img.src}" alt="${img.caption}" class="masonry-img" loading="lazy">
      <div class="masonry-overlay">
        <p class="masonry-caption">${img.caption}</p>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   TOGETHER GALLERY POLAROID & GRID ENGINE
   ========================================================================== */
function renderTogetherGallery() {
  const wrapper = document.getElementById('together-wrapper');
  if (!wrapper) return;

  // Generate random rotations for polaroids, to persist styling
  state.polaroidRotations = TOGETHER_GALLERY_DATA.map(() => Math.random() * 16 - 8);

  const viewPolaroidBtn = document.getElementById('view-polaroid');
  const viewGridBtn = document.getElementById('view-grid');

  function showPolaroidMode() {
    wrapper.className = "together-gallery-wrapper polaroid-view";
    
    wrapper.innerHTML = TOGETHER_GALLERY_DATA.map((img, index) => {
      const rot = state.polaroidRotations[index];
      // Distribute polaroids in a staggered layout
      const offsetPct = (index - (TOGETHER_GALLERY_DATA.length - 1) / 2) * 60;
      
      return `
        <div class="polaroid-card" style="transform: rotate(${rot}deg) translateX(${offsetPct}px); z-index: ${10 + index};" data-src="${img.src}" data-caption="${img.caption}">
          <div class="polaroid-img-wrapper">
            <img src="${img.src}" alt="${img.caption}" class="polaroid-img">
          </div>
          <p class="polaroid-caption">${img.caption}</p>
        </div>
      `;
    }).join('');

    viewPolaroidBtn.classList.add('active');
    viewGridBtn.classList.remove('active');
    
    bindGalleryItems();
  }

  function showGridMode() {
    wrapper.className = "together-gallery-wrapper grid-view";
    
    wrapper.innerHTML = TOGETHER_GALLERY_DATA.map((img) => `
      <div class="polaroid-card" data-src="${img.src}" data-caption="${img.caption}">
        <div class="polaroid-img-wrapper">
          <img src="${img.src}" alt="${img.caption}" class="polaroid-img">
        </div>
        <p class="polaroid-caption">${img.caption}</p>
      </div>
    `).join('');

    viewPolaroidBtn.classList.remove('active');
    viewGridBtn.classList.add('active');
    
    bindGalleryItems();
  }

  viewPolaroidBtn.addEventListener('click', showPolaroidMode);
  viewGridBtn.addEventListener('click', showGridMode);

  // Initialize in Polaroid Mode
  showPolaroidMode();
}

function bindGalleryItems() {
  // Bind click elements to Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxVideo = document.getElementById('lightbox-video');
  const lightboxCaption = document.getElementById('lightbox-caption');

  const items = document.querySelectorAll('.masonry-item, .polaroid-card, .polaroid-board-card');
  items.forEach(item => {
    if (item.classList.contains('lightbox-bound')) return;
    item.classList.add('lightbox-bound');

    item.addEventListener('click', () => {
      const src = item.getAttribute('data-src');
      const caption = item.getAttribute('data-caption');
      const type = item.getAttribute('data-type');
      
      if (type === 'video' || src.endsWith('.mp4')) {
        lightboxImg.style.display = 'none';
        lightboxImg.src = '';
        
        lightboxVideo.src = src;
        lightboxVideo.style.display = 'block';
        lightboxVideo.play().catch(err => console.log("Video auto play prevented", err));
      } else {
        lightboxVideo.style.display = 'none';
        lightboxVideo.src = '';
        lightboxVideo.pause();
        
        lightboxImg.src = src;
        lightboxImg.style.display = 'block';
      }
      
      lightboxCaption.textContent = caption;
      lightbox.classList.add('active');
      
      // Heart sparkles effect on view
      spawnHearts(15);
    });
  });
}

/* ==========================================================================
   LIGHTBOX WIDGET
   ========================================================================== */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightbox-close');
  const lightboxVideo = document.getElementById('lightbox-video');
  const lightboxImg = document.getElementById('lightbox-img');

  if (!lightbox) return;

  function closeLightbox() {
    lightbox.classList.remove('active');
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.src = '';
    }
    if (lightboxImg) {
      lightboxImg.src = '';
    }
  }

  closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === closeBtn) {
      closeLightbox();
    }
  });

  // ESC key listener
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}

/* ==========================================================================
   MODALS CONTROLLER
   ========================================================================== */
function initModals() {
  // Trigger Modals from Board Clicks
  const boardMusic = document.getElementById('board-music');
  const boardHeart = document.getElementById('board-heart');
  const boardInfinity = document.getElementById('board-infinity');

  const musicModal = document.getElementById('music-modal');
  const heartModal = document.getElementById('heart-modal');
  const infinityModal = document.getElementById('infinity-modal');

  if (boardMusic) {
    boardMusic.addEventListener('click', () => {
      openModal(musicModal);
    });
  }

  if (boardHeart) {
    boardHeart.addEventListener('click', () => {
      openModal(heartModal);
      spawnHearts(15);
    });
  }

  if (boardInfinity) {
    boardInfinity.addEventListener('click', () => {
      openModal(infinityModal);
      // Trigger draw animation restart
      const svgPath = infinityModal.querySelector('.infinity-svg path');
      if (svgPath) {
        svgPath.style.animation = 'none';
        svgPath.offsetHeight; // Trigger reflow
        svgPath.style.animation = null;
      }
    });
  }

  // Camera board click scrolls directly to galleries
  const boardCamera = document.getElementById('board-camera');
  if (boardCamera) {
    boardCamera.addEventListener('click', () => {
      document.querySelector('#her-gallery').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Modal Closers
  document.querySelectorAll('.modal-close, .modal-overlay').forEach(closer => {
    closer.addEventListener('click', (e) => {
      const modalId = closer.getAttribute('data-close') || closer.getAttribute('id');
      if (modalId) {
        const modal = document.querySelector(modalId.startsWith('#') ? modalId : `#${modalId}`);
        // Avoid closing when clicking inside the card content
        if (closer.classList.contains('modal-overlay') && e.target !== closer) return;
        if (modal) closeModal(modal);
      }
    });
  });

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   SECRET LETTER PASSCODE GATE & MEMORY BOX REVEAL
   ========================================================================== */
function initPasscodeForm() {
  const form = document.getElementById('passcode-form');
  const input = document.getElementById('passcode-input');
  const errorMsg = document.getElementById('passcode-error');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value.trim().toLowerCase();

    if (val === CONFIG.secretPassword.toLowerCase()) {
      errorMsg.classList.remove('visible');
      input.value = '';
      
      const lockCardWrapper = document.getElementById('secret-card-wrapper');
      const unlockedContainer = document.getElementById('memory-box-unlocked');
      const typewriterCard = document.getElementById('memory-typewriter-card');
      
      // 1. Input card fades away
      lockCardWrapper.classList.add('fade-out');
      
      // 2. Purple sparkles appear
      const sectionContainer = document.querySelector('#secret-letter .section-container');
      spawnPurpleSparkles(sectionContainer, 50);
      
      // 3. Floating hearts animate upward
      spawnHearts(40);
      
      // Transition elements after fade-out
      setTimeout(() => {
        lockCardWrapper.style.display = 'none';
        unlockedContainer.style.display = 'flex';
        
        // Trigger reflow & fade in typewriter card
        typewriterCard.offsetHeight;
        typewriterCard.style.opacity = '1';
        typewriterCard.style.transform = 'translateY(0)';
        
        // 4. A typewriter message appears
        const messageText = "Welcome to my little collection of smiles.\nNuvvu casual ga pampina ee snaps, naa daggara maatram special memories ayyayi. 💜";
        typeWriter('memory-typewriter-text', messageText, CONFIG.typingSpeed, () => {
          // Then reveal a Polaroid Wall
          const polaroidBoard = document.getElementById('polaroid-wall-board');
          polaroidBoard.style.display = 'block';
          polaroidBoard.offsetHeight; // Reflow
          polaroidBoard.style.opacity = '1';
          
          renderPolaroidWall();
        });
      }, 800);
    } else {
      errorMsg.classList.add('visible');
      // Shake animation effect
      const card = form.closest('.glass-card');
      card.style.transform = 'translateX(10px)';
      setTimeout(() => card.style.transform = 'translateX(-10px)', 100);
      setTimeout(() => card.style.transform = 'translateX(5px)', 200);
      setTimeout(() => card.style.transform = 'translateX(-5px)', 300);
      setTimeout(() => card.style.transform = 'translateX(0)', 400);
    }
  });
}

function spawnPurpleSparkles(containerEl, count) {
  let sparklesContainer = containerEl.querySelector('.purple-sparkles-container');
  if (!sparklesContainer) {
    sparklesContainer = document.createElement('div');
    sparklesContainer.className = 'purple-sparkles-container';
    containerEl.appendChild(sparklesContainer);
  }
  
  for (let i = 0; i < count; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'purple-sparkle';
    
    // Position sparkles relative to the lock card center
    sparkle.style.left = `calc(50% + ${Math.random() * 200 - 100}px)`;
    sparkle.style.top = `calc(40% + ${Math.random() * 200 - 100}px)`;
    
    const tx = `${Math.random() * 500 - 250}px`;
    const ty = `${Math.random() * 500 - 250}px`;
    sparkle.style.setProperty('--tx', tx);
    sparkle.style.setProperty('--ty', ty);
    
    sparkle.style.animationDelay = `${Math.random() * 0.3}s`;
    sparkle.style.animationDuration = `${1.2 + Math.random() * 1.2}s`;
    
    sparklesContainer.appendChild(sparkle);
    
    setTimeout(() => {
      sparkle.remove();
    }, 2500);
  }
}

function renderPolaroidWall() {
  const grid = document.getElementById('polaroid-grid');
  if (!grid) return;

  grid.innerHTML = POLAROID_WALL_DATA.map((item, index) => {
    // Generate slight random rotations (between -6 and +6 degrees)
    const rot = Math.random() * 12 - 6;
    
    return `
      <div class="polaroid-board-card" style="transform: rotate(${rot}deg);" data-src="${item.src}" data-caption="${item.mode} — ${item.caption}" data-type="video">
        <div class="polaroid-pin"></div>
        <div class="polaroid-video-wrapper">
          <video src="${item.src}" class="polaroid-video-item" autoplay loop muted playsinline></video>
        </div>
        <div class="polaroid-caption-container">
          <p class="polaroid-mode-title">${item.mode}</p>
          <p class="polaroid-mode-desc">"${item.caption}"</p>
        </div>
      </div>
    `;
  }).join('');

  // Bind the newly rendered polaroids to the lightbox
  bindGalleryItems();
}

/* ==========================================================================
   SCROLL EFFECTS & TYPEWRITERS DETECTORS
   ========================================================================== */
function initScrollEffects() {
  // Back to Top visibility
  const bttBtn = document.getElementById('back-to-top');
  const scrollProgressBar = document.getElementById('scroll-progress');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Back to top appearance
    if (scrollY > 500) {
      bttBtn.classList.add('visible');
    } else {
      bttBtn.classList.remove('visible');
    }

    // Scroll progress bar width
    if (documentHeight > 0) {
      const progress = (scrollY / documentHeight) * 100;
      scrollProgressBar.style.width = `${progress}%`;
    }
  });

  bttBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        
        // General elements reveal animation
        target.classList.add('revealed');

        // Check for specific scroll triggers
        if (target.id === 'letter-day' && !state.unsaidTyped) {
          state.unsaidTyped = true;
          const msg = document.getElementById('user-custom-message').textContent.trim();
          typeWriter('typewriter-message-text', msg, 35);
          spawnHearts(10);
        }

        if (target.id === 'promise' && !state.promiseTyped) {
          state.promiseTyped = true;
          const msg = document.getElementById('promise-source-text').textContent.trim();
          typeWriter('typewriter-promise-text', msg, 20);
          spawnHearts(15);
        }

        if (target.id === 'lifetime' && !state.lifetimeAnimated) {
          state.lifetimeAnimated = true;
          const fillBar = document.getElementById('progress-bar-fill');
          if (fillBar) {
            fillBar.style.width = '21%';
          }
          spawnHearts(15);
        }

        if (target.id === 'final' && !state.finalTyped) {
          state.finalTyped = true;
          typeWriter('typewriter-final-1', 'Thank you for every memory.', CONFIG.typingSpeed, () => {
            setTimeout(() => {
              typeWriter('typewriter-final-2', 'This is only Chapter 1.', CONFIG.typingSpeed);
              spawnHearts(20);
            }, 800);
          });
        }
      }
    });
  }, observerOptions);

  // Register elements to observer
  document.querySelectorAll('.timeline-reveal, .reason-reveal, .gallery-reveal, .future-card, .promise-reveal, .lifetime-reveal').forEach(el => {
    observer.observe(el);
  });
  
  // Sections themselves registered for text triggering
  const letterSection = document.getElementById('letter-day');
  if (letterSection) observer.observe(letterSection);

  const promiseSection = document.getElementById('promise');
  if (promiseSection) observer.observe(promiseSection);

  const lifetimeSection = document.getElementById('lifetime');
  if (lifetimeSection) observer.observe(lifetimeSection);

  const finalSection = document.getElementById('final');
  if (finalSection) observer.observe(finalSection);
}

/* ==========================================================================
   NAVIGATION ENGINE
   ========================================================================== */
function initNavigation() {
  const navbar = document.querySelector('.nav-bar');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');

  // Change navbar styling on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Highlight current active link
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 150) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile menu toggle
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
  });

  // Close mobile menu on click
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      navToggle.classList.remove('active');
    });
  });

  // Smooth scroll logic
  document.querySelectorAll('.scroll-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
      });
      // Spawn hearts when navigating
      spawnHearts(8);
    });
  });
}

/* ==========================================================================
   FLOATING HEARTS SPAWNER
   ========================================================================== */
function spawnHearts(count) {
  const container = document.getElementById('hearts-container');
  if (!container) return;

  const heartEmojis = ['❤️', '💖', '✨', '💕', '🌸', '💝', '😻'];

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    
    // Choose random emoji
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    
    // Random sizes, horizontal spots, animation duration
    const size = Math.random() * 1.5 + 0.8;
    heart.style.fontSize = `${size}rem`;
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.bottom = `-5%`;
    
    // Delays and duration
    const duration = 2.5 + Math.random() * 2.5;
    heart.style.animationDuration = `${duration}s`;
    
    const delay = Math.random() * 0.8;
    heart.style.animationDelay = `${delay}s`;
    
    // Floating sideways wobble (handled via random rotations/translations)
    heart.style.transform = `rotate(${Math.random() * 360}deg)`;
    
    container.appendChild(heart);
    
    // Remove heart element after animation completes
    setTimeout(() => {
      heart.remove();
    }, (duration + delay) * 1000);
  }
}

// Spontaneous tiny floating hearts on document clicks to make interaction delightful
document.addEventListener('click', (e) => {
  // Ignore clicks inside form inputs or buttons to prevent annoyance
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON' || e.target.closest('form')) return;
  
  const container = document.getElementById('hearts-container');
  if (!container) return;

  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.textContent = ['❤️', '💖', '✨', '💕'][Math.floor(Math.random() * 4)];
  
  // Set horizontal coordinates relative to user cursor click
  const clickXPercent = (e.clientX / window.innerWidth) * 100;
  heart.style.left = `${clickXPercent}%`;
  
  // Starts float from click height rather than bottom
  const clickYPercent = 100 - (e.clientY / window.innerHeight) * 100;
  heart.style.bottom = `${clickYPercent}%`;
  heart.style.fontSize = `${0.6 + Math.random() * 0.8}rem`;
  
  const duration = 2 + Math.random() * 1.5;
  heart.style.animationDuration = `${duration}s`;
  
  container.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
});

/* ==========================================================================
   DYNAMIC RELATIONSHIP COUNTER
   ========================================================================== */
function initRelationshipCounter() {
  const startDate = new Date('2020-11-01T00:00:00');
  
  const daysEl = document.getElementById('counter-days');
  const hoursEl = document.getElementById('counter-hours');
  const minutesEl = document.getElementById('counter-minutes');
  const secondsEl = document.getElementById('counter-seconds');

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  function update() {
    const now = new Date();
    const diffMs = now - startDate;

    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

    // Padding values for display
    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  // Initial call and set interval
  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   SECTION 11 — THE LAST LETTER 💜
   ========================================================================== */
const LAST_LETTER_TEXT = `Sorry.

Tappu antha naa valle ani anipisthundi. Naa mistakes valla nee life ila ayindemo ani nenu chala sarlu alochisthanu.

Nijam cheppali ante, nenu emi chesina konni vishayalu marchipincha lekapovachu. Nuvvu malli adhe nammakam pettukune la cheyalekapovachu. Adhi alochinchina prathi sari naaku chala baadha vesthundi.

Nenu love lo perfect kaadhu amma. Nenu mistakes chesa. Kaani oka vishayam maatram nijam... naa prema lo lopalu unna, naa manasulo prema matram nijame.

Nuvvu baadha padithe, edusthe, naaku kuda baadha vesthundi. Nuvvu okay ga levu ani teliste, naa manasu kuda prashanthanga undadhu.

Nenu konni sarlu "Inka entha sepu call lo untam?" ani adiganu. Adhi maatladalani lekapovadam kaadhu. Konni sarlu ekkuva alochinchi nuvvu malli baadha padakudadhu ani anipinchi adiganu.

Nenu ninnu chala preminchanu amma.

Nuvvu okasari annavu – "Evaru naaku prema sariga ivvaledu" ani.

Nenu maatram, evaru ivvaledu ani nuvvu anukokudadhu ani try chesa. Endhukante ee vishayalu nuvvu andhariki cheppaledhu... naaku cheppavu.

Kaani nenu nee manasuki kavalsina antha comfort ivvalekapoyanu ani anipisthundi. Adhi naa biggest regret.

Nee antha hardworking person ni, nee antha loving nature ni, nee antha care chese manishini nenu ekkada chudaledu amma.

Assalu God ane vadu unte, nee kashtaniki, nee manchi manasuki, nee prema ki tappakunda oka andamaina ending rasuntadu ani nenu nammutanu.

Appati varaku oka request...

Hope ni vadulukoku.

Nee health ni jagrathaga chusuko.

Nee meedha konchem prema pettu.

Endhukante 18-12-2004 roju ee prapancham ki chala manchi manasu vachindi.

And aa manasu navvuthu undali.

Sorry amma.

Idhe naa last sorry. 💜`;

function initLastLetter() {
  const triggerBtn = document.getElementById('trigger-last-letter-btn');
  const btnContainer = document.getElementById('last-letter-btn-container');
  const overlay = document.getElementById('last-letter-overlay');
  const sorryText = document.getElementById('last-letter-sorry-text');
  const cardContainer = document.getElementById('last-letter-card-container');
  const typewriterContent = document.getElementById('typewriter-last-letter');
  const scrollWrapper = document.querySelector('.letter-scroll-wrapper');
  const endingContainer = document.getElementById('last-letter-ending');
  const endingThanks = document.getElementById('ending-thanks-text');
  const closeBtn = document.getElementById('btn-last-letter-close');

  if (!triggerBtn) return;

  let typewriterTimeout = null;
  let sorryFadeInTimeout = null;
  let sorryPauseTimeout = null;
  let sorryFadeOutTimeout = null;
  let endingShowTimeout = null;
  let endingThanksTimeout = null;
  let endingScrollTimeout = null;
  let particleInterval = null;

  triggerBtn.addEventListener('click', () => {
    // 1. Hide the trigger button
    btnContainer.classList.add('fade-out');
    
    // 2. Lower background music volume slightly (safely searching for audio elements)
    const allAudios = document.querySelectorAll('audio');
    allAudios.forEach(audio => {
      audio.volume = audio.volume ? audio.volume * 0.4 : 0.2;
    });
    if (window.backgroundMusic && typeof window.backgroundMusic.volume !== 'undefined') {
      window.backgroundMusic.volume = 0.2;
    }
    
    // 3. Activate the overlay (slow darken)
    overlay.style.display = 'flex';
    overlay.offsetHeight; // force reflow
    overlay.classList.add('active');
    
    // Start generating particles
    startOverlayParticles();
    
    // 4. Fade in "Sorry." text
    sorryFadeInTimeout = setTimeout(() => {
      sorryText.style.display = 'block';
      sorryText.offsetHeight; // reflow
      sorryText.classList.add('fade-in');
      
      // Pause for 2 seconds
      sorryPauseTimeout = setTimeout(() => {
        sorryText.classList.remove('fade-in');
        sorryText.classList.add('fade-out');
        
        sorryFadeOutTimeout = setTimeout(() => {
          sorryText.style.display = 'none';
          
          // Fade in the letter card container
          cardContainer.style.display = 'block';
          cardContainer.offsetHeight; // reflow
          cardContainer.classList.add('fade-in');
          
          // Start typewriter animation
          startLetterTypewriter();
        }, 1200); // wait for fade-out to complete
      }, 2500);
    }, 1500);
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      // Clear all active timeouts & intervals
      if (typewriterTimeout) clearTimeout(typewriterTimeout);
      if (sorryFadeInTimeout) clearTimeout(sorryFadeInTimeout);
      if (sorryPauseTimeout) clearTimeout(sorryPauseTimeout);
      if (sorryFadeOutTimeout) clearTimeout(sorryFadeOutTimeout);
      if (endingShowTimeout) clearTimeout(endingShowTimeout);
      if (endingThanksTimeout) clearTimeout(endingThanksTimeout);
      if (endingScrollTimeout) clearTimeout(endingScrollTimeout);
      if (particleInterval) clearInterval(particleInterval);

      // Hide overlay
      overlay.classList.remove('active');
      setTimeout(() => {
        overlay.style.display = 'none';
        
        // Reset styles and text content
        sorryText.style.display = 'none';
        sorryText.classList.remove('fade-in', 'fade-out');
        cardContainer.style.display = 'none';
        cardContainer.classList.remove('fade-in');
        endingContainer.style.display = 'none';
        endingContainer.classList.remove('fade-in');
        endingThanks.classList.remove('fade-in');
        typewriterContent.innerHTML = '';
        
        // Clear particles
        const particlesContainer = document.getElementById('last-letter-particles');
        if (particlesContainer) {
          particlesContainer.innerHTML = '';
        }
      }, 500);

      // Bring trigger button back
      btnContainer.classList.remove('fade-out');

      // Restore music volume
      const allAudios = document.querySelectorAll('audio');
      allAudios.forEach(audio => {
        audio.volume = 1.0;
      });
      if (window.backgroundMusic && typeof window.backgroundMusic.volume !== 'undefined') {
        window.backgroundMusic.volume = 1.0;
      }
    });
  }

  function startOverlayParticles() {
    const container = document.getElementById('last-letter-particles');
    if (!container) return;
    
    particleInterval = setInterval(() => {
      if (!overlay.classList.contains('active')) {
        clearInterval(particleInterval);
        return;
      }
      
      const particle = document.createElement('div');
      particle.className = 'last-letter-particle';
      
      const size = Math.random() * 8 + 4;
      const left = Math.random() * 100;
      const moveX = Math.random() * 100 - 50;
      const delay = Math.random() * 2;
      const duration = Math.random() * 6 + 8;
      const maxOpacity = Math.random() * 0.4 + 0.1;
      
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${left}%`;
      particle.style.animationDuration = `${duration}s`;
      particle.style.animationDelay = `${delay}s`;
      particle.style.setProperty('--move-x', `${moveX}px`);
      particle.style.setProperty('--max-opacity', maxOpacity);
      
      const colors = [
        'rgba(139, 92, 246, 0.6)', // purple
        'rgba(236, 72, 153, 0.6)', // pink
        'rgba(255, 255, 255, 0.8)'  // white
      ];
      const color = colors[Math.floor(Math.random() * colors.length)];
      particle.style.background = `radial-gradient(circle, ${color} 0%, rgba(255,255,255,0) 70%)`;
      
      container.appendChild(particle);
      
      setTimeout(() => {
        particle.remove();
      }, (duration + delay) * 1000);
    }, 400);
  }

  function startLetterTypewriter() {
    let index = 0;
    const text = LAST_LETTER_TEXT;
    const speed = 25;
    
    typewriterContent.innerHTML = '';
    
    function type() {
      if (index < text.length) {
        const char = text.charAt(index);
        
        if (char === '\n') {
          typewriterContent.innerHTML += '<br>';
        } else {
          typewriterContent.innerHTML += char;
        }
        
        index++;
        
        if (scrollWrapper) {
          scrollWrapper.scrollTop = scrollWrapper.scrollHeight;
        }
        
        typewriterTimeout = setTimeout(type, speed);
      } else {
        // Typewriter finished
        endingShowTimeout = setTimeout(() => {
          endingContainer.style.display = 'block';
          endingContainer.offsetHeight; // reflow
          endingContainer.classList.add('fade-in');
          
          if (scrollWrapper) {
            scrollWrapper.scrollTo({
              top: scrollWrapper.scrollHeight,
              behavior: 'smooth'
            });
          }
          
          endingThanksTimeout = setTimeout(() => {
            endingThanks.classList.add('fade-in');
            
            if (scrollWrapper) {
              endingScrollTimeout = setTimeout(() => {
                scrollWrapper.scrollTo({
                  top: scrollWrapper.scrollHeight,
                  behavior: 'smooth'
                });
              }, 500);
            }
          }, 1500);
        }, 2000);
      }
    }
    
    type();
  }
}

