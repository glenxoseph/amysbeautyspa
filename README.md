# Amy's Beauty Spa — amysbeautyspa.com

纯静态网站，无依赖。4 种语言（en / sc / hk / tc）。唯一的后端是可选的预约短信发送程序（`worker/`）。
推送到 `main` 后，GitHub Actions 会自动构建并部署到 GitHub Pages。

## 本地预览

```bash
node build.mjs                      # 生成 dist/
cd dist && python3 -m http.server 8765
# 打开 http://localhost:8765
```

## 改内容 —— 基本只需要改 `src/site.mjs`

| 想改什么 | 在哪改 |
|---|---|
| 电话 / 地址 / 营业时间 / 微信号 | `site` 对象 |
| 所有文案（4 种语言） | `t` 对象 |
| 服务项目 | `treatments` 数组（`signature: true` 的会显示在首页） |
| 促销 | `promotions` 数组，过了 `until` 日期会自动隐藏（每天自动重建一次） |
| 效果展示 | `gallery` 数组（为空时整个页面和导航入口自动隐藏） |

图片放在 `static/img/` 下：

- 微信二维码：`static/img/wechat-qr.png`（放进去就自动显示，不用改代码）
- 项目照片：`static/img/treatments/xxx.jpg`，然后在对应 treatment 上加 `img: "img/treatments/xxx.jpg"`
- 促销海报：`static/img/promotions/`
- 效果展示：`static/img/gallery/`（只用顾客授权的照片）

样式在 `static/css/style.css`，页面模板在 `build.mjs`。

## 预约表单自动发短信

顾客在 `/xx/book/` 点提交后，表单发给 `worker/`（Cloudflare Worker），由 Textbelt 自动发短信到店里的手机，顾客不需要做别的。
**`src/site.mjs` 里的 `bookingEndpoint` 必须先填好才能上线**，留空时表单只会提示发送失败。

开通步骤（wrangler 需要较新版本的 Node.js）：

1. 在 https://textbelt.com/purchase/ 买短信额度，得到一个密钥（key）。
2. 注册 Cloudflare（免费），然后运行：

   ```bash
   cd worker
   npx wrangler login
   npx wrangler deploy
   npx wrangler secret put TEXTBELT_KEY    # 粘贴 Textbelt 的密钥
   ```

3. 把 deploy 输出的 `https://….workers.dev` 地址填进 `bookingEndpoint`，推送。

收短信的号码在 `worker/wrangler.toml` 的 `SHOP_PHONE`。密钥只存在 Cloudflare，不要写进代码。
剩余条数：打开 `https://textbelt.com/quota/<密钥>`。用完后表单会提示发送失败，记得及时充值。

## 部署 & 域名

- 托管：GitHub Pages（免费），workflow 在 `.github/workflows/deploy.yml`
- 域名：amysbeautyspa.com，注册在 Squarespace（2027-09-11 到期）
- 切换 DNS 到 GitHub Pages（在 Squarespace DNS 设置里）：
  - 删除指向 Firebase 的 A 记录（199.36.158.100）
  - 添加 4 条 A 记录 `@` → `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`
  - 添加 CNAME `www` → `<github用户名>.github.io`
  - 然后在 repo Settings → Pages 里填 Custom domain `amysbeautyspa.com`，勾上 Enforce HTTPS

旧站 URL 兼容：`/en/contact` 等路径保持不变，`/xx/people` 会跳转到关于我们。
