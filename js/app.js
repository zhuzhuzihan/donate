/**
 * 开发者配置
 * 添加新开发者时，复制一个对象并修改即可。
 * qrcode 路径对应 assets/qrcode/<dir>/ 下的图片文件名。
 */
const developers = [
  {
    name: "开发者一",
    role: "核心开发",
    avatar: "assets/developers/dev1.png",
    qrcode: {
      wechat: "assets/qrcode/dev1/wechat.png",
      alipay: "assets/qrcode/dev1/alipay.png",
    },
    crypto: [
      { chain: "BTC", address: "bc1qxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" },
      { chain: "ETH", address: "0x0000000000000000000000000000000000000000" },
      { chain: "USDT (TRC20)", address: "TXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" },
    ],
  },
  {
    name: "开发者二",
    role: "维护者",
    avatar: "assets/developers/dev2.png",
    qrcode: {
      wechat: "assets/qrcode/dev2/wechat.png",
      alipay: "assets/qrcode/dev2/alipay.png",
    },
    crypto: [
      { chain: "BTC", address: "bc1qyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy" },
      { chain: "ETH", address: "0x1111111111111111111111111111111111111111" },
    ],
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
          <span class="role">${dev.role}</span>
        </div>
      </div>

      <div class="section">
        <h3>扫码捐赠</h3>
        <div class="qr-buttons">
          <button class="btn wechat" onclick="showQr(${i}, 'wechat')">微信支付</button>
          <button class="btn alipay" onclick="showQr(${i}, 'alipay')">支付宝</button>
        </div>
      </div>

      ${
        dev.crypto.length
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
  document.getElementById("modal-title").textContent =
    `${dev.name} - ${type === "wechat" ? "微信支付" : "支付宝"}`;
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
