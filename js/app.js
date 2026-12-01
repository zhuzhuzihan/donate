const developers = [
  {
    name: "coolzyd",
    role: "DEVELOPER / 01",
    avatar: "assets/developers/coolzyd.jpg",
    qrcode: {
      wechat: "assets/qrcode/coolzyd/wechat.png",
      alipay: "assets/qrcode/coolzyd/alipay.jpg",
    },
    crypto: [
      { chain: "USDT (BEP20)", address: "0xe2943E82Fcc268dDFa87F3D50Ab5330235b87a3D" },
    ],
  },
  {
    name: "mczihan",
    role: "DEVELOPER / 02",
    avatar: "assets/developers/mczihan.jpg",
    qrcode: {},
    crypto: [
      {
        chain: "USDT (BEP20 / ERC20 / Plasma)",
        address: "0x0e3eb291bf3371477d298ee6385c04462b98a08c",
      },
      {
        chain: "ETH (ERC20)",
        address: "0x0e3eb291bf3371477d298ee6385c04462b98a08c",
      },
      {
        chain: "BTC",
        address: "1M2bjF2E6njrqkH6zqJPjaZ3nSd14thAZG",
      },
    ],
  },
];

const params = new URLSearchParams(location.search);
const embedded = params.get("embed") === "1";
let requestedTheme = params.get("theme");
const THEME_KEY = "donate-theme";
const themeToggle = document.getElementById("theme-toggle");
const container = document.getElementById("developers");
const modal = document.getElementById("qr-modal");
const modalTitle = document.getElementById("modal-title");
const modalImage = document.getElementById("modal-img");
const modalTip = document.getElementById("modal-tip");
const modalClose = modal.querySelector(".modal-close");
let lastFocused = null;

if (embedded) document.body.classList.add("embedded");

function getTheme() {
  if (requestedTheme === "light" || requestedTheme === "dark") return requestedTheme;
  const stored = localStorage.getItem(THEME_KEY);
  return stored === "light" || stored === "dark" ? stored : "light";
}

function applyTheme() {
  const theme = getTheme();
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === "light" ? "☾" : "☀";
  themeToggle.title = theme === "light" ? "切换到深色主题" : "切换到浅色主题";
  document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#f4f2ec" : "#141511";
}

themeToggle.addEventListener("click", () => {
  const next = getTheme() === "light" ? "dark" : "light";
  localStorage.setItem(THEME_KEY, next);
  params.delete("theme");
  requestedTheme = null;
  applyTheme();
});

function render() {
  container.innerHTML = developers.map((dev, index) => {
    const qrEntries = Object.entries(dev.qrcode || {});
    const qrLabels = { wechat: "微信支付", alipay: "支付宝" };
    return `
      <section class="card">
        <div class="card-header">
          <img class="avatar" src="${dev.avatar}" alt="${dev.name}" />
          <div class="dev-meta"><h2>${dev.name}</h2><span class="role">${dev.role}</span></div>
          <span class="dev-index">0${index + 1}</span>
        </div>
        ${qrEntries.length ? `
          <div class="section">
            <h3>扫码捐赠</h3>
            <div class="qr-buttons">
              ${qrEntries.map(([type]) => `<button class="btn ${type}" type="button" data-qr="${index}" data-type="${type}">${qrLabels[type] || type}</button>`).join("")}
            </div>
          </div>` : ""}
        ${dev.crypto?.length ? `
          <div class="section">
            <h3>加密货币转账</h3>
            ${dev.crypto.map(item => `
              <div class="crypto-item">
                <span class="chain">${item.chain}</span>
                <code class="address">${item.address}</code>
                <button class="btn copy" type="button" data-address="${item.address}">复制</button>
              </div>`).join("")}
          </div>` : ""}
      </section>`;
  }).join("");
}

function openModal(index, type) {
  const dev = developers[index];
  const label = type === "wechat" ? "微信支付" : "支付宝";
  lastFocused = document.activeElement;
  modalTitle.textContent = `${dev.name} · ${label}`;
  modalImage.src = dev.qrcode[type];
  modalImage.alt = `${dev.name} ${label}二维码`;
  modalTip.textContent = type === "wechat" ? "请使用微信扫一扫" : "请使用支付宝扫一扫";
  modal.classList.remove("hidden");
  modalClose.focus();
}

function closeModal() {
  modal.classList.add("hidden");
  modalImage.removeAttribute("src");
  lastFocused?.focus();
}

async function copyAddress(button, address) {
  try {
    await navigator.clipboard.writeText(address);
  } catch {
    const input = document.createElement("textarea");
    input.value = address;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
  }
  button.textContent = "已复制";
  window.setTimeout(() => { button.textContent = "复制"; }, 1600);
}

container.addEventListener("click", event => {
  const qrButton = event.target.closest("[data-qr]");
  const copyButton = event.target.closest("[data-address]");
  if (qrButton) openModal(Number(qrButton.dataset.qr), qrButton.dataset.type);
  if (copyButton) copyAddress(copyButton, copyButton.dataset.address);
});

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && !modal.classList.contains("hidden")) closeModal(); });

function notifyHeight() {
  if (!embedded) return;
  const height = Math.ceil(document.body.scrollHeight);
  parent.postMessage({ type: "donate-resize", height }, "*");
}

if (embedded) {
  new ResizeObserver(notifyHeight).observe(document.body);
  window.addEventListener("load", notifyHeight);
  window.addEventListener("message", event => {
    if (event.data?.type === "donate-request-height") notifyHeight();
  });
  document.fonts?.ready.then(notifyHeight);
}

applyTheme();
render();
requestAnimationFrame(notifyHeight);
