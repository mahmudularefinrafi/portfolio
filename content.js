(()=>{'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lang=()=>localStorage.getItem('portfolio-language')||localStorage.getItem('portfolio-lang')||'en';
function applyLang(){const l=lang();document.querySelectorAll('[data-en][data-bn]').forEach(el=>el.textContent=l==='bn'?el.dataset.bn:el.dataset.en);}
function setBi(el,en,bn){if(!el)return;el.dataset.en=en??'';el.dataset.bn=bn??en??'';el.textContent=lang()==='bn'?el.dataset.bn:el.dataset.en;}
const bi=(en,bn)=>` data-en="${esc(en)}" data-bn="${esc(bn??en)}"`;
const cur=(en,bn)=>esc(lang()==='bn'?(bn??en):en);

function renderHero(c){
 const h=c.hero||{},hero=document.querySelector('.hero-text');if(!hero)return;
 setBi(hero.querySelector('.hello'),h.helloEn,h.helloBn);
 const badge=hero.querySelector('.internship-badge');
 if(badge){badge.style.display=(h.badgeOn===false||(window.__sections&&window.__sections.badge===false))?'none':'';setBi(badge.querySelector('[data-en]'),h.badgeEn,h.badgeBn);}
 const h1=hero.querySelector('h1');if(h1&&h.name)h1.textContent=h.name;
 setBi(hero.querySelector('h2'),h.roleEn,h.roleBn);
 const tag=[...hero.children].find(el=>el.tagName==='P'&&!el.classList.contains('hello')&&!el.classList.contains('internship-badge'));
 setBi(tag,h.taglineEn,h.taglineBn);
 const btns=hero.querySelectorAll('.buttons .btn');
 (h.buttons||[]).forEach((b,i)=>{if(btns[i]){btns[i].href=b.link||'#';setBi(btns[i],b.labelEn,b.labelBn);}});
 const stats=document.querySelector('.hero-stats');
 if(stats&&window.__sections&&window.__sections.stats===false)stats.style.display='none';
 if(stats&&Array.isArray(c.stats))stats.innerHTML=c.stats.map(s=>`<div class="hero-stat"><span class="stat-number">${esc(s.number)}</span><span class="stat-label"${bi(s.labelEn,s.labelBn)}>${cur(s.labelEn,s.labelBn)}</span></div>`).join('');
 const grid=document.querySelector('#featured-projects .featured-grid');
 if(grid&&Array.isArray(c.featured))grid.innerHTML=c.featured.map((f,i)=>`<article class="featured-card"><div class="featured-top"><span class="featured-number">${String(i+1).padStart(2,'0')}</span><span class="featured-tag">${esc(f.tag)}</span></div><h3>${esc(f.title)}</h3><p${bi(f.descEn,f.descBn)}>${cur(f.descEn,f.descBn)}</p><a class="featured-link" href="${esc(f.link)}" target="_blank" rel="noopener noreferrer"${bi('Explore project ↗','প্রজেক্ট দেখুন ↗')}>${cur('Explore project ↗','প্রজেক্ট দেখুন ↗')}</a></article>`).join('');
}
function projectCard(p){
 const preview=p.preview==='minimal-book'
  ?`<div class="project-image book-demo-preview"><div class="book-demo-art cover-mind" role="img" aria-label="Book cover preview: ${esc(p.bookTitle||p.titleEn)}"><span class="book-demo-badge"${bi('READ ONLINE','অনলাইনে পড়ুন')}>${cur('READ ONLINE','অনলাইনে পড়ুন')}</span><div class="book-demo-title">${esc(p.bookTitle||p.titleEn)}</div><div class="book-demo-rule"></div><div class="book-demo-footer">মাহমুদুল আরেফিন রাফি</div></div></div>`
  :`<div class="project-image ${esc(p.gradient||'gradient-budget')}"><span>PREVIEW</span></div>`;
 const tags=(p.tags||[]).map(t=>`<span class="tech-tag">${esc(t)}</span>`).join('');
 const link=p.link?`<a class="project-link" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer"${bi('View Project ↗','প্রজেক্ট দেখুন ↗')}>${cur('View Project ↗','প্রজেক্ট দেখুন ↗')}</a>`:'';
 return `<div class="project-card revealed" data-category="${esc(p.category||'tools')}"${p.github?` data-github="${esc(p.github)}"`:''}>${preview}<h3${bi(p.titleEn,p.titleBn)}>${cur(p.titleEn,p.titleBn)}</h3><p${bi(p.descEn,p.descBn)}>${cur(p.descEn,p.descBn)}</p><div class="tech-tags">${tags}</div>${link}</div>`;
}
function renderProjects(c){
 const grid=document.querySelector('#projects .projects-container');
 if(!grid||!Array.isArray(c.projects))return;
 grid.innerHTML=c.projects.map(projectCard).join('');
 const n=document.getElementById('filterCountNumber');if(n)n.textContent=String(c.projects.length);
}
function bookCard(b){
 const coverTitle=esc(b.coverTitle||b.title).replace(/\s+/g,' ');
 const art=`<div class="project-image book-live-preview book-demo-preview"><div class="book-demo-art ${esc(b.coverClass||'cover-faith')}" role="img" aria-label="Demo cover preview: ${esc(b.title)}"><span class="book-demo-badge"${bi(b.badgeEn,b.badgeBn)}>${cur(b.badgeEn,b.badgeBn)}</span>${b.kicker?`<div class="book-demo-kicker">${esc(b.kicker)}</div>`:''}<div class="book-demo-title">${coverTitle}</div><div class="book-demo-rule"></div>${b.subtitle?`<div class="book-demo-subtitle">${esc(b.subtitle)}</div>`:''}<div class="book-demo-footer">মাহমুদুল আরেফিন রাফি</div></div></div>`;
 const btn=b.link
  ?`<a class="project-link" href="${esc(b.link)}"${/^https?:/.test(b.link)?' target="_blank" rel="noopener noreferrer"':''}${bi(b.buttonEn||'Read Book ↗',b.buttonBn||'বই পড়ুন ↗')}>${cur(b.buttonEn||'Read Book ↗',b.buttonBn||'বই পড়ুন ↗')}</a>`
  :`<span class="project-link"${bi(b.buttonEn||'Coming Soon',b.buttonBn||'শীঘ্রই আসছে')}>${cur(b.buttonEn||'Coming Soon',b.buttonBn||'শীঘ্রই আসছে')}</span>`;
 return `<div class="project-card revealed${b.status==='coming-soon'?' book-coming-soon':''}">${art}<h3>${esc(b.title)}</h3><p${bi(b.descEn,b.descBn)}>${cur(b.descEn,b.descBn)}</p>${btn}</div>`;
}
function renderBooks(c){
 const grids=document.querySelectorAll('#books .projects-container');
 if(grids.length<2||!Array.isArray(c.books))return;
 grids[0].innerHTML=c.books.filter(b=>b.status!=='coming-soon').map(bookCard).join('');
 grids[1].innerHTML=c.books.filter(b=>b.status==='coming-soon').map(bookCard).join('');
}
function renderSkills(c){
 const grid=document.querySelector('.skills-container');
 if(!grid||!Array.isArray(c.skills))return;
 grid.innerHTML=c.skills.map(s=>`<div class="skill-card revealed"><h3${bi(s.titleEn,s.titleBn)}>${cur(s.titleEn,s.titleBn)}</h3>${(s.items||[]).map(i=>`<p${bi(i.en,i.bn)}>${cur(i.en,i.bn)}</p>`).join('')}</div>`).join('');
}
function renderEducation(c){
 const list=document.querySelector('.education-list');
 if(!list||!Array.isArray(c.education))return;
 list.innerHTML=c.education.map(e=>`<div class="education-card revealed"><span class="education-badge"${bi(e.badgeEn,e.badgeBn)}>${cur(e.badgeEn,e.badgeBn)}</span><h3${bi(e.titleEn,e.titleBn)}>${cur(e.titleEn,e.titleBn)}</h3><h4${bi(e.institutionEn,e.institutionBn)}>${cur(e.institutionEn,e.institutionBn)}</h4><p${bi(e.descEn,e.descBn)}>${cur(e.descEn,e.descBn)}</p><div class="education-tags">${(e.tags||[]).map(t=>`<span${bi(t.en,t.bn)}>${cur(t.en,t.bn)}</span>`).join('')}</div></div>`).join('');
}
function renderAbout(c){
 const box=document.querySelector('.about-content');if(!box||!c.about)return;
 const paras=(c.about.paragraphs||[]).map(p=>`<p${bi(p.en,p.bn)}>${cur(p.en,p.bn)}</p>`).join('');
 const facts=(c.about.facts||[]).length?`<div class="about-facts">${c.about.facts.map(f=>`<div><span${bi(f.labelEn,f.labelBn)}>${cur(f.labelEn,f.labelBn)}</span><strong${bi(f.valueEn,f.valueBn)}>${cur(f.valueEn,f.valueBn)}</strong></div>`).join('')}</div>`:'';
 box.innerHTML=paras+facts;
}
function socialLinks(ct){
 const items=[];
 if(ct.email)items.push(`<a href="mailto:${esc(ct.email)}">Email</a>`);
 if(ct.github)items.push(`<a href="${esc(ct.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>`);
 if(ct.linkedin)items.push(`<a href="${esc(ct.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`);
 if(ct.instagram)items.push(`<a href="${esc(ct.instagram)}" target="_blank" rel="noopener noreferrer">Instagram</a>`);
 if(ct.facebook)items.push(`<a href="${esc(ct.facebook)}" target="_blank" rel="noopener noreferrer">Facebook</a>`);
 return items.join('');
}
function renderContactFooter(c){
 const ct=c.contact||{};
 const intro=document.querySelector('.contact-content > p');setBi(intro,ct.introEn,ct.introBn);
 const social=document.querySelector('.social-links');if(social&&ct.email)social.innerHTML=socialLinks(ct);
 const footSocial=document.querySelector('.footer-social');
 if(footSocial&&ct.email)footSocial.innerHTML=socialLinks(ct)+'<a href="admin.html" class="footer-admin">Admin</a>';
 setBi(document.querySelector('.footer-brand p'),(c.footer||{}).lineEn,(c.footer||{}).lineBn);
}

function renderSite(c){
 const st=c.site||{};window.__sections=st.sections||{};
 if(st.accent)document.documentElement.style.setProperty('--accent',st.accent);
 const img=document.querySelector('.hero-image img');if(img&&st.photoUrl)img.src=st.photoUrl;
 document.querySelectorAll('.header-cv').forEach(a=>{if(st.cvLink)a.href=st.cvLink;});
 document.querySelectorAll('.logo-name-full,.footer-logo .logo-name').forEach(el=>{if(st.logoName)el.textContent=st.logoName;});
 document.querySelectorAll('.logo-subtitle').forEach(el=>setBi(el,st.logoSubtitleEn,st.logoSubtitleBn));
 const nav=document.querySelectorAll('.nav-links a');
 (st.navLabels||[]).forEach((n,i)=>{if(nav[i])setBi(nav[i],n.en,n.bn);});
 const page=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
 const meta=(st.pages||{})[page];
 if(meta){if(meta.title)document.title=meta.title;
  const d=document.querySelector('meta[name="description"]');if(d&&meta.description)d.content=meta.description;
  const og=document.querySelector('meta[property="og:title"]');if(og&&meta.title)og.content=meta.title;
  const ogd=document.querySelector('meta[property="og:description"]');if(ogd&&meta.description)ogd.content=meta.description;}
 const sec=st.sections||{};
 const feat=document.querySelector('#featured-projects');if(feat&&sec.featured===false)feat.style.display='none';
 const dest=document.querySelector('.portal-section');if(dest&&sec.destination===false)dest.style.display='none';
 if(c.contact&&c.contact.email)window.__contactEmail=c.contact.email;
}

function applyHeading(scope,h){
 if(!scope||!h)return;
 setBi(scope.querySelector('.section-title > p'),h.kickerEn,h.kickerBn);
 setBi(scope.querySelector('.section-title h2'),h.titleEn,h.titleBn);
 const sub=scope.querySelector('.projects-subtitle');if(sub&&h.subtitleEn)setBi(sub,h.subtitleEn,h.subtitleBn);
}
function renderHeadings(c){
 const h=c.headings||{};
 applyHeading(document.querySelector('#featured-projects'),h.featured);
 applyHeading(document.querySelector('.portal-section'),h.destination);
 const page=(location.pathname.split('/').pop()||'index.html').replace('.html','');
 if(h[page])applyHeading(document,h[page]);
 const bh=document.querySelectorAll('.books-heading');
 if(bh[0]&&c.booksHeadings){setBi(bh[0].querySelector('h3'),c.booksHeadings.available.titleEn,c.booksHeadings.available.titleBn);setBi(bh[0].querySelector('p'),c.booksHeadings.available.subtitleEn,c.booksHeadings.available.subtitleBn);}
 if(bh[1]&&c.booksHeadings){setBi(bh[1].querySelector('h3'),c.booksHeadings.comingSoon.titleEn,c.booksHeadings.comingSoon.titleBn);setBi(bh[1].querySelector('p'),c.booksHeadings.comingSoon.subtitleEn,c.booksHeadings.comingSoon.subtitleBn);}
 const grid=document.querySelector('.portal-grid');
 if(grid&&Array.isArray(c.destination))grid.innerHTML=c.destination.map((d,i)=>`<a class="portal-card" href="${esc(d.link)}"><span class="portal-index">${String(i+1).padStart(2,'0')}</span><h3${bi(d.titleEn,d.titleBn)}>${cur(d.titleEn,d.titleBn)}</h3><p${bi(d.descEn,d.descBn)}>${cur(d.descEn,d.descBn)}</p><span class="portal-cta"${bi(d.ctaEn,d.ctaBn)}>${cur(d.ctaEn,d.ctaBn)}</span></a>`).join('');
}
fetch('content.json?v='+Date.now(),{cache:'no-store'})
 .then(r=>{if(!r.ok)throw new Error('content');return r.json();})
 .then(c=>{
  if(!c||typeof c!=='object')return;
  renderSite(c);renderHero(c);renderProjects(c);renderBooks(c);renderSkills(c);renderEducation(c);renderAbout(c);renderContactFooter(c);renderHeadings(c);
  applyLang();
  if(typeof window.__initPreviews==='function')window.__initPreviews();
 })
 .catch(()=>{/* static HTML fallback stays untouched */});
})();
