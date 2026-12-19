# mac-buying-guide

## 目标
基于官方规格、价格阶梯与真实瓶颈分析，终结 Mac 选购精神内耗，提供可交互决策与可核验依据的静态选购指南网站。

## 技术栈
- Astro 5 + TypeScript（strict）+ 原生 CSS
- 包管理器：pnpm（Node `>=22`）
- 部署：GitHub Actions → GitHub Pages（通过 `BASE_PATH` 兼容子路径）

## 命名选择记录
对比候选名：`mac-buying-guide`（语义最直白，覆盖研究与选购指南）、`mac-decision-lab`（偏抽象）、`mac-calm-buy`（有梗但 URL 可读性较弱）。选定 `mac-buying-guide`。

## 启动方式
- 开发：`pnpm dev`
- 检查与构建：`pnpm check && pnpm typecheck && pnpm build`
- 子路径构建：`BASE_PATH=/mac-buying-guide pnpm build`
- 预览：`pnpm preview`

## 部署信息
- 线上规范地址：`https://wanqing.wang/mac-buying-guide/`
- 仓库地址：`https://github.com/wwq0327/mac-buying-guide`
- `BASE_PATH`：`/mac-buying-guide`（由 `.github/workflows/deploy.yml` 自动传入）

## 关键文档
- `RESEARCH_PLAN.md` — 研究方案、方案对比与自我审定记录
- `RESEARCH_REPORT.md` — 联网核验后的资料、对比判断与最优方案定稿
- `DESIGN.md` — 视觉设计与页面信息架构方案
