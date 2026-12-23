# 止损买 Mac（mac-buying-guide）

终结买 Mac 精神内耗的静态决策与研究网站，基于 **2026 年 12 月** Apple 中国大陆官网（`apple.com.cn`）在售产品线、价格阶梯与总拥有成本（TCO）核验。

- **线上地址**：https://wanqing.wang/mac-buying-guide/
- **GitHub 仓库**：https://github.com/wwq0327/mac-buying-guide

## 项目文档
- [`RESEARCH_PLAN.md`](./RESEARCH_PLAN.md) — 研究方法对比、7 大研究模块与自我审定记录
- [`RESEARCH_REPORT.md`](./RESEARCH_REPORT.md) — 2026-12 核验数据、五大定量判断与八类画像最优解
- [`DESIGN.md`](./DESIGN.md) — 阳极氧化铝精密工作台设计规范与色板/字体 token

## 功能亮点
1. **第 0 关：换机闸门** — 先判断你到底需不需要换机，把“不买”作为一等公民结论
2. **5 题交互决策器** — 按真实负载、本地大模型需求、外出频率、现有外设与预算帽实时推荐并跳转详情页
3. **防滑坡账本游标尺** — 可视化展示从旧机 ¥0 到 Mac Studio / 双机 / 旗舰的加价阶梯与「迪德罗购物车」叠加税
4. **本地大模型 vs 云端 API 算账器** — 直观计算多花的内存预算够订阅几年云端旗舰模型
5. **八类典型画像独立详情页** — `/picks/[slug]/`，含完整 TCO 账本、平替、升级触发条件与官方链接

## 本地命令

```bash
pnpm install
pnpm dev
pnpm check && pnpm typecheck && pnpm build
BASE_PATH=/mac-buying-guide pnpm build
```

## 部署
推送至 `main` 分支即自动触发 `.github/workflows/deploy.yml` 构建并发布到 GitHub Pages。
