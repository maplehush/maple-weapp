# 发布流程

起点：已经在 `develop` 分支完成开发。后续在 `main` 分支打标签、创建 Release 和发布 npm 包。

**develop 提交并推送 → 合并到 main → main 打标签并推送 → 创建 GitHub Release → 发布 npm**

以下命令在项目根目录执行，每一步成功后再继续。版本号以 `2.1.0` 为例；该版本已经发布，下次请替换为新的版本号。

## 1. 在 develop 提交并推送代码

先确认本次版本号已更新到根目录和 `docs/` 的 `package.json`、对应锁文件，以及界面版本展示；在 `docs/changelog.md` 补充更新内容。

检查通过后提交：

```powershell
git switch develop
npm run check
npm run build
npm run docs:build

git status --short
git add -A
git commit -m "chore(release): v2.1.0"
git push origin develop
```

提交前确认 `git status` 中都是本次要发布的文件。

## 2. 合并到 main 并推送

```powershell
git switch main
git pull --ff-only origin main
git merge --ff-only develop
git push origin main
```

此时本地和远程的 `main`、`develop` 应为同一份代码。若快进合并失败，先处理分支差异、重新检查，再继续发布。

## 3. 在 main 打标签并推送

```powershell
git tag v2.1.0
git push origin v2.1.0
```

标签对应当前 `main` 的发布提交。已经发布的标签不要覆盖。

## 4. 创建 GitHub Release

打开 [创建 Release 页面](https://github.com/maplehush/maple-weapp/releases/new)：

1. 选择刚推送的标签 `v2.1.0`。
2. 标题填写 `v2.1.0`，说明填写本次更新内容。
3. 正式版不勾选预发布，设为最新版本，点击 **Publish release**。

## 5. 在 main 发布 npm 包

确认 npm 登录账号正确，然后发布：

```powershell
npm whoami
npm publish --access public --tag latest --registry https://registry.npmjs.org/
```

未登录时先执行 `npm login`。如果提示浏览器验证，在已登录的 Chrome 中打开终端给出的链接并完成验证。

项目已配置发布前自动构建，`npm publish` 会自动打包并上传，**无需单独执行 `npm pack`**。

## 6. 确认发布结果

```powershell
npm view maple-weapp@2.1.0 version --registry https://registry.npmjs.org/
npm dist-tag ls maple-weapp --registry https://registry.npmjs.org/
```

查询到 `2.1.0`，并且 `latest` 指向 `2.1.0`；npm 页面显示 **Published**，本次发布完成。如果显示 **Validating**，等待审核，不要重复发布同一版本。

用户即可安装：

```powershell
npm install maple-weapp@2.1.0
```

发布完成后，需要继续开发时再切回 `develop`：

```powershell
git switch develop
```
