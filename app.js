const MEDIA_ROOT = "outputs/site-assets/2026/";
const MANIFEST_URL = `${MEDIA_ROOT}timeline-media.json`;

const state = {
  manifest: null,
  assets: new Map(),
  events: [],
  filter: "all",
  gallery: { event: null, images: [], index: 0 }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function assetUrl(asset) {
  return `${MEDIA_ROOT}${asset.src}`;
}

function flattenEvents(manifest) {
  return manifest.timeline.flatMap((month) => month.events.map((event) => ({ ...event, month: month.month, monthLabel: month.label })));
}

function imageFor(id) {
  const asset = state.assets.get(id);
  return asset ? assetUrl(asset) : "";
}

function makeMonthNavigation(months) {
  const nav = $("#month-nav");
  nav.innerHTML = months.map((month) => `<button type="button" data-month="${month.id}">${month.month}</button>`).join("");
  nav.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-month]");
    if (!button) return;
    document.getElementById(button.dataset.month)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function mediaButton(assetId, event, index) {
  const asset = state.assets.get(assetId);
  if (!asset) return "";
  return `<button class="media-button" type="button" data-event-id="${event.id}" data-media-index="${index}" aria-label="${asset.alt}"><img src="${assetUrl(asset)}" alt="${asset.alt}" loading="lazy" /></button>`;
}

function eventCard(event, eventIndex) {
  const media = event.media || [];
  const mediaMarkup = media.map((id, index) => mediaButton(id, event, index)).join("");
  const videoMarkup = event.video ? `<div class="event-video"><iframe src="${event.video.embedUrl}" title="${event.video.title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>` : "";
  const hidden = state.filter !== "all" && event.category !== state.filter ? " is-hidden" : "";
  const featured = event.featured ? " featured" : "";
  return `<article class="event-card reveal${hidden}${featured}" data-category="${event.category}" data-event-id="${event.id}">
    <div class="event-card-header"><span class="event-index">${String(eventIndex + 1).padStart(2, "0")}</span><span class="event-category">${event.category}</span></div>
    <h3>${event.title}</h3>
    ${event.location ? `<p class="event-location">${event.location}</p>` : ""}
    ${mediaMarkup ? `<div class="event-media">${mediaMarkup}</div>` : ""}
    ${videoMarkup}
  </article>`;
}

function renderTimeline() {
  const list = $("#timeline-list");
  list.innerHTML = state.manifest.timeline.map((month) => {
    const cards = month.events.map((event, index) => eventCard(event, index)).join("");
    return `<section class="month-section" id="${month.id}" data-month="${month.month}">
      <div class="month-marker">${month.month}<span>${month.label}</span></div>
      <div class="month-content"><div class="month-events">${cards}</div></div>
    </section>`;
  }).join("");
  observeReveals();
}

function renderArchive() {
  const archive = $("#archive-grid");
  const items = state.events.flatMap((event) => (event.media || []).slice(0, 1).map((assetId) => ({ event, assetId })));
  $("#archive-count").textContent = `${String(items.length).padStart(2, "0")} selected records`;
  archive.innerHTML = items.map(({ event, assetId }) => {
    const asset = state.assets.get(assetId);
    if (!asset) return "";
    return `<button class="archive-item reveal" type="button" data-event-id="${event.id}" data-media-index="0">
      <figure><img src="${assetUrl(asset)}" alt="${asset.alt}" loading="lazy" /></figure>
      <figcaption><span>${event.title}</span><span>${event.month}</span></figcaption>
    </button>`;
  }).join("");
  observeReveals();
}

const keynoteIds = [
  "2026-02-struggle-of-seeds-exhibition",
  "2026-06-cvpr-art-without-tattoo",
  "2026-12-accv-pose-mutation"
];

function keynoteCopy(event, index) {
  const copy = {
    "2026-02-struggle-of-seeds-exhibition": "ロボットは撮影する主体になれるのか。展示、身体、観客の視線が同じ空間で揺れ動く。",
    "2026-06-cvpr-art-without-tattoo": "生成モデルがつくる身体の規範に、どのような抵抗の痕跡を残せるか。",
    "2026-12-accv-pose-mutation": "同じポーズから、同じ答えに収束しない。生成の一貫性と変異を探る。"
  };
  return copy[event.id] || "一年を通して続いた問いを、作品と研究の両方から見つめ直す。";
}

function renderKeynotes() {
  const list = $("#keynote-list");
  const events = keynoteIds.map((id) => state.events.find((event) => event.id === id)).filter(Boolean);
  list.innerHTML = events.map((event, index) => {
    const media = (event.media || []).map((id) => state.assets.get(id)).filter(Boolean).slice(0, 5);
    const images = media.map((asset, mediaIndex) => `<img src="${assetUrl(asset)}" alt="${asset.alt}" data-step="${mediaIndex}" loading="lazy" />`).join("");
    const video = event.video ? `<iframe class="keynote-video" data-step="${media.length}" src="${event.video.embedUrl}" title="${event.video.title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>` : "";
    const frameCount = media.length + (event.video ? 1 : 0);
    return `<section class="keynote" data-keynote="${event.id}">
      <div class="keynote-stage" data-number="0${index + 1}">
        <div class="keynote-copy">
          <p class="eyebrow">${event.month} / ${event.category}</p>
          <h3>${event.title}</h3>
          <p>${event.location || "2026 archive"}</p>
          <p class="keynote-question">${keynoteCopy(event, index)}</p>
          <div class="keynote-count"><span class="keynote-current">01</span> / <span>${String(frameCount).padStart(2, "0")}</span></div>
        </div>
        <figure class="keynote-media"><div class="keynote-images">${images}${video}</div><figcaption class="keynote-label"><span>${event.video ? "SCROLL / PLAY VIDEO" : "SCROLL / CHANGE FRAME"}</span><span>${event.month}</span></figcaption></figure>
      </div>
    </section>`;
  }).join("");
}

function setupFilters() {
  $$(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.filter = button.dataset.filter;
      $$(".filter-button").forEach((item) => item.classList.toggle("is-active", item === button));
      $$(".event-card").forEach((card) => {
        const visible = state.filter === "all" || card.dataset.category === state.filter;
        card.classList.toggle("is-hidden", !visible);
      });
    });
  });
}

function openGallery(eventId, index = 0) {
  const event = state.events.find((item) => item.id === eventId);
  if (!event || !event.media?.length) return;
  state.gallery.event = event;
  state.gallery.images = event.media.map((id) => state.assets.get(id)).filter(Boolean);
  state.gallery.index = Math.min(index, state.gallery.images.length - 1);
  renderGallery();
  const dialog = $("#gallery-dialog");
  if (!dialog.open) dialog.showModal();
}

function renderGallery() {
  const { event, images, index } = state.gallery;
  const asset = images[index];
  if (!event || !asset) return;
  $("#gallery-image").src = assetUrl(asset);
  $("#gallery-image").alt = asset.alt;
  $("#gallery-title").textContent = event.title;
  $("#gallery-location").textContent = event.location || `${event.month} / ${event.category}`;
  $("#gallery-count").textContent = `${String(index + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
  $("#gallery-thumbs").innerHTML = images.map((item, itemIndex) => `<button class="gallery-thumb${itemIndex === index ? " is-active" : ""}" type="button" data-gallery-index="${itemIndex}" aria-label="${item.alt}"><img src="${assetUrl(item)}" alt="" /></button>`).join("");
  $$(".gallery-thumb").forEach((button) => button.addEventListener("click", () => {
    state.gallery.index = Number(button.dataset.galleryIndex);
    renderGallery();
  }));
}

function setupGalleryEvents() {
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-event-id][data-media-index]");
    if (trigger) openGallery(trigger.dataset.eventId, Number(trigger.dataset.mediaIndex));
  });
  $(".dialog-close").addEventListener("click", () => $("#gallery-dialog").close());
  $("#gallery-dialog").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  });
  document.addEventListener("keydown", (event) => {
    if (!$("#gallery-dialog").open) return;
    if (event.key === "ArrowRight") { state.gallery.index = (state.gallery.index + 1) % state.gallery.images.length; renderGallery(); }
    if (event.key === "ArrowLeft") { state.gallery.index = (state.gallery.index - 1 + state.gallery.images.length) % state.gallery.images.length; renderGallery(); }
  });
}

let revealObserver;
function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")), { threshold: .12 });
  }
  $$(".reveal:not(.is-visible)").forEach((element) => revealObserver.observe(element));
}

let scrollFrame = 0;
function updateScrollState() {
  scrollFrame = 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max ? window.scrollY / max : 0;
  $(".site-progress span").style.width = `${progress * 100}%`;

  const sections = $$(".month-section");
  let active = sections[0]?.id;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top < window.innerHeight * .35) active = section.id;
  });
  $$(".month-nav button").forEach((button) => button.classList.toggle("is-active", button.dataset.month === active));

  $$(".keynote").forEach((section) => {
    const rect = section.getBoundingClientRect();
    const travel = Math.max(1, section.offsetHeight - window.innerHeight);
    const ratio = Math.min(0.999, Math.max(0, -rect.top / travel));
    const frames = $$(".keynote-media img, .keynote-media iframe", section);
    const index = Math.min(frames.length - 1, Math.floor(ratio * frames.length));
    frames.forEach((frame, frameIndex) => frame.classList.toggle("is-active", frameIndex === index));
    const current = $(".keynote-current", section);
    if (current) current.textContent = String(index + 1).padStart(2, "0");
  });
}

function setupScroll() {
  window.addEventListener("scroll", () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollState);
  }, { passive: true });
  window.addEventListener("resize", updateScrollState);
  updateScrollState();
}

async function boot() {
  try {
    const response = await fetch(MANIFEST_URL);
    if (!response.ok) throw new Error(`Manifest request failed: ${response.status}`);
    state.manifest = await response.json();
    state.manifest.assets.forEach((asset) => state.assets.set(asset.id, asset));
    state.events = flattenEvents(state.manifest);
    const months = state.manifest.timeline;
    makeMonthNavigation(months);
    renderTimeline();
    renderKeynotes();
    renderArchive();
    setupFilters();
    setupGalleryEvents();
    setupScroll();
  } catch (error) {
    console.error(error);
    $("#timeline-list").innerHTML = `<p class="load-error">Timelineを読み込めませんでした。ローカルサーバー経由で開いてください。</p>`;
  }
}

boot();
