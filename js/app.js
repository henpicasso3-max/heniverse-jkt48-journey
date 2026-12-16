const DATA = window.PORTFOLIO_DATA;
const pages = ["home","oshi","events","twoshot","vc","favorites","content","about"];
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];

function go(page){
  if(!pages.includes(page)) page="home";
  $$(".page").forEach(el=>el.classList.toggle("active",el.id===`page-${page}`));
  $$(".nav-item").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
  $("#sidebar").classList.remove("open");
  history.replaceState(null,"",`#${page}`);
  window.scrollTo({top:0,behavior:"smooth"});
}
$$("[data-page]").forEach(btn=>btn.addEventListener("click",()=>go(btn.dataset.page)));
$$("[data-jump]").forEach(btn=>btn.addEventListener("click",()=>go(btn.dataset.jump)));
$("#menu-toggle").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));


function memberCard(member, compact=false){
  const image = member.cardPhoto
  ? `<img
      src="${member.cardPhoto}"
      alt="${member.name}"
      class="member-card-photo"
      loading="lazy"
      decoding="async"
      onload="this.classList.remove('is-loading')"
      onerror="this.style.display='none';this.parentElement.classList.add('image-failed')"
    >`
  : `<span class="member-initial">${member.initial}</span>`;

  return `<button class="oshi-card editorial-oshi-card reveal"
    data-member="${member.id}"
    style="--member:${member.color};--member-soft:${member.soft}">

    <div class="member-art editorial-member-art"
      data-fallback="${member.initial}"
      style="--member:${member.color};--member-soft:${member.soft}">

      <span class="member-vertical">
        JKT48 · ${member.team.toUpperCase()}
      </span>

      ${image}

      <span class="member-art-caption">MY OSHI</span>
    </div>

    <span class="team-tag"
      style="background:${member.soft};color:${member.color}">
      TEAM ${member.team.toUpperCase()}
    </span>

    <strong class="oshi-card-name">
      ${member.name.toUpperCase()}
    </strong>

    <small>${member.fullName}</small>
  </button>`;
}

function renderOshi(){
  $("#home-oshi").innerHTML=DATA.members.map(m=>memberCard(m,true)).join("");
  const groups=["Love","Dream","Passion"];
  $("#oshi-groups").innerHTML=groups.map(team=>{
    const members=DATA.members.filter(m=>m.team===team);
    const color=members[0]?.color||"#e77aa6";
    return `<div class="group-section"><div class="group-heading"><span class="group-dot" style="background:${color}"></span><h2>Team ${team}</h2><span>${members.length} members</span></div><div class="oshi-grid full">${members.map(m=>memberCard(m)).join("")}</div></div>`;
  }).join("");
  $$(".oshi-card").forEach(card=>card.addEventListener("click",()=>showMember(card.dataset.member)));
}
function showMember(id){
  const m=DATA.members.find(x=>x.id===id); if(!m)return;
  const photo=m.photo
    ? `<img class="member-profile-photo" src="${m.photo}" alt="${m.name} JKT48">`
    : `<div class="member-profile-photo-placeholder"><span>${m.initial}</span><small>FOTO ${m.name.toUpperCase()} DAPAT DITAMBAHKAN DI SINI</small></div>`;
  const screen=$("#member-profile-screen");
  screen.innerHTML=`
    <div class="member-profile-layout" style="--member:${m.color};--member-soft:${m.soft}">
      <button class="member-profile-back" type="button" aria-label="Kembali ke My Oshi" data-profile-back><span>←</span><small>BACK TO MY OSHI</small></button>
      <div class="member-profile-photo-panel">${photo}<span class="member-photo-vertical">JKT48 · ${m.team.toUpperCase()}</span></div>
      <div class="member-profile-info-panel">
        <div class="profile-topline"><span>MEMBER PROFILE</span><span>JKT48</span></div>
        <div class="profile-main-copy">
          <span class="profile-team-pill">✦ TEAM ${m.team.toUpperCase()}</span>
          <h1>${m.name.toUpperCase()}</h1>
          <p class="profile-realname">${m.fullName}</p>
          <div class="profile-signature-line"><span></span><small>MY FAVORITE MEMBER</small></div>
          <p class="profile-bio">${m.bio}</p>
          <div class="profile-facts">
            <div><small>STAGE NAME</small><strong>${m.name} JKT48</strong></div>
            <div><small>REAL NAME</small><strong>${m.fullName}</strong></div>
            <div><small>TEAM</small><strong>Team ${m.team}</strong></div>
            <div><small>GROUP</small><strong>JKT48</strong></div>
          </div>
          <div class="profile-member-signature">${m.name}<span>♡</span></div>
        </div>
        <div class="profile-bottomline"><span>A PART OF MY JKT48 JOURNEY</span><span>HEN PICASSO · MY JKT48 JOURNEY</span></div>
      </div>
    </div>`;
  screen.classList.add("open");
  screen.setAttribute("aria-hidden","false");
  document.body.classList.add("profile-is-open");
  screen.querySelector("[data-profile-back]").addEventListener("click",closeMemberProfile);
}
function closeMemberProfile(){
  const screen=$("#member-profile-screen");
  screen.classList.remove("open");
  screen.setAttribute("aria-hidden","true");
  document.body.classList.remove("profile-is-open");
}

function photoArt(photo){
  const m=DATA.members.find(x=>x.id===photo.member);
  const color=m?.color||"#d987ae";
  if(photo.src) return `<img src="${photo.src}" alt="${photo.title}" loading="lazy">`;
  return `<div class="placeholder-photo" style="background:linear-gradient(145deg,${color},${color}88)"><span>♡</span></div>`;
}
function getEventItems(type="all"){
  const photoEvents=DATA.photos.map((p,i)=>({type:"2shot",member:p.member,title:p.title||"2-Shot Memory",date:p.date||"",description:p.description||"A special photo memory",image:p.src||"",_photoIndex:i}));
  const all=[...photoEvents,...DATA.events];
  return all.filter(e=>type==="all"||e.type===type).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
}
function timelineMarkup(items,emptyText){
  if(!items.length)return `<div class="event-empty">${emptyText}</div>`;
  return items.map((e,i)=>{
    const m=DATA.members.find(x=>x.id===e.member);
    const label=e.type==="vc"?"VIDEO CALL":"2-SHOT";
    const image=e.image?`<img src="${e.image}" alt="${e.title}" loading="lazy">`:`<span class="timeline-thumb-symbol">${e.type==="vc"?"▣":"♡"}</span>`;
    return `<button class="timeline-item" data-event-index="${i}" data-event-type="${e.type}"><span class="timeline-date">${e.date||"DATE TBD"}</span><span class="timeline-marker"></span><span class="timeline-event-content"><span class="timeline-type ${e.type}">${label}</span><strong>${e.title||label}</strong><small>${m?.name||"JKT48"}${e.description?` · ${e.description}`:""}</small></span><span class="timeline-thumb">${image}</span></button>`;
  }).join("");
}
function bindTimeline(container,items){
  $$(".timeline-item",container).forEach((el,i)=>el.addEventListener("click",()=>{
    const e=items[i]; const m=DATA.members.find(x=>x.id===e.member);
    const art=e.image?`<img class="timeline-lightbox-image" src="${e.image}" alt="${e.title}">`:`<div class="placeholder-photo" style="height:280px;background:linear-gradient(145deg,${m?.color||"#d987ae"},${(m?.color||"#d987ae")}88)"><span>${e.type==="vc"?"▣":"♡"}</span></div>`;
    openLightbox(art,`${e.title||"Event"} · ${e.date||""} · ${m?.name||"JKT48"}<br><span style="font-weight:400">${e.description||""}</span>`);
  }));
}
function renderEvents(){
  const all=getEventItems("all");
  $("#event-count").textContent=all.length;
  $("#event-count-label").textContent=`${all.length} events`;
  $("#event-timeline").innerHTML=timelineMarkup(all,"Belum ada event. Tambahkan dokumentasi 2-shot atau VC melalui js/data.js.");
  bindTimeline($("#event-timeline"),all);
  const shots=getEventItems("2shot");
  $("#twoshot-timeline").innerHTML=timelineMarkup(shots,"Belum ada dokumentasi 2-shot. Foto 2-shot yang ditambahkan akan muncul di sini.");
  bindTimeline($("#twoshot-timeline"),shots);
  const vcs=getEventItems("vc");
  $("#vc-timeline").innerHTML=timelineMarkup(vcs,"Belum ada catatan VC. Tambahkan event bertipe vc melalui js/data.js.");
  bindTimeline($("#vc-timeline"),vcs);
}
function renderHomeMemories(){
  $("#shot-count").textContent=DATA.photos.length;
  const latest=DATA.photos.slice(0,3);
  if(!latest.length){$("#home-memories").innerHTML=`<div class="empty-state" style="grid-column:1/-1;padding:25px"><div class="empty-symbol">▧</div><p>Foto 2-shot akan muncul di sini setelah kamu menambahkannya.</p></div>`;return;}
  $("#home-memories").innerHTML=latest.map(p=>`<button class="memory-tile">${photoArt(p)}<strong>${p.title||"A special memory"}</strong><small>${p.date||"My JKT48 memory"}</small></button>`).join("");
}
function renderSocials(){
  $$(".creator-card").forEach((card,i)=>{
    const s=DATA.socials[i]; if(!s)return;
    $(".creator-handle",card).textContent=s.username;
    $(".creator-description",card).textContent=s.description;
    const link=$("a",card);
    if(s.url){link.href=s.url;link.target="_blank";link.rel="noopener noreferrer";link.classList.remove("disabled-link");link.removeAttribute("aria-disabled");link.textContent="Visit TikTok profile ↗";}
  });
}
function openLightbox(art,caption){
  $("#lightbox-art").innerHTML=art;
  $("#lightbox-caption").innerHTML=caption;
  $("#lightbox").classList.add("open");
  $("#lightbox").setAttribute("aria-hidden","false");
}
function closeLightbox(){
  $("#lightbox").classList.remove("open");
  $("#lightbox").setAttribute("aria-hidden","true");
}
$("#lightbox-close").addEventListener("click",closeLightbox);
$("#lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox")closeLightbox();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeLightbox();closeMemberProfile();}});
$("#today-label").textContent=new Date().toLocaleDateString("id-ID",{day:"2-digit",month:"long",year:"numeric"}).toUpperCase();

/* Scroll Reveal Observer */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

function observeReveal() {
  document.querySelectorAll(".reveal:not(.visible)")
    .forEach(element => revealObserver.observe(element));
}
observeReveal();

const revealMutationObserver = new MutationObserver(() => {
  observeReveal();
});
revealMutationObserver.observe(document.body, {
  childList: true,
  subtree: true
});

renderOshi();
renderEvents();
renderHomeMemories();
renderSocials();
go(location.hash.slice(1)||"home");
