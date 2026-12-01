/* ==========================================================
   作品数据：只改这里就能换内容
   category  ai = AI创意短剧 | brand = 品牌种草 | other = 带货实拍
   ========================================================== */

const WORKS = [
  {
    title: "杜甫重生：换一条路",
    category: "ai",
    duration: "01:07",
    role: "编导 / AI生成 / 剪辑",
    cover: "covers/work-01.jpg",
    video: "videos/work-01.mp4",
    desc: "古诗人大男主短剧。三辈子死磕科举，第三世被一台坐姿器救了背——把产品塞进剧情反转的落点，前三秒抛钩子，末尾落卖点。"
  },
  {
    title: "露营场景 · 正姿器种草",
    category: "brand",
    duration: "00:37",
    role: "编导 / 剪辑",
    cover: "covers/work-02.jpg",
    video: "videos/work-02.mp4",
    desc: "把书房搬到户外，用露营场景消解说教感。核心台词「不是硬把孩子掰直」，从痛点反打到产品逻辑。"
  },
  {
    title: "剑桥树正姿台 · 双十一长混剪",
    category: "brand",
    duration: "02:45",
    role: "编导 / 剪辑",
    cover: "covers/work-03.jpg",
    video: "videos/work-03.mp4",
    desc: "大促长版混剪。多段素材按卖点重组，节奏靠 BGM 推进，适合主页沉淀与私域转化。"
  },
  {
    title: "剑桥树 MAX · 19 秒信息流",
    category: "brand",
    duration: "00:19",
    role: "编导 / 剪辑",
    cover: "covers/work-04.jpg",
    video: "videos/work-04.mp4",
    desc: "19 秒高密度投放素材。国AA护眼灯 + 双人同桌的对比构图，卖点直给不铺垫。"
  },
  {
    title: "儿童正姿台 · 场景卖点直给",
    category: "brand",
    duration: "00:23",
    role: "编导 / 剪辑",
    cover: "covers/work-05.jpg",
    video: "videos/work-05.mp4",
    desc: "横屏实拍。以「不用妈妈提醒，坐姿自然纠正」为主线，用日常写作业场景完成功能演示。"
  },
  {
    title: "港式小笼包 · 街头带货",
    category: "other",
    duration: "00:45",
    role: "编导 / 剪辑",
    cover: "covers/work-06.jpg",
    video: "videos/work-06.mp4",
    desc: "街头实拍带货。用「方便快捷 / 营养美味」对撞「就是有点小贵」制造争议钩子，评论区自然吵起来。"
  }
];

/* ------------------ 渲染 ------------------ */

const grid = document.getElementById("grid");
const emptyTip = document.getElementById("empty");
const filterBar = document.getElementById("filters");

let currentList = WORKS.slice();

function render(list) {
  currentList = list;
  grid.innerHTML = "";
  emptyTip.hidden = list.length > 0;

  list.forEach((w, i) => {
    const card = document.createElement("article");
    card.className = "card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", "播放 " + w.title);
    card.innerHTML = `
      <div class="thumb">
        <img src="${w.cover}" alt="${w.title} 封面" loading="lazy">
        <span class="play" aria-hidden="true"></span>
        <span class="duration">${w.duration}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${w.title}</h3>
        <p class="card-meta">
          <span>${w.role}</span><span class="dot">·</span><span>${w.duration}</span>
        </p>
      </div>`;

    card.addEventListener("click", () => openModal(i));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(i); }
    });

    grid.appendChild(card);
    requestAnimationFrame(() => {
      setTimeout(() => card.classList.add("is-in"), 60 + i * 70);
    });
  });
}

/* ------------------ 筛选 ------------------ */

filterBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;

  filterBar.querySelectorAll(".filter").forEach((b) => b.classList.remove("is-active"));
  btn.classList.add("is-active");

  const key = btn.dataset.filter;
  render(key === "all" ? WORKS.slice() : WORKS.filter((w) => w.category === key));
});

/* ------------------ 弹层播放 ------------------ */

const modal = document.getElementById("modal");
const player = document.getElementById("player");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalInfo = document.getElementById("modalInfo");

function openModal(index) {
  const w = currentList[index];
  if (!w) return;

  modalTitle.textContent = w.title;
  modalDesc.textContent = w.desc || "";
  modalInfo.textContent = `${w.role} · ${w.duration}`;
  player.src = w.video;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
  player.play().catch(() => {});
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
  player.pause();
  player.removeAttribute("src");
  player.load();
}

document.getElementById("modalClose").addEventListener("click", closeModal);
modal.querySelector("[data-close]").addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
});

/* ------------------ 首屏冷光渐隐 ------------------ */

const toplight = document.querySelector(".toplight");
window.addEventListener("scroll", () => {
  toplight.classList.toggle("is-off", window.scrollY > 120);
}, { passive: true });

/* 初始化 */
render(WORKS);
