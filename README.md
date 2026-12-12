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
- 本地代理：`http://127.0.0.1:11002`

监听地址和端口配置在 `.env` 或 `.env.local`：

```env
# 允许局域网访问前端
VITE_HOST=0.0.0.0
VITE_PORT=11001

# 代理只给本机 Vite 使用，不直接暴露 Cookie 转发端口
PROXY_HOST=127.0.0.1
PROXY_PORT=11002
```

修改后重启 `npm run dev`。局域网其他设备请使用运行电脑的实际 IP，例如 `http://172.24.166.34:11001/`，不要使用 `0.0.0.0` 作为浏览器地址。

如果只需要本机访问，将 `VITE_HOST` 改回 `127.0.0.1`。防火墙需要允许 TCP `11001`；不要把 `11002` 代理端口暴露到公网。

不要只运行 `npm run web` 或 `vite`；那样没有本地代理，页面请求 `/api/proxy/*` 会显示 HTTP 502。

## 上游查询服务

`.env` 中的 `UPSTREAM_BASE_URL` 是 `dashboard` 和 `analytics` 共用的接口前缀，包含域名和公共路径。

```env
UPSTREAM_BASE_URL=https://cc.bestaistore.com/8081/api/applet/codex/openai/users
```

上游地址变更时，修改 `.env` 中的值，或在 `.env.local` 中覆盖，然后重启代理（`npm run dev` 或 `npm run server`）。

## Cookie 排查

Chrome 开发者工具中看到的 `/api/proxy/dashboard` 和 `/api/proxy/analytics?...` 是浏览器到 `localhost:11001` 的请求。analytics 的 `start`、`end`、`type` 使用 queryString 传递，Cookie 仍在 JSON 请求体中传到本机代理，再由代理放入发往上游服务的 `Cookie` 头；因此浏览器的 Request Headers 不显示 Cookie 是预期行为。

如果上游返回“登录信息已失效”，请从对应账号重新登录后复制新的完整 Cookie。代理启动正常时，失效 Cookie 应显示上游业务错误，而不是 HTTP 502。

## 正式对外提供 HTTP 服务

Vite 的 `npm run dev` 适合局域网开发共享。正式部署时建议先运行 `npm run build`，由 Nginx 或 Caddy 托管 `dist`，再通过反向代理转发 `/api` 到仅监听 `127.0.0.1:11002` 的代理服务，并使用 HTTPS、访问认证和防火墙规则保护服务。
