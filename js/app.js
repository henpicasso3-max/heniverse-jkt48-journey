const DATA = window.PORTFOLIO_DATA || {};
const pages = ["home", "oshi", "events", "twoshot", "vc", "favorites", "content", "about"];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const safe = value =>
  String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));

const formatDate = value => {
  if (!value) return "DATE TBD";

  const d = new Date(`${value}T00:00:00`);

  return Number.isNaN(d.getTime())
    ? value
    : d.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric"
      });
};

/* =====================================================
   NAVIGATION
===================================================== */

function go(page) {
  if (!pages.includes(page)) page = "home";

  $$(".page").forEach(el => {
    el.classList.toggle("active", el.id === `page-${page}`);
  });

  $$(".nav-item").forEach(el => {
    el.classList.toggle("active", el.dataset.page === page);
  });

  $("#sidebar")?.classList.remove("open");

  history.replaceState(null, "", `#${page}`);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

$$("[data-page]").forEach(btn => {
  btn.addEventListener("click", () => go(btn.dataset.page));
});

$$("[data-jump]").forEach(btn => {
  btn.addEventListener("click", () => go(btn.dataset.jump));
});

$("#menu-toggle")?.addEventListener("click", () => {
  $("#sidebar")?.classList.toggle("open");
});


/* =====================================================
   THEME
===================================================== */

function initTheme() {
  const root = document.documentElement;
  const button = $("#theme-toggle");

  let theme = "dark";

  try {
    theme = localStorage.getItem("heniverse-theme") || "dark";
  } catch (_) {}

  root.dataset.theme = theme;

  const paint = () => {
    if (!button) return;

    button.textContent =
      root.dataset.theme === "dark" ? "☀" : "☾";

    button.setAttribute(
      "aria-label",
      root.dataset.theme === "dark"
        ? "Aktifkan light mode"
        : "Aktifkan dark mode"
    );

    button.title =
      root.dataset.theme === "dark"
        ? "Switch to light mode"
        : "Switch to dark mode";
  };

  paint();

  button?.addEventListener("click", () => {
    root.dataset.theme =
      root.dataset.theme === "dark" ? "light" : "dark";

    try {
      localStorage.setItem("heniverse-theme", root.dataset.theme);
    } catch (_) {}

    paint();
  });
}


/* =====================================================
   MY OSHI
===================================================== */

function memberCard(member) {
  const image = member.cardPhoto
    ? `<img
        src="${safe(member.cardPhoto)}"
        alt="${safe(member.name)}"
        class="member-card-photo"
        loading="lazy"
        decoding="async"
        onerror="this.style.display='none';this.parentElement.classList.add('image-failed')"
      >`
    : `<span class="member-initial">${safe(member.initial)}</span>`;

  return `
    <button
      class="oshi-card editorial-oshi-card reveal"
      data-member="${safe(member.id)}"
      style="--member:${safe(member.color)};--member-soft:${safe(member.soft)}"
    >
      <div class="member-art editorial-member-art" data-fallback="${safe(member.initial)}">
        <span class="member-vertical">JKT48 · ${safe(member.team.toUpperCase())}</span>
        ${image}
        <span class="member-art-caption">MY OSHI</span>
      </div>

      <span
        class="team-tag"
        style="background:${safe(member.soft)};color:${safe(member.color)}"
      >
        TEAM ${safe(member.team.toUpperCase())}
      </span>

      <strong class="oshi-card-name">${safe(member.name.toUpperCase())}</strong>
      <small>${safe(member.fullName)}</small>
    </button>
  `;
}

function renderOshi() {
  const homeOshi = $("#home-oshi");
  const oshiGroups = $("#oshi-groups");

  if (homeOshi) {
    homeOshi.innerHTML = (DATA.members || []).map(memberCard).join("");
  }

  const groups = ["Love", "Dream", "Passion"];

  if (oshiGroups) {
    oshiGroups.innerHTML = groups.map(team => {
      const members = (DATA.members || []).filter(m => m.team === team);

      if (!members.length) return "";

      const color = members[0].color || "#e77aa6";

      return `
        <div class="group-section">
          <div class="group-heading">
            <span class="group-dot" style="background:${safe(color)}"></span>
            <h2>Team ${safe(team)}</h2>
            <span>${members.length} members</span>
          </div>

          <div class="oshi-grid full">
            ${members.map(memberCard).join("")}
          </div>
        </div>
      `;
    }).join("");
  }

  $$(".oshi-card").forEach(card => {
    card.addEventListener("click", () => {
      showMember(card.dataset.member, card);
    });
  });

  const count = $("#oshi-count");

  if (count) {
    count.textContent = String((DATA.members || []).length).padStart(2, "0");
  }
}


/* =====================================================
   MEMBER PROFILE
===================================================== */

async function showMember(id, sourceCard) {
  const m = (DATA.members || []).find(x => x.id === id);

  if (!m) return;

  const screen = $("#member-profile-screen");

  if (!screen) return;

  const photo = m.photo
    ? `<img class="member-profile-photo" src="${safe(m.photo)}" alt="${safe(m.name)} JKT48">`
    : `
      <div class="member-profile-photo-placeholder">
        <span>${safe(m.initial)}</span>
        <small>FOTO ${safe(m.name.toUpperCase())} DAPAT DITAMBAHKAN DI SINI</small>
      </div>
    `;

  screen.innerHTML = `
    <div class="member-profile-layout" style="--member:${safe(m.color)};--member-soft:${safe(m.soft)}">

      <div class="profile-navigation">
        <button class="member-profile-back" type="button" data-profile-back>
          <span>←</span>
          <small>BACK TO MY OSHI</small>
        </button>
      </div>

      <div class="member-profile-photo-panel profile-content-enter">
        ${photo}
        <span class="member-photo-vertical">
          JKT48 · ${safe(m.team.toUpperCase())}
        </span>
      </div>

      <div class="member-profile-info-panel profile-content-enter">
        <div class="profile-topline">
          <span>MEMBER PROFILE</span>
          <span>JKT48</span>
        </div>

        <div class="profile-main-copy">
          <span class="profile-team-pill">✦ TEAM ${safe(m.team.toUpperCase())}</span>

          <h1>${safe(m.name.toUpperCase())}</h1>

          <p class="profile-realname">${safe(m.fullName)}</p>

          <div class="profile-signature-line">
            <span></span>
            <small>MY FAVORITE MEMBER</small>
          </div>

          <p class="profile-bio">${safe(m.bio)}</p>

          <div class="profile-facts">
            <div>
              <small>STAGE NAME</small>
              <strong>${safe(m.name)} JKT48</strong>
            </div>

            <div>
              <small>REAL NAME</small>
              <strong>${safe(m.fullName)}</strong>
            </div>

            <div>
              <small>TEAM</small>
              <strong>Team ${safe(m.team)}</strong>
            </div>

            <div>
              <small>GROUP</small>
              <strong>JKT48</strong>
            </div>
          </div>

          <div class="profile-member-signature">
            ${safe(m.name)}<span>♡</span>
          </div>
        </div>

        <div class="profile-bottomline">
          <span>A PART OF MY JKT48 JOURNEY</span>
          <span>HEN PICASSO · MY JKT48 JOURNEY</span>
        </div>
      </div>
    </div>
  `;

  screen.querySelector("[data-profile-back]")
    ?.addEventListener("click", closeMemberProfile);

  const originalCard = sourceCard;

  let clone = null;
  let overlay = null;

  if (originalCard) {
    const rect = originalCard.getBoundingClientRect();

    clone = originalCard.cloneNode(true);

    Object.assign(clone.style, {
      position: "fixed",
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
      margin: "0",
      zIndex: "10002",
      pointerEvents: "none",
      transformOrigin: "center center",
      opacity: "1"
    });

    overlay = document.createElement("div");
    overlay.className = "oshi-transition-overlay";

    document.body.appendChild(overlay);
    document.body.appendChild(clone);

    originalCard.style.visibility = "hidden";

    overlay.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      {
        duration: 450,
        fill: "forwards",
        easing: "ease"
      }
    );

    const centerWidth = Math.min(340, window.innerWidth * 0.72);
    const centerHeight = Math.min(480, window.innerHeight * 0.68);

    const centerLeft = (window.innerWidth - centerWidth) / 2;
    const centerTop = (window.innerHeight - centerHeight) / 2;

    const leftWidth = Math.min(220, window.innerWidth * 0.42);
    const leftHeight = rect.height * (leftWidth / rect.width);
    const leftPosition = Math.max(18, window.innerWidth * 0.045);

    const animation = clone.animate([
      {
        left: `${rect.left}px`,
        top: `${rect.top}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        transform: "rotate(0deg) scale(1)",
        opacity: 1,
        offset: 0
      },
      {
        left: `${centerLeft}px`,
        top: `${centerTop}px`,
        width: `${centerWidth}px`,
        height: `${centerHeight}px`,
        transform: "rotate(0deg) scale(1)",
        opacity: 1,
        offset: 0.38
      },
      {
        left: `${leftPosition}px`,
        top: `${(window.innerHeight - leftHeight) / 2}px`,
        width: `${leftWidth}px`,
        height: `${leftHeight}px`,
        transform: "rotate(-9deg) scale(.92)",
        opacity: 1,
        offset: 0.76
      },
      {
        left: `${leftPosition - 30}px`,
        top: `${(window.innerHeight - leftHeight) / 2}px`,
        width: `${leftWidth}px`,
        height: `${leftHeight}px`,
        transform: "rotate(-13deg) scale(.88)",
        opacity: 0,
        offset: 1
      }
    ], {
      duration: 1250,
      easing: "cubic-bezier(.22,.8,.25,1)",
      fill: "forwards"
    });

    setTimeout(() => {
      screen.classList.add("open");
      screen.setAttribute("aria-hidden", "false");
      document.body.classList.add("profile-is-open");
      screen.classList.add("profile-reveal");
    }, 720);

    try {
      await animation.finished;
    } catch (_) {}

    clone?.remove();
    overlay?.remove();

    originalCard.style.visibility = "";
  } else {
    screen.classList.add("open");
    screen.setAttribute("aria-hidden", "false");
    document.body.classList.add("profile-is-open");
    screen.classList.add("profile-reveal");
  }
}

function closeMemberProfile() {
  const screen = $("#member-profile-screen");

  if (!screen) return;

  screen.classList.remove("open", "profile-reveal");
  screen.setAttribute("aria-hidden", "true");

  document.body.classList.remove("profile-is-open");
}


/* =====================================================
   EVENT DATA
===================================================== */

function photoArt(photo) {
  if (photo.src) {
    return `
      <img
        src="${safe(photo.src)}"
        alt="${safe(photo.title || "2-Shot memory")}"
        loading="lazy"
        onerror="this.style.display='none';this.parentElement.classList.add('photo-failed')"
      >
    `;
  }

  const m = (DATA.members || []).find(x => x.id === photo.member);

  return `
    <div
      class="placeholder-photo"
      style="background:linear-gradient(145deg,${safe(m?.color || "#d987ae")},${safe(m?.color || "#d987ae")}88)"
    >
      <span>♡</span>
    </div>
  `;
}

function getEventItems(type = "all", memberFilter = "all") {
  const photoEvents = (DATA.photos || []).map(p => ({
    type: "2shot",
    member: p.member,
    title: p.title || "2-Shot Memory",
    date: p.date || "",
    description: p.description || "A special photo memory",
    image: p.src || ""
  }));

  const regularEvents = (DATA.events || []).map(e => ({
    ...e,
    image: e.image || e.src || ""
  }));

  return [...photoEvents, ...regularEvents]
    .filter(e => type === "all" || e.type === type)
    .filter(e => memberFilter === "all" || e.member === memberFilter)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
}


/* =====================================================
   EVENT TIMELINE
===================================================== */

function timelineMarkup(items, emptyText) {
  if (!items.length) {
    return `<div class="event-empty">${safe(emptyText)}</div>`;
  }

  return items.map((e, i) => {
    const m = (DATA.members || []).find(x => x.id === e.member);

    const label =
      e.type === "vc"
        ? "VIDEO CALL"
        : e.type === "2shot"
          ? "2-SHOT"
          : String(e.type || "EVENT").toUpperCase();

    const image = e.image
      ? `<img src="${safe(e.image)}" alt="${safe(e.title)}" loading="lazy">`
      : `<span class="timeline-thumb-symbol">${e.type === "vc" ? "▣" : "♡"}</span>`;

    return `
      <button
        class="timeline-item"
        data-event-index="${i}"
        data-event-type="${safe(e.type)}"
      >
        <span class="timeline-date">${safe(formatDate(e.date))}</span>

        <span class="timeline-marker"></span>

        <span class="timeline-event-content">
          <span class="timeline-type ${safe(e.type)}">${safe(label)}</span>
          <strong>${safe(e.title || label)}</strong>
          <small>
            ${safe(m?.name || "JKT48")}
            ${e.description ? ` · ${safe(e.description)}` : ""}
          </small>
        </span>

        <span class="timeline-thumb">${image}</span>
      </button>
    `;
  }).join("");
}

function bindTimeline(container, items) {
  if (!container) return;

  $$(".timeline-item", container).forEach((el, i) => {
    el.addEventListener("click", () => {
      const e = items[i];

      if (!e) return;

      const m = (DATA.members || []).find(x => x.id === e.member);

      const art = e.image
        ? `<img class="timeline-lightbox-image" src="${safe(e.image)}" alt="${safe(e.title)}">`
        : `
          <div
            class="placeholder-photo"
            style="height:280px;background:linear-gradient(145deg,${safe(m?.color || "#d987ae")},${safe(m?.color || "#d987ae")}88)"
          >
            <span>${e.type === "vc" ? "▣" : "♡"}</span>
          </div>
        `;

      openLightbox(
        art,
        `${safe(e.title || "Event")} · ${safe(formatDate(e.date))} · ${safe(m?.name || "JKT48")}<br>
        <span class="lightbox-description">${safe(e.description || "")}</span>`
      );
    });
  });
}


/* =====================================================
   EVENT JOURNAL - MAIN TIMELINE
===================================================== */

function renderEvents() {
  const all = getEventItems("all");

  const count = $("#event-count");
  const countLabel = $("#event-count-label");
  const timeline = $("#event-timeline");

  if (count) {
    count.textContent = all.length;
  }

  if (countLabel) {
    countLabel.textContent = `${all.length} events`;
  }

  if (timeline) {
    timeline.innerHTML = timelineMarkup(
      all,
      "Belum ada dokumentasi event."
    );

    bindTimeline(timeline, all);
  }
}


/* =====================================================
   EVENT JOURNAL - FILTER OSHI
===================================================== */

const eventPageState = {
  twoshot: {
    member: "all",
    view: "cards"
  },
  vc: {
    member: "all",
    view: "cards"
  }
};

function renderOshiFilter(page) {
  const container = $(`#${page}-oshi-filter`);

  if (!container) return;

  const members = DATA.members || [];
  const selected = eventPageState[page].member;

  const buttons = [
    `
      <button
        type="button"
        class="oshi-filter-btn ${selected === "all" ? "active" : ""}"
        data-filter-member="all"
        style="--member:#999;--member-soft:#eeeeee"
      >
        Semua
      </button>
    `,

    ...members.map(member => `
      <button
        type="button"
        class="oshi-filter-btn ${selected === member.id ? "active" : ""}"
        data-filter-member="${safe(member.id)}"
        style="--member:${safe(member.color)};--member-soft:${safe(member.soft)}"
      >
        <span class="oshi-filter-avatar">${safe(member.initial)}</span>
        ${safe(member.name)}
      </button>
    `)
  ];

  container.innerHTML = buttons.join("");

  container.querySelectorAll("[data-filter-member]").forEach(button => {
    button.addEventListener("click", () => {
      eventPageState[page].member = button.dataset.filterMember;

      renderEventPage(
        page,
        page === "twoshot" ? "2shot" : "vc"
      );
    });
  });
}


/* =====================================================
   EVENT JOURNAL - MEMORY CARDS
===================================================== */

function renderEventCards(page, items) {
  const grid = $(`#${page}-card-grid`);

  if (!grid) return;

  if (!items.length) {
    grid.innerHTML = `
      <div class="event-empty">
        Belum ada dokumentasi untuk oshi ini.
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map((event, index) => {
    const member = (DATA.members || []).find(m => m.id === event.member);

    const color = member?.color || "#e77aa6";
    const soft = member?.soft || "#fff0f6";

    const image = event.image
      ? `
        <img
          class="event-memory-image"
          src="${safe(event.image)}"
          alt="${safe(event.title)}"
          loading="lazy"
        >
      `
      : `
        <div
          class="event-memory-placeholder"
          style="--member:${safe(color)};--member-soft:${safe(soft)}"
        >
          ${event.type === "vc" ? "▣" : "♡"}
        </div>
      `;

    return `
      <button
        type="button"
        class="event-memory-card"
        data-card-index="${index}"
        style="--member:${safe(color)};--member-soft:${safe(soft)}"
      >
        ${image}

        <span class="event-memory-info">
          <small class="event-memory-type">
            ${event.type === "vc" ? "VIDEO CALL" : "2-SHOT"}
          </small>

          <strong>${safe(event.title)}</strong>

          <small>
            ${safe(formatDate(event.date))} · ${safe(member?.name || "JKT48")}
          </small>

          <small>${safe(event.description || "")}</small>
        </span>
      </button>
    `;
  }).join("");

  grid.querySelectorAll("[data-card-index]").forEach((card, index) => {
    card.addEventListener("click", () => {
      const event = items[index];

      if (!event) return;

      const member = (DATA.members || []).find(m => m.id === event.member);

      const art = event.image
        ? `
          <img
            class="timeline-lightbox-image"
            src="${safe(event.image)}"
            alt="${safe(event.title)}"
          >
        `
        : `
          <div class="placeholder-photo">
            <span>${event.type === "vc" ? "▣" : "♡"}</span>
          </div>
        `;

      openLightbox(
        art,
        `${safe(event.title)} · ${safe(formatDate(event.date))} · ${safe(member?.name || "JKT48")}<br>
        <span class="lightbox-description">${safe(event.description || "")}</span>`
      );
    });
  });
}


/* =====================================================
   EVENT JOURNAL - CARDS & TIMELINE VIEW
===================================================== */

function renderEventPage(page, type) {
  const state = eventPageState[page];

  if (!state) return;

  const items = getEventItems(type, state.member);

  const grid = $(`#${page}-card-grid`);
  const timeline = $(`#${page}-timeline`);

  renderOshiFilter(page);

  renderEventCards(page, items);

  if (timeline) {
    timeline.innerHTML = timelineMarkup(
      items,
      type === "vc"
        ? "Belum ada catatan Video Call untuk oshi ini."
        : "Belum ada dokumentasi 2-Shot untuk oshi ini."
    );

    bindTimeline(timeline, items);
  }

  const isCards = state.view === "cards";

  if (grid) {
    grid.hidden = !isCards;
  }

  if (timeline) {
    timeline.hidden = isCards;
  }

  $$(`[data-memory-page="${page}"]`).forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.view === state.view
    );
  });
}

function initEventPageViews() {
  $$("[data-memory-page]").forEach(button => {
    button.addEventListener("click", () => {
      const page = button.dataset.memoryPage;

      if (!eventPageState[page]) return;

      eventPageState[page].view = button.dataset.view;

      renderEventPage(
        page,
        page === "twoshot" ? "2shot" : "vc"
      );
    });
  });

  renderEventPage("twoshot", "2shot");
  renderEventPage("vc", "vc");
}


/* =====================================================
   HOME - RECENT MEMORIES
===================================================== */

function renderHomeMemories() {
  const shotCount = $("#shot-count");
  const target = $("#home-memories");

  if (shotCount) {
    shotCount.textContent = (DATA.photos || []).length;
  }

  if (!target) return;

  const latest = [...(DATA.photos || [])]
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, 3);

  if (!latest.length) {
    target.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;padding:25px">
        <div class="empty-symbol">▧</div>
        <p>Foto 2-shot akan muncul di sini setelah kamu menambahkannya.</p>
      </div>
    `;
    return;
  }

  target.innerHTML = latest.map((p, i) => `
    <button class="memory-tile" data-home-memory="${i}">
      ${photoArt(p)}
      <strong>${safe(p.title || "A special memory")}</strong>
      <small>${safe(formatDate(p.date))}</small>
    </button>
  `).join("");

  $$(".memory-tile", target).forEach((card, i) => {
    card.addEventListener("click", () => {
      const p = latest[i];

      const m = (DATA.members || []).find(x => x.id === p.member);

      const art = p.src
        ? `<img class="timeline-lightbox-image" src="${safe(p.src)}" alt="${safe(p.title)}">`
        : `<div class="placeholder-photo"><span>♡</span></div>`;

      openLightbox(
        art,
        `${safe(p.title)} · ${safe(formatDate(p.date))} · ${safe(m?.name || "JKT48")}<br>
        <span class="lightbox-description">${safe(p.description || "")}</span>`
      );
    });
  });
}


/* =====================================================
   DAILY FEATURES
===================================================== */

function renderDailyFeatures() {
  const daily = $("#daily-oshi");
  const random = $("#random-memory");

  const members = DATA.members || [];
  const photos = DATA.photos || [];

  if (daily) {
    const index = new Date().getDate() % Math.max(members.length, 1);
    const m = members[index];

    daily.innerHTML = m
      ? `
        <button class="daily-oshi-content" data-daily-member="${safe(m.id)}">
          <span class="daily-oshi-photo" style="--member:${safe(m.color)}">
            ${m.cardPhoto
              ? `<img src="${safe(m.cardPhoto)}" alt="${safe(m.name)}">`
              : `<b>${safe(m.initial)}</b>`
            }
          </span>

          <span>
            <small>OSHI OF THE DAY</small>
            <strong>${safe(m.name)}</strong>
            <em>Team ${safe(m.team)}</em>
          </span>

          <span class="daily-arrow">↗</span>
        </button>
      `
      : `<p class="muted">Member favorit akan tampil di sini.</p>`;

    daily.querySelector("[data-daily-member]")?.addEventListener("click", () => {
      showMember(m.id);
    });
  }

  let current = -1;

  const showRandom = () => {
    if (!random) return;

    if (!photos.length) {
      random.innerHTML = `
        <p class="muted">
          Tambahkan foto 2-shot untuk mengisi memory lane.
        </p>
      `;
      return;
    }

    let next = photos.length > 1
      ? Math.floor(Math.random() * photos.length)
      : 0;

    if (photos.length > 1 && next === current) {
      next = (next + 1) % photos.length;
    }

    current = next;

    const p = photos[current];
    const m = members.find(x => x.id === p.member);

    random.innerHTML = `
      <button class="random-memory-content" type="button">
        <span class="random-memory-thumb">
          ${p.src
            ? `<img src="${safe(p.src)}" alt="${safe(p.title)}">`
            : "♡"
          }
        </span>

        <span>
          <strong>${safe(p.title)}</strong>
          <small>
            ${safe(formatDate(p.date))} · ${safe(m?.name || "JKT48")}
          </small>
        </span>
      </button>
    `;

    random.querySelector("button")?.addEventListener("click", () => {
      const art = p.src
        ? `<img class="timeline-lightbox-image" src="${safe(p.src)}" alt="${safe(p.title)}">`
        : `<div class="placeholder-photo"><span>♡</span></div>`;

      openLightbox(art, safe(p.title));
    });
  };

  $("#random-memory-btn")?.addEventListener("click", showRandom);

  showRandom();
}


/* =====================================================
   FAVORITES
===================================================== */

function renderFavorites() {
  const songs = DATA.songs || [];
  const playlists = DATA.playlists || [];
  const performances = DATA.performances || [];

  const favoriteSongs = $("#favorite-songs");
  const favoritePlaylists = $("#favorite-playlists");
  const favoritePerformances = $("#favorite-performances");

  if (favoriteSongs) {
    favoriteSongs.innerHTML = songs.length
      ? songs.map((s, i) => `
          <article class="favorite-song-card">
            <span class="song-art song-art-${i % 4}">
              ${safe(s.symbol || "♫")}
            </span>

            <div class="song-copy">
              <small>${safe(s.mood || "FAVORITE TRACK")}</small>
              <strong>${safe(s.title)}</strong>
              <span>${safe(s.artist || "JKT48")}</span>
              <p>${safe(s.note || "A song to remember.")}</p>
            </div>

            <span class="song-number">${String(i + 1).padStart(2, "0")}</span>
          </article>
        `).join("")
      : `<div class="event-empty">Belum ada lagu favorit.</div>`;
  }

  if (favoritePlaylists) {
    favoritePlaylists.innerHTML = playlists.length
      ? playlists.map((p, i) => `
          <article class="playlist-card playlist-${safe(p.color || "pink")}">
            <div class="playlist-top">
              <span>${safe(p.type || "COLLECTION")}</span>
              <b>${String(i + 1).padStart(2, "0")}</b>
            </div>

            <div class="playlist-symbol">♫</div>

            <h3>${safe(p.title)}</h3>
            <p>${safe(p.description)}</p>

            <div class="playlist-track-list">
              ${(p.songs || []).map((s, n) => `
                <span>
                  <i>${String(n + 1).padStart(2, "0")}</i>
                  ${safe(s)}
                </span>
              `).join("")}
            </div>
          </article>
        `).join("")
      : `<div class="event-empty">Belum ada playlist.</div>`;
  }

  if (favoritePerformances) {
    favoritePerformances.innerHTML = performances.length
      ? performances.map(p => `
          <article class="performance-card">
            <span class="performance-symbol">${safe(p.symbol || "✦")}</span>

            <div>
              <small>${safe(p.category || "PERFORMANCE")}</small>
              <h3>${safe(p.title)}</h3>
              <p>${safe(p.description)}</p>
              <span class="performance-date">${safe(p.date || "A favorite memory")}</span>
            </div>
          </article>
        `).join("")
      : `<div class="event-empty">Belum ada performance favorit.</div>`;
  }
}


/* =====================================================
   MY CONTENT - SOCIAL MEDIA
===================================================== */

function renderSocials() {
  $$(".creator-card").forEach((card, i) => {
    const s = (DATA.socials || [])[i];

    if (!s) return;

    const handle = $(".creator-handle", card);
    const description = $(".creator-description", card);
    const link = $("a", card);

    if (handle) handle.textContent = s.username;

    if (description) {
      description.textContent = s.description;
    }

    if (link && s.url) {
      link.href = s.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.classList.remove("disabled-link");
      link.removeAttribute("aria-disabled");
      link.textContent = "Visit TikTok profile ↗";
    }
  });
}


/* =====================================================
   GUESTBOOK
===================================================== */

function initGuestbook() {
  const form = $("#guestbook-form");
  const preview = $("#guestbook-preview");

  form?.addEventListener("submit", event => {
    event.preventDefault();

    const name = $("#guestbook-name")?.value.trim();
    const message = $("#guestbook-message")?.value.trim();

    if (!name || !message || !preview) return;

    preview.innerHTML = `
      <article class="guest-message-card">
        <span class="guest-message-avatar">
          ${safe(name.charAt(0).toUpperCase())}
        </span>

        <div>
          <strong>${safe(name)}</strong>
          <small>Just now · Visitor message preview</small>
          <p>${safe(message)}</p>
        </div>

        <span class="guest-heart">♡</span>
      </article>
    `;

    form.reset();
  });
}


/* =====================================================
   LIGHTBOX
===================================================== */

function openLightbox(art, caption) {
  const lightbox = $("#lightbox");
  const lightboxArt = $("#lightbox-art");
  const lightboxCaption = $("#lightbox-caption");

  if (!lightbox || !lightboxArt || !lightboxCaption) return;

  lightboxArt.innerHTML = art;
  lightboxCaption.innerHTML = caption;

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  const lightbox = $("#lightbox");

  if (!lightbox) return;

  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

$("#lightbox-close")?.addEventListener("click", closeLightbox);

$("#lightbox")?.addEventListener("click", e => {
  if (e.target.id === "lightbox") {
    closeLightbox();
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeLightbox();
    closeMemberProfile();
  }
});


/* =====================================================
   DATE LABEL
===================================================== */

const today = $("#today-label");

if (today) {
  today.textContent = new Date()
    .toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    })
    .toUpperCase();
}


/* =====================================================
   REVEAL ANIMATION
===================================================== */

const revealObserver = new IntersectionObserver(entries => {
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
  document.querySelectorAll(".reveal:not(.visible)").forEach(el => {
    revealObserver.observe(el);
  });
}

observeReveal();

const revealMutationObserver = new MutationObserver(() => {
  observeReveal();
});

revealMutationObserver.observe(document.body, {
  childList: true,
  subtree: true
});


/* =====================================================
   INITIALIZE APPLICATION
===================================================== */

initTheme();

renderOshi();

renderEvents();

initEventPageViews();

renderHomeMemories();

renderDailyFeatures();

renderFavorites();

renderSocials();

initGuestbook();

go(location.hash.slice(1) || "home");