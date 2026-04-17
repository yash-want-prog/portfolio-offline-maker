/* ════════════════════════════════════════════════════════
   PORTFOLIO GENERATOR ENGINE — generator.js
   Converts collected form data → complete HTML portfolio
════════════════════════════════════════════════════════ */

const THEMES = {
  'dark-electric': {
    bg: '#0a0a0f', surface: '#13131a', surface2: '#1a1a24',
    border: '#252535', accent: '#6c63ff', accent2: '#ff6b6b',
    text: '#e8e8f0', muted: '#6a6a88', success: '#06d6a0',
    navBg: 'rgba(10,10,15,0.85)',
    heroBg: 'radial-gradient(ellipse at 20% 50%, rgba(108,99,255,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(255,107,107,0.1) 0%, transparent 50%)',
    font: "'Syne', sans-serif", bodyFont: "'Epilogue', sans-serif",
    monoFont: "'JetBrains Mono', monospace",
    googleFonts: 'Syne:wght@400;700;800&family=Epilogue:wght@300;400;500&family=JetBrains+Mono:wght@400;500',
    tagBg: 'rgba(108,99,255,0.15)', tagBorder: 'rgba(108,99,255,0.3)', tagColor: '#6c63ff',
    cardBg: '#13131a', cardBorder: '#252535',
    btnBg: '#6c63ff', btnColor: '#fff',
    isDark: true
  },
  'light-minimal': {
    bg: '#fafafa', surface: '#ffffff', surface2: '#f4f4f6',
    border: '#e5e5ea', accent: '#2563eb', accent2: '#f59e0b',
    text: '#111827', muted: '#6b7280', success: '#10b981',
    navBg: 'rgba(250,250,250,0.9)',
    heroBg: 'none',
    font: "'Plus Jakarta Sans', sans-serif", bodyFont: "'Plus Jakarta Sans', sans-serif",
    monoFont: "'Fira Code', monospace",
    googleFonts: 'Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fira+Code:wght@400;500',
    tagBg: '#eff6ff', tagBorder: '#bfdbfe', tagColor: '#2563eb',
    cardBg: '#ffffff', cardBorder: '#e5e5ea',
    btnBg: '#2563eb', btnColor: '#fff',
    isDark: false
  },
  'warm-editorial': {
    bg: '#f5f0e8', surface: '#ffffff', surface2: '#ede8df',
    border: '#d6cfc4', accent: '#c84b2f', accent2: '#d4a853',
    text: '#1a1410', muted: '#7a7065', success: '#4a7c59',
    navBg: 'rgba(245,240,232,0.92)',
    heroBg: 'none',
    font: "'Playfair Display', serif", bodyFont: "'Source Serif 4', serif",
    monoFont: "'DM Mono', monospace",
    googleFonts: 'Playfair+Display:wght@700;900&family=Source+Serif+4:wght@300;400;500&family=DM+Mono:wght@400;500',
    tagBg: 'rgba(200,75,47,0.08)', tagBorder: 'rgba(200,75,47,0.25)', tagColor: '#c84b2f',
    cardBg: '#ffffff', cardBorder: '#d6cfc4',
    btnBg: '#c84b2f', btnColor: '#fff',
    isDark: false
  },
  'neon-dark': {
    bg: '#050510', surface: '#0a0a1f', surface2: '#0f0f2a',
    border: '#1a1a3a', accent: '#00f5d4', accent2: '#ff0080',
    text: '#e0e0ff', muted: '#5a5a8a', success: '#00f5d4',
    navBg: 'rgba(5,5,16,0.9)',
    heroBg: 'radial-gradient(ellipse at 30% 40%, rgba(0,245,212,0.08) 0%, transparent 50%), radial-gradient(ellipse at 70% 60%, rgba(255,0,128,0.08) 0%, transparent 50%)',
    font: "'Oxanium', sans-serif", bodyFont: "'Exo 2', sans-serif",
    monoFont: "'Share Tech Mono', monospace",
    googleFonts: 'Oxanium:wght@400;600;700;800&family=Exo+2:wght@300;400;500&family=Share+Tech+Mono',
    tagBg: 'rgba(0,245,212,0.08)', tagBorder: 'rgba(0,245,212,0.25)', tagColor: '#00f5d4',
    cardBg: '#0a0a1f', cardBorder: '#1a1a3a',
    btnBg: 'linear-gradient(135deg,#00f5d4,#ff0080)', btnColor: '#fff',
    isDark: true
  },
  'forest': {
    bg: '#0d1a0d', surface: '#122012', surface2: '#162916',
    border: '#1e3a1e', accent: '#4caf50', accent2: '#8bc34a',
    text: '#d4e8d4', muted: '#5a7a5a', success: '#66bb6a',
    navBg: 'rgba(13,26,13,0.9)',
    heroBg: 'radial-gradient(ellipse at 50% 0%, rgba(76,175,80,0.12) 0%, transparent 60%)',
    font: "'Raleway', sans-serif", bodyFont: "'Lato', sans-serif",
    monoFont: "'Courier Prime', monospace",
    googleFonts: 'Raleway:wght@400;600;700;800&family=Lato:wght@300;400;700&family=Courier+Prime:wght@400;700',
    tagBg: 'rgba(76,175,80,0.12)', tagBorder: 'rgba(76,175,80,0.3)', tagColor: '#4caf50',
    cardBg: '#122012', cardBorder: '#1e3a1e',
    btnBg: '#4caf50', btnColor: '#fff',
    isDark: true
  },
  'sunset': {
    bg: '#12050f', surface: '#1e0a1a', surface2: '#280e22',
    border: '#3a1530', accent: '#ff6b6b', accent2: '#ffd166',
    text: '#f0d8ec', muted: '#8a5a7a', success: '#ff9a9e',
    navBg: 'rgba(18,5,15,0.9)',
    heroBg: 'radial-gradient(ellipse at 20% 50%, rgba(255,107,107,0.12) 0%, transparent 55%), radial-gradient(ellipse at 80% 30%, rgba(255,209,102,0.1) 0%, transparent 50%)',
    font: "'Cormorant Garamond', serif", bodyFont: "'Nunito', sans-serif",
    monoFont: "'Inconsolata', monospace",
    googleFonts: 'Cormorant+Garamond:wght@400;600;700&family=Nunito:wght@300;400;500&family=Inconsolata:wght@400;500',
    tagBg: 'rgba(255,107,107,0.12)', tagBorder: 'rgba(255,107,107,0.3)', tagColor: '#ff6b6b',
    cardBg: '#1e0a1a', cardBorder: '#3a1530',
    btnBg: 'linear-gradient(135deg,#ff6b6b,#ffd166)', btnColor: '#fff',
    isDark: true
  }
};

/* ════════════════════════════════════════
   HELPERS
════════════════════════════════════════ */
const esc = s => (s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const nl2br = s => esc(s).replace(/\n/g, '<br/>');
const ifVal = (v, fn) => v ? fn(v) : '';

/* ════════════════════════════════════════
   SECTION BUILDERS
════════════════════════════════════════ */
function buildNav(data, t) {
  const links = ['About','Experience','Skills','Projects','Education','Contact'];
  return `
<nav class="pf-nav" id="pf-nav">
  <div class="pf-nav-inner">
    <a href="#hero" class="pf-nav-logo">${esc(data.name.split(' ')[0])}<span>.</span></a>
    <div class="pf-nav-links">
      ${links.map(l => `<a href="#${l.toLowerCase()}" class="pf-nav-link">${l}</a>`).join('')}
    </div>
    <button class="pf-nav-menu" id="pf-menu-btn" aria-label="Menu">☰</button>
  </div>
  <div class="pf-mobile-menu" id="pf-mobile-menu">
    ${links.map(l => `<a href="#${l.toLowerCase()}" class="pf-nav-link" onclick="closeMobileMenu()">${l}</a>`).join('')}
  </div>
</nav>`;
}

function buildHero(data, t) {
  const socials = [
    data.linkedin && `<a href="${esc(data.linkedin)}" target="_blank" class="pf-social-link" title="LinkedIn">in</a>`,
    data.github && `<a href="${esc(data.github)}" target="_blank" class="pf-social-link" title="GitHub">gh</a>`,
    data.twitter && `<a href="${esc(data.twitter)}" target="_blank" class="pf-social-link" title="Twitter">tw</a>`,
    data.website && `<a href="${esc(data.website)}" target="_blank" class="pf-social-link" title="Website">web</a>`,
  ].filter(Boolean).join('');

  return `
<section class="pf-hero" id="hero">
  <div class="pf-hero-content reveal">
    ${data.heroEmoji ? `<div class="pf-hero-emoji">${esc(data.heroEmoji)}</div>` : ''}
    <div class="pf-hero-eyebrow">${esc(data.title)}${data.location ? ` · ${esc(data.location)}` : ''}</div>
    <h1 class="pf-hero-name">${esc(data.name)}</h1>
    ${data.tagline ? `<p class="pf-hero-tagline">${esc(data.tagline)}</p>` : ''}
    <div class="pf-hero-actions">
      ${data.email ? `<a href="#contact" class="pf-btn-primary">${esc(data.ctaLabel)}</a>` : ''}
      ${data.website ? `<a href="${esc(data.website)}" target="_blank" class="pf-btn-ghost">View Work ↗</a>` : ''}
    </div>
    ${socials ? `<div class="pf-socials">${socials}</div>` : ''}
  </div>
  <div class="pf-hero-deco" aria-hidden="true">
    <div class="pf-deco-ring pf-deco-ring-1"></div>
    <div class="pf-deco-ring pf-deco-ring-2"></div>
    <div class="pf-deco-ring pf-deco-ring-3"></div>
  </div>
</section>`;
}

function buildAbout(data, t) {
  if (!data.bio) return '';
  const stats = data.showStats && (data.statProjects || data.statClients || data.yearsExp) ? `
    <div class="pf-stats">
      ${data.yearsExp ? `<div class="pf-stat"><span class="pf-stat-num">${esc(data.yearsExp)}+</span><span class="pf-stat-label">Years Experience</span></div>` : ''}
      ${data.statProjects ? `<div class="pf-stat"><span class="pf-stat-num">${esc(data.statProjects)}+</span><span class="pf-stat-label">Projects Done</span></div>` : ''}
      ${data.statClients ? `<div class="pf-stat"><span class="pf-stat-num">${esc(data.statClients)}+</span><span class="pf-stat-label">Happy Clients</span></div>` : ''}
      ${data.statCoffee ? `<div class="pf-stat"><span class="pf-stat-num">${esc(data.statCoffee)}+</span><span class="pf-stat-label">Cups of Coffee</span></div>` : ''}
    </div>` : '';

  return `
<section class="pf-section" id="about">
  <div class="pf-container">
    <div class="pf-section-label reveal">About</div>
    <div class="pf-about-grid">
      <div class="pf-about-text reveal">
        <h2 class="pf-section-title">Who I Am</h2>
        <p class="pf-bio">${nl2br(data.bio)}</p>
        ${data.openTo ? `<div class="pf-availability"><span class="pf-avail-dot"></span>Open to: ${esc(data.openTo)}</div>` : ''}
      </div>
      <div class="reveal">${stats}</div>
    </div>
  </div>
</section>`;
}

function buildExperience(data, t) {
  if (!data.experience.length) return '';
  const items = data.experience.map((exp, i) => `
    <div class="pf-timeline-item reveal" style="animation-delay:${i*0.1}s">
      <div class="pf-timeline-dot"></div>
      <div class="pf-timeline-card">
        <div class="pf-timeline-header">
          <div>
            <h3 class="pf-job-title">${esc(exp.title)}</h3>
            <div class="pf-job-company">${esc(exp.company)}${exp.location ? ` · ${esc(exp.location)}` : ''}</div>
          </div>
          <div class="pf-job-period">${esc(exp.start)}${exp.end ? ` – ${esc(exp.end)}` : ''}</div>
        </div>
        ${exp.description ? `<div class="pf-job-desc">${nl2br(exp.description)}</div>` : ''}
      </div>
    </div>`).join('');

  return `
<section class="pf-section pf-section-alt" id="experience">
  <div class="pf-container">
    <div class="pf-section-label reveal">Career</div>
    <h2 class="pf-section-title reveal">Work Experience</h2>
    <div class="pf-timeline">${items}</div>
  </div>
</section>`;
}

function buildSkills(data, t) {
  if (!data.skills.length) return '';
  const groups = data.skills.map((group, i) => `
    <div class="pf-skill-group reveal" style="animation-delay:${i*0.1}s">
      <div class="pf-skill-group-name">${esc(group.name)}</div>
      <div class="pf-skill-tags">
        ${group.tags.map(tag => `<span class="pf-tag">${esc(tag)}</span>`).join('')}
      </div>
    </div>`).join('');

  return `
<section class="pf-section" id="skills">
  <div class="pf-container">
    <div class="pf-section-label reveal">Expertise</div>
    <h2 class="pf-section-title reveal">Skills & Technologies</h2>
    <div class="pf-skills-grid">${groups}</div>
  </div>
</section>`;
}

function buildProjects(data, t) {
  if (!data.projects.length) return '';
  const cards = data.projects.map((proj, i) => `
    <div class="pf-project-card reveal" style="animation-delay:${i*0.1}s">
      <div class="pf-project-emoji">${esc(proj.emoji)}</div>
      <h3 class="pf-project-name">${esc(proj.name)}</h3>
      ${proj.tech ? `<div class="pf-project-tech">${esc(proj.tech)}</div>` : ''}
      <p class="pf-project-desc">${nl2br(proj.description)}</p>
      <div class="pf-project-links">
        ${proj.live ? `<a href="${esc(proj.live)}" target="_blank" class="pf-project-link pf-project-link-live">Live ↗</a>` : ''}
        ${proj.github ? `<a href="${esc(proj.github)}" target="_blank" class="pf-project-link pf-project-link-git">GitHub</a>` : ''}
      </div>
    </div>`).join('');

  return `
<section class="pf-section pf-section-alt" id="projects">
  <div class="pf-container">
    <div class="pf-section-label reveal">Work</div>
    <h2 class="pf-section-title reveal">Featured Projects</h2>
    <div class="pf-projects-grid">${cards}</div>
  </div>
</section>`;
}

function buildEducation(data, t) {
  if (!data.education.length) return '';
  const items = data.education.map((edu, i) => `
    <div class="pf-edu-card reveal" style="animation-delay:${i*0.1}s">
      <div class="pf-edu-icon">🎓</div>
      <div class="pf-edu-details">
        <h3 class="pf-edu-degree">${esc(edu.degree)}</h3>
        <div class="pf-edu-inst">${esc(edu.institution)}</div>
        <div class="pf-edu-meta">
          ${edu.year ? `<span>${esc(edu.year)}</span>` : ''}
          ${edu.grade ? `<span>· ${esc(edu.grade)}</span>` : ''}
        </div>
        ${edu.notes ? `<p class="pf-edu-notes">${esc(edu.notes)}</p>` : ''}
      </div>
    </div>`).join('');

  return `
<section class="pf-section" id="education">
  <div class="pf-container">
    <div class="pf-section-label reveal">Learning</div>
    <h2 class="pf-section-title reveal">Education</h2>
    <div class="pf-edu-grid">${items}</div>
  </div>
</section>`;
}

function buildContact(data, t) {
  if (!data.showContact) return '';
  const links = [
    data.email && `<a href="mailto:${esc(data.email)}" class="pf-contact-card"><span class="pf-contact-icon">✉</span><span class="pf-contact-label">Email</span><span class="pf-contact-val">${esc(data.email)}</span></a>`,
    data.phone && `<a href="tel:${esc(data.phone)}" class="pf-contact-card"><span class="pf-contact-icon">📞</span><span class="pf-contact-label">Phone</span><span class="pf-contact-val">${esc(data.phone)}</span></a>`,
    data.linkedin && `<a href="${esc(data.linkedin)}" target="_blank" class="pf-contact-card"><span class="pf-contact-icon">in</span><span class="pf-contact-label">LinkedIn</span><span class="pf-contact-val">Connect</span></a>`,
    data.github && `<a href="${esc(data.github)}" target="_blank" class="pf-contact-card"><span class="pf-contact-icon">⌥</span><span class="pf-contact-label">GitHub</span><span class="pf-contact-val">Follow</span></a>`,
    data.website && `<a href="${esc(data.website)}" target="_blank" class="pf-contact-card"><span class="pf-contact-icon">🌐</span><span class="pf-contact-label">Website</span><span class="pf-contact-val">Visit</span></a>`,
  ].filter(Boolean).join('');

  return `
<section class="pf-section" id="contact">
  <div class="pf-container">
    <div class="pf-section-label reveal">Contact</div>
    <h2 class="pf-section-title reveal">Get In Touch</h2>
    <p class="pf-contact-intro reveal">I'm always open to new opportunities and interesting conversations. Feel free to reach out!</p>
    <div class="pf-contact-grid reveal">${links}</div>
  </div>
</section>`;
}

function buildFooter(data, t) {
  return `
<footer class="pf-footer">
  <div class="pf-container">
    <div class="pf-footer-inner">
      <span>${esc(data.name)} · ${new Date().getFullYear()}</span>
      <span style="opacity:0.4;font-size:0.75rem">Built with PortfolioForge</span>
    </div>
  </div>
</footer>`;
}

/* ════════════════════════════════════════
   CSS ENGINE
════════════════════════════════════════ */
function buildCSS(t) {
  const btnBg = t.btnBg.startsWith('linear') || t.btnBg.startsWith('radial') ? t.btnBg : t.btnBg;
  return `
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link href="https://fonts.googleapis.com/css2?family=${t.googleFonts}&display=swap" rel="stylesheet"/>
<style>
:root {
  --bg: ${t.bg}; --surface: ${t.surface}; --surface2: ${t.surface2};
  --border: ${t.border}; --accent: ${t.accent}; --accent2: ${t.accent2};
  --text: ${t.text}; --muted: ${t.muted}; --success: ${t.success};
  --font: ${t.font}; --body-font: ${t.bodyFont}; --mono: ${t.monoFont};
  --tag-bg: ${t.tagBg}; --tag-border: ${t.tagBorder}; --tag-color: ${t.tagColor};
  --card-bg: ${t.cardBg}; --card-border: ${t.cardBorder};
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;font-size:16px}
body{font-family:var(--body-font);background:var(--bg);color:var(--text);line-height:1.6;overflow-x:hidden}
a{color:inherit;text-decoration:none}
img{max-width:100%}

/* NAV */
.pf-nav{position:fixed;top:0;left:0;right:0;z-index:1000;background:${t.navBg};backdrop-filter:blur(12px);border-bottom:1px solid transparent;transition:border-color 0.3s}
.pf-nav.scrolled{border-bottom-color:var(--border)}
.pf-nav-inner{max-width:1100px;margin:0 auto;padding:1rem 2rem;display:flex;align-items:center;justify-content:space-between}
.pf-nav-logo{font-family:var(--font);font-weight:800;font-size:1.2rem;letter-spacing:-0.02em}
.pf-nav-logo span{color:var(--accent)}
.pf-nav-links{display:flex;gap:2rem}
.pf-nav-link{font-size:0.85rem;color:var(--muted);transition:color 0.2s;font-family:var(--mono)}
.pf-nav-link:hover{color:var(--text)}
.pf-nav-menu{display:none;background:none;border:1px solid var(--border);color:var(--text);padding:0.4rem 0.75rem;border-radius:6px;cursor:pointer;font-size:1rem}
.pf-mobile-menu{display:none;flex-direction:column;padding:1rem 2rem;gap:0.75rem;border-top:1px solid var(--border)}
.pf-mobile-menu.open{display:flex}
.pf-mobile-menu .pf-nav-link{font-size:1rem}

/* HERO */
.pf-hero{min-height:100vh;display:flex;align-items:center;padding:6rem 2rem 4rem;position:relative;overflow:hidden;background:${t.heroBg}}
.pf-hero-content{max-width:700px;margin:0 auto;text-align:center;position:relative;z-index:2}
.pf-hero-emoji{font-size:3.5rem;margin-bottom:1rem;animation:float 3s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
.pf-hero-eyebrow{font-family:var(--mono);font-size:0.8rem;color:var(--accent);letter-spacing:0.12em;text-transform:uppercase;margin-bottom:1rem}
.pf-hero-name{font-family:var(--font);font-size:clamp(3rem,8vw,6rem);font-weight:${t.font.includes('serif') ? '900' : '800'};letter-spacing:-0.03em;line-height:1;margin-bottom:1.25rem;background:linear-gradient(135deg,var(--text) 0%,var(--muted) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.pf-hero-tagline{font-size:clamp(1rem,2.5vw,1.25rem);color:var(--muted);max-width:500px;margin:0 auto 2rem;line-height:1.6}
.pf-hero-actions{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin-bottom:2rem}
.pf-btn-primary{padding:0.85rem 2rem;background:${t.btnBg};color:${t.btnColor};border-radius:8px;font-family:var(--font);font-weight:700;font-size:0.95rem;transition:all 0.2s;border:none;cursor:pointer;display:inline-block}
.pf-btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,0.3)}
.pf-btn-ghost{padding:0.85rem 2rem;background:transparent;color:var(--text);border:1px solid var(--border);border-radius:8px;font-family:var(--font);font-weight:700;font-size:0.95rem;transition:all 0.2s;display:inline-block}
.pf-btn-ghost:hover{border-color:var(--accent);color:var(--accent)}
.pf-socials{display:flex;gap:0.75rem;justify-content:center}
.pf-social-link{font-family:var(--mono);font-size:0.75rem;padding:0.4rem 0.8rem;border:1px solid var(--border);border-radius:100px;color:var(--muted);transition:all 0.2s;letter-spacing:0.05em;text-transform:uppercase}
.pf-social-link:hover{border-color:var(--accent);color:var(--accent)}

/* DECO RINGS */
.pf-hero-deco{position:absolute;inset:0;pointer-events:none}
.pf-deco-ring{position:absolute;border-radius:50%;border:1px solid;opacity:0.08;animation:spin-slow linear infinite}
.pf-deco-ring-1{width:500px;height:500px;top:50%;left:50%;transform:translate(-50%,-50%);border-color:var(--accent);animation-duration:30s}
.pf-deco-ring-2{width:700px;height:700px;top:50%;left:50%;transform:translate(-50%,-50%);border-color:var(--accent2);animation-duration:40s;animation-direction:reverse}
.pf-deco-ring-3{width:350px;height:350px;top:50%;left:50%;transform:translate(-50%,-50%);border-color:var(--text);animation-duration:20s}
@keyframes spin-slow{to{transform:translate(-50%,-50%) rotate(360deg)}}

/* SECTIONS */
.pf-section{padding:5rem 2rem}
.pf-section-alt{background:var(--surface)}
.pf-container{max-width:1100px;margin:0 auto}
.pf-section-label{font-family:var(--mono);font-size:0.72rem;color:var(--accent);letter-spacing:0.14em;text-transform:uppercase;margin-bottom:0.5rem}
.pf-section-title{font-family:var(--font);font-size:clamp(1.8rem,4vw,2.75rem);font-weight:800;letter-spacing:-0.02em;margin-bottom:2.5rem;line-height:1.1}

/* ABOUT */
.pf-about-grid{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:start}
.pf-bio{font-size:1.05rem;line-height:1.8;color:var(--muted);margin-bottom:1.5rem}
.pf-availability{display:inline-flex;align-items:center;gap:0.5rem;font-family:var(--mono);font-size:0.8rem;color:var(--success);border:1px solid currentColor;padding:0.4rem 0.9rem;border-radius:100px;opacity:0.8}
.pf-avail-dot{width:6px;height:6px;border-radius:50%;background:var(--success);animation:pulse 1.5s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.5;transform:scale(1.3)}}
.pf-stats{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem}
.pf-stat{text-align:center;padding:1.5rem;background:var(--surface2);border:1px solid var(--border);border-radius:12px}
.pf-stat-num{display:block;font-family:var(--font);font-size:2.5rem;font-weight:800;color:var(--accent)}
.pf-stat-label{font-size:0.8rem;color:var(--muted);font-family:var(--mono);letter-spacing:0.05em}

/* TIMELINE */
.pf-timeline{position:relative;padding-left:2rem}
.pf-timeline::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:linear-gradient(to bottom,var(--accent),var(--border))}
.pf-timeline-item{position:relative;margin-bottom:2rem}
.pf-timeline-dot{position:absolute;left:-2.4rem;top:1.25rem;width:10px;height:10px;border-radius:50%;background:var(--accent);border:2px solid var(--bg);box-shadow:0 0 0 3px var(--accent),0 0 0 5px var(--bg)}
.pf-timeline-card{background:var(--card-bg);border:1px solid var(--card-border);border-radius:12px;padding:1.5rem;transition:border-color 0.2s}
.pf-timeline-card:hover{border-color:var(--accent)}
.pf-timeline-header{display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;margin-bottom:0.75rem;flex-wrap:wrap}
.pf-job-title{font-family:var(--font);font-size:1.1rem;font-weight:700}
.pf-job-company{font-size:0.875rem;color:var(--accent);margin-top:0.2rem;font-family:var(--mono)}
.pf-job-period{font-family:var(--mono);font-size:0.78rem;color:var(--muted);white-space:nowrap;margin-top:0.25rem}
.pf-job-desc{font-size:0.9rem;color:var(--muted);line-height:1.7;white-space:pre-line}

/* SKILLS */
.pf-skills-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.5rem}
.pf-skill-group{background:var(--card-bg);border:1px solid var(--card-border);border-radius:12px;padding:1.5rem}
.pf-skill-group-name{font-family:var(--mono);font-size:0.78rem;color:var(--accent);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:1rem}
.pf-skill-tags{display:flex;flex-wrap:wrap;gap:0.5rem}
.pf-tag{background:var(--tag-bg);border:1px solid var(--tag-border);color:var(--tag-color);border-radius:100px;padding:0.3rem 0.8rem;font-size:0.8rem;font-family:var(--mono)}

/* PROJECTS */
.pf-projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:1.5rem}
.pf-project-card{background:var(--card-bg);border:1px solid var(--card-border);border-radius:12px;padding:1.75rem;display:flex;flex-direction:column;gap:0.75rem;transition:all 0.25s;position:relative;overflow:hidden}
.pf-project-card::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,var(--accent),var(--accent2));opacity:0;transition:opacity 0.25s;z-index:0}
.pf-project-card:hover{transform:translateY(-4px);border-color:var(--accent);box-shadow:0 16px 40px rgba(0,0,0,0.2)}
.pf-project-card>*{position:relative;z-index:1}
.pf-project-emoji{font-size:2rem}
.pf-project-name{font-family:var(--font);font-size:1.2rem;font-weight:700}
.pf-project-tech{font-family:var(--mono);font-size:0.78rem;color:var(--accent);letter-spacing:0.05em}
.pf-project-desc{font-size:0.875rem;color:var(--muted);line-height:1.7;flex:1}
.pf-project-links{display:flex;gap:0.75rem;margin-top:0.5rem}
.pf-project-link{font-family:var(--mono);font-size:0.78rem;padding:0.35rem 0.85rem;border-radius:6px;border:1px solid;transition:all 0.2s}
.pf-project-link-live{background:var(--accent);border-color:var(--accent);color:#fff}
.pf-project-link-git{border-color:var(--border);color:var(--muted)}
.pf-project-link-git:hover{border-color:var(--text);color:var(--text)}

/* EDUCATION */
.pf-edu-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:1.25rem}
.pf-edu-card{background:var(--card-bg);border:1px solid var(--card-border);border-radius:12px;padding:1.5rem;display:flex;gap:1.25rem;align-items:flex-start}
.pf-edu-icon{font-size:1.75rem;flex-shrink:0}
.pf-edu-degree{font-family:var(--font);font-size:1rem;font-weight:700;margin-bottom:0.3rem}
.pf-edu-inst{font-family:var(--mono);font-size:0.8rem;color:var(--accent);margin-bottom:0.4rem}
.pf-edu-meta{font-size:0.8rem;color:var(--muted);display:flex;gap:0.5rem;font-family:var(--mono)}
.pf-edu-notes{font-size:0.82rem;color:var(--muted);margin-top:0.5rem;line-height:1.6}

/* CONTACT */
.pf-contact-intro{color:var(--muted);margin-bottom:2.5rem;font-size:1.05rem;max-width:500px}
.pf-contact-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:1rem}
.pf-contact-card{background:var(--card-bg);border:1px solid var(--card-border);border-radius:12px;padding:1.25rem 1.5rem;display:flex;flex-direction:column;gap:0.25rem;transition:all 0.2s;cursor:pointer}
.pf-contact-card:hover{border-color:var(--accent);transform:translateY(-2px)}
.pf-contact-icon{font-size:1.25rem;margin-bottom:0.25rem}
.pf-contact-label{font-family:var(--mono);font-size:0.72rem;color:var(--muted);letter-spacing:0.1em;text-transform:uppercase}
.pf-contact-val{font-size:0.9rem;color:var(--text)}

/* FOOTER */
.pf-footer{padding:2rem;border-top:1px solid var(--border);background:var(--surface)}
.pf-footer-inner{max-width:1100px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;font-family:var(--mono);font-size:0.8rem;color:var(--muted)}

/* REVEAL ANIMATION */
.reveal{opacity:0;transform:translateY(24px);transition:opacity 0.6s ease,transform 0.6s ease}
.reveal.visible{opacity:1;transform:none}

/* RESPONSIVE */
@media(max-width:768px){
  .pf-nav-links{display:none}
  .pf-nav-menu{display:block}
  .pf-about-grid{grid-template-columns:1fr}
  .pf-stats{grid-template-columns:1fr 1fr}
  .pf-hero{padding:5rem 1.5rem 3rem}
  .pf-section{padding:3.5rem 1.5rem}
  .pf-timeline{padding-left:1.5rem}
  .pf-footer-inner{flex-direction:column;gap:0.5rem;text-align:center}
  .pf-hero-actions{flex-direction:column;align-items:center}
}
@media(max-width:480px){
  .pf-stats{grid-template-columns:1fr}
  .pf-projects-grid{grid-template-columns:1fr}
}
</style>`;
}

/* ════════════════════════════════════════
   JS ENGINE (injected into portfolio)
════════════════════════════════════════ */
function buildJS() {
  return `
<script>
// Sticky nav shadow
const nav = document.getElementById('pf-nav');
window.addEventListener('scroll',()=>{
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile menu
document.getElementById('pf-menu-btn').addEventListener('click',()=>{
  document.getElementById('pf-mobile-menu').classList.toggle('open');
});
function closeMobileMenu(){
  document.getElementById('pf-mobile-menu').classList.remove('open');
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('visible'); observer.unobserve(e.target); }
  });
},{threshold:0.1,rootMargin:'0px 0px -50px 0px'});
revealEls.forEach(el=>observer.observe(el));

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.pf-nav-link');
const sectionObserver = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      navLinks.forEach(l=>l.style.color='');
      const active = document.querySelector('.pf-nav-link[href="#'+e.target.id+'"]');
      if(active) active.style.color='var(--accent)';
    }
  });
},{threshold:0.4});
sections.forEach(s=>sectionObserver.observe(s));
<\/script>`;
}

/* ════════════════════════════════════════
   MAIN BUILD FUNCTION
════════════════════════════════════════ */
function buildPortfolioHTML(data) {
  const t = THEMES[data.theme] || THEMES['dark-electric'];

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${esc(data.name)} — Portfolio</title>
<meta name="description" content="${esc(data.tagline || data.bio?.substring(0,150) || data.title)}"/>
${buildCSS(t)}
</head>
<body>
${buildNav(data, t)}
${buildHero(data, t)}
${buildAbout(data, t)}
${buildExperience(data, t)}
${buildSkills(data, t)}
${buildProjects(data, t)}
${buildEducation(data, t)}
${buildContact(data, t)}
${buildFooter(data, t)}
${buildJS()}
</body>
</html>`;

  return html;
}
