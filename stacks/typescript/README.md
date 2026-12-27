# TypeScript 技术栈标准

> **当前状态**：稳定标准（Node CLI / 后端服务 / 工具库）——已通过首个真实项目（`cortex` M1）完整开发、重构与排障闭环验证，核心边界机制已回流至本标准与 CI 活样例并通过验证（Web 前端形态尚未纳入验证，不在当前背书范围内）。
> **当前验证基线**：Node.js 26 Active LTS（`>=26.13.1`）/ `ES2025`（随 Active LTS 滚动升级时，同步更新活样例与本行基线；下方原则层与具体版本号解耦）。

面向 **Active LTS Node.js ESM** 的最小 TypeScript 工程下限，适用于工具库、CLI、后端服务与 AI Agent 编排项目。

活样例（CI 持续验证）：[examples/typescript-minimal/](../../examples/typescript-minimal/)

---

## 1. 强制下限（默认工具链）

| 能力 | 默认选择 | 为什么选它 | 反转条件（何时调整） |
| :--- | :--- | :--- | :--- |
| 包管理 | `pnpm`（`package.json` 固定 `packageManager`） | 严格依赖隔离（防止幽灵依赖）、磁盘占用小、锁文件确定性好 | 团队或运行环境强制要求 `npm` / `bun` |
| 类型检查与核心纯度 | `typescript`（严格模式 + `tsconfig.core.json`） | 主配置守住类型安全；`tsconfig.core.json` 以 `"rootDir": "src/core"` + `"types": []` 编译器白名单将 `src/core/` 锁死在纯 ECMAScript 与核心目录模块图内，无需维护易漏的黑名单 | 严格类型检查为栈底线无反转条件；单包 `tsconfig.core.json` 边界在项目超 15–20 源文件或需多层 DAG 校验时按 [ADR-0004](../../DECISIONS.md) 升格为独立 `core` 子包 |
| 运行时类型定义 | `@types/node`（主版本对齐 `engines.node` 最低 LTS） | 防止类型检查放行高于最低支持运行时的 API，避免本地通过而目标环境运行失败 | 提升声明支持的最低 Node LTS 版本时同步升级 |
| Lint + 格式化 + 导入边界 | `@biomejs/biome` | 单一工具替代 ESLint + Prettier，并通过极简 `overrides` 禁止 `src/core/**` 导入 `node:*`、`process` 与外部包 | 强依赖某项 Biome 尚未提供的框架专用规则，或需要完整模块图 DAG 校验时 |
| 测试运行器与基础能力 | Node 运行时原生标准库（`node:test`、CLI 参数解析、环境变量解析、`fetch` 等） | 优先利用运行时内置能力将依赖树压到极简，降低供应链与升级维护税 | 原生能力明显不足（如复杂 DOM/组件测试需 `vitest`）时按需引入 |

---

## 2. 边界不变量与默认目录约定

**机器强制不变量（由 `pnpm check` 自动门禁守住）**：
- 依赖方向恒为 **外层适配 / 框架层 → 纯核心层**，禁止纯核心层使用运行时全局 IO 或导入 `src/core/` 之外的本地文件与未批准外部包。单包项目采用 **`tsconfig.core.json`（`"rootDir": "src/core"` + 纯 ECMAScript `lib` + `"types": []`）+ Biome 外部包封杀规则**零依赖兜底（放行 `src/core/` 内部子目录相对导入）；仅当确需成熟的标准格式解析或纯算法库（须纯计算、零 IO、优先零传递依赖）时，经项目 ADR 记录后可在具体项目的 `biome.json` 中对该包显式白名单放行（`src/core/` 自身源码仍持续受 `tsconfig.core.json` 约束，第三方包内部纯度由 ADR 人工审查把关）。

**默认工程约定（随版本/设计评审对齐）**：
- `engines.node`、CI `node-version`、`@types/node` 主版本与 `tsconfig.target` 四者对齐同一当前 Active LTS。
- CLI 入口直接判定优先采用运行时原生能力（当前基线使用 `import.meta.main`，避免脆弱的 `argv[1]` 路径字符串比对）。
- 可预期的领域错误优先使用显式联合类型（如 `Result<T, E>`）表达，避免把异常当作常规控制流（性能敏感热路径可按需豁免，并在 ADR 记录理由）。

**默认目录约定（无强约定框架约束时推荐）**：

```text
src/
  core/        # 纯业务逻辑与领域不变量（零 IO、零框架依赖）
  adapters/    # CLI、HTTP、文件、数据库、外部 API 等外部副作用边界层
  index.ts     # 显式对外出口
tests/         # 单元测试与适配器边界测试（引入集成测试时宜按目录分离）
```

> 若项目使用强约定框架（如 Next.js `app/`）或采用 Monorepo 多包布局，服从框架或子包的物理目录结构，不强搬目录名，只守住上面的**单向依赖不变量**。

---

## 3. 必开编译器选项

以下严格项属于不可妥协的默认底线：

- `"target"` 与 `"lib"` 均与当前验证基线 LTS 对齐（当前为 `"ES2025"`，避免 Node 项目隐式混入 DOM 全局类型）；`tsconfig.core.json` 单独锁定 `"rootDir": "src/core"` 与 `"types": []`
- `"strict": true`
- `"noUncheckedIndexedAccess": true`（强制处理数组/字典下标可能为 `undefined`）
- `"exactOptionalPropertyTypes": true`（区分“属性省略”与“显式传 `undefined`”；若内部入参本身无需区分两者——如承接校验器或 CLI 解析器的 `T | undefined`——直接显式声明 `foo?: T | undefined` 避免适配层条件展开样板）
- `"verbatimModuleSyntax": true`（强制明确 `import type`，避免运行期残留空导入）
- `"types": ["node"]`（主配置显式声明全局类型，对齐 TypeScript 6/7 默认不自动注入 `@types/*` 的行为）
- `"module": "NodeNext"` + `"moduleResolution": "NodeNext"`（严格对齐 Node 原生 ESM 语义）

---

## 4. 统一验证门禁

每个 TypeScript 项目必须暴露单条 `pnpm check` 命令，依次执行：

1. 静态检查与格式校验（`pnpm lint`）
2. 严格类型与核心层纯度检查（`pnpm typecheck`，含 `tsconfig.core.json`）
3. 构建与可离线复现的单测/边界测试（`pnpm build && pnpm test`；含外部依赖的集成测试另设 `pnpm test:integration` / `pnpm check:all`，涉路径与文件系统的测试须在 CI 覆盖跨平台矩阵）

## 5. 明确不包含（留给具体项目或未来 modules/）

- 不默认绑定 Web 框架（Express / Fastify / Hono / Next.js）
- 不默认绑定 ORM、数据库或日志库
- 不默认附带打包器（纯 Node 库/服务优先原生 `tsc` 输出；仅当需要单文件分发或前端构建时再按需接入）
