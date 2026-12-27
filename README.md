# blueprint

一套**可演进、可组合、可验证**的工程蓝图库：用极少的硬约束守住工程下限，为每个技术栈提供清晰的归宿，并用 CI 跑通的活样例替文档作证。

> 它**不是**大而全的一次性脚手架，也**不是**脱离代码空谈的规范合集。

## 为什么做它

- **下限靠机器，上限留余地**：能用类型、依赖边界、Linter、测试和 CI 强制检查的，不靠散文文档和注释口头约定。
- **复杂度只能隔离，不能消灭**：好的结构把外部副作用与易变依赖（IO、框架、第三方 SDK）限制在适配器边界内，保护核心逻辑清晰可测。
- **活样例高于空标准**：任何技术栈标准或模块，都必须附带可运行的参考实现，并由本仓库 CI 持续验证，防止标准与代码漂移。
- **公开内核 + 本地覆写**：仓库里只放经得起客观工程推敲的公共内核；本机路径、私人习惯等个人偏好通过 `*.local.*` / 私有覆写层叠加，不污染公共标准。

## 仓库结构（四层正交）

| 目录 | 角色 | 收录门槛 |
| :--- | :--- | :--- |
| [kernel/](kernel/) | 语言无关的工程内核、成熟度档位（`prototype` / `production`）与治理模板 | 跨语言、跨业务长期稳定的底层规则 |
| [stacks/](stacks/) | 各技术栈的标准归宿（一栈一标准） | 至少被 1 个真实项目使用，并配套 CI 绿灯的活样例 |
| [modules/](modules/) | 正交、可插拔、可拔除的通用能力模块 | 遵循**三次法则**：同一能力在 2–3 个真实项目中重复出现后再抽离 |
| [examples/](examples/) | 为标准作证的最小可运行参考实现 | 必须接入 [.github/workflows/ci.yml](.github/workflows/ci.yml) 且全量通过 |

## 快速开始

### 1. 给任意新项目套用治理内核（语言无关）

按需从 [kernel/templates/](kernel/templates/) 复制最小治理骨架到你的项目根目录：

- `CONTEXT.md`：项目定位、范围边界、明确“不做什么”与核心不变量。
- `DECISIONS.md`：记录关键权衡、否决方案与**反转条件（Trigger）**。
- `AGENTS.md`：人与 AI 协作时的硬约束、边界和验证标准。

然后对照 [kernel/profiles.md](kernel/profiles.md) 选择当前成熟度档位（`prototype` 或 `production`）。

### 2. 参考某个技术栈的标准与活样例

当前已稳定的首个技术栈：

- **TypeScript（稳定 · Node CLI / 后端服务 / 工具库）**：见 [stacks/typescript/README.md](stacks/typescript/README.md) 与可运行样例 [examples/typescript-minimal/](examples/typescript-minimal/)（Web 前端形态暂未纳入验证）。

本地验证样例：

```bash
cd examples/typescript-minimal
pnpm install
pnpm check
```

## 适合谁 / 不适合谁

- **适合**：希望在多项目与 AI 协作中守住架构边界、沉淀可复用技术栈标准、并允许标准随认知持续演进的个人或小团队。
- **不适合**：寻找“一键生成带完整登录/后台/ORM/部署全家桶”的开箱即用业务模板的人。

## 演进路线与决策

- 路线图与待纳入技术栈（如 `Python`、`Rust`）：见 [ROADMAP.md](ROADMAP.md)
- 本仓库自身的关键架构决策与反转条件：见 [DECISIONS.md](DECISIONS.md)

## License

[MIT](LICENSE)
