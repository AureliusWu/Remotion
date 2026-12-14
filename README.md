# Remotion 视频生成与渲染联调

<!-- project-badges:start -->
[![Version](https://img.shields.io/github/v/tag/AureliusWu/Remotion?sort=semver&style=flat-square&label=version)](https://github.com/AureliusWu/Remotion/tags) [![Last commit](https://img.shields.io/github/last-commit/AureliusWu/Remotion?style=flat-square)](https://github.com/AureliusWu/Remotion/commits/main)
<!-- project-badges:end -->

用于 Remotion 视频生成、Studio 预览、动画开发和本地渲染验证。`video/` 是唯一 npm 工程根；从该目录使用已提交的 `package-lock.json` 运行 `npm ci`，不要在仓库根目录或作品子目录重复安装。

## 当前作品

- `AiWeekly-Bilibili` / `AiWeekly-Douyin`：AI周报横竖双版，见 [本期说明](docs/AI-WEEKLY-20261030.md)。
- `WeeklyTen-Bilibili` / `WeeklyTen-Douyin`：综合新闻周报，见 [本期说明](docs/WEEKLY-TEN-20261030.md)。
- `DailyTen-Bilibili` / `DailyTen-Douyin`：近期新闻精选，见 [本期说明](docs/DAILY-TEN-20261030.md)。
- `AiHistory30m`：30 分钟 AI 发展史长片，见 `docs/AI-HISTORY-PRODUCTION.md`。
- `PoissonEncounters`：泊松过程科普短片，见 `docs/POISSON-FILM.md`。
- 频率错觉科普短片使用 `FrequencyIllusion-Bilibili` 合成。 [分镜、来源与封面](docs/FREQUENCY-ILLUSION-20261106.md) · [独立科普片工作流](docs/WORKFLOW.md#独立科普片)
- `ChinaGenAiTimeline`：中国生成式 AI 用户规模数据视频，见 `docs/CHINA-GENAI-SOURCES.md`。
- `PelicanRide`：鹈鹕海岸骑行插画动画，见 `docs/PELICAN-RIDE.md`。
- `SmokeTest`：基础渲染与环境联调样例。

## 开发与验证

推荐 Node.js 24 与 CI 保持一致。常规本地验证无需配置账号或投稿凭据。

```powershell
cd video
npm ci
npm run check:environment
npm run dev -- --no-open
```

常用检查：

```powershell
npm run workflow -- check --edition all
npm run workflow -- qa --edition ai-weekly --platform all --quick
npm run workflow -- smoke
```

单合成抽帧示例：`node scripts/verify-composition.mjs SmokeTest --seconds=6 --fps=30 --frames=0,90,179`。从第 0 帧开始计数；空项或越界会在打包前报错，重复帧只渲染一次。默认由 Remotion 管理浏览器；离线环境可用 `--browser-executable=路径` 指向本机可信、兼容的 Chromium 可执行文件。

日常输出位于 `video/out/`，不进入 Git。[CI](.github/workflows/ci.yml) 在 Ubuntu 和 Windows 上检查依赖、静帧和短片导出；这些检查不等于完整成片验收或投稿成功。

合成无损音频测试使用 Python 3.12 和独立的[固定版本依赖](video/scripts/lossless-master-requirements.txt)。
本地配音和投稿适配器的可选路径见[环境变量示例](.env.example)。

统一命令、标准AAC／无损母带／外部Atmos分支及本地与GitHub的验收边界见 [工作流说明](docs/WORKFLOW.md)。

B 站待审核包、人工确认与投稿状态回查见 [B 站投稿工作流](docs/BILIBILI-PUBLISHING.md)。

读书视频用 `npm run book -- 书目 日期 script` 导出口播、分镜和文案，再从实测旁白生成时间轴。 [读书视频工作流](docs/WORKFLOW.md#读书视频)

## AI / 维护者入口

修改前先读 [AGENTS.md](AGENTS.md) 与 [video/AGENTS.md](video/AGENTS.md)。

- 新动画放在 `video/effects/<name>/` 并由 `video/effects/index.tsx` 注册；已有作品保持原目录。
- Remotion / `@remotion/*` 包保持相同精确版本，不为消除告警随意升级或修改上游代码。
- 信息类视频先核原始来源，区分统计期、发布日期与检索日期，不把推算写成事实。
- 工程问题、修复和可复用经验写入 `docs/VIDEO-ENGINEERING-LOG.md`。
- 环境与依赖说明分别见 `docs/ENVIRONMENT.md`、`docs/DEPENDENCIES.md`。
- 预览、静帧、局部导出和完整成片是不同验收层级，未实际导出的成片不能写成已完成。

README 只保留工程入口和当前作品索引；详细脚本、来源、验证报告和制作日志放在 `docs/`。
