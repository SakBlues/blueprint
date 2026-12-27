# 演进路线图

本仓库遵循**真实项目驱动**原则：只有在真实项目里真正用上并验证过的标准，才会从“规划中”升级为正式内容。

## 当前阶段（Phase 1）

- [x] 建立 `kernel/` 语言无关内核、成熟度档位（`prototype` / `production`）与治理模板
- [x] 将首个技术栈标准 `stacks/typescript/` 由**候选（验证中）**转正（已完成：Node CLI / 后端服务 / 工具库范围经 `cortex` M1 完整周期验证并回流，按 [stacks/README.md](stacks/README.md) 毕业标准升级为稳定标准；Web 前端形态暂未纳入）
- [x] 落地首个 CI 验证的活样例：`examples/typescript-minimal/`

## 后续技术栈方向（按真实需求陆续接入）

| 栈 | 定位与典型场景 | 计划纳入时机 |
| :--- | :--- | :--- |
| **Python** | AI Agent 实验、自动化工作流、数据处理、脚本工具（候选工具链：`uv` + `ruff` + `pyright` + `pytest`） | 下一个真实 Python / AI 自动化项目启动时 |
| **Rust** | 高性能核心引擎、单文件分发 CLI、底层工具链与基础设施（候选工具链：`cargo` + `clippy -D warnings` + `rustfmt`） | 当出现明确的性能/分发边界需求并落地真实 Rust 项目时 |

## 后续能力方向

- [ ] **Phase 2（正交模块）**：按三次法则，从真实项目中提炼首批 `modules/`（例如：结构化配置加载、容器与发布流水线、AI Agent 工具调用边界）。
- [ ] **Phase 3（模板同步）**：当有 ≥ 2 个稳定栈时，评估引入 `Copier`，支持一键初始化新项目与 `copier update` 平滑同步标准升级。
