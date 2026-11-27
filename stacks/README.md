# stacks/（技术栈归宿）

每当引入一个新的技术栈，这里提供它的**最小默认标准**；如果没有对应目录，就先在真实项目跑通，再把沉淀下来的最小下限写回这里。

> 混合语言项目仅对承担核心构建与维护重心的**主栈**套用完整栈标准；少量辅助脚本或静态预览文件以最小必要检查为准，不强行引入整套第二工具链。

## 已落地技术栈

| 栈 | 适用场景 | 标准文档 | 活样例 |
| :--- | :--- | :--- | :--- |
| **TypeScript** | CLI、后端服务、Web 应用、工具库、AI Agent 编排 | [typescript/README.md](typescript/README.md) | [examples/typescript-minimal](../examples/typescript-minimal/) |

## 规划中的后续技术栈

详见 [ROADMAP.md](../ROADMAP.md)（按真实项目驱动接入，不提前空写）：

- **Python**：AI Agent 实验、自动化工作流、数据处理与脚本
- **Rust**：高性能核心引擎、单文件分发 CLI、底层工具链

## 新增技术栈的准入条件

1. 只定义该栈的**强制下限**（依赖边界、严格检查、测试入口、构建与锁文件），不捆绑具体业务框架。
2. 必须配套 `examples/<stack>-minimal/` 可运行样例，并接入 [.github/workflows/ci.yml](../.github/workflows/ci.yml)。
3. 工具链选择必须写清**适用边界与反转条件**，方便后续随生态变化平滑替换。
