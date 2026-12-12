/**
 * Builds the A4 PDF portfolio (public/eric-portfolio.pdf) from src/data/portfolio.js.
 *
 *   npm run pdf
 *
 * Uses headless Chrome/Chromium through playwright-core. If Chrome is not found automatically,
 * set CHROME_PATH, e.g.  CHROME_PATH="C:\Program Files\Google\Chrome\Application\chrome.exe" npm run pdf
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import {
  profile, socials, identity, highlights, about, aboutBelief, education, skills,
  projects, statusLabels, experience, values, vision, mission, contact,
} from '../src/data/portfolio.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public', 'eric-portfolio.pdf');
const htmlOut = path.join(root, 'pdf', 'portfolio.html');

const b64 = (file, mime) => `data:${mime};base64,${fs.readFileSync(path.join(root, file)).toString('base64')}`;
const font = (w) => pathToFileURL(path.join(root, `node_modules/@fontsource/poppins/files/poppins-latin-${w}-normal.woff2`)).href;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const photoCut = b64('public/images/eric-cutout.webp', 'image/webp');
const photoSq = b64('public/images/eric-profile.jpg', 'image/jpeg');
const mock = Object.fromEntries(projects.map((p) => [p.mockup, b64(`src/assets/mockups/${p.mockup}.svg`, 'image/svg+xml')]));

/* Minimal line icons (Lucide paths) so the PDF matches the website's iconography. */
const I = {
  graduation: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  code: '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
};
const icon = (k, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${I[k] || I.check}</svg>`;

const sections = ['Profile', 'Education & Skills', 'Projects', 'Projects', 'Projects', 'Experience & Leadership', 'Vision & Contact'];
const TOTAL = sections.length + 1;
const footer = (n) => `
  <footer class="pf">
    <span class="pf-mark">Eric<b>|</b></span>
    <span class="pf-mid">${esc(profile.title)}</span>
    <a href="mailto:${profile.email}">${profile.email}</a>
    <span class="pf-num">${String(n).padStart(2, '0')} / ${String(TOTAL).padStart(2, '0')}</span>
  </footer>`;
const head = (n, title, accent) => `
  <div class="ph"><span class="ph-n">${String(n).padStart(2, '0')}</span><h2>${esc(title)} ${accent ? `<em>${esc(accent)}</em>` : ''}</h2></div>`;

const projectBlock = (p) => `
  <article class="pj">
    <div class="pj-top">
      <img src="${mock[p.mockup]}" alt="">
      <div class="pj-intro">
        <div class="pj-meta"><span class="st st-${p.status}">${esc(statusLabels[p.status])}</span><span>${esc(p.kind)}</span></div>
        <h3>${esc(p.name)}</h3>
        <p class="pj-sub">${esc(p.subtitle)}</p>
        <p>${esc(p.description)}</p>
      </div>
    </div>
    <div class="pj-grid">
      <div><h4>Problem addressed</h4><p>${esc(p.problem)}</p></div>
      <div><h4>Proposed solution</h4><p>${esc(p.solution)}</p></div>
      <div><h4>${esc(p.featuresLabel || 'Main features')}</h4><ul class="ticks">${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>
      <div>
        <h4>${esc(p.techLabel || 'Technologies used')}</h4><ul class="pills">${p.tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <h4 style="margin-top:10px">Links</h4>
        <p class="links">${p.github ? `<a href="${p.github}">GitHub repository</a>` : ''}${p.demo ? ` · <a href="${p.demo}">Live demo</a>` : ''}${!p.github && !p.demo ? 'Repository and demo not yet public.' : ''}</p>
      </div>
    </div>
  </article>`;

const liveSocials = socials.filter((s) => s.href);
const socialLabel = (s) => s.id === 'phone' ? `${s.label}: ${s.value}` : s.label;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Eric — Portfolio</title>
<style>
@font-face{font-family:P;font-weight:400;src:url(${font(400)})}
@font-face{font-family:P;font-weight:500;src:url(${font(500)})}
@font-face{font-family:P;font-weight:600;src:url(${font(600)})}
@font-face{font-family:P;font-weight:700;src:url(${font(700)})}
@font-face{font-family:P;font-weight:800;src:url(${font(800)})}
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:P,Poppins,sans-serif;color:#1d1d1d;font-size:9.6pt;line-height:1.6;-webkit-print-color-adjust:exact;print-color-adjust:exact}
a{color:inherit}
h1,h2,h3,h4{margin:0;line-height:1.15;letter-spacing:-.01em}
p{margin:0 0 6px}
ul{margin:0;padding:0;list-style:none}
.page{position:relative;width:210mm;height:297mm;overflow:hidden;page-break-after:always;padding:20mm 18mm 26mm;background:#fff}
.page:last-child{page-break-after:auto}
.gold{color:#E9B64F}
/* page header */
.ph{display:flex;align-items:baseline;gap:12px;margin-bottom:7mm;padding-bottom:4mm;border-bottom:1px solid #ececec}
.ph-n{font-weight:800;font-size:11pt;color:#E9B64F}
.ph h2{font-size:21pt;font-weight:700}
.ph h2 em{font-style:normal;color:#b07d17}
.sub{font-size:12pt;font-weight:600;margin:6mm 0 3mm;display:flex;align-items:center;gap:8px}
.sub svg{color:#b07d17}
/* footer */
.pf{position:absolute;left:18mm;right:18mm;bottom:10mm;display:flex;align-items:center;gap:14px;font-size:7.6pt;color:#888;padding-top:3.5mm;border-top:1px solid #ececec}
.pf-mark{font-weight:800;color:#202020;font-size:10pt}.pf-mark b{color:#E9B64F}
.pf-mid{flex:1}
.pf a{text-decoration:none;color:#555}
.pf-num{font-weight:700;color:#202020;background:#E9B64F;padding:2px 8px;border-radius:3px}
.page::before{content:'';position:absolute;top:0;right:0;width:46mm;height:6mm;background:#E9B64F;clip-path:polygon(18% 0,100% 0,100% 100%,0 100%)}
.page.cover::before,.page.dark::before{display:none}
/* cover */
.cover{background:#202020;color:#fff;padding:0}
.cv-top{position:absolute;left:18mm;top:18mm;right:18mm;display:flex;justify-content:space-between;align-items:center;font-size:8.5pt;color:rgba(255,255,255,.6)}
.cv-mark{font-weight:800;font-size:17pt;color:#fff;letter-spacing:-.02em}.cv-mark b{color:#E9B64F}
.cv-shape{position:absolute;right:0;top:62mm;width:138mm;height:132mm;background:linear-gradient(165deg,#f2c565,#E9B64F 50%,#c99a37);clip-path:polygon(0 42%,100% 0,100% 100%,0 100%)}
.cv-shape2{position:absolute;right:-10mm;top:36mm;width:120mm;height:130mm;background:rgba(233,182,79,.16);clip-path:polygon(0 40%,100% 0,100% 100%,0 100%)}
.cv-photo{position:absolute;right:0;top:50mm;width:136mm;height:138mm;object-fit:contain;object-position:bottom;filter:drop-shadow(-6mm -1mm 6mm rgba(0,0,0,.35))}
.cv-white{position:absolute;left:0;right:0;bottom:0;height:120mm;background:#fff;clip-path:polygon(0 22%,100% 0,100% 100%,0 100%)}
.cv-text{position:absolute;left:18mm;right:18mm;top:206mm;color:#1d1d1d}
.cv-kicker{font-size:9pt;font-weight:600;color:#b07d17;margin-bottom:2mm}
.cv-text h1{font-size:46pt;font-weight:800;letter-spacing:-.035em;line-height:1}
.cv-text h1 span{color:#E9B64F}
.cv-title{font-size:13pt;font-weight:500;color:#444;margin:4mm 0 3mm}
.cv-tag{font-size:10pt;color:#777;max-width:150mm}
.cv-foot{position:absolute;left:18mm;right:18mm;bottom:14mm;display:flex;gap:9mm;font-size:8.8pt;color:#444;padding-top:4mm;border-top:2px solid #E9B64F}
.cv-foot span,.cv-foot a{display:flex;align-items:center;gap:5px;text-decoration:none}
.cv-foot svg{color:#b07d17}
.cv-label{position:absolute;left:18mm;top:66mm;color:#fff;width:60mm}
.cv-label p{font-size:8.5pt;color:rgba(255,255,255,.55);margin:0}
.cv-label strong{display:block;font-size:22pt;font-weight:700;line-height:1.1;margin:3mm 0 4mm;letter-spacing:-.02em}
.cv-label strong em{font-style:normal;color:#E9B64F}
/* profile */
.lead-grid{display:grid;grid-template-columns:58mm 1fr;gap:10mm;align-items:start}
.lead-grid img{width:58mm;height:70mm;object-fit:cover;object-position:center 28%;border-radius:3px;box-shadow:4mm 4mm 0 #E9B64F}
.about p{color:#444;font-size:9.8pt}
.quote{margin:5mm 0 0;padding:4mm 6mm;background:#FFF5E3;border-left:3px solid #E9B64F;font-size:11.5pt;font-weight:600;line-height:1.45}
.hl4{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;margin-top:9mm}
.hl4 div{text-align:center;padding:5mm 3mm;border:1px solid #ececec;border-radius:6px}
.hl4 svg{color:#202020;margin-bottom:2mm}
.hl4 h4{font-size:9pt;margin-bottom:1.5mm}
.hl4 p{font-size:8pt;color:#777;margin:0;line-height:1.45}
.interest{display:flex;flex-wrap:wrap;gap:6px}
.interest li{font-size:8.6pt;font-weight:500;padding:4px 11px;border-radius:999px;background:#F5F5F5}
/* education & skills */
.edu{display:grid;grid-template-columns:76mm 1fr;gap:9mm}
.edu-card{position:relative;overflow:hidden;background:#202020;color:#fff;border-radius:6px;padding:8mm}
.edu-card::after{content:'';position:absolute;right:-16mm;top:-16mm;width:40mm;height:40mm;background:#E9B64F;transform:rotate(35deg)}
.edu-card small{color:#E9B64F;font-weight:600;font-size:8pt}
.edu-card h3{font-size:16pt;margin:2mm 0 2mm;max-width:46mm}
.edu-card p{color:rgba(255,255,255,.75);font-size:9pt}
.edu-card .prog{margin-top:6mm;padding-top:4mm;border-top:1px solid rgba(255,255,255,.15)}
.edu-card .prog span{display:block;font-size:7.8pt;color:rgba(255,255,255,.55)}
.edu-card .prog b{font-weight:600;font-size:10pt}
.tl li{position:relative;padding:2.2mm 0 2.2mm 8mm;border-bottom:1px solid #eee;font-weight:500}
.tl li::before{content:'';position:absolute;left:0;top:3.6mm;width:8px;height:8px;border-radius:50%;border:2.5px solid #E9B64F}
.tl h4{font-size:10pt;margin-bottom:2mm}
.langs{display:grid;grid-template-columns:repeat(7,1fr);gap:3mm}
.langs li{text-align:center;padding:4mm 0;border-radius:5px;background:#F5F5F5;font-weight:700;font-size:10.5pt}
.areas{display:grid;grid-template-columns:repeat(2,1fr);gap:2.5mm 6mm}
.areas li{display:flex;align-items:center;gap:8px;padding:2.6mm 4mm;border:1px solid #ececec;border-radius:5px;font-weight:500}
.areas li::before{content:'';width:7px;height:7px;background:#E9B64F;transform:rotate(45deg);flex:none}
.note{font-size:8.6pt;color:#777;font-style:italic;margin-top:3mm}
/* projects */
.pj{margin-bottom:6mm;padding-bottom:5mm;border-bottom:1px solid #ececec}
.pj:last-of-type{border-bottom:0;margin-bottom:0}
.pj-top{display:grid;grid-template-columns:68mm 1fr;gap:7mm;align-items:center;margin-bottom:3.5mm}
.pj-top img{width:68mm;height:41mm;object-fit:cover;border-radius:5px}
.pj-meta{display:flex;gap:8px;align-items:center;font-size:7.8pt;color:#777;margin-bottom:2mm}
.st{font-weight:600;padding:2px 9px;border-radius:999px;font-size:7.6pt}
.st-completed{background:#e3f4e8;color:#1d6b35}.st-prototype{background:#fff1d6;color:#8a5a00}.st-proposed{background:#e8edf7;color:#2f4677}.st-ongoing{background:#e6f1f6;color:#1c5c78}
.pj h3{font-size:17pt}
.pj-sub{color:#b07d17;font-weight:600;font-size:9.4pt;margin:1mm 0 2mm}
.pj-intro p:last-child{color:#444}
.pj-grid{display:grid;grid-template-columns:1fr 1fr;gap:3.5mm 7mm}
.pj-grid h4{font-size:8.8pt;margin-bottom:1.2mm;color:#202020}
.pj-grid p{font-size:8.6pt;color:#555;margin:0;line-height:1.5}
.ticks{columns:1}
.ticks li{position:relative;padding-left:13px;font-size:8.5pt;line-height:1.55;color:#333}
.ticks li::before{content:'';position:absolute;left:0;top:5px;width:6px;height:6px;border-radius:50%;background:#E9B64F}
.pills{display:flex;flex-wrap:wrap;gap:4px}
.pills li{font-size:7.8pt;font-weight:500;padding:2px 8px;border-radius:4px;background:#F5F5F5;border:1px solid #eaeaea}
.links{font-size:8.4pt;color:#777}
.links a{color:#b07d17;font-weight:600}
.projects-continued .ph{margin-bottom:4mm;padding-bottom:3mm}
.projects-continued .pj{margin-bottom:3mm;padding-bottom:2.5mm}
.projects-continued .pj-top{grid-template-columns:52mm 1fr;gap:5mm;margin-bottom:2mm}
.projects-continued .pj-top img{width:52mm;height:32mm}
.projects-continued .pj-grid{gap:1.5mm 5mm}
.projects-continued .pj-grid>div:nth-child(-n+2){display:none}
.projects-continued .ticks{columns:2;column-gap:4mm}
.projects-continued .ticks li{break-inside:avoid}
/* experience */
.xp{position:relative;display:grid;gap:4.5mm}
.xp::before{content:'';position:absolute;left:5mm;top:3mm;bottom:3mm;width:2px;background:#E9B64F;opacity:.5}
.xp li{position:relative;display:grid;grid-template-columns:10mm 1fr;gap:5mm;align-items:start}
.xp .dot{position:relative;z-index:1;width:10mm;height:10mm;border-radius:50%;background:#202020;color:#E9B64F;display:grid;place-items:center}
.xp .card{background:#FFF5E3;border-radius:5px;padding:4mm 6mm}
.xp small{font-size:7.6pt;font-weight:600;color:#b07d17}
.xp h4{font-size:10.4pt;margin:.5mm 0 1mm}
.xp p{margin:0;font-size:8.8pt;color:#555;line-height:1.5}
.vals{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm}
.vals li{text-align:center;padding:6mm 2mm;border:1px solid #ececec;border-radius:6px;font-weight:600;font-size:9.2pt}
.vals li::before{content:'';display:block;width:8px;height:8px;margin:0 auto 2mm;background:#E9B64F;transform:rotate(45deg)}
/* vision & contact */
.dark{background:#101827;color:#fff}
.dark .ph{border-color:rgba(255,255,255,.12)}
.dark .ph h2 em{color:#E9B64F}
.vq{font-size:17pt;font-weight:600;line-height:1.4;letter-spacing:-.01em;margin:0 0 8mm;padding-left:6mm;border-left:3px solid #E9B64F}
.ms{display:grid;grid-template-columns:1fr 1fr;gap:3mm 8mm;margin-bottom:12mm}
.ms li{display:flex;gap:8px;align-items:flex-start;color:rgba(255,255,255,.88);font-size:9.6pt}
.ms svg{color:#E9B64F;flex:none;margin-top:2px}
.dark .label{font-size:9pt;font-weight:600;color:#E9B64F;margin-bottom:3mm;display:block}
.ct{position:absolute;left:0;right:0;bottom:0;height:118mm;background:#202020;clip-path:polygon(0 16%,100% 0,100% 100%,0 100%);padding:30mm 18mm 0}
.ct h2{font-size:24pt;font-weight:700;letter-spacing:-.02em;max-width:120mm}
.ct h2 em{font-style:normal;color:#E9B64F}
.ct > p{color:rgba(255,255,255,.7);margin:4mm 0 7mm;max-width:130mm}
.ct-rows{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}
.ct-rows div{background:#fff;color:#1d1d1d;border-radius:6px;padding:4mm 5mm}
.ct-rows span{display:flex;align-items:center;gap:5px;font-size:7.6pt;color:#777;margin-bottom:1mm}
.ct-rows span svg{color:#b07d17}
.ct-rows b,.ct-rows a{font-weight:600;font-size:10pt;text-decoration:none}
.ct-rows a{border-bottom:2px solid #E9B64F}
.ct-soc{margin-top:5mm;font-size:8.6pt;color:rgba(255,255,255,.6)}
.ct-soc a{color:#E9B64F;font-weight:600;margin-right:10px}
.dark .pf{border-color:rgba(255,255,255,.12);color:rgba(255,255,255,.5);z-index:2}
.dark .pf-mark{color:#fff}.dark .pf a{color:rgba(255,255,255,.7)}
</style></head><body>

<!-- 1 · COVER -->
<section class="page cover">
  <div class="cv-top"><span class="cv-mark">Eric<b>|</b></span><span>Portfolio · ${new Date().getFullYear()}</span></div>
  <div class="cv-label">
    <p>Professional portfolio</p>
    <strong>Building digital solutions. <em>Empowering learners.</em></strong>
    <p>${esc(profile.institution)}</p>
  </div>
  <div class="cv-shape2"></div><div class="cv-shape"></div>
  <img class="cv-photo" src="${photoCut}" alt="Portrait of Eric">
  <div class="cv-white"></div>
  <div class="cv-text">
    <p class="cv-kicker">Hi, I’m</p>
    <h1>Eric<span>.</span></h1>
    <p class="cv-title">${esc(profile.title)}</p>
    <p class="cv-tag">${esc(profile.tagline)}</p>
  </div>
  <div class="cv-foot">
    <a href="mailto:${profile.email}">${icon('mail', 14)} ${profile.email}</a>
    <span>${icon('pin', 14)} ${esc(profile.location)}</span>
    <span>${icon('graduation', 14)} University of Rwanda · Rukara Campus</span>
  </div>
</section>

<!-- 2 · PROFILE -->
<section class="page">
  ${head(1, 'Professional', 'profile')}
  <div class="lead-grid">
    <img src="${photoSq}" alt="Eric">
    <div class="about">${about.map((p) => `<p>${esc(p)}</p>`).join('')}
      <p class="quote">${esc(aboutBelief)}</p>
    </div>
  </div>
  <div class="hl4">${highlights.map((h) => `<div>${icon(h.icon, 24)}<h4>${esc(h.title)}</h4><p>${esc(h.text)}</p></div>`).join('')}</div>
  <h3 class="sub">${icon('lightbulb', 18)} Professional interests</h3>
  <ul class="interest">${identity.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
  ${footer(2)}
</section>

<!-- 3 · EDUCATION & SKILLS -->
<section class="page">
  ${head(2, 'Education &', 'technical skills')}
  <div class="edu">
    <div class="edu-card">
      <small>${esc(education.status)}</small>
      <h3>${esc(education.university)}</h3>
      <p>${esc(education.college)}</p>
      <div class="prog"><span>Programme</span><b>${esc(education.programme)}</b></div>
    </div>
    <div class="tl"><h4>Academic areas</h4><ul>${education.areas.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>
  </div>
  <h3 class="sub">${icon('code', 18)} Programming languages & technologies</h3>
  <ul class="langs">${skills.languages.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
  <h3 class="sub">${icon('globe', 18)} Additional areas</h3>
  <ul class="areas">${skills.areas.map((a) => `<li>${esc(a.name)}</li>`).join('')}</ul>
  <p class="note">${esc(skills.note)}</p>
  ${footer(3)}
</section>

<!-- 4-6 · PROJECTS -->
<section class="page">
${head(3, 'Project', 'portfolio')}
${projects.slice(0, 2).map(projectBlock).join('')}
${footer(4)}
</section>
<section class="page projects-continued">
${head(3, 'Project portfolio', 'continued')}
${projects.slice(2, 4).map(projectBlock).join('')}
${footer(5)}
</section>
<section class="page projects-continued">
${head(3, 'Project portfolio', 'continued')}
${projects.slice(4).map(projectBlock).join('')}
${footer(6)}
</section>

<!-- 7 · EXPERIENCE & LEADERSHIP -->
<section class="page">
  ${head(4, 'Experience &', 'community engagement')}
  <ul class="xp">${experience.map((x) => `<li><span class="dot">${icon(x.icon, 16)}</span><div class="card"><small>${esc(x.context)}</small><h4>${esc(x.title)}</h4><p>${esc(x.text)}</p></div></li>`).join('')}</ul>
  <h3 class="sub" style="margin-top:9mm">${icon('users', 18)} Leadership & professional values</h3>
  <ul class="vals">${values.map((v) => `<li>${esc(v.name)}</li>`).join('')}</ul>
  ${footer(7)}
</section>

<!-- 8 · VISION, MISSION & CONTACT -->
<section class="page dark">
  ${head(5, 'Vision &', 'mission')}
  <span class="label">Vision</span>
  <p class="vq">“${esc(vision)}”</p>
  <span class="label">Mission</span>
  <ul class="ms">${mission.map((m) => `<li>${icon('check', 15)}${esc(m)}</li>`).join('')}</ul>
  <div class="ct">
    <span class="label">Contact</span>
    <h2>Let’s Build Something <em>Meaningful Together.</em></h2>
    <p>${esc(contact.text)}</p>
    <div class="ct-rows">
      <div><span>${icon('user', 13)} Name</span><b>${esc(profile.name)}</b></div>
      <div><span>${icon('mail', 13)} Email</span><a href="mailto:${profile.email}">${profile.email}</a></div>
      <div><span>${icon('pin', 13)} Location</span><b>${esc(profile.location)}</b></div>
    </div>
    ${liveSocials.filter((s) => s.id !== 'email').length
      ? `<p class="ct-soc">${liveSocials.filter((s) => s.id !== 'email').map((s) => `<a href="${s.href}">${esc(socialLabel(s))}</a>`).join('')}</p>`
      : ''}
  </div>
  ${footer(8)}
</section>
</body></html>`;

fs.mkdirSync(path.dirname(htmlOut), { recursive: true });
fs.writeFileSync(htmlOut, html);

const candidates = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
].filter(Boolean);
const executablePath = candidates.find((p) => fs.existsSync(p));
if (!executablePath) {
  console.error('Chrome not found. Set CHROME_PATH to your Chrome/Chromium executable.');
  process.exit(1);
}

const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.goto(pathToFileURL(htmlOut).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);

// Guard: fail loudly if any page's content spills past its footer.
const overflow = await page.evaluate(() =>
  [...document.querySelectorAll('.page')].flatMap((pg, i) => {
    const limit = pg.getBoundingClientRect().bottom - 24 * 3.78; // keep clear of the footer
    const bad = [...pg.querySelectorAll(':scope > *:not(.pf):not(.cv-foot):not(.cv-white):not(.ct)')]
      .filter((el) => el.getBoundingClientRect().bottom > limit);
    return bad.length ? [`page ${i + 1}: ${bad.map((b) => b.className || b.tagName).join(', ')}`] : [];
  })
);
if (overflow.length) console.warn('⚠ Content overflow:\n  ' + overflow.join('\n  '));

await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(`✓ PDF written to ${path.relative(root, out)}`);
