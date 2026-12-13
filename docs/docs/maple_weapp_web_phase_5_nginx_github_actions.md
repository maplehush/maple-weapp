# `maple-weapp` Web 文档站 Phase 5 收官指南

> **本阶段目标**：
>
> 1. 配置独立子域名 `https://ui.maplehush.cn` 的 DNS 解析、HTTPS 证书与 Nginx 生产级静态托管（完美支持 VitePress `cleanUrls: true`、资源强缓存与安全响应头）；
>
> 2. 在服务器配置最小权限的专用 SSH 部署密钥，并在 GitHub 仓库配置 Secrets；
>
> 3. 落地 `.github/workflows/deploy-docs.yml`，实现推送 `main` 分支后自动执行 `sync` → `build` → `rsync --delete-after` 原子发版（零白屏）；
>
> 4. 完成 `maple-weapp` 仓库 `package.json` 与根目录 `README.md` 生态收口，并执行最终线上验收。

---

## 一、 服务器目录准备与 Nginx 生产配置

### 1. 创建站点目录

登录你的服务器，创建文档站静态目录（例如 `/var/www/maple-weapp-docs`）：

```bash
sudo mkdir -p /var/www/maple-weapp-docs
sudo chown -R $USER:$USER /var/www/maple-weapp-docs
```

### 2. DNS 解析与 SSL 证书

1. 在域名控制台为 `maplehush.cn` 添加一条 **A 记录**：主机记录 `ui`，记录值指向你的服务器公网 IP；
2. 为 `ui.maplehush.cn` 申请 SSL 证书（或直接复用 `*.maplehush.cn` 泛域名证书），放置于 `/etc/nginx/ssl/ui.maplehush.cn.pem` 与 `.key`（如使用 Let's Encrypt / `acme.sh`，确保已配好自动续期）。

### 3. 新建 Nginx 站点配置（`/etc/nginx/conf.d/ui.maplehush.cn.conf`）

> 同步建议在 `maple-weapp/docs/deploy/ui.maplehush.cn.conf` 留一份归档备份。

```nginx
# 1. HTTP 80：全量 301 重定向至 HTTPS
server {
    listen 80;
    listen [::]:80;
    server_name ui.maplehush.cn;
    return 301 https://ui.maplehush.cn$request_uri;
}

# 2. HTTPS 443：VitePress 纯静态文档站
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name ui.maplehush.cn;

    server_tokens off;

    # SSL 证书路径（按实际路径替换）
    ssl_certificate     /etc/nginx/ssl/ui.maplehush.cn.pem;
    ssl_certificate_key /etc/nginx/ssl/ui.maplehush.cn.key;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;
    ssl_session_cache   shared:SSL:10m;
    ssl_session_timeout 10m;

    root /var/www/maple-weapp-docs;
    index index.html;

    # Gzip 压缩
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 5;
    gzip_min_length 1024;
    gzip_types
        text/plain
        text/css
        application/json
        application/javascript
        text/xml
        application/xml
        image/svg+xml;

    # VitePress 带内容哈希的静态资源：1 年不可变强缓存
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable" always;
        access_log off;
    }

    # 图标、sitemap、robots：7 天缓存
    location ~* \.(?:svg|ico|xml|txt|png|webp|woff2)$ {
        expires 7d;
        add_header Cache-Control "public, max-age=604800" always;
        access_log off;
    }

    # HTML 路由：匹配 VitePress cleanUrls: true，禁止强缓存确保发版即时生效
    location / {
        try_files $uri $uri.html $uri/ =404;

        add_header Cache-Control "no-cache" always;
        add_header X-Content-Type-Options "nosniff" always;
        add_header X-Frame-Options "SAMEORIGIN" always;
        add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    }

    # 禁止访问隐藏文件
    location ~ /\. {
        deny all;
        access_log off;
        log_not_found off;
    }

    # 命中 VitePress 404 页面
    error_page 404 /404.html;
    location = /404.html {
        internal;
        add_header Cache-Control "no-cache" always;
    }
}
```

校验并重载 Nginx：

```bash
sudo nginx -t && sudo nginx -s reload
```

---

## 二、 配置专用 SSH 部署密钥与 GitHub Secrets

### 1. 在服务器生成专用部署密钥（仅用于 CI 推静态文件）

```bash
ssh-keygen -t ed25519 -C "github-actions-maple-weapp-docs" -f ~/.ssh/maple_docs_deploy -N ""
cat ~/.ssh/maple_docs_deploy.pub >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys

# 查看私钥内容（复制完整输出，包含 BEGIN 和 END 行）
cat ~/.ssh/maple_docs_deploy
```

### 2. 在 GitHub 仓库配置 Secrets

打开 GitHub 仓库 **`maple-weapp` → Settings → Secrets and variables → Actions → New repository secret**，依次添加以下 5 个变量：

| Secret 名称 | 示例值 | 说明 |
| :--- | :--- | :--- |
| `DEPLOY_HOST` | `1.2.3.4` 或 `ui.maplehush.cn` | 服务器公网 IP 或域名 |
| `DEPLOY_PORT` | `22` | SSH 端口（若改过非默认端口请填实际值） |
| `DEPLOY_USER` | `ubuntu` / `root` | 拥有 `/var/www/maple-weapp-docs` 写权限的登录用户 |
| `DEPLOY_SSH_KEY` | `-----BEGIN OPENSSH PRIVATE KEY----- ...` | 上一步生成的 `maple_docs_deploy` 私钥全文 |
| `DEPLOY_PATH` | `/var/www/maple-weapp-docs` | 服务器静态站点根目录 |

---

## 三、 GitHub Actions 自动部署流水线

在 `maple-weapp/` 仓库新建 `.github/workflows/deploy-docs.yml`：

* **精准路径过滤**：仅当 `docs/**`、`src/**/README.md`、`src/styles/**`、`src/icon/font.scss`、`src/icon/icons.config.json` 或工作流本身变更推送到 `main` 时触发，改组件纯 TS 逻辑不浪费构建时间；
* **支持手动触发**：保留 `workflow_dispatch`，随时可在 GitHub Actions 页面一键重发；
* **零白屏原子同步**：使用 `rsync -avz --delete-after`，先传完所有新文件再清理旧哈希资源。

```yaml
name: Deploy Docs to ui.maplehush.cn

on:
  push:
    branches:
      - main
    paths:
      - 'docs/**'
      - 'src/**/README.md'
      - 'src/styles/**'
      - 'src/icon/font.scss'
      - 'src/icon/icons.config.json'
      - '.github/workflows/deploy-docs.yml'
  workflow_dispatch:

concurrency:
  group: deploy-docs-production
  cancel-in-progress: true

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
          cache-dependency-path: docs/package-lock.json

      - name: Install docs dependencies
        run: npm --prefix docs ci

      - name: Sync & build VitePress docs
        run: npm --prefix docs run build

      - name: Setup SSH agent
        uses: webfactory/ssh-agent@v0.9.0
        with:
          ssh-private-key: ${{ secrets.DEPLOY_SSH_KEY }}

      - name: Add server to known_hosts
        run: |
          mkdir -p ~/.ssh
          ssh-keyscan -p "${{ secrets.DEPLOY_PORT }}" -H "${{ secrets.DEPLOY_HOST }}" >> ~/.ssh/known_hosts

      - name: Deploy static files via rsync
        run: |
          rsync -avz --delete-after \
            -e "ssh -p ${{ secrets.DEPLOY_PORT }}" \
            docs/.vitepress/dist/ \
            "${{ secrets.DEPLOY_USER }}@${{ secrets.DEPLOY_HOST }}:${{ secrets.DEPLOY_PATH }}/"
```

---

## 四、 仓库生态收口（2 处轻量更新）

### 1. 更新 `maple-weapp/package.json`

补充正式文档站 `homepage` 字段（下次发布 npm 版本时，npm 官网右侧会自动展示 `ui.maplehush.cn` 入口）：

```json
{
  "homepage": "https://ui.maplehush.cn"
}
```

### 2. 更新 `maple-weapp/README.md`

在顶部简介处补充官方文档站直达链接：

```markdown
- **官方文档与在线交互预览**：[https://ui.maplehush.cn](https://ui.maplehush.cn)
- **主题工坊**：[https://ui.maplehush.cn/studio/](https://ui.maplehush.cn/studio/)
```

---

## 五、 推送上线与最终验收清单

将 `docs/` 与 `.github/workflows/deploy-docs.yml` 合并推送至 `main` 分支：

```bash
git add .
git commit -m "feat(docs): 上线 maple-weapp 官方 Web 文档站与自动部署流水线"
git push origin main
```

在 GitHub 仓库 **Actions** 页面确认 `Deploy Docs to ui.maplehush.cn` 变绿后，访问 `https://ui.maplehush.cn` 完成最终验收：

* [ ] **HTTPS 与重定向**：访问 `http://ui.maplehush.cn` 自动 301 跳转至 `https://ui.maplehush.cn`，锁标正常；
* [ ] **无后缀直刷**：直接刷新 `https://ui.maplehush.cn/components/button` 与 `/guide/quickstart` 均返回 `200`，无 404；
* [ ] **资源缓存与 SEO**：打开 F12 Network 确认 `/assets/*` 命中 `max-age=31536000, immutable`；访问 `/sitemap.xml` 与不存在路径（命中 404 页）均正常；
* [ ] **全站交互闭环**：抽查首页、主题工坊、`⌘K` 搜索、以及 6 大分类下的组件手机模拟器交互与弹层限位，确认与本地预览 100% 一致。