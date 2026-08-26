# 捐赠页面 (Donation Page)

一个简单、易扩展的静态捐赠页面，支持多开发者，提供微信 / 支付宝二维码以及加密货币转账地址。

## 使用

直接用浏览器打开 `index.html`，或启动任意静态服务器：

```bash
python3 -m http.server 8000
# 访问 http://localhost:8000
```

## 目录结构

```
donation-page/
├── index.html          # 页面入口
├── css/style.css       # 样式
├── js/app.js           # 开发者数据 + 渲染逻辑
└── assets/
    ├── developers/     # 开发者头像
    └── qrcode/         # 收款二维码
        ├── dev1/
        │   ├── wechat.png   # 微信收款码
        │   └── alipay.png   # 支付宝收款码
        └── dev2/
            ├── wechat.png
            └── alipay.png
```

## 如何添加新开发者

编辑 `js/app.js` 顶部的 `developers` 数组，复制一份现有对象并修改：

```js
{
  name: "开发者三",
  role: "贡献者",
  avatar: "assets/developers/dev3.png",
  qrcode: {
    wechat: "assets/qrcode/dev3/wechat.png",
    alipay: "assets/qrcode/dev3/alipay.png",
  },
  crypto: [
    { chain: "BTC", address: "你的BTC地址" },
    { chain: "ETH", address: "你的ETH地址" },
  ],
},
```

然后把二维码图片放到 `assets/qrcode/devN/` 下（命名 `wechat.png`、`alipay.png`），头像放到 `assets/developers/` 即可，无需改动其他代码。

## TODO

- [ ] 替换真实二维码与钱包地址（当前为占位符）
- [ ] 添加开发者头像
