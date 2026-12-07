# typescript-minimal

[stacks/typescript](../../stacks/typescript/README.md) 标准的最小可运行参考实现。

## 它演示了什么

1. **核心与边界分离（机械门禁兜底）**：
   - [src/core/project-name.ts](src/core/project-name.ts) 是纯函数领域核心，零 IO、零外部依赖，通过显式 [Result](src/core/result.ts) 类型表达可预期错误，并由 [biome.json](biome.json) `overrides` 强制拦截 `node:*`、`process`、`../adapters/**` 与 `../index.js`。
   - [src/adapters/cli.ts](src/adapters/cli.ts) 是极薄的命令行适配器，通过注入 `CliIo` 隔离 `stdout`/`stderr`，让边界层同样可单测。
2. **下限检查收敛为单条命令**：`pnpm check` 一次性跑完 Biome 检查、严格 TypeScript 类型检查、构建与测试。

## 运行与验证

```bash
pnpm install
pnpm check
node dist/adapters/cli.js "My New Project"
```
