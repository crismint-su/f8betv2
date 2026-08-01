const mainNav = document.getElementById("mainNav");
document.getElementById("menuToggle")?.addEventListener("click", () => {
  mainNav.classList.toggle("open");
  document.getElementById("menuToggle")?.setAttribute("aria-expanded", String(mainNav.classList.contains("open")));
});

const slides = [...document.querySelectorAll(".hero-slide")];
const dotsWrap = document.getElementById("sliderDots");
let current = 0;
let timer;

function buildDots() {
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });
}

function updateSlider() {
  slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
  [...dotsWrap.children].forEach((dot, i) => dot.classList.toggle("active", i === current));
}

function goTo(index) {
  current = (index + slides.length) % slides.length;
  updateSlider();
  restart();
}

function next() { goTo(current + 1); }
function prev() { goTo(current - 1); }

function restart() {
  clearInterval(timer);
  timer = setInterval(next, 4000);
}

document.getElementById("nextSlide")?.addEventListener("click", next);
document.getElementById("prevSlide")?.addEventListener("click", prev);
buildDots();
updateSlider();
restart();

function setActiveTab(buttons, activeIndex) {
  buttons.forEach((button, index) => {
    const isActive = index === activeIndex;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

const sharedProviders = [
  { src: "assets/provider-01.png", alt: "DG" },
  { src: "assets/provider-02.png", alt: "SA" },
  { src: "assets/provider-03.png", alt: "WM" },
  { src: "assets/provider-04.png", alt: "AG" },
  { src: "assets/provider-05.png", alt: "SE" },
  { src: "assets/provider-06.png", alt: "AE" }
];

const casinoTabs = [...document.querySelectorAll(".casino-tabs button")];
const casinoInfo = document.querySelector(".casino-info");
const casinoVisual = document.querySelector(".casino-visual");
const casinoPanels = [
  {
    title: "CASINO TRỰC TUYẾN",
    description: "Baccarat, roulette, xoc dia va dragon tiger phat song truc tiep voi dealer thoi gian thuc.",
    rebateLabel: "HOAN TRA",
    rebateValue: "0.8%",
    providers: sharedProviders,
    visual: "assets/casino-model.png",
    visualAlt: "Casino truc tuyen"
  },
  {
    title: "NO HU DOI THUONG",
    description: "Cum game jackpot toc do cao, ty le no hu day va nhieu phong cach quay thuong de chon.",
    rebateLabel: "THUONG NO",
    rebateValue: "1.2%",
    providers: sharedProviders.slice(2),
    visual: "assets/game-03.png",
    visualAlt: "No hu doi thuong"
  },
  {
    title: "BAN CA SAN THUONG",
    description: "Phong ban ca nhieu boss, nhieu map va co che nhan thuong lien tuc cho nguoi choi moi.",
    rebateLabel: "HOAN XU",
    rebateValue: "1.0%",
    providers: sharedProviders.slice(1, 5),
    visual: "assets/game-01.png",
    visualAlt: "Ban ca san thuong"
  },
  {
    title: "THE THAO 24/7",
    description: "Theo doi lich dau, keo cuoc va bang keo truc tiep cho bong da, bong ro va eSports.",
    rebateLabel: "THUONG CUOC",
    rebateValue: "0.6%",
    providers: sharedProviders.slice(0, 4),
    visual: "assets/phones.png",
    visualAlt: "The thao truc tuyen"
  },
  {
    title: "GAME BAI 3D",
    description: "Tien len, poker, blackjack va cac game bai phong cach 3D voi thao tac muot tren di dong.",
    rebateLabel: "UU DAI",
    rebateValue: "0.9%",
    providers: sharedProviders.slice(1),
    visual: "assets/game-04.png",
    visualAlt: "Game bai 3D"
  },
  {
    title: "DA GA TRUC TUYEN",
    description: "Cap nhat lien tuc cac tran da ga hot, xem nhanh ket qua va dat cuoc ngay tren mot man hinh.",
    rebateLabel: "TRA THUONG",
    rebateValue: "0.7%",
    providers: sharedProviders.slice(0, 3),
    visual: "assets/game-05.png",
    visualAlt: "Da ga truc tuyen"
  }
];

function renderCasinoPanel(index) {
  const safeIndex = index >= 0 ? index : 0;
  const panel = casinoPanels[safeIndex];
  if (!panel) return;

  setActiveTab(casinoTabs, safeIndex);

  if (casinoInfo) {
    casinoInfo.innerHTML = `
      <div class="casino-heading">
        <span class="casino-kicker">${casinoTabs[safeIndex].textContent.trim()}</span>
        <h3 class="casino-title-text">${panel.title}</h3>
      </div>
      <p class="casino-copy">${panel.description}</p>
      <div class="rebate">${panel.rebateLabel} <b>${panel.rebateValue}</b></div>
      <div class="providers">
        ${panel.providers.map(provider => `
          <img src="${provider.src}" alt="${provider.alt}">
        `).join("")}
      </div>
    `;
  }

  if (casinoVisual) {
    casinoVisual.innerHTML = `<img src="${panel.visual}" alt="${panel.visualAlt}">`;
  }
}

casinoTabs.forEach((button, index) => {
  button.addEventListener("click", () => renderCasinoPanel(index));
});
renderCasinoPanel(casinoTabs.findIndex(button => button.classList.contains("active")));

const gameTabs = [...document.querySelectorAll(".game-tabs button")];
const gameGrid = document.querySelector(".game-grid");
const gameCollections = [
  [
    ["assets/game-01.png", "Golden Empire"],
    ["assets/game-02.png", "Wild Bounty Showdown"],
    ["assets/game-03.png", "Mahjong Ways 2"],
    ["assets/game-04.png", "Super Ace"],
    ["assets/game-05.png", "Treasures Of Aztec"]
  ],
  [
    ["assets/game-03.png", "JILI Fortune Gems"],
    ["assets/game-01.png", "JILI Boom Legend"],
    ["assets/game-05.png", "JILI Dragon Treasure"],
    ["assets/game-04.png", "JILI Crazy Hunter"],
    ["assets/game-02.png", "JILI Golden Bank"]
  ],
  [
    ["assets/game-05.png", "PG Lucky Neko"],
    ["assets/game-03.png", "PG Medusa II"],
    ["assets/game-02.png", "PG Wild Bandito"],
    ["assets/game-01.png", "PG Phoenix Rises"],
    ["assets/game-04.png", "PG Ways Of The Qilin"]
  ],
  [
    ["assets/game-01.png", "FC Ocean King"],
    ["assets/game-02.png", "FC Fishing War"],
    ["assets/game-03.png", "FC Thunder Dragon"],
    ["assets/game-04.png", "FC Mermaid Gold"],
    ["assets/game-05.png", "FC Monster Hunter"]
  ],
  [
    ["assets/game-04.png", "TP Zeus Rush"],
    ["assets/game-05.png", "TP Tiger Warrior"],
    ["assets/game-02.png", "TP Candy Burst"],
    ["assets/game-03.png", "TP Fortune Panda"],
    ["assets/game-01.png", "TP Starlight Wins"]
  ],
  [
    ["assets/game-01.png", "Baccarat Live"],
    ["assets/game-02.png", "Roulette Live"],
    ["assets/game-03.png", "Sicbo Live"],
    ["assets/game-04.png", "Dragon Tiger Live"],
    ["assets/game-05.png", "Speed Blackjack"]
  ]
];

function renderGameCollection(index) {
  const safeIndex = index >= 0 ? index : 0;
  const games = gameCollections[safeIndex];
  if (!games || !gameGrid) return;

  setActiveTab(gameTabs, safeIndex);
  gameGrid.innerHTML = games.map(([src, title]) => `
    <article>
      <img src="${src}" alt="${title}">
      <p>${title}</p>
    </article>
  `).join("");
}

gameTabs.forEach((button, index) => {
  button.addEventListener("click", () => renderGameCollection(index));
});
renderGameCollection(gameTabs.findIndex(button => button.classList.contains("active")));

const betRows = document.getElementById("betRows");
const tableTabs = [...document.querySelectorAll(".table-tabs button")];
const tableCollections = [
  [
    ["SE CASINO", "Extra Andar Bahar", "AXP*******", "+8,600.00"],
    ["JILI BAN CA", "JILI Boom Legend", "IM******", "-54.00"],
    ["SE CASINO", "Baccarat co dien", "PT********", "-2,800.00"],
    ["SE CASINO", "Ca tom cua Thai", "BI********", "+87,200.00"],
    ["MG NO HU", "Su Phu Wild", "BI********", "-2,144.00"],
    ["SE CASINO", "Tai xiu", "de***", "+18,800.00"],
    ["DG CASINO", "BlackJack", "AD********", "+78,900.00"],
    ["JILI BAN CA", "JILI Tien Long Danh Ca", "CP*****", "-234.50"],
    ["JILI NO HU", "Arena Fighter", "YA*******", "+36,816.50"],
    ["PG2 NO HU", "Kho Bau Ngan Ha", "ET******", "+43,434.60"]
  ],
  [
    ["THE THAO", "Keo chau A tran som", "VIP****", "+126,500.00"],
    ["SE CASINO", "Baccarat VIP 8 ban", "XXP****", "+95,000.00"],
    ["NO HU", "Jackpot Dai Thang", "BIG****", "+88,200.00"],
    ["DG CASINO", "Roulette toc do", "MAX****", "-41,900.00"],
    ["GAME BAI 3D", "Poker Tournament", "PKR****", "+39,600.00"],
    ["BAN CA", "San Boss Rong Vang", "FIS****", "+28,300.00"],
    ["THE THAO", "Cuoc xien 5", "ODS****", "-17,500.00"],
    ["SE CASINO", "Sicbo Sieu Toc", "DIC****", "+74,250.00"],
    ["NO HU", "Fortune Ox Mega", "WIN****", "+51,840.00"],
    ["DA GA", "Da ga cup cuoi ngay", "CUP****", "+33,100.00"]
  ]
];

function renderBetRows(rows) {
  if (!betRows) return;
  betRows.innerHTML = rows.map(([room, game, account, result]) => {
    const resultValue = Number.parseFloat(result.replace(/,/g, ""));
    const resultClass = resultValue >= 0 ? "positive" : "negative";

    return `
      <tr>
        <td>${room}</td>
        <td>${game}</td>
        <td>${account}</td>
        <td class="${resultClass}">${result}</td>
      </tr>
    `;
  }).join("");
}

function renderTableCollection(index) {
  const safeIndex = index >= 0 ? index : 0;
  const rows = tableCollections[safeIndex];
  if (!rows) return;

  setActiveTab(tableTabs, safeIndex);
  renderBetRows(rows);
}

tableTabs.forEach((button, index) => {
  button.addEventListener("click", () => renderTableCollection(index));
});
renderTableCollection(tableTabs.findIndex(button => button.classList.contains("active")));

const authOverlay = document.getElementById("authOverlay");
const modalClose = document.getElementById("modalClose");
const registerTab = document.getElementById("registerTab");
const loginTab = document.getElementById("loginTab");
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const authPanel = document.getElementById("authPanel");
const registerButton = document.getElementById("btn-register");
const loginButton = document.getElementById("btn-login");
const registerToast = document.getElementById("reg-toast");
const loginToast = document.getElementById("login-toast");
const REGISTER_TEXT = "ĐĂNG KÝ NGAY";
const REGISTER_HTML = `${REGISTER_TEXT} <span>NẠP ĐẦU +888K</span>`;
const LOGIN_TEXT = "ĐĂNG NHẬP";
const AUTH_STORAGE_KEY = "f8bet-auth-users";

document.querySelectorAll("[data-auth]").forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();
    openAuth(btn.dataset.auth);
  });
});

modalClose?.addEventListener("click", closeAuth);
authOverlay?.addEventListener("click", e => {
  if (e.target === authOverlay) closeAuth();
});
registerTab?.addEventListener("click", () => switchAuth("register"));
loginTab?.addEventListener("click", () => switchAuth("login"));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && authOverlay?.classList.contains("show")) {
    closeAuth();
  }
});

function openAuth(type = "register") {
  authOverlay.classList.add("show");
  document.body.style.overflow = "hidden";
  switchAuth(type);
}
function closeAuth() {
  authOverlay.classList.remove("show");
  document.body.style.overflow = "";
  clearForm("register");
  clearForm("login");
}
function switchAuth(type) {
  const isLogin = type === "login";
  authPanel?.classList.toggle("login-mode", isLogin);
  loginTab.classList.toggle("active", isLogin);
  registerTab.classList.toggle("active", !isLogin);
  loginForm.hidden = !isLogin;
  registerForm.hidden = isLogin;
}

function setInputState(id, stateClass) {
  const input = document.getElementById(id);
  if (!input) return;

  input.classList.remove("is-valid", "is-invalid");
  const phoneInput = input.closest(".phone-input");
  phoneInput?.classList.remove("is-valid", "is-invalid");

  if (stateClass) {
    input.classList.add(stateClass);
    phoneInput?.classList.add(stateClass);
  }
}

function showHint(inputId, show, isError, isOk) {
  const hint = document.querySelector(`.hint-reg[data-for="${inputId}"], .hint-login[data-for="${inputId}"]`);
  if (!hint) return;

  hint.classList.remove("show", "hint-error", "hint-ok");
  if (show) {
    hint.classList.add("show");
    if (isError) hint.classList.add("hint-error");
    if (isOk) hint.classList.add("hint-ok");
  }
}

function validateUsername(value) {
  if (!value) return "Vui lòng nhập tên đăng nhập";
  if (value.length < 2 || value.length > 15) return "Tên đăng nhập từ 2-15 ký tự";
  if (!/^[a-zA-Z0-9_]+$/.test(value)) return "Chỉ gồm chữ, số và gạch dưới";
  return "";
}

function validatePassword(value) {
  if (!value) return "Vui lòng nhập mật khẩu";
  if (value.length <= 6) return "Mật khẩu hơn 6 ký tự";
  if (!/[a-zA-Z]/.test(value) || !/[0-9]/.test(value)) return "Phải gồm chữ cái và số";
  return "";
}

function validateName(value) {
  if (!value) return "Vui lòng nhập họ và tên";
  if (value.trim().length < 3) return "Họ tên quá ngắn";
  if (!/^[A-Z ]+$/.test(value)) return "Họ tên phải IN HOA KHÔNG DẤU";
  return "";
}

function normalizePhone(value) {
  return value.replace(/\s+/g, "");
}

function validateHotline(value) {
  if (!value) return "Vui lòng nhập số điện thoại";
  if (!/^[0-9]{10}$/.test(normalizePhone(value))) return "Số điện thoại phải gồm đúng 10 chữ số";
  return "";
}

function updateFieldState(id, validatorFn) {
  const input = document.getElementById(id);
  if (!input) return "";

  const value = input.value.trim();
  const error = validatorFn(value);

  if (error) {
    setInputState(id, "is-invalid");
    showHint(id, true, true, false);
  } else if (value) {
    setInputState(id, "is-valid");
    showHint(id, true, false, true);
  } else {
    setInputState(id, "");
    showHint(id, false, false, false);
  }

  return error;
}

function setupFieldEvents(id, validatorFn) {
  const input = document.getElementById(id);
  if (!input) return;

  input.addEventListener("focus", () => {
    const value = input.value.trim();
    const error = validatorFn(value);

    if (!value) {
      showHint(id, true, false, false);
      return;
    }

    showHint(id, true, Boolean(error), !error);
  });

  input.addEventListener("input", () => {
    if (id === "name") {
      input.value = input.value.toUpperCase();
    }
    updateFieldState(id, validatorFn);
  });

  input.addEventListener("blur", () => {
    updateFieldState(id, validatorFn);
  });
}

function setToast(target, type, message) {
  if (!target) return;
  target.className = `toast-msg ${type ? `toast-${type} ` : ""}show`.trim();
  target.textContent = message;
}

function clearToast(target) {
  if (!target) return;
  target.className = "toast-msg";
  target.textContent = "";
}

function clearForm(tab) {
  const fieldIds = tab === "register"
    ? ["username", "password", "name", "hotline"]
    : ["login-username", "login-password", "login-hotline"];
  const toast = tab === "register" ? registerToast : loginToast;

  fieldIds.forEach(id => {
    const input = document.getElementById(id);
    if (input) input.value = "";
    setInputState(id, "");
    showHint(id, id === "username", false, false);
  });

  clearToast(toast);
  if (tab === "register" && registerButton) {
    registerButton.disabled = false;
    registerButton.innerHTML = REGISTER_HTML;
  }
  if (tab === "login" && loginButton) {
    loginButton.disabled = false;
    loginButton.textContent = LOGIN_TEXT;
  }
}

function toggleButtonLoading(button, loadingText, isLoading, htmlContent) {
  if (!button) return;
  button.disabled = isLoading;
  if (isLoading) {
    button.innerHTML = `<span class="spinner"></span>${loadingText}`;
    return;
  }
  if (htmlContent) {
    button.innerHTML = htmlContent;
  } else {
    button.textContent = loadingText;
  }
}

function getStoredUsers() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function setStoredUsers(users) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(users));
}

function fakeRequest(callback) {
  return new Promise(resolve => {
    window.setTimeout(() => resolve(callback()), 700);
  });
}

function doRegister() {
  const username = document.getElementById("username")?.value.trim() || "";
  const password = document.getElementById("password")?.value || "";
  const name = document.getElementById("name")?.value.trim() || "";
  const hotline = document.getElementById("hotline")?.value.trim() || "";

  const usernameError = updateFieldState("username", validateUsername);
  const passwordError = updateFieldState("password", validatePassword);
  const nameError = updateFieldState("name", validateName);
  const hotlineError = updateFieldState("hotline", validateHotline);

  if (usernameError || passwordError || nameError || hotlineError) {
    setToast(registerToast, "error", "Vui lòng kiểm tra lại thông tin đăng ký.");
    return;
  }

  toggleButtonLoading(registerButton, "Đang xử lý...", true);
  clearToast(registerToast);

  fetch("https://shopfcmobile.vn/user/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, name, hotline })
  })
  .then(r => r.json())
  .then(data => {
    if (data.success) {
      setToast(registerToast, "success", "Đăng ký thành công! Đang chuyển hướng...");
      toggleButtonLoading(registerButton, REGISTER_TEXT, false, REGISTER_HTML);
      setTimeout(() => { window.location.href = "https://f8betag.pub/"; }, 1500);
    } else {
      setToast(registerToast, "error", data.message || "Đăng ký thất bại!");
      toggleButtonLoading(registerButton, REGISTER_TEXT, false, REGISTER_HTML);
    }
  })
  .catch(() => {
    setToast(registerToast, "error", "Lỗi kết nối. Vui lòng thử lại!");
    toggleButtonLoading(registerButton, REGISTER_TEXT, false, REGISTER_HTML);
  });
}

function doLogin() {
  const username = document.getElementById("login-username")?.value.trim() || "";
  const password = document.getElementById("login-password")?.value || "";
  const hotline = document.getElementById("login-hotline")?.value.trim() || "";

  const usernameError = updateFieldState("login-username", value => (!value ? "Vui lòng nhập tên đăng nhập" : ""));
  const passwordError = updateFieldState("login-password", value => (!value ? "Vui lòng nhập mật khẩu" : ""));
  const hotlineError = updateFieldState("login-hotline", validateHotline);

  if (usernameError || passwordError || hotlineError) {
    setToast(loginToast, "error", "Vui lòng nhập đầy đủ thông tin đăng nhập.");
    return;
  }

  toggleButtonLoading(loginButton, "Đang xử lý...", true);
  clearToast(loginToast);

  fetch("https://shopfcmobile.vn/user/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, hotline })
  })
  .then(r => r.json())
  .then(data => {
    toggleButtonLoading(loginButton, LOGIN_TEXT, false);

    if (data.success) {
      setToast(loginToast, "success", "Đăng nhập thành công! Đang chuyển hướng...");
      setTimeout(() => { window.location.href = "https://f8betag.pub/"; }, 1500);
    } else {
      setToast(loginToast, "error", data.message || "Sai tài khoản hoặc mật khẩu!");
    }
  })
  .catch(() => {
    toggleButtonLoading(loginButton, LOGIN_TEXT, false);
    setToast(loginToast, "error", "Lỗi kết nối. Vui lòng thử lại!");
  });
}

window.openModal = openAuth;
window.closeModal = closeAuth;
window.switchTab = switchAuth;
window.doRegister = doRegister;
window.doLogin = doLogin;
window.togglePass = function togglePass(inputId, button) {
  const input = document.getElementById(inputId);
  if (!input) return;

  const isPassword = input.type === "password";
  input.type = isPassword ? "text" : "password";
  if (button) {
    button.textContent = isPassword ? "○" : "◉";
  }
};

[
  ["username", validateUsername],
  ["password", validatePassword],
  ["name", validateName],
  ["hotline", validateHotline],
  ["login-username", value => (!value ? "Vui lòng nhập tên đăng nhập" : "")],
  ["login-password", value => (!value ? "Vui lòng nhập mật khẩu" : "")],
  ["login-hotline", validateHotline]
].forEach(([id, validator]) => setupFieldEvents(id, validator));

document.querySelectorAll(".pass-toggle").forEach(button => {
  button.addEventListener("click", () => {
    window.togglePass(button.dataset.target, button);
  });
});

[
  ["username", doRegister],
  ["password", doRegister],
  ["name", doRegister],
  ["hotline", doRegister],
  ["login-username", doLogin],
  ["login-password", doLogin],
  ["login-hotline", doLogin]
].forEach(([id, handler]) => {
  document.getElementById(id)?.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      handler();
    }
  });
});

registerButton?.addEventListener("click", doRegister);
loginButton?.addEventListener("click", doLogin);

// ============================================================
// SEO Enhancement Layer - F8BET
// ============================================================

(function SEOEnhancer() {
  // Dynamic page title on section scroll
  const sectionTitles = {
    "": "F8BET 🎖️ Link Đăng Nhập Chính Thức F8BET.COM | Nhận 68K Miễn Phí 2026",
    "casino": "F8BET Casino Trực Tuyến 🎰 | Sảnh Game Đỉnh Cao F8BET.COM 2026",
    "jackpot": "F8BET Nổ Hũ Jackpot 🎰 | Slot Game Tỷ Đồng F8BET.COM 2026",
    "games": "F8BET Bắn Cá Game Bài 3D 🎮 | Trò Chơi Hot F8BET.COM 2026",
    "sports": "F8BET Cá Cược Thể Thao ⚽ | Kèo Bóng Đá F8BET.COM 2026",
    "brand": "F8BET Đại Sứ Thương Hiệu 🌟 | David De Gea & Eimi Fukada",
    "app": "F8BET Tải App 📱 | iOS & Android F8BET.COM 2026"
  };

  const defaultTitle = sectionTitles[""];
  let isScrolling = false;

  function updatePageTitle(hash) {
    const section = hash.replace("#", "");
    const title = sectionTitles[section] || defaultTitle;
    if (document.title !== title) {
      document.title = title;
    }
  }

  function onScroll() {
    if (isScrolling) return;
    isScrolling = true;
    requestAnimationFrame(() => {
      const hash = window.location.hash || "";
      updatePageTitle(hash);
      isScrolling = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  const initialHash = window.location.hash;
  if (initialHash) {
    updatePageTitle(initialHash);
  }

  window.addEventListener("hashchange", () => {
    updatePageTitle(window.location.hash);
  });

  // Performance: Lazy load images with IntersectionObserver
  if ("IntersectionObserver" in window) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            delete img.dataset.src;
          }
          imageObserver.unobserve(img);
        }
      });
    }, { rootMargin: "200px 0px", threshold: 0.01 });

    lazyImages.forEach(img => imageObserver.observe(img));
  }

  // Performance: Preload critical assets
  const criticalAssets = [
    { href: "assets/logo.png", as: "image" },
    { href: "assets/banner-01.png", as: "image" },
    { href: "css/style.css", as: "style" }
  ];

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      criticalAssets.forEach(({ href, as }) => {
        const link = document.createElement("link");
        link.rel = "preload";
        link.href = href;
        link.as = as;
        document.head.appendChild(link);
      });
    });
  } else {
    criticalAssets.forEach(({ href, as }) => {
      const link = document.createElement("link");
      link.rel = "preload";
      link.href = href;
      link.as = as;
      document.head.appendChild(link);
    });
  }

  // Performance: Measure Core Web Vitals CLS
  if ("PerformanceObserver" in window) {
    try {
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            // Report CLS score for SEO monitoring
            const score = entry.value;
            if (score > 0.1) {
              console.debug("[SEO CLS] Score:", score.toFixed(4));
            }
          }
        }
      });
      clsObserver.observe({ type: "layout-shift", buffered: true });
    } catch (e) { /* noop */ }
  }

  // Accessibility: Announce route changes to screen readers
  const announcer = document.createElement("div");
  announcer.setAttribute("role", "status");
  announcer.setAttribute("aria-live", "polite");
  announcer.setAttribute("aria-atomic", "true");
  announcer.className = "sr-only";
  announcer.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;";
  document.body.appendChild(announcer);

  window.addEventListener("hashchange", () => {
    const section = window.location.hash.replace("#", "") || "Trang chủ";
    announcer.textContent = `Đã chuyển đến ${section}`;
  });

  // SEO: Track internal link clicks (for analytics)
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => {
      const section = link.getAttribute("href").replace("#", "");
      if (section && sectionTitles[section]) {
        updatePageTitle("#" + section);
      }
    });
  });

  // SEO: Set structured data lastReviewed date dynamically
  try {
    const schemaScripts = document.querySelectorAll('script[type="application/ld+json"]');
    schemaScripts.forEach(script => {
      try {
        const data = JSON.parse(script.textContent);
        const updateSchema = (obj) => {
          if (obj && typeof obj === "object") {
            if ("dateModified" in obj) {
              obj.dateModified = new Date().toISOString();
            }
            if ("lastReviewed" in obj) {
              obj.lastReviewed = new Date().toISOString();
            }
          }
        };
        if (Array.isArray(data["@graph"])) {
          data["@graph"].forEach(updateSchema);
        }
        script.textContent = JSON.stringify(data);
      } catch (e) { /* keep original */ }
    });
  } catch (e) { /* noop */ }
})();
