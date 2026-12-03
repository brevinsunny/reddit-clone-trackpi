const posts = [
  {
    id: 1, community: "travel", user: "wanderlust_mia", time: "2 hr. ago",
    title: "One week in Lisbon: the old trams are still worth the queue",
    text: "Went in October to dodge the summer crowds. Weather was perfect, pastries were dangerously good, and the viewpoints at sunset were free. Tip: walk uphill early, ride the tram back down.",
    image: "https://picsum.photos/seed/lisbon-street/900/500", score: 3204, comments: 241
  },
  {
    id: 2, community: "food", user: "grandmas_apprentice", time: "4 hr. ago",
    title: "Finally cooked my grandmother's fish curry from memory. She approved.",
    text: "No written recipe, just \"a bit of this, until it smells right.\" Took three tries, but the third one tasted exactly like her kitchen. Serve it with plain rice and nothing else.",
    image: "https://picsum.photos/seed/fish-curry/900/560", score: 5871, comments: 389
  },
  {
    id: 3, community: "science", user: "dr_field_notes", time: "6 hr. ago",
    title: "Study: planting more street trees can cool city blocks by several degrees in summer",
    text: "Shade and evapotranspiration both help. Researchers in several cities are now mapping the hottest neighborhoods to decide where to plant first.",
    image: null, score: 2467, comments: 156
  },
  {
    id: 4, community: "pics", user: "window_seat_always", time: "9 hr. ago",
    title: "Sunrise over the hills, shot from a train window on the way to Darjeeling",
    text: "",
    image: "https://picsum.photos/seed/hill-sunrise/900/520", score: 8420, comments: 302
  },
  {
    id: 5, community: "AskReddit", user: "curious_cat_42", time: "11 hr. ago",
    title: "What is a small tradition from your country that outsiders find strange?",
    text: "Where I grew up, you always take your shoes off at the door and guests get tea before anyone asks why they came. Apparently that is not universal. Tell me yours.",
    image: null, score: 12900, comments: 4870
  },
  {
    id: 6, community: "urbanplanning", user: "bike_lane_believer", time: "1 day ago",
    title: "Cities around the world keep adding bike lanes. What is it like where you live?",
    text: "Ours added a protected lane on the main road last year. Rush hour is calmer and the shops along it say foot traffic went up. Curious if others are seeing the same.",
    image: "https://picsum.photos/seed/city-cycling/900/480", score: 1976, comments: 418
  }
];

const state = Object.fromEntries(posts.map(p => [p.id, { vote: 0, saved: false }]));
const feedEl = document.getElementById("feed");

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function formatCount(n) {
  return n >= 1000 ? (n / 1000).toFixed(1).replace(".0", "") + "k" : String(n);
}

const icons = {
  up: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l8 9h-5v7H9v-7H4z"/></svg>',
  down: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 20l-8-9h5V4h6v7h5z"/></svg>',
  comment: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a8 8 0 01-11.5 7.2L3 21l1.8-5.5A8 8 0 1121 12z"/></svg>',
  share: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M16 6l-4-4-4 4M12 2v13"/></svg>',
  save: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12a1 1 0 011 1v17l-7-4-7 4V4a1 1 0 011-1z"/></svg>'
};

function postTemplate(p) {
  const s = state[p.id];
  const score = p.score + s.vote;
  const scoreClass = s.vote === 1 ? "up" : s.vote === -1 ? "down" : "";
  return `
    <article class="post" data-id="${p.id}">
      <div class="votes">
        <button class="vote-btn up ${s.vote === 1 ? "active" : ""}" data-action="up" aria-label="Upvote" aria-pressed="${s.vote === 1}">${icons.up}</button>
        <span class="score ${scoreClass}">${formatCount(score)}</span>
        <button class="vote-btn down ${s.vote === -1 ? "active" : ""}" data-action="down" aria-label="Downvote" aria-pressed="${s.vote === -1}">${icons.down}</button>
      </div>
      <div class="post-body">
        <div class="post-meta">
          <span class="community">r/${escapeHtml(p.community)}</span>
          <span>Posted by u/${escapeHtml(p.user)}</span>
          <span>${escapeHtml(p.time)}</span>
        </div>
        <h3 class="post-title">${escapeHtml(p.title)}</h3>
        ${p.text ? `<p class="post-text">${escapeHtml(p.text)}</p>` : ""}
        ${p.image ? `<img class="post-image" src="${p.image}" alt="" loading="lazy" onerror="this.remove()" />` : ""}
        <div class="post-actions">
          <button class="action" data-action="comment">${icons.comment} ${p.comments} Comments</button>
          <button class="action" data-action="share">${icons.share} Share</button>
          <button class="action ${s.saved ? "saved" : ""}" data-action="save">${icons.save} ${s.saved ? "Saved" : "Save"}</button>
        </div>
      </div>
    </article>`;
}

function renderFeed() {
  feedEl.innerHTML = posts.map(postTemplate).join("");
}

renderFeed();

const toastEl = document.getElementById("toast");

function renderPost(id) {
  const post = posts.find(p => p.id === id);
  const old = feedEl.querySelector(`[data-id="${id}"]`);
  old.outerHTML = postTemplate(post);
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toastEl.classList.remove("show"), 1800);
}

feedEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const id = Number(btn.closest(".post").dataset.id);
  const s = state[id];

  switch (btn.dataset.action) {
    case "up":
      s.vote = s.vote === 1 ? 0 : 1;
      renderPost(id);
      break;
    case "down":
      s.vote = s.vote === -1 ? 0 : -1;
      renderPost(id);
      break;
    case "save":
      s.saved = !s.saved;
      renderPost(id);
      showToast(s.saved ? "Post saved" : "Post unsaved");
      break;
    case "share": {
      const link = `${location.href.split("#")[0]}#post-${id}`;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(link).then(
          () => showToast("Link copied"),
          () => showToast("Could not copy link")
        );
      } else {
        showToast("Copy not supported in this browser");
      }
      break;
    }
    case "comment":
      showToast("Comments are not part of this demo");
      break;
  }
});

document.querySelector(".sort-bar").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
});

const themeBtn = document.getElementById("theme-toggle");
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeBtn.setAttribute("aria-checked", String(theme === "dark"));
}

function saveTheme(theme) {
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  saveTheme(next);
});

applyTheme(root.getAttribute("data-theme") || "light");