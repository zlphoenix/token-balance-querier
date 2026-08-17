# token-balance-querier

TokenScope 是本项目的界面品牌名称。

本地多账号模型套餐用量仪表盘。账号 Cookie 只保存在当前浏览器；本机代理只在单次请求中转发 Cookie，不落盘、不输出 Cookie。

## 启动

```bash
npm install
npm run dev
```

`npm run dev` 会同时启动：

- Vite 前端：`http://localhost:11001`
- 本地代理：`http://localhost:11002`

端口配置在 `.env`。可按需修改 `VITE_PORT`（页面端口）和 `PROXY_PORT`（本机代理端口）；修改后重启 `npm run dev`。

不要只运行 `npm run web` 或 `vite`；那样没有本地代理，页面请求 `/api/proxy/*` 会显示 HTTP 502。

## Cookie 排查

Chrome 开发者工具中看到的 `/api/proxy/dashboard` 和 `/api/proxy/analytics?...` 是浏览器到 `localhost:11001` 的请求。analytics 的 `start`、`end`、`type` 使用 queryString 传递，Cookie 仍在 JSON 请求体中传到本机代理，再由代理放入“本机代理到 cc.nf.video”的 `Cookie` 头；因此浏览器的 Request Headers 不显示 Cookie 是预期行为。

如果上游返回“登录信息已失效”，请从对应账号重新登录后复制新的完整 Cookie。代理启动正常时，失效 Cookie 应显示上游业务错误，而不是 HTTP 502。
