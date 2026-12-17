const DATA = window.PORTFOLIO_DATA || {};
const pages = ["home","oshi","events","twoshot","vc","favorites","content","about"];
const GENERATIONS = {gracie:11,lily:12,ella:10,gita:6,erine:12};
const eventPageState = {
  twoshot: {member:"all",view:"cards"},
  vc: {member:"all",view:"cards"}
};
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const formatDate = value => {
  if (!value) return "DATE TBD";
  const d = new Date(`${value}T00:00:00`);
  return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString("id-ID",{day:"2-digit",month:"long",year:"numeric"});
};

function go(page){
  if(!pages.includes(page)) page="home";
  $$(".page").forEach(el=>el.classList.toggle("active",el.id===`page-${page}`));
  $$(".nav-item").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
  $("#sidebar")?.classList.remove("open");
  history.replaceState(null,"",`#${page}`);
  window.scrollTo({top:0,behavior:"smooth"});
}
$$("[data-page]").forEach(btn=>btn.addEventListener("click",()=>go(btn.dataset.page)));
$$("[data-jump]").forEach(btn=>btn.addEventListener("click",()=>go(btn.dataset.jump)));
$("#menu-toggle")?.addEventListener("click",()=>$("#sidebar")?.classList.toggle("open"));

function initTheme(){
  const root=document.documentElement;
  const button=$("#theme-toggle");
  let theme="dark";
  try { theme=localStorage.getItem("heniverse-theme") || "dark"; } catch(_){}
  root.dataset.theme=theme;
  const paint=()=>{
    if(!button)return;
    button.textContent=root.dataset.theme==="dark"?"☀":"☾";
    button.setAttribute("aria-label",root.dataset.theme==="dark"?"Aktifkan light mode":"Aktifkan dark mode");
    button.title=root.dataset.theme==="dark"?"Switch to light mode":"Switch to dark mode";
  };
  paint();
  button?.addEventListener("click",()=>{
    root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";
    try { localStorage.setItem("heniverse-theme",root.dataset.theme); } catch(_){}
    paint();
  });
}

function memberCard(member){
  const image = member.cardPhoto
    ? `<img src="${safe(member.cardPhoto)}" alt="${safe(member.name)}" class="member-card-photo" loading="lazy" decoding="async" onerror="this.style.display='none';this.parentElement.classList.add('image-failed')">`
    : `<span class="member-initial">${safe(member.initial)}</span>`;
  return `<article class="oshi-card editorial-oshi-card reveal" style="--member:${safe(member.color)};--member-soft:${safe(member.soft)}">
    <div class="member-art editorial-member-art" data-fallback="${safe(member.initial)}">
      <span class="member-vertical">JKT48 · ${safe(member.team.toUpperCase())}</span>${image}<span class="member-art-caption">MY OSHI</span>
    </div>
    <span class="team-tag" style="background:${safe(member.soft)};color:${safe(member.color)}">TEAM ${safe(member.team.toUpperCase())}</span>
    <strong class="oshi-card-name">${safe(member.name.toUpperCase())}</strong><small>${safe(member.fullName)}</small>
    <button class="oshi-profile-link" type="button" data-open-member="${safe(member.id)}">SEE PROFILE ↗</button>
  </article>`;
}
function renderOshi(){
  $("#home-oshi").innerHTML=(DATA.members||[]).map(memberCard).join("");
  const groups=["Love","Dream","Passion"];
  $("#oshi-groups").innerHTML=groups.map(team=>{
    const members=(DATA.members||[]).filter(m=>m.team===team);
    if(!members.length)return "";
    const color=members[0].color||"#e77aa6";
    return `<div class="group-section"><div class="group-heading"><span class="group-dot" style="background:${safe(color)}"></span><h2>Team ${safe(team)}</h2><span>${members.length} members</span></div><div class="oshi-grid full">${members.map(memberCard).join("")}</div></div>`;
  }).join("");
  $$("[data-open-member]").forEach(button=>button.addEventListener("click",()=>showMember(button.dataset.openMember,button.closest(".oshi-card"))));
  const count=$("#oshi-count"); if(count)count.textContent=String((DATA.members||[]).length).padStart(2,"0");
}
async function showMember(id, sourceCard){
  const m=(DATA.members||[]).find(x=>x.id===id);
  if(!m)return;
  const screen=$("#member-profile-screen");
  if(!screen)return;

  const photo=m.photo
    ? `<img class="member-profile-photo" src="${safe(m.photo)}" alt="${safe(m.name)} JKT48" onerror="this.outerHTML='<div class=&quot;member-profile-photo-placeholder&quot;><span>${safe(m.initial)}</span><small>FOTO DAPAT DITAMBAHKAN DI SINI</small></div>'">`
    : `<div class="member-profile-photo-placeholder"><span>${safe(m.initial)}</span><small>FOTO ${safe(m.name.toUpperCase())} DAPAT DITAMBAHKAN DI SINI</small></div>`;

  screen.innerHTML=`<div class="member-profile-layout" style="--member:${safe(m.color)};--member-soft:${safe(m.soft)}">
    <button class="member-profile-back" type="button" aria-label="Kembali ke My Oshi" data-profile-back><span>←</span><small>BACK TO MY OSHI</small></button>
    <div class="member-profile-photo-panel profile-content-enter">${photo}<span class="member-photo-vertical">JKT48 · ${safe(m.team.toUpperCase())}</span></div>
    <div class="member-profile-info-panel profile-content-enter">
      <div class="profile-topline"><span>MEMBER PROFILE</span><span>JKT48</span></div>
      <div class="profile-main-copy"><span class="profile-team-pill">✦ TEAM ${safe(m.team.toUpperCase())}</span>
        <h1>${safe(m.name.toUpperCase())}</h1><p class="profile-realname">${safe(m.fullName)}</p>
        <div class="profile-signature-line"><span></span><small>MY FAVORITE MEMBER</small></div>
        <p class="profile-bio">${safe(m.bio)}</p>
        <div class="profile-facts">
          <div><small>STAGE NAME</small><strong>${safe(m.name)} JKT48</strong></div>
          <div><small>REAL NAME</small><strong>${safe(m.fullName)}</strong></div>
          <div><small>TEAM</small><strong>Team ${safe(m.team)}</strong></div>
          <div><small>GEN</small><strong>Gen ${safe(GENERATIONS[m.id] || "—")}</strong></div>
        </div>
        <div class="profile-member-signature">${safe(m.name)}<span>♡</span></div>
      </div>
      <div class="profile-bottomline"><span>A PART OF MY JKT48 JOURNEY</span><span>HEN PICASSO · MY JKT48 JOURNEY</span></div>
    </div></div>`;

  screen.querySelector("[data-profile-back]")?.addEventListener("click",closeMemberProfile);

  const originalCard=sourceCard;
  let clone=null;
  let overlay=null;

  if(originalCard){
    const rect=originalCard.getBoundingClientRect();
    if(rect.width>0 && rect.height>0){
      clone=originalCard.cloneNode(true);
      Object.assign(clone.style,{
        position:"fixed",left:`${rect.left}px`,top:`${rect.top}px`,
        width:`${rect.width}px`,height:`${rect.height}px`,margin:"0",
        zIndex:"10002",pointerEvents:"none",transformOrigin:"center center",opacity:"1"
      });
      overlay=document.createElement("div");
      overlay.className="oshi-transition-overlay";
      document.body.appendChild(overlay);
      document.body.appendChild(clone);
      originalCard.style.visibility="hidden";

      overlay.animate([{opacity:0},{opacity:1}],{duration:450,fill:"forwards",easing:"ease"});
      const centerWidth=Math.min(340,window.innerWidth*.72);
      const centerHeight=Math.min(480,window.innerHeight*.68);
      const centerLeft=(window.innerWidth-centerWidth)/2;
      const centerTop=(window.innerHeight-centerHeight)/2;
      const leftWidth=Math.min(220,window.innerWidth*.42);
      const leftHeight=rect.height*(leftWidth/rect.width);
      const leftPosition=Math.max(18,window.innerWidth*.045);

      const animation=clone.animate([
        {left:`${rect.left}px`,top:`${rect.top}px`,width:`${rect.width}px`,height:`${rect.height}px`,transform:"rotate(0deg) scale(1)",opacity:1,offset:0},
        {left:`${centerLeft}px`,top:`${centerTop}px`,width:`${centerWidth}px`,height:`${centerHeight}px`,transform:"rotate(0deg) scale(1)",opacity:1,offset:.38},
        {left:`${leftPosition}px`,top:`${(window.innerHeight-leftHeight)/2}px`,width:`${leftWidth}px`,height:`${leftHeight}px`,transform:"rotate(-9deg) scale(.92)",opacity:1,offset:.76},
        {left:`${leftPosition-30}px`,top:`${(window.innerHeight-leftHeight)/2}px`,width:`${leftWidth}px`,height:`${leftHeight}px`,transform:"rotate(-13deg) scale(.88)",opacity:0,offset:1}
      ],{duration:1250,easing:"cubic-bezier(.22,.8,.25,1)",fill:"forwards"});

      const revealTimer=window.setTimeout(()=>{
        screen.classList.add("open","profile-reveal");
        screen.setAttribute("aria-hidden","false");
        document.body.classList.add("profile-is-open");
      },720);
      try{await animation.finished;}catch(_){/* Animation may be cancelled by the browser. */}
      window.clearTimeout(revealTimer);
      screen.classList.add("open","profile-reveal");
      screen.setAttribute("aria-hidden","false");
      document.body.classList.add("profile-is-open");
      clone?.remove();overlay?.remove();
      originalCard.style.visibility="";
      return;
    }
  }

  screen.classList.add("open","profile-reveal");
  screen.setAttribute("aria-hidden","false");
  document.body.classList.add("profile-is-open");
}
function closeMemberProfile(){
  const screen=$("#member-profile-screen");if(!screen)return;
  screen.classList.remove("open","profile-reveal");
  screen.setAttribute("aria-hidden","true");
  document.body.classList.remove("profile-is-open");
}

function photoArt(photo){
  if(photo.src)return `<img src="${safe(photo.src)}" alt="${safe(photo.title||"2-Shot memory")}" loading="lazy" onerror="this.style.display='none';this.parentElement.classList.add('photo-failed')">`;
  const m=(DATA.members||[]).find(x=>x.id===photo.member);
  return `<div class="placeholder-photo" style="background:linear-gradient(145deg,${safe(m?.color||"#d987ae")},${safe(m?.color||"#d987ae")}88)"><span>♡</span></div>`;
}
function getEventItems(type="all",memberFilter="all"){
  const photoEvents=(DATA.photos||[]).map((p,i)=>({
    type:"2shot",member:p.member,title:p.title||"2-Shot Memory",date:p.date||"",
    description:p.description||"A special photo memory",story:p.story||"",
    place:p.place||p.venue||"",image:p.src||"",_photoIndex:i
  }));
  const all=[...photoEvents,...(DATA.events||[])];
  return all.filter(e=>(type==="all"||e.type===type)&&(memberFilter==="all"||e.member===memberFilter))
    .sort((a,b)=>String(b.date).localeCompare(String(a.date)));
}
function timelineMarkup(items,emptyText){
  if(!items.length)return `<div class="event-empty">${safe(emptyText)}</div>`;
  return items.map((e,i)=>{
    const m=(DATA.members||[]).find(x=>x.id===e.member);
    const label=e.type==="vc"?"VIDEO CALL":e.type==="2shot"?"2-SHOT":String(e.type||"EVENT").toUpperCase();
    const image=e.image?`<img src="${safe(e.image)}" alt="${safe(e.title)}" loading="lazy">`:`<span class="timeline-thumb-symbol">${e.type==="vc"?"▣":"♡"}</span>`;
    return `<button class="timeline-item" data-event-index="${i}" data-event-type="${safe(e.type)}">
      <span class="timeline-date">${safe(formatDate(e.date))}</span><span class="timeline-marker"></span>
      <span class="timeline-event-content"><span class="timeline-type ${safe(e.type)}">${safe(label)}</span><strong>${safe(e.title||label)}</strong><small>${safe(m?.name||"JKT48")}${e.description?` · ${safe(e.description)}`:""}</small></span>
      <span class="timeline-thumb">${image}</span></button>`;
  }).join("");
}
function openEventPreview(e){
  const m=(DATA.members||[]).find(x=>x.id===e.member);
  const art=e.image?`<img class="timeline-lightbox-image" src="${safe(e.image)}" alt="${safe(e.title)}">`:`<div class="placeholder-photo" style="height:220px;background:linear-gradient(145deg,${safe(m?.color||"#d987ae")},${safe(m?.color||"#d987ae")}88)"><span>${e.type==="vc"?"▣":"♡"}</span></div>`;
  openLightbox(art,`${safe(e.title||"Event")} · ${safe(formatDate(e.date))} · ${safe(m?.name||"JKT48")}<br><span class="lightbox-description">${safe(e.description||"")}</span>`);
}
function bindTimeline(container,items){
  if(!container)return;
  $$(".timeline-item",container).forEach((el,i)=>el.addEventListener("click",()=>{
    if(items[i]?.type==="2shot")openShotDetail(items[i],el);
    else openEventPreview(items[i]);
  }));
}
function renderEvents(){
  const all=getEventItems("all");
  const count=$("#event-count");if(count)count.textContent=all.length;
  const label=$("#event-count-label");if(label)label.textContent=`${all.length} events`;
  const timeline=$("#event-timeline");
  if(timeline){timeline.innerHTML=timelineMarkup(all,"Belum ada event. Tambahkan dokumentasi 2-shot atau VC melalui js/data.js.");bindTimeline(timeline,all);}
}
function renderOshiFilter(page){
  const target=$(`#${page}-oshi-filter`);if(!target)return;
  const state=eventPageState[page];
  const members=DATA.members||[];
  target.innerHTML=[{id:"all",name:"All Oshi",initial:"✦",color:"#e77aa6",soft:"#fff0f6"},...members].map(m=>
    `<button class="oshi-filter-btn ${state.member===m.id?"active":""}" type="button" data-filter-member="${safe(m.id)}" style="--member:${safe(m.color)};--member-soft:${safe(m.soft)}"><span class="oshi-filter-avatar">${safe(m.initial)}</span>${safe(m.name)}</button>`
  ).join("");
  $$('[data-filter-member]',target).forEach(button=>button.addEventListener("click",()=>{
    state.member=button.dataset.filterMember;renderEventPage(page);
  }));
}
function renderEventCards(page,items){
  const grid=$(`#${page}-card-grid`);if(!grid)return;
  if(!items.length){grid.innerHTML=`<div class="event-empty">Belum ada dokumentasi untuk filter ini.</div>`;return;}
  grid.innerHTML=items.map((e,i)=>{
    const m=(DATA.members||[]).find(x=>x.id===e.member);
    const art=e.image?`<img src="${safe(e.image)}" alt="${safe(e.title)}" loading="lazy">`:`<div class="memory-card-placeholder">♡</div>`;
    return `<button class="interactive-memory-card" type="button" data-memory-index="${i}" style="--member:${safe(m?.color||"#e77aa6")}">
      <span class="memory-card-image">${art}<span class="memory-card-index">${String(i+1).padStart(2,"0")}</span></span>
      <span class="memory-card-copy"><small>${safe(formatDate(e.date))} · ${safe(m?.name||"JKT48")}</small><strong>${safe(e.title)}</strong><span>${safe(e.description||"A special memory")}</span><em class="memory-card-open">OPEN MEMORY ↗</em></span>
    </button>`;
  }).join("");
  $$(".interactive-memory-card",grid).forEach((card,i)=>card.addEventListener("click",()=>{
    if(page==="twoshot")openShotDetail(items[i],card);else openEventPreview(items[i]);
  }));
}
async function openShotDetail(event,sourceCard){
  const member=(DATA.members||[]).find(m=>m.id===event.member);
  const screen=$("#member-profile-screen");
  if(!screen)return;
  const date=formatDate(event.date);
  const story=event.story||event.description||`Salah satu momen yang ingin selalu saya simpan. Bertemu ${member?.name||"member JKT48"} dan mengabadikan kenangan ini menjadi bagian kecil yang berarti dalam perjalanan saya sebagai fans.`;
  const place=event.place||"Lokasi event belum ditambahkan";
  const art=event.image
    ? `<img class="member-profile-photo shot-profile-photo" src="${safe(event.image)}" alt="${safe(event.title||"2-Shot memory")}" onerror="this.outerHTML='<div class=&quot;member-profile-photo-placeholder&quot;><span>♡</span><small>FOTO 2-SHOT</small></div>'">`
    : `<div class="member-profile-photo-placeholder"><span>♡</span><small>FOTO 2-SHOT DAPAT DITAMBAHKAN DI SINI</small></div>`;

  screen.innerHTML=`<div class="member-profile-layout shot-profile-layout" style="--member:${safe(member?.color||"#e77aa6")};--member-soft:${safe(member?.soft||"#fff0f6")}">
    <button class="member-profile-back" type="button" aria-label="Kembali ke 2-Shot Gallery" data-profile-back><span>←</span><small>BACK TO 2-SHOT GALLERY</small></button>
    <div class="member-profile-photo-panel profile-content-enter">${art}<span class="member-photo-vertical">HEN PICASSO · 2-SHOT JOURNAL</span></div>
    <div class="member-profile-info-panel profile-content-enter">
      <div class="profile-topline"><span>A MEMORY TO KEEP</span><span>JKT48 · 2-SHOT JOURNAL</span></div>
      <div class="profile-main-copy shot-profile-copy">
        <span class="profile-team-pill">♡ ${safe((member?.name||"JKT48").toUpperCase())}</span>
        <h1>${safe(event.title||"A SPECIAL 2-SHOT")}</h1>
        <p class="profile-realname">A moment captured, a memory to remember.</p>
        <div class="profile-signature-line"><span></span><small>MY JKT48 JOURNEY</small></div>
        <div class="profile-facts shot-profile-facts">
          <div><small>DATE</small><strong>${safe(date)}</strong></div>
          <div><small>WITH</small><strong>${safe(member?.name||"JKT48")}</strong></div>
          <div><small>PLACE</small><strong>${safe(place)}</strong></div>
          <div><small>JOURNAL</small><strong>2-Shot Memory</strong></div>
        </div>
        <div class="shot-profile-story"><small>THE STORY</small><p>${safe(story)}</p></div>
        <div class="profile-member-signature">A MOMENT TO KEEP <span>♡</span></div>
      </div>
      <div class="profile-bottomline"><span>EVERY MOMENT HAS A STORY</span><span>HEN PICASSO · MY JKT48 JOURNEY</span></div>
    </div>
  </div>`;
  screen.querySelector("[data-profile-back]")?.addEventListener("click",closeMemberProfile);

  const originalCard=sourceCard;
  let clone=null,overlay=null;
  if(originalCard){
    const rect=originalCard.getBoundingClientRect();
    if(rect.width>0&&rect.height>0){
      clone=originalCard.cloneNode(true);
      Object.assign(clone.style,{position:"fixed",left:`${rect.left}px`,top:`${rect.top}px`,width:`${rect.width}px`,height:`${rect.height}px`,margin:"0",zIndex:"10002",pointerEvents:"none",transformOrigin:"center center",opacity:"1"});
      overlay=document.createElement("div");overlay.className="oshi-transition-overlay";
      document.body.appendChild(overlay);document.body.appendChild(clone);originalCard.style.visibility="hidden";
      overlay.animate([{opacity:0},{opacity:1}],{duration:450,fill:"forwards",easing:"ease"});
      const centerWidth=Math.min(340,window.innerWidth*.72),centerHeight=Math.min(480,window.innerHeight*.68);
      const centerLeft=(window.innerWidth-centerWidth)/2,centerTop=(window.innerHeight-centerHeight)/2;
      const leftWidth=Math.min(220,window.innerWidth*.42),leftHeight=rect.height*(leftWidth/rect.width),leftPosition=Math.max(18,window.innerWidth*.045);
      const animation=clone.animate([
        {left:`${rect.left}px`,top:`${rect.top}px`,width:`${rect.width}px`,height:`${rect.height}px`,transform:"rotate(0deg) scale(1)",opacity:1,offset:0},
        {left:`${centerLeft}px`,top:`${centerTop}px`,width:`${centerWidth}px`,height:`${centerHeight}px`,transform:"rotate(0deg) scale(1)",opacity:1,offset:.38},
        {left:`${leftPosition}px`,top:`${(window.innerHeight-leftHeight)/2}px`,width:`${leftWidth}px`,height:`${leftHeight}px`,transform:"rotate(-9deg) scale(.92)",opacity:1,offset:.76},
        {left:`${leftPosition-30}px`,top:`${(window.innerHeight-leftHeight)/2}px`,width:`${leftWidth}px`,height:`${leftHeight}px`,transform:"rotate(-13deg) scale(.88)",opacity:0,offset:1}
      ],{duration:1250,easing:"cubic-bezier(.22,.8,.25,1)",fill:"forwards"});
      const revealTimer=window.setTimeout(()=>{
        screen.classList.add("open","profile-reveal");screen.setAttribute("aria-hidden","false");document.body.classList.add("profile-is-open");
      },720);
      try{await animation.finished;}catch(_){}
      window.clearTimeout(revealTimer);
      screen.classList.add("open","profile-reveal");screen.setAttribute("aria-hidden","false");document.body.classList.add("profile-is-open");
      clone.remove();overlay.remove();originalCard.style.visibility="";
      return;
    }
  }
  screen.classList.add("open","profile-reveal");screen.setAttribute("aria-hidden","false");document.body.classList.add("profile-is-open");
}
function renderEventPage(page){
  const type=page==="twoshot"?"2shot":"vc",state=eventPageState[page];
  const items=getEventItems(type,state.member);
  renderOshiFilter(page);renderEventCards(page,items);
  const timeline=$(`#${page}-timeline`);
  if(timeline){timeline.innerHTML=timelineMarkup(items,`Belum ada ${type==="vc"?"catatan VC":"dokumentasi 2-shot"} untuk filter ini.`);bindTimeline(timeline,items);}
  const grid=$(`#${page}-card-grid`),cardsButton=$(`[data-memory-page="${page}"][data-view="cards"]`),timelineButton=$(`[data-memory-page="${page}"][data-view="timeline"]`);
  const isCards=state.view==="cards";
  if(grid)grid.hidden=!isCards;if(timeline)timeline.hidden=isCards;
  cardsButton?.classList.toggle("active",isCards);timelineButton?.classList.toggle("active",!isCards);
}
function initEventPageViews(){
  $$('[data-memory-page][data-view]').forEach(button=>button.addEventListener("click",()=>{
    const page=button.dataset.memoryPage;eventPageState[page].view=button.dataset.view;renderEventPage(page);
  }));
  ["twoshot","vc"].forEach(renderEventPage);
}
function renderHomeMemories(){
  $("#shot-count").textContent=(DATA.photos||[]).length;
  const latest=[...(DATA.photos||[])].sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,3);
  const target=$("#home-memories");
  if(!latest.length){target.innerHTML=`<div class="empty-state" style="grid-column:1/-1;padding:25px"><div class="empty-symbol">▧</div><p>Foto 2-shot akan muncul di sini setelah kamu menambahkannya.</p></div>`;return;}
  target.innerHTML=latest.map((p,i)=>`<button class="memory-tile" data-home-memory="${i}">${photoArt(p)}<strong>${safe(p.title||"A special memory")}</strong><small>${safe(formatDate(p.date))}</small></button>`).join("");
  $$(".memory-tile",target).forEach((card,i)=>card.addEventListener("click",()=>{
    const p=latest[i],m=(DATA.members||[]).find(x=>x.id===p.member);
    const art=p.src?`<img class="timeline-lightbox-image" src="${safe(p.src)}" alt="${safe(p.title)}">`:`<div class="placeholder-photo"><span>♡</span></div>`;
    openLightbox(art,`${safe(p.title)} · ${safe(formatDate(p.date))} · ${safe(m?.name||"JKT48")}<br><span class="lightbox-description">${safe(p.description||"")}</span>`);
  }));
}

function renderDailyFeatures(){
  const daily=$("#daily-oshi"),random=$("#random-memory");
  const members=DATA.members||[],photos=DATA.photos||[];
  if(daily){
    const index=new Date().getDate()%Math.max(members.length,1),m=members[index];
    daily.innerHTML=m?`<button class="daily-oshi-content" data-daily-member="${safe(m.id)}"><span class="daily-oshi-photo" style="--member:${safe(m.color)}">${m.cardPhoto?`<img src="${safe(m.cardPhoto)}" alt="${safe(m.name)}">`:`<b>${safe(m.initial)}</b>`}</span><span><small>OSHI OF THE DAY</small><strong>${safe(m.name)}</strong><em>Team ${safe(m.team)}</em></span><span class="daily-arrow">↗</span></button>`:`<p class="muted">Member favorit akan tampil di sini.</p>`;
    daily.querySelector("[data-daily-member]")?.addEventListener("click",()=>showMember(m.id));
  }
  let current=-1;
  const showRandom=()=>{
    if(!random)return;
    if(!photos.length){random.innerHTML=`<p class="muted">Tambahkan foto 2-shot untuk mengisi memory lane.</p>`;return;}
    let next=photos.length>1?Math.floor(Math.random()*photos.length):0;
    if(photos.length>1&&next===current)next=(next+1)%photos.length;
    current=next;const p=photos[current],m=members.find(x=>x.id===p.member);
    random.innerHTML=`<button class="random-memory-content" type="button"><span class="random-memory-thumb">${p.src?`<img src="${safe(p.src)}" alt="${safe(p.title)}">`:"♡"}</span><span><strong>${safe(p.title)}</strong><small>${safe(formatDate(p.date))} · ${safe(m?.name||"JKT48")}</small></span></button>`;
    random.querySelector("button")?.addEventListener("click",()=>openLightbox(p.src?`<img class="timeline-lightbox-image" src="${safe(p.src)}" alt="${safe(p.title)}">`:`<div class="placeholder-photo"><span>♡</span></div>`,safe(p.title)));
  };
  $("#random-memory-btn")?.addEventListener("click",showRandom);
  showRandom();
}

function renderFavorites(){
  const songs=DATA.songs||[],playlists=DATA.playlists||[],performances=DATA.performances||[];
  $("#favorite-songs").innerHTML=songs.length?songs.map((s,i)=>`<article class="favorite-song-card"><span class="song-art song-art-${i%4}">${safe(s.symbol||"♫")}</span><div class="song-copy"><small>${safe(s.mood||"FAVORITE TRACK")}</small><strong>${safe(s.title)}</strong><span>${safe(s.artist||"JKT48")}</span><p>${safe(s.note||"A song to remember.")}</p></div><span class="song-number">${String(i+1).padStart(2,"0")}</span></article>`).join(""):`<div class="event-empty">Belum ada lagu favorit.</div>`;
  $("#favorite-playlists").innerHTML=playlists.length?playlists.map((p,i)=>`<article class="playlist-card playlist-${safe(p.color||"pink")}"><div class="playlist-top"><span>${safe(p.type||"COLLECTION")}</span><b>${String(i+1).padStart(2,"0")}</b></div><div class="playlist-symbol">♫</div><h3>${safe(p.title)}</h3><p>${safe(p.description)}</p><div class="playlist-track-list">${(p.songs||[]).map((s,n)=>`<span><i>${String(n+1).padStart(2,"0")}</i>${safe(s)}</span>`).join("")}</div></article>`).join(""):`<div class="event-empty">Belum ada playlist.</div>`;
  $("#favorite-performances").innerHTML=performances.length?performances.map(p=>`<article class="performance-card"><span class="performance-symbol">${safe(p.symbol||"✦")}</span><div><small>${safe(p.category||"PERFORMANCE")}</small><h3>${safe(p.title)}</h3><p>${safe(p.description)}</p><span class="performance-date">${safe(p.date||"A favorite memory")}</span></div></article>`).join(""):`<div class="event-empty">Belum ada performance favorit.</div>`;
}

function renderSocials(){
  $$(".creator-card").forEach((card,i)=>{
    const s=(DATA.socials||[])[i];if(!s)return;
    $(".creator-handle",card).textContent=s.username;
    $(".creator-description",card).textContent=s.description;
    const link=$("a",card);
    if(s.url){link.href=s.url;link.target="_blank";link.rel="noopener noreferrer";link.classList.remove("disabled-link");link.removeAttribute("aria-disabled");link.textContent="Visit TikTok profile ↗";}
  });
}
function initGuestbook(){
  const form=$("#guestbook-form"),preview=$("#guestbook-preview");
  form?.addEventListener("submit",event=>{
    event.preventDefault();
    const name=$("#guestbook-name").value.trim(),message=$("#guestbook-message").value.trim();
    if(!name||!message)return;
    preview.innerHTML=`<article class="guest-message-card"><span class="guest-message-avatar">${safe(name.charAt(0).toUpperCase())}</span><div><strong>${safe(name)}</strong><small>Just now · Visitor message preview</small><p>${safe(message)}</p></div><span class="guest-heart">♡</span></article>`;
    form.reset();
  });
}

function openLightbox(art,caption){
  $("#lightbox-art").innerHTML=art;
  $("#lightbox-caption").innerHTML=caption;
  $("#lightbox").classList.add("open");
  $("#lightbox").setAttribute("aria-hidden","false");
}
function closeLightbox(){
  $(".lightbox-content")?.classList.remove("shot-detail-mode");
  $("#lightbox").classList.remove("open");
  $("#lightbox").setAttribute("aria-hidden","true");
}
$("#lightbox-close")?.addEventListener("click",closeLightbox);
$("#lightbox")?.addEventListener("click",e=>{if(e.target.id==="lightbox")closeLightbox();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeLightbox();closeMemberProfile();}});
const today=$("#today-label");
if(today)today.textContent=new Date().toLocaleDateString("id-ID",{day:"2-digit",month:"long",year:"numeric"}).toUpperCase();

const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target);}});
},{threshold:0.12});
function observeReveal(){document.querySelectorAll(".reveal:not(.visible)").forEach(el=>revealObserver.observe(el));}
observeReveal();
const revealMutationObserver=new MutationObserver(()=>observeReveal());
revealMutationObserver.observe(document.body,{childList:true,subtree:true});

initTheme();
renderOshi();
renderEvents();
initEventPageViews();
renderHomeMemories();
renderDailyFeatures();
renderFavorites();
renderSocials();
initGuestbook();
go(location.hash.slice(1)||"home");
