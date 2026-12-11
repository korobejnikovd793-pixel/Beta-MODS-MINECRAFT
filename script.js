// 1. Твои 6 основных модов (ссылки ведут на страницы версий Modrinth)
const myMainMods = [
  {
    name: "Cloth Config API",
    ldr: "Fabric",
    img: "images/cloth.png",
    versions: {
      "1.21.11": "https://modrinth.com",
      "1.21.4": "https://modrinth.com",
      "1.20.1": "https://modrinth.com",
    },
  },
  {
    name: "Fabric API",
    ldr: "Fabric",
    img: "images/fabric.png",
    versions: {
      "1.21.11": "https://modrinth.com",
      "1.21.4": "https://modrinth.com",
      "1.20.1": "https://modrinth.com",
    },
  },
  {
    name: "Fast IP Ping",
    ldr: "Fabric",
    img: "images/ping.png",
    versions: {
      "1.21.11": "https://modrinth.com",
      "1.20.1": "https://modrinth.com",
    },
  },
  {
    name: "Simple Voice Chat",
    ldr: "Fabric",
    img: "images/voice.png",
    versions: {
      "1.21.11": "https://modrinth.com",
      "1.20.1": "https://modrinth.com",
    },
  },
  {
    name: "Dynamic FPS",
    ldr: "Fabric",
    img: "images/fps.png",
    versions: {
      "1.21.11": "https://modrinth.com",
      "1.20.1": "https://modrinth.com",
    },
  },
  {
    name: "Bridging Mod",
    ldr: "Fabric",
    img: "images/bridging.png",
    versions: {
      "1.21.11": "https://modrinth.com",
      "1.20.1": "https://modrinth.com",
    },
  },
];

// 2. Объединяем твои моды и базу из mods_data.js
const catalog = [
  ...myMainMods,
  ...(typeof parsedRealMods !== "undefined" ? parsedRealMods : []),
];

// 3. Скачивание / переход по ссылке
function directDownload(fileUrl, modName, selectedVer) {
  if (!fileUrl || fileUrl === "#") return;

  // Если это прямая ссылка на .jar с https://modrinth.com — запускаем скачивание
  if (fileUrl.includes("https://modrinth.com")) {
    window.location.href = fileUrl;
    return;
  }

  // Если это ссылка на страницу версии Modrinth — открываем в новой вкладке
  if (fileUrl.startsWith("http")) {
    window.open(fileUrl, "_blank");
    return;
  }

  // Запасной вариант для локальных файлов
  const a = document.createElement("a");
  a.href = fileUrl;
  a.download = fileUrl.split("/").pop();
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

const ITEMS_PER_PAGE = 30;
let currentPage = 1;
let filteredList = [...catalog];

const grid = document.getElementById("mods-grid");
const paginationBox = document.getElementById("pagination");
const searchInput = document.getElementById("search-input");
const versionFilter = document.getElementById("version-filter");
const loaderFilter = document.getElementById("loader-filter");
const modsCounter = document.getElementById("mods-counter");

function renderPage() {
  grid.innerHTML = "";
  modsCounter.textContent = `Найдено: ${filteredList.length}`;

  if (filteredList.length === 0) {
    grid.innerHTML = `<div class="no-results">Моды не найдены</div>`;
    paginationBox.innerHTML = "";
    return;
  }

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const pageItems = filteredList.slice(start, end);

  pageItems.forEach((mod) => {
    const card = document.createElement("div");
    card.className = "card";

    const modVersions = mod.versions
      ? Object.keys(mod.versions)
      : [mod.ver || "1.21.4"];

    card.innerHTML = `
      <div class="card-img">
        <img src="${mod.img}" alt="${mod.name}" onerror="this.src='images/fabric.png'">
      </div>
      <div class="card-name" title="${mod.name}">${mod.name}</div>
      <div class="card-meta">${mod.ldr}</div>
    `;

    const verSelect = document.createElement("select");
    verSelect.className = "card-ver-select";
    modVersions.forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v;
      opt.textContent = `Версия: ${v}`;
      verSelect.appendChild(opt);
    });

    if (
      versionFilter.value !== "all" &&
      modVersions.includes(versionFilter.value)
    ) {
      verSelect.value = versionFilter.value;
    }

    card.appendChild(verSelect);

    const btn = document.createElement("button");
    btn.className = "btn-download";
    btn.style.border = "none";
    btn.style.cursor = "pointer";
    btn.textContent = "Скачать";
    btn.onclick = () => {
      const chosenVer = verSelect.value;
      const targetUrl = mod.versions ? mod.versions[chosenVer] : mod.url;
      directDownload(targetUrl, mod.name, chosenVer);
    };

    card.appendChild(btn);
    grid.appendChild(card);
  });

  renderPagination();
}

function renderPagination() {
  paginationBox.innerHTML = "";
  const total = Math.ceil(filteredList.length / ITEMS_PER_PAGE);
  if (total <= 1) return;

  const prev = document.createElement("button");
  prev.className = "page-btn";
  prev.textContent = "◄";
  prev.disabled = currentPage === 1;
  prev.onclick = () => {
    currentPage--;
    renderPage();
    window.scrollTo(0, 220);
  };
  paginationBox.appendChild(prev);

  let startP = Math.max(1, currentPage - 2);
  let endP = Math.min(total, currentPage + 2);

  if (startP > 1) {
    addPageButton(1);
    if (startP > 2) addDots();
  }

  for (let i = startP; i <= endP; i++) {
    addPageButton(i);
  }

  if (endP < total) {
    if (endP < total - 1) addDots();
    addPageButton(total);
  }

  const next = document.createElement("button");
  next.className = "page-btn";
  next.textContent = "►";
  next.disabled = currentPage === total;
  next.onclick = () => {
    currentPage++;
    renderPage();
    window.scrollTo(0, 220);
  };
  paginationBox.appendChild(next);
}

function addPageButton(pageNum) {
  const btn = document.createElement("button");
  btn.className = "page-btn" + (pageNum === currentPage ? " active" : "");
  btn.textContent = pageNum;
  btn.onclick = () => {
    currentPage = pageNum;
    renderPage();
    window.scrollTo(0, 220);
  };
  paginationBox.appendChild(btn);
}

function addDots() {
  const span = document.createElement("span");
  span.textContent = "...";
  span.style.padding = "0 4px";
  paginationBox.appendChild(span);
}

function filterAll() {
  const q = searchInput.value.toLowerCase().trim();
  const v = versionFilter.value;
  const l = loaderFilter.value;

  filteredList = catalog.filter((m) => {
    const modVers = m.versions ? Object.keys(m.versions) : [m.ver];
    const matchName = m.name.toLowerCase().includes(q);
    const matchVer = v === "all" || modVers.includes(v);
    const matchLdr = l === "all" || m.ldr === l;
    return matchName && matchVer && matchLdr;
  });

  currentPage = 1;
  renderPage();
}

searchInput.addEventListener("input", filterAll);
versionFilter.addEventListener("change", filterAll);
loaderFilter.addEventListener("change", filterAll);

renderPage();
