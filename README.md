# Remotion Effects

用 [Remotion](https://www.remotion.dev/) 写视频特效，在 GitHub Actions 云端渲染，不占本机性能。

## 在线预览

**https://mari0data.github.io/remotion-effects/** — 每次渲染完成后自动更新。

## 本地预览（可选）

```bash
npm install
npm run studio
```

## 云端渲染

1. 在 GitHub 仓库页面打开 **Actions → Render video → Run workflow**。
2. 填参数：
   - `composition`：`AuroraTitle`
   - `props`：覆盖默认 props 的 JSON，如 `{"title":"你好","subtitle":"GitHub Actions 渲染"}`
   - `scale`：`1` = 1080p，`0.5` = 540p（更快）
   - `concurrency`：并行渲染的浏览器数，公开仓库 runner 是 4 核，默认 `4`
   - `duration`：帧数，留空用默认 180 帧（30fps 下 6 秒）
   - `output`：输出路径，默认 `out/video.mp4`
3. 跑完后在运行详情页底部 **Artifacts → rendered-video** 下载 MP4。
   同时工作流会自动把视频提交到 `docs/videos/`，GitHub Pages 预览页随之更新。

## 命令行触发（本机）

```bash
gh workflow run render.yml -f composition=AuroraTitle -f props='{"title":"你好"}'
gh run list --workflow=render.yml
gh run watch <run-id>
gh run download <run-id> -n rendered-video
```

## 结构

- `src/Root.tsx`：注册 Composition
- `src/AuroraTitle.tsx`：极光标题特效（可改参数 / 复制成新特效）
- `.github/workflows/render.yml`：云端渲染工作流
- `docs/`：GitHub Pages 预览页（`index.html` + `videos/` + `videos.json`）
- `scripts/update-preview.py`：渲染后更新预览清单
