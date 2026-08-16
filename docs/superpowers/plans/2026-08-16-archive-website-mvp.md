# 《留白修复所》档案站 MVP 实施计划

> **供智能开发代理使用：** 必须使用 `superpowers:subagent-driven-development`（推荐）或 `superpowers:executing-plans`，逐项执行本计划。步骤以复选框（`- [ ]`）标记进度。

**目标：** 制作一个可在本地运行的静态 React 档案网站。玩家从游客档案开始，走向已确认的两种结局之一；全程不要求向真实社交媒体账号发送私信。

**架构：** 使用一个 React 单页应用，以小而明确的进度状态模型驱动流程，并将状态保存到 `localStorage`。剧情内容放在带类型的数据模块中，关卡转场由纯函数校验，每个游戏区域使用职责单一的组件渲染。网站没有服务器、真实用户账号、数据统计或外部 API；唯一输入是网站内的虚构游戏答案。

**技术栈：** Vite、React、TypeScript、CSS、Vitest、React Testing Library、Playwright。

---

## 范围与边界

本计划只实现网站。QQ 群 ZIP、含 EXIF 的证据图片、QQ群相册 RGB 图片和抖音视频属于内容制作交付物，待网站可试玩后另写发布素材计划。剧情唯一的正式依据是 `docs/superpowers/specs/2026-08-16-network-horror-arg-design.md`；`docs/arg-network-horror-brief.md` 是早期参考，不能再覆盖正式设定。

当前工作区还没有应用，也不是 Git 仓库。不要为了执行计划而创建仓库。每项任务结束后，运行列出的检查命令并在本文件勾选完成状态；若用户之后初始化 Git，再补充提交记录。

## 目标文件结构

| 路径 | 职责 |
| --- | --- |
| `package.json` | 开发、构建、单元测试和浏览器测试脚本。 |
| `vite.config.ts` | Vite 与 Vitest 配置。 |
| `playwright.config.ts` | 本地浏览器测试服务与测试配置。 |
| `src/main.tsx` | 应用入口。 |
| `src/App.tsx` | 路由选择及游戏区域组合。 |
| `src/game/types.ts` | 共用的路线、阶段和持久化进度类型。 |
| `src/game/progress.ts` | 纯校验、解锁与本地存储辅助函数。 |
| `src/game/content.ts` | 所有固定谜题答案、剧情文本和档案数据。 |
| `src/components/SiteShell.tsx` | 页头、阶段指示、档案导航与重置控制。 |
| `src/components/GuestArchive.tsx` | 公开文件标记、站内聊天、登录表单与发送文字损坏效果。 |
| `src/components/ArchiveHome.tsx` | 已登录后的日常记录、粉丝留言与技术交流群记录。 |
| `src/components/MemoryLock.tsx` | 三条记忆线索和组合口令关卡。 |
| `src/components/FinalGate.tsx` | 解锁记忆后的 `KEEP_FRAME_0` 校验。 |
| `src/components/RouteChoice.tsx` | 已恢复聊天动画与两张等权重选择卡。 |
| `src/components/Ending.tsx` | “复位”与“补全”结局。 |
| `src/styles.css` | 响应式档案恐怖视觉系统、交互和减少动态效果的后备样式。 |
| `src/test/setup.ts` | 单元测试的浏览器断言配置。 |
| `src/game/progress.test.ts` | 所有进度关卡和路线选择的单元测试。 |
| `src/components/*.test.tsx` | 游客入口、记忆锁与结局选择的组件测试。 |
| `e2e/player-flow.spec.ts` | 好结局与坏结局路线的浏览器测试。 |

### 任务 1：建立网站工具链并标记正式设定

**文件：**
- 新建：`package.json`
- 新建：`tsconfig.json`
- 新建：`tsconfig.app.json`
- 新建：`tsconfig.node.json`
- 新建：`vite.config.ts`
- 新建：`playwright.config.ts`
- 新建：`index.html`
- 新建：`src/main.tsx`
- 新建：`src/App.tsx`
- 新建：`src/styles.css`
- 新建：`src/test/setup.ts`
- 修改：`docs/arg-network-horror-brief.md`

- [x] **步骤 1：将早期简介标记为已过时**

在标题下紧接着加入下方提示，避免任何人继续按已经废弃的真实私信流程制作：

```markdown
> **Status:** Historical brainstorming reference only. The canonical, approved design is [2026-08-16-network-horror-arg-design.md](superpowers/specs/2026-08-16-network-horror-arg-design.md). In particular, do not require real social-media direct messages; the final choice occurs inside the website after `KEEP_FRAME_0`.
```

- [x] **步骤 2：创建包清单和测试工具配置**

按下方脚本与开发依赖创建 `package.json`。版本范围应与开发机当前使用的 Node LTS 兼容。

```json
{
  "name": "blank-frame-archive",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "@vitejs/plugin-react": "latest",
    "vite": "latest",
    "react": "latest",
    "react-dom": "latest",
    "typescript": "latest",
    "vitest": "latest",
    "jsdom": "latest",
    "@testing-library/react": "latest",
    "@testing-library/jest-dom": "latest",
    "@testing-library/user-event": "latest",
    "@playwright/test": "latest"
  },
  "devDependencies": {}
}
```

按下方内容创建基础配置文件。`tsconfig.app.json` 应使用 `"jsx": "react-jsx"`、`"moduleResolution": "bundler"`、`"strict": true` 和 `"noEmit": true`；`tsconfig.node.json` 应包含供 `vite.config.ts` 与 `playwright.config.ts` 使用的对应 Node 配置；根目录的 `tsconfig.json` 应引用这两个文件。

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
});
```

```ts
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: { baseURL: 'http://127.0.0.1:5173' },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1',
    port: 5173,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-chromium', use: { ...devices['iPhone 13'] } },
  ],
});
```

`src/test/setup.ts` 必须包含：

```ts
import '@testing-library/jest-dom/vitest';
```

- [x] **步骤 3：加入最小可启动应用**

在 `src/main.tsx` 中以 `React.StrictMode` 渲染 `<App />`；`src/App.tsx` 先从这个可见占位内容开始：

```tsx
export default function App() {
  return <main>档案站正在连接</main>;
}
```

在 `index.html` 中设置中文 `lang="zh-CN"` 属性，并从 `main.tsx` 引入 `./styles.css`。

- [x] **步骤 4：安装依赖并验证基础构建**

运行：

```powershell
npm install
npm run build
npm test
```

预期结果：TypeScript 编译成功，Vite 生成 `dist/`，即使尚未有测试文件，Vitest 也应成功退出。

### 任务 2：把游戏进度建模为可测试的纯规则

**文件：**
- 新建：`src/game/types.ts`
- 新建：`src/game/progress.ts`
- 新建：`src/game/progress.test.ts`

- [x] **步骤 1：先编写会失败的规则测试**

在 `src/game/progress.test.ts` 中加入这些核心断言：

```ts
import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PROGRESS,
  chooseRoute,
  canOpenFinalGate,
  unlockArchive,
  unlockFinalGate,
  unlockMemories,
  validateArchiveLogin,
  validateFinalTrigger,
  validateMemoryPassword,
} from './progress';

describe('archive progress rules', () => {
  it('accepts only the fictional archive credentials', () => {
    expect(validateArchiveLogin('archive_07', 'FRAME07')).toBe(true);
    expect(validateArchiveLogin('archive_07', 'frame07')).toBe(false);
  });

  it('does not open final gate until memories are unlocked', () => {
    expect(canOpenFinalGate(DEFAULT_PROGRESS)).toBe(false);
    expect(canOpenFinalGate(unlockMemories(unlockArchive(DEFAULT_PROGRESS)))).toBe(true);
  });

  it('requires the exact final trigger after memory unlock', () => {
    const progress = unlockMemories(unlockArchive(DEFAULT_PROGRESS));
    expect(validateFinalTrigger(progress, 'KEEP_FRAME_0')).toBe(true);
    expect(validateFinalTrigger(progress, 'KEEP FRAME 0')).toBe(false);
    expect(unlockFinalGate(progress).finalGateUnlocked).toBe(true);
  });

  it('locks the selected ending route once chosen', () => {
    const ready = unlockFinalGate(unlockMemories(unlockArchive(DEFAULT_PROGRESS)));
    const selected = chooseRoute(ready, 'reset');
    expect(selected.route).toBe('reset');
    expect(chooseRoute(selected, 'complete').route).toBe('reset');
  });

  it('uses the complete memory phrase exactly', () => {
    expect(validateMemoryPassword('空白不是错误')).toBe(true);
    expect(validateMemoryPassword('空白不是 错误')).toBe(false);
  });
});
```

- [x] **步骤 2：运行测试，确认它会失败**

运行：`npm test -- src/game/progress.test.ts`

预期结果：因 `src/game/progress.ts` 尚不存在而失败。

- [x] **步骤 3：实现共享类型和规则函数**

在 `src/game/types.ts` 中定义这些确切类型：

```ts
export type Route = 'reset' | 'complete';

export interface Progress {
  archiveUnlocked: boolean;
  memoriesUnlocked: boolean;
  finalGateUnlocked: boolean;
  route: Route | null;
}
```

在 `src/game/progress.ts` 中定义 `DEFAULT_PROGRESS`、用于精确匹配 `archive_07` / `FRAME07`、`空白不是错误` 和 `KEEP_FRAME_0` 的校验函数，以及 `unlockArchive`、`unlockMemories`、`unlockFinalGate`、`canOpenFinalGate` 和 `chooseRoute`。`unlockMemories` 必须保留 `archiveUnlocked: true`。只有当 `canOpenFinalGate(progress)` 为真时，`unlockFinalGate` 才能将 `finalGateUnlocked` 设为真。`validateFinalTrigger` 必须调用 `canOpenFinalGate`；当 `route` 已非空或 `finalGateUnlocked` 为假时，`chooseRoute` 必须原样返回进度。

- [x] **步骤 4：验证规则测试通过**

运行：`npm test -- src/game/progress.test.ts`

预期结果：五项测试全部通过。

### 任务 3：加入持久化和档案站外壳

**文件：**
- 修改：`src/game/progress.ts`
- 新建：`src/components/SiteShell.tsx`
- 修改：`src/App.tsx`
- 新建：`src/components/SiteShell.test.tsx`

- [ ] **步骤 1：先编写会失败的外壳和持久化测试**

测试以下行为：当 `localStorage` 中没有值或值格式损坏时，`loadProgress()` 返回 `DEFAULT_PROGRESS`；`saveProgress(progress)` 能完整读写有效的 `Progress`。接着渲染 `<App />`，确认出现标题 `留白修复所 / 修复档案`，并确认已有已解锁状态时，重置按钮可恢复到游客状态。

- [ ] **步骤 2：运行测试，确认它们会失败**

运行：`npm test -- src/components/SiteShell.test.tsx src/game/progress.test.ts`

预期结果：因持久化函数和外壳尚不存在而失败。

- [ ] **步骤 3：实现本地存储和稳定导航**

在 `progress.ts` 中加入 `loadProgress`、`saveProgress` 和 `clearProgress`，只使用 `blank-frame-archive-progress` 这一个键。必须防御性地解析存储 JSON：除非四个字段都具有期望的布尔值、字符串或 `null` 类型，否则返回 `DEFAULT_PROGRESS`。

`SiteShell` 必须根据进度渲染简洁的阶段标签、无剧透导航列表和一个名为 `从头查看档案` 的按钮。其重置处理函数调用 `clearProgress()`，再交由 `App` 重置内存状态。`App` 是唯一持有 `Progress` 状态的组件，并在每次状态变动后使用 `saveProgress` 写入。它的进度回调必须使用纯规则，不能直接修改字段：

```ts
const openArchive = () => setProgress((current) => unlockArchive(current));
const openMemories = () => setProgress((current) => unlockMemories(current));
const openFinalChoice = () => setProgress((current) => unlockFinalGate(current));
const selectRoute = (route: Route) => setProgress((current) => chooseRoute(current, route));
```

- [ ] **步骤 4：验证持久化和外壳行为**

运行：`npm test -- src/components/SiteShell.test.tsx src/game/progress.test.ts`

预期结果：所有测试通过。

### 任务 4：制作游客档案、聊天触发和档案登录

**文件：**
- 新建：`src/game/content.ts`
- 新建：`src/components/GuestArchive.tsx`
- 新建：`src/components/GuestArchive.test.tsx`
- 修改：`src/App.tsx`
- 修改：`src/styles.css`

- [ ] **步骤 1：先编写会失败的游客流程测试**

用 React Testing Library 和 `user-event` 覆盖这些交互：

```tsx
it('returns the encoded archive clue for the exact chat phrase', async () => {
  const user = userEvent.setup();
  render(<GuestArchive onArchiveUnlocked={vi.fn()} />);
  await user.type(screen.getByLabelText('输入记录'), '不要导出原片');
  await user.click(screen.getByRole('button', { name: '发送' }));
  expect(screen.getByText('UVZBSEkwNw==')).toBeInTheDocument();
});

it('unlocks the archive only with archive_07 and FRAME07', async () => {
  const user = userEvent.setup();
  const onArchiveUnlocked = vi.fn();
  render(<GuestArchive onArchiveUnlocked={onArchiveUnlocked} />);
  await user.type(screen.getByLabelText('档案用户名'), 'archive_07');
  await user.type(screen.getByLabelText('档案密码'), 'FRAME07');
  await user.click(screen.getByRole('button', { name: '进入完整档案' }));
  expect(onArchiveUnlocked).toHaveBeenCalledOnce();
});
```

- [ ] **步骤 2：运行游客流程测试，确认它们会失败**

运行：`npm test -- src/components/GuestArchive.test.tsx`

预期结果：因 `GuestArchive` 尚不存在而失败。

- [ ] **步骤 3：实现固定游客内容和安全的模拟聊天**

在 `content.ts` 中放入能拼出 `LEAVEITBLANK` 的公开文件名标记、触发词 `不要导出原片`、回复 `UVZBSEkwNw==`，以及至少八条预先写好的、无敏感信息的噪声或警告回复。正常回复从该列表用 `Math.random()` 随机抽取；不得调用 AI 服务、外部 API，也不得向任何地方发送消息。

按日期顺序渲染源文件标记、站内聊天表单和虚构登录表单。输入完全匹配的触发词时显示编码线索，否则追加一条预写回复。对玩家最新发出的消息，使用仅 CSS 的 `@keyframes` 效果，将可见字符表现成块状噪点。该效果只能是装饰性的：文本仍须可在 DOM 中访问，且答案本身不可被改变。

- [ ] **步骤 4：验证游客区域行为**

运行：`npm test -- src/components/GuestArchive.test.tsx`

预期结果：两项测试通过；错误登录应让用户停留在游客档案，并显示可见的虚构错误信息。

### 任务 5：实现登录后档案和记忆口令关卡

**文件：**
- 新建：`src/components/ArchiveHome.tsx`
- 新建：`src/components/MemoryLock.tsx`
- 新建：`src/components/MemoryLock.test.tsx`
- 修改：`src/App.tsx`
- 修改：`src/styles.css`

- [ ] **步骤 1：先编写会失败的记忆关卡测试**

编写测试，验证三段明确线索都可出现、`空白不是 错误` 会被拒绝，并且只有 `空白不是错误` 才会调用 `onMemoriesUnlocked`：

```tsx
it('unlocks memories only when the three archive fragments are combined exactly', async () => {
  const user = userEvent.setup();
  const onMemoriesUnlocked = vi.fn();
  render(<MemoryLock onMemoriesUnlocked={onMemoriesUnlocked} />);
  await user.type(screen.getByLabelText('记忆口令'), '空白不是错误');
  await user.click(screen.getByRole('button', { name: '校验记忆口令' }));
  expect(onMemoriesUnlocked).toHaveBeenCalledOnce();
});
```

- [ ] **步骤 2：运行测试，确认它们会失败**

运行：`npm test -- src/components/MemoryLock.test.tsx`

预期结果：因档案和记忆组件尚不存在而失败。

- [ ] **步骤 3：实现三种不同的站内线索**

`ArchiveHome` 渲染虚构日常动态、历史粉丝留言和技术交流群记录。必须原样包含主角的三项身份事实：他称其为 `缺损`，从不直接处理原始文件，以及他因童年家庭录像受损而学习修复。

`MemoryLock` 渲染三种独立交互：

```ts
const MEMORY_FRAGMENTS = ['空白', '不是', '错误'] as const;
```

- 日常动态：一个带 `修复前后对齐` 标签的无障碍范围输入；数值为 `50` 时显示 `空白`。
- 历史粉丝留言：一个名为 `查看发送时版本` 的按钮；切换后显示被篡改掉的 `不是`。
- 技术交流群：三个名为 `恢复第 1 条`、`恢复第 2 条`、`恢复第 3 条` 的按钮；按此顺序全部恢复后显示 `错误`。

在其下提供 `记忆口令` 输入框和 `校验记忆口令` 按钮。不得强制玩家完成界面演示后才接受口令：口令才是关卡，演示只是提供公平的推理线索。校验成功时调用 `onMemoriesUnlocked`；失败时显示 `档案拒绝此口令。`。

- [ ] **步骤 4：验证口令关卡**

运行：`npm test -- src/components/MemoryLock.test.tsx`

预期结果：所有记忆关卡测试通过。

### 任务 6：加入终章证据和 `KEEP_FRAME_0` 校验

**文件：**
- 新建：`src/components/FinalGate.tsx`
- 新建：`src/components/FinalGate.test.tsx`
- 修改：`src/game/content.ts`
- 修改：`src/App.tsx`

- [ ] **步骤 1：先编写会失败的终章关卡测试**

测试以下行为：`memoriesUnlocked` 之前终章输入框不存在，之后出现；`KEEP FRAME 0` 会被拒绝；输入 `KEEP_FRAME_0` 时调用 `onFinalUnlocked`。

- [ ] **步骤 2：运行测试，确认它们会失败**

运行：`npm test -- src/components/FinalGate.test.tsx`

预期结果：因 `FinalGate` 尚不存在而失败。

- [ ] **步骤 3：实现终章关卡和 QQ 交接文本**

在已解锁档案中渲染这条记忆日志线索：

```text
色道记录：红色仍保留对象名。
保留操作写作 KEEP；从第 0 帧开始。
命令格式：动作_对象_序号。
```

渲染一条固定且不可点击的提示：`QQ群相册的“窗帘”图片仍留有最后一段对象名。` 它只告诉玩家应查看的位置，不能试图自动化或爬取 QQ。输入框标签必须是 `最终触发词`，并通过 `validateFinalTrigger` 校验。记忆未解锁时必须显示 `记忆档案尚未开放。`，而不能显示输入框。

输入有效时，`FinalGate` 调用 `onFinalUnlocked`；`App` 必须将此回调连接到 `unlockFinalGate`。在 `progress.finalGateUnlocked` 为真之前，不得渲染 `RouteChoice`。

- [ ] **步骤 4：验证终章关卡行为**

运行：`npm test -- src/components/FinalGate.test.tsx`

预期结果：所有测试通过。

### 任务 7：制作不可逆的选择卡和双结局

**文件：**
- 新建：`src/components/RouteChoice.tsx`
- 新建：`src/components/Ending.tsx`
- 新建：`src/components/RouteChoice.test.tsx`
- 修改：`src/App.tsx`
- 修改：`src/styles.css`

- [ ] **步骤 1：先编写会失败的路线选择测试**

断言以下行为：

```tsx
it('opens the reset route from the preserve-blank card', async () => {
  const user = userEvent.setup();
  const onRouteChosen = vi.fn();
  render(<RouteChoice onRouteChosen={onRouteChosen} />);
  await user.click(screen.getByRole('button', { name: '保持空白' }));
  expect(onRouteChosen).toHaveBeenCalledWith('reset');
});

it('opens the completion route from the export card', async () => {
  const user = userEvent.setup();
  const onRouteChosen = vi.fn();
  render(<RouteChoice onRouteChosen={onRouteChosen} />);
  await user.click(screen.getByRole('button', { name: '继续补全' }));
  expect(onRouteChosen).toHaveBeenCalledWith('complete');
});
```

- [ ] **步骤 2：运行路线选择测试，确认它们会失败**

运行：`npm test -- src/components/RouteChoice.test.tsx`

预期结果：因 `RouteChoice` 尚不存在而失败。

- [ ] **步骤 3：实现等权重选择卡和结局文本**

`RouteChoice` 只能在终章关卡成功后出现。它先渲染虚构标题 `连接已恢复`，再用 CSS 透明度或文字替换动画交替显示主角和实体的语句。之后只渲染两张尺寸完全相同的 `<article>` 卡片；两者都不能获得红绿配色提示、更大的尺寸、默认焦点或“推荐”标签。

卡片文字和按钮必须完全一致：

| 卡片来源 | 文本 | 按钮 | 路线 |
| --- | --- | --- | --- |
| 原账号主记录 | 不要再导出。第 0 帧的空白不是错误。 | `保持空白` | `reset` |
| 异常模仿记录 | 已经找到缺失部分。完成最后一次导出。 | `继续补全` | `complete` |

在卡片前显示 `此操作将开始一条不可逆的档案处理流程。`，并提供一个 `返回记录` 按钮来隐藏卡片但不改变进度。选择路线时交给 `chooseRoute` 处理；路线被选定后，在用户明确重置全部本地进度前，不得再展示另一张卡。

`Ending` 必须分别渲染 `reset` 与 `complete` 的结局区域，并使用已确认的结局事实：复位保留缺损、主角存活、事件的虚构记录消失；补全使实体完全成形并替换虚构数字痕迹。两个结局都要以明确安全提示收尾：真实玩家不会失去记忆、账号或文件。

- [ ] **步骤 4：验证选择和结局行为**

运行：`npm test -- src/components/RouteChoice.test.tsx src/game/progress.test.ts`

预期结果：所有测试通过，其中包括禁止覆盖已选路线的测试。

### 任务 8：完成响应式视觉处理并验证完整玩家路径

**文件：**
- 修改：`src/styles.css`
- 新建：`e2e/player-flow.spec.ts`
- 修改：`playwright.config.ts`

- [ ] **步骤 1：先编写会失败的双结局浏览器测试**

创建端到端测试，走完网站内关卡并断言各自的结局：

```ts
import { expect, test } from '@playwright/test';

async function unlockToChoice(page: import('@playwright/test').Page) {
  await page.getByLabel('档案用户名').fill('archive_07');
  await page.getByLabel('档案密码').fill('FRAME07');
  await page.getByRole('button', { name: '进入完整档案' }).click();
  await page.getByLabel('记忆口令').fill('空白不是错误');
  await page.getByRole('button', { name: '校验记忆口令' }).click();
  await page.getByLabel('最终触发词').fill('KEEP_FRAME_0');
  await page.getByRole('button', { name: '校验最终触发词' }).click();
}

test('can reach reset ending', async ({ page }) => {
  await page.goto('/');
  await unlockToChoice(page);
  await page.getByRole('button', { name: '保持空白' }).click();
  await expect(page.getByText('复位完成')).toBeVisible();
});

test('can reach completion ending', async ({ page }) => {
  await page.goto('/');
  await unlockToChoice(page);
  await page.getByRole('button', { name: '继续补全' }).click();
  await expect(page.getByText('修复完成')).toBeVisible();
});
```

- [ ] **步骤 2：运行浏览器测试，确认配置完成前它们会失败**

运行：`npm run test:e2e`

预期结果：在 `playwright.config.ts` 启动 Vite 开发服务器且终章界面存在之前，测试应失败。

- [ ] **步骤 3：加入克制的档案视觉风格和动态无障碍支持**

用 `styles.css` 实现信息密度适中的桌面档案布局和单栏移动端布局，确保文本对比度可读、键盘焦点可见、按钮和卡片尺寸稳定。底色采用中性纸张色与炭黑色，红色只克制地用于失败消息指示；不得使用渐变、漂浮装饰图形，也不得只凭颜色区分好坏路线。

为所有闪烁、替换和连接动画加入这段减少动态效果的后备样式：

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
```

为 Playwright 配置 `webServer: { command: 'npm run dev -- --host 127.0.0.1', port: 5173, reuseExistingServer: !process.env.CI }` 和一个 Chromium 桌面项目。再加入一个分辨率为 390 x 844 像素的移动端模拟项目。

- [ ] **步骤 4：运行全部验证命令**

运行：

```powershell
npm run build
npm test
npm run test:e2e
```

预期结果：构建、单元测试和两条浏览器路线都通过。再手动检查 390px 和 1440px 视图：所有标签均不溢出或重叠，结局卡片始终等权重，且游戏绝不要求玩家私信真实账号。

## 计划自检

- **设定覆盖：** 游客档案、自动化虚构聊天、档案登录、日常记录、历史留言、技术交流群消息、记忆短语、QQ RGB 交接、最终触发词、站内选择卡、双结局、社交媒体安全边界、本地重开和减少动态效果，均对应任务 3 至 8。ZIP/EXIF 与社交媒体发布素材被有意排除，另列为第二份计划。
- **一致性：** 所有关卡统一使用 `archive_07` / `FRAME07`、`空白不是错误` 和 `KEEP_FRAME_0`；所有路线代码统一使用 `reset` 和 `complete`。`archiveUnlocked`、`memoriesUnlocked` 与 `finalGateUnlocked` 均只能由对应的命名纯规则函数设置。
- **无占位项：** 没有任务使用“以后再做”式的实施占位符。本计划之外唯一的非代码工作，已明确限定为后续发布素材计划。
