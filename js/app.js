/**
 * 开发者配置
 * 添加新开发者时，复制一个对象并修改即可。
 * qrcode / crypto 留空 {} [] 时对应板块自动隐藏。
 */
const developers = [
  {
    name: "coolzyd",
    role: "",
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
    role: "",
    avatar: "assets/developers/mczihan.jpg",
    qrcode: {},
    crypto: [],
  },
];

const container = document.getElementById("developers");

function render() {
  container.innerHTML = developers
    .map(
      (dev, i) => `
    <section class="card">
      <div class="card-header">
        <img class="avatar" src="${dev.avatar}" alt="${dev.name}"
             onerror="this.src='https://api.dicebear.com/9.x/identicon/svg?seed=${i}'" />
        <div>
          <h2>${dev.name}</h2>
          ${dev.role ? `<span class="role">${dev.role}</span>` : ""}
        </div>
      </div>

      ${
        Object.keys(dev.qrcode || {}).length
          ? `<div class="section">
              <h3>扫码捐赠</h3>
              <div class="qr-buttons">
                ${dev.qrcode.wechat ? `<button class="btn wechat" onclick="showQr(${i}, 'wechat')">微信支付</button>` : ""}
                ${dev.qrcode.alipay ? `<button class="btn alipay" onclick="showQr(${i}, 'alipay')">支付宝</button>` : ""}
              </div>
            </div>`
          : ""
      }

      ${
        dev.crypto && dev.crypto.length
          ? `<div class="section">
              <h3>加密货币转账</h3>
              ${dev.crypto
                .map(
                  (c) => `
                <div class="crypto-item">
                  <span class="chain">${c.chain}</span>
                  <code class="address">${c.address}</code>
                  <button class="btn copy" onclick="copyAddress(this, '${c.address}')">复制</button>
                </div>`
                )
                .join("")}
            </div>`
          : ""
      }
    </section>`
    )
    .join("");
}

function showQr(index, type) {
  const dev = developers[index];
  const label = type === "wechat" ? "微信支付" : "支付宝";
  document.getElementById("modal-title").textContent = `${dev.name} - ${label}`;
  document.getElementById("modal-img").src = dev.qrcode[type];
  document.getElementById("modal-tip").textContent =
    type === "wechat" ? "请使用微信扫一扫" : "请使用支付宝扫一扫";
  document.getElementById("qr-modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("qr-modal").classList.add("hidden");
}

function copyAddress(btn, address) {
  navigator.clipboard.writeText(address).then(() => {
    btn.textContent = "已复制";
    setTimeout(() => (btn.textContent = "复制"), 1500);
  });
}

document.getElementById("qr-modal").addEventListener("click", (e) => {
  if (e.target.id === "qr-modal") closeModal();
});

render();
