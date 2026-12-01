# 捐赠页面 (Donation Page)

一个简单、易扩展的静态捐赠页面，支持多开发者，提供微信 / 支付宝二维码以及加密货币转账地址。

**在线访问**：<https://myweb.mczihan.link/donate/>

## 使用

直接用浏览器打开 `index.html`，或启动任意静态服务器：

```bash
python3 -m http.server 8000
# 访问 http://localhost:8000
```

## 嵌入模式

支持通过 iframe 嵌入其他页面：

```html
<iframe src="https://myweb.mczihan.link/donate/?embed=1&theme=light" title="支持开发者捐赠"></iframe>
```

- `embed=1`：隐藏独立页面的头部、主题按钮和页脚。
- `theme=light|dark`：指定嵌入主题；未指定时跟随本地主题设置。
- 页面会通过 `postMessage` 发送 `donate-resize`，宿主页面可据此自动调整 iframe 高度。

## 目录结构

```
donation-page/
├── index.html          # 页面入口
├── css/style.css       # 样式
├── js/app.js           # 开发者数据 + 渲染逻辑
└── assets/
    ├── developers/     # 开发者头像
    │   ├── coolzyd.jpg
    │   └── mczihan.jpg
    └── qrcode/         # 收款二维码（以开发者 ID 命名目录）
        └── coolzyd/
            ├── wechat.png   # 微信收款码
            └── alipay.jpg   # 支付宝收款码
```

## 如何添加新开发者

编辑 `js/app.js` 顶部的 `developers` 数组，复制一份现有对象并修改：

```js
{
  name: "新开发者ID",
  role: "贡献者",
  avatar: "assets/developers/xxx.png",
  qrcode: {
    wechat: "assets/qrcode/xxx/wechat.png",
    alipay: "assets/qrcode/xxx/alipay.jpg",
  },
  crypto: [
    { chain: "USDT (BEP20)", address: "你的地址" },
  ],
},
```

然后把二维码图片放到 `assets/qrcode/<开发者ID>/` 下，头像放到 `assets/developers/` 即可。`qrcode` 或 `crypto` 留空（`{}` / `[]`）时对应板块会自动隐藏。

## 当前状态

- **coolzyd**：微信 / 支付宝收款码 + USDT (BEP20) 地址 ✅
- **mczihan**：USDT (BEP20 / ERC20 / Plasma)、ETH (ERC20) 与 BTC 地址 ✅

## TODO

- [ ] 添加 mczihan 的微信 / 支付宝收款二维码
