const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveals replay naturally whenever a section leaves and re-enters view.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    entry.target.classList.toggle('visible', entry.isIntersecting);
  });
}, { threshold: 0.14, rootMargin: '0px 0px -5% 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));



// Subtle, realistic portrait parallax: the photo responds gently to pointer movement.
const heroVisual = document.querySelector('.hero-visual');
const portraitFrame = document.querySelector('.portrait-frame');
const portraitImage = portraitFrame?.querySelector('img');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (heroVisual && portraitFrame && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
  heroVisual.addEventListener('pointermove', event => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    portraitFrame.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`);
    portraitFrame.style.setProperty('--tilt-y', `${(x * 6).toFixed(2)}deg`);
  });
  heroVisual.addEventListener('pointerleave', () => {
    portraitFrame.style.setProperty('--tilt-x', '0deg');
    portraitFrame.style.setProperty('--tilt-y', '0deg');
  });
}

// Keep image rendering graceful if a browser cannot decode the supplied portrait.
if (portraitImage) {
  portraitImage.addEventListener('load', () => portraitFrame.classList.add('photo-loaded'), { once: true });
}

// Soft pointer glow on desktop.
const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', event => {
  if (window.innerWidth > 680) {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
});

// Prevent empty sample cards from opening a blank page until real Drive URLs are added.
document.querySelectorAll('[data-placeholder]').forEach(card => {
  card.addEventListener('click', event => {
    if (card.getAttribute('href') === '#') {
      event.preventDefault();
      alert('Add your Google Drive share link to this project card in index.html.');
    }
  });
});

// Animated details for illustrative portfolio showcases.
const projectDetails = {
  social: { title: 'Social Media Campaigns', description: 'A full social media workflow can include account audits, brand positioning, audience research, content pillars, monthly calendars, post and reel concepts, copywriting, creative direction, scheduling, publishing, community replies, social listening and monthly performance reporting.' },
  instagram: { title: 'Instagram Content & Growth', description: 'Instagram support can include profile optimization, Reels strategy, Stories planning, carousel content, caption writing, hashtag research, content scheduling, community engagement, creator collaborations and insights-based optimization.' },
  meta: { title: 'Facebook & Instagram Ads', description: 'Paid social support can cover campaign objectives, audience research, campaign structure, ad copy, creative variations, lead-generation concepts, retargeting strategy, event tracking coordination, budget monitoring and performance reporting.' },
  reddit: { title: 'Reddit Community Marketing', description: 'A responsible Reddit approach starts with subreddit research, community rules, audience intent and authentic participation. Services can include account positioning, conversation research, useful discussion drafts, community engagement and reputation-aware reporting — never spam.' },
  calendar: { title: 'Content Calendar & Planning', description: 'Build a repeatable content system with monthly themes, content pillars, platform-specific formats, posting schedules, creative briefs, campaign dates, approval stages and a clear publishing workflow.' },
  analytics: { title: 'Social Analytics & Reporting', description: 'Track relevant metrics such as reach, impressions, engagement, video retention, profile actions, clicks and leads where available. Turn the data into clear reporting and practical next-step recommendations.' },
  motion: { title: 'Motion Graphics & Animation', description: 'Motion design services include animated titles, kinetic typography, logo reveals, lower thirds, explainer sequences, 2D motion elements, transitions, product callouts and polished social-first animations.' },
  youtube: { title: 'YouTube Content Production', description: 'YouTube support can include content planning, long-form editing, Shorts repurposing, pacing, hooks, retention-focused structure, sound cleanup, thumbnail direction, titles, descriptions and channel content organization.' },
  automation: { title: 'AI Workflow Automation', description: 'AI workflow support can include process mapping, prompt systems, content repurposing, research assistance, repetitive task reduction, no-code workflow concepts, structured handoffs and human quality checks.' },
  brand: { title: 'Brand & Creative Content', description: 'Create a consistent visual language through creative direction, campaign themes, branded social templates, platform-specific artwork, promotional graphics and repeatable content design systems.' }
};
const projectModal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
document.querySelectorAll('.project-modal-trigger').forEach(card => {
  card.addEventListener('click', () => {
    const item = projectDetails[card.dataset.project];
    if (!item) return;
    modalTitle.textContent = item.title;
    modalDescription.textContent = item.description;
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});
function closeProjectModal() {
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
projectModal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeProjectModal));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && projectModal.classList.contains('open')) closeProjectModal();
});

// Small animated click ripple feedback.
document.addEventListener('click', event => {
  if (event.target.closest('a,button')) {
    const ripple = document.createElement('span');
    ripple.className = 'click-ripple';
    ripple.style.left = `${event.clientX}px`;
    ripple.style.top = `${event.clientY}px`;
    document.body.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), {once:true});
  }
});

// Filter portfolio cards by creative discipline.
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.rich-work-grid .work-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  const selected = button.dataset.filter;
  portfolioCards.forEach(card => {
    const show = selected === 'all' || card.dataset.category === selected;
    card.hidden = !show;
  });
}));

// Every text element gets its own staggered typewriter-style reveal.
// The visible text replays twice per minute (every 30 seconds) without changing font sizes or layout.
if (!reduceMotion) {
  const textTargets = document.querySelectorAll(
    'h1,h2,h3,h4,p,.eyebrow,.section-label,.stat,.feature-years,.service-pills span,.tools-line b,.tools-line span,.floating-card,.scroll-cue,.nav a,.button,.text-link,.filter-btn,.work-card h3,.work-card p,.modal-content h3,.modal-content p,footer small,footer p'
  );
  const visibleTextTargets = new Set();
  let cycleNumber = 0;

  const textVisibilityObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        visibleTextTargets.add(entry.target);
        if (!entry.target.dataset.typewriterSeen) {
          entry.target.dataset.typewriterSeen = 'true';
          playTypewriter(entry.target, 0);
        }
      } else {
        visibleTextTargets.delete(entry.target);
      }
    });
  }, { threshold: 0.18 });

  function playTypewriter(element, delay) {
    element.classList.remove('is-typing');
    // Force a style flush so the same animation can be replayed reliably.
    void element.offsetWidth;
    element.style.animationDelay = `${delay}ms`;
    element.classList.add('is-typing');
    element.addEventListener('animationend', () => {
      element.classList.remove('is-typing');
      element.style.animationDelay = '';
    }, { once: true });
  }

  textTargets.forEach(element => {
    element.classList.add('type-cycle-target');
    textVisibilityObserver.observe(element);
  });

  window.setInterval(() => {
    cycleNumber += 1;
    [...visibleTextTargets].forEach((element, index) => {
      playTypewriter(element, index * 85);
    });
  }, 30000);
}
