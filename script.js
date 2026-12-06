// ============================================================
//  NODE TABLE — edit these. links[0..4] are the 5 links.
//  Leave href as "#" until you have the real url.
// ============================================================
const TELEGRAM_LINK = "https://t.me/Kayzerprems";
const TUTORIAL_LINK = "https://kayzertut.vercel.app/";

const NODES = [
  {
    key: "netflix",
    label: "Netflix",
    sub: "stream · video",
    desc: "Netflix node. Full catalog access panel. Set the latest build, run the checker, swap links when a node dies.",
    links: ["https://xl.gl/EDlqhvf", "https://xl.gl/YgzIKfW", "https://xl.gl/jLmfGXf", "#", "#"]
  },
  {
    key: "prime",
    label: "Prime Video",
    sub: "stream · video",
    desc: "Prime Video node. Amazon catalog panel. Verify each link before use — fresh is the only working state.",
    links: ["https://xl.gl/A281nzp", "https://xl.gl/XlBxva1R", "#", "#", "#"]
  },
  {
    key: "claude",
    label: "Claude AI",
    sub: "ai · assistant",
    desc: "Claude AI node. Assistant access panel. Latest code always; a stale build is a dead node.",
    links: ["https://xl.gl/Czb98b", "https://xl.gl/hoHPs", "https://xl.gl/aLAwhCaE", "https://xl.gl/xvROwpub", "https://xl.gl/DXSUxeZ"]
  },
  {
    key: "chatgpt",
    label: "ChatGPT",
    sub: "ai · assistant",
    desc: "ChatGPT node. Assistant access panel. Checker first, use second.",
    links: ["#", "#", "#", "#", "#"]
  },
  {
    key: "crunchyroll",
    label: "Crunchyroll",
    sub: "stream · anime",
    desc: "Crunchyroll node. Anime catalog panel. Re-verify links on every drop.",
    links: ["#", "#", "#", "#", "#"]
  },
  {
    key: "spotify",
    label: "Spotify",
    sub: "stream · audio",
    desc: "Spotify node. Music catalog panel. Swap to the newest link the moment one fouls.",
    links: ["#", "#", "#", "#", "#"]
  },
  {
    key: "hbo",
    label: "HBO Max",
    sub: "stream · video",
    desc: "HBO Max node. Series and film panel. Measure, verify, set.",
    links: ["https://xl.gl/hPkRVxO", "https://xl.gl/L7Q2Ez", "https://xl.gl/20i7mfCr", "#", "#"]
  },
  {
    key: "youtube",
    label: "YouTube",
    sub: "stream · video",
    desc: "YouTube node. Video panel. Latest code, checker, then the pull.",
    links: ["#", "#", "#", "#", "#"]
  },
  {
    key: "onlyfans",
    label: "OnlyFans",
    sub: "stream · creator",
    desc: "OnlyFans node. Creator panel. Use current links only; old ones rot fast.",
    links: ["https://xl.gl/tbHSA", "#", "#", "#", "#"]
  },
  {
    key: "paramount",
    label: "Paramount+",
    sub: "stream · video",
    desc: "Paramount+ node. Film and series panel. Always the latest build.",
    links: ["#", "#", "#", "#", "#"]
  },
  {
    key: "p@rnh^b",
    label: "P@rnh^b",
    sub: "stream · video",
    desc: "P@rnh^b node. Film and series panel. Always the latest build.",
    links: ["https://xl.gl/B27lj", "https://xl.gl/SsC99W", "#", "#", "#"]
  },
  {
    key: "jiohotstar",
    label: "JioHotstar",
    sub: "stream · video",
    desc: "JioHotstar node. Regional catalog panel. Verify before use, swap on failure.",
    links: ["#", "#", "#", "#", "#"]
  }
];

// ---------- build the grid ----------
const grid = document.getElementById("grid");

NODES.forEach((node, i) => {
  const btn = document.createElement("button");
  btn.className = "card";
  btn.type = "button";
  btn.dataset.key = node.key;
  btn.innerHTML = `
    <span class="idx">[${String(i + 1).padStart(2, "0")}]</span>
    <span class="label">${node.label}</span>
    <span class="sub">${node.sub}</span>
  `;
  btn.addEventListener("click", () => openModal(node));
  grid.appendChild(btn);
});

// ---------- modal ----------
const modalBack = document.getElementById("modalBack");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalLinks = document.getElementById("modalLinks");
const modalTg = document.getElementById("modalTg");
const modalTut = document.getElementById("modalTut");
const modalClose = document.getElementById("modalClose");

function openModal(node) {
  modalTitle.textContent = node.label;
  modalDesc.textContent = node.desc;

  modalLinks.innerHTML = "";
  node.links.forEach((href, i) => {
    const a = document.createElement("a");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML = `<span>→</span>Link ${i + 1}`;
    modalLinks.appendChild(a);
  });

  modalTg.href = TELEGRAM_LINK;
  modalTut.href = TUTORIAL_LINK;

  modalBack.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  modalBack.hidden = true;
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modalBack.addEventListener("click", (e) => {
  if (e.target === modalBack) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalBack.hidden) closeModal();
});
