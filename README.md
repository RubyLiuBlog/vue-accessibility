# Vue Accessibility Plugin

一个功能全面的 Vue 3 无障碍插件，提供视觉辅助、语音合成和导航功能，帮助构建更具包容性的 Web 应用。

[![npm version](https://img.shields.io/npm/v/vue-accessibility-plugin.svg)](https://www.npmjs.com/package/vue-accessibility-plugin)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## ✨ 功能特性

- 🔍 **页面缩放** - 放大/缩小页面内容，支持自定义缩放范围
- 🎨 **高对比度模式** - 提高视觉对比度，改善可读性
- 📝 **纯文本模式** - 简化页面视觉，专注于文本内容
- 🖱️ **大光标** - 放大鼠标指针，更易于追踪
- 📖 **阅读辅助线** - 跟随鼠标的水平辅助线，帮助阅读
- 💬 **大字提示** - 放大显示元素的 title/alt 属性内容
- 🔊 **语音朗读** - 支持点读和连续朗读模式
- 🎛️ **语音控制** - 可调节音量和语速
- ⌨️ **快捷键支持** - 完整的键盘快捷键配置
- 💾 **状态持久化** - 支持多种存储策略
- 🎯 **Headless 模式** - 可完全自定义 UI

## 📦 安装

```bash
# npm
npm install vue-accessibility-plugin

# yarn
yarn add vue-accessibility-plugin

# pnpm
pnpm add vue-accessibility-plugin
```

## 🚀 快速开始

### 基础用法（带 UI 工具栏）

```typescript
// main.ts
import { createApp } from "vue";
import App from "./App.vue";
import AccessibilityPlugin from "vue-accessibility-plugin";
import "vue-accessibility-plugin/style.css";

const app = createApp(App);

app.use(AccessibilityPlugin, {
  // 可选配置
});

app.mount("#app");
```

在模板中使用工具栏组件：

```vue
<template>
  <div>
    <!-- 你的应用内容 -->
    <AccessibilityToolbar />
  </div>
</template>
```

### Headless 模式（自定义 UI）

```typescript
import {
  useAccessibility,
  localStorageStrategy,
} from "vue-accessibility-plugin";

const {
  state,
  zoomIn,
  zoomOut,
  toggleHighContrast,
  toggleContinuousRead,
  reset,
} = useAccessibility({
  storage: localStorageStrategy,
});
```

## ⚙️ 配置选项

```typescript
interface PluginOptions {
  /** 状态持久化存储策略 */
  storage?: StorageStrategy;
  /** 快捷键配置 */
  hotkeys?: HotkeyConfig;
  /** 语音合成配置 */
  speech?: SpeechConfig;
  /** 目标元素配置 */
  targets?: TargetsConfig;
  /** 回调函数 */
  callbacks?: CallbacksConfig;
  /** 帮助页面路径 */
  helpPath?: string;
  /** 存储键前缀 */
  storageKey?: string;
  /** 初始缩放级别 */
  initialZoom?: number;
  /** 初始语音音量 (0-1) */
  initialVolume?: number;
  /** 初始语速 (0.5-2) */
  initialRate?: number;
  /** 工具栏挂载目标 */
  teleportTo?: string;
  /** z-index 层级 */
  zIndex?: number;
}
```

### 存储策略

插件提供多种内置存储策略：

```typescript
import {
  localStorageStrategy, // 持久化存储（跨会话）
  sessionStorageStrategy, // 会话存储
  memoryStorageStrategy, // 内存存储（刷新后丢失）
  noopStorageStrategy, // 不存储
} from "vue-accessibility-plugin";

app.use(AccessibilityPlugin, {
  storage: localStorageStrategy,
});
```

你也可以实现自定义存储策略：

```typescript
const customStorage: StorageStrategy = {
  get(key: string): string | null {
    // 自定义获取逻辑
  },
  set(key: string, value: string): void {
    // 自定义存储逻辑
  },
  remove(key: string): void {
    // 自定义删除逻辑
  },
};
```

### 快捷键配置

默认快捷键映射：

| 功能       | 快捷键    |
| ---------- | --------- |
| 切换工具栏 | `Alt + A` |
| 放大       | `Alt + =` |
| 缩小       | `Alt + -` |
| 高对比度   | `Alt + C` |
| 纯文本模式 | `Alt + T` |
| 大光标     | `Alt + M` |
| 阅读辅助线 | `Alt + G` |
| 大字提示   | `Alt + L` |
| 点读模式   | `Alt + S` |
| 连续朗读   | `Alt + R` |
| 停止朗读   | `Escape`  |
| 重置       | `Alt + X` |

自定义快捷键：

```typescript
app.use(AccessibilityPlugin, {
  hotkeys: {
    toggleToolbar: "Alt+KeyA",
    zoomIn: "Control+Equal",
    zoomOut: "Control+Minus",
    // ... 其他快捷键
  },
});
```

### 语音配置

```typescript
app.use(AccessibilityPlugin, {
  speech: {
    lang: "zh-CN", // 语言
    pitch: 1, // 音调
    voiceIndex: -1, // 语音索引（-1 为默认）
  },
  initialVolume: 0.7, // 初始音量
  initialRate: 1, // 初始语速
});
```

### 回调函数

```typescript
app.use(AccessibilityPlugin, {
  callbacks: {
    onStateChange: (state) => {
      console.log("状态变更:", state);
    },
    onZoomChange: (zoom) => {
      console.log("缩放级别:", zoom);
    },
    onSpeechToggle: (mode) => {
      console.log("语音模式:", mode);
    },
    onFeatureToggle: (feature, enabled) => {
      console.log(`${feature}: ${enabled}`);
    },
  },
});
```

## 📚 Composables API

### useAccessibility

主要的 composable，提供完整的无障碍功能：

```typescript
const {
  // 状态
  state,
  isInitialized,

  // 缩放
  currentZoom,
  zoomPercentage,
  canZoomIn,
  canZoomOut,
  zoomIn,
  zoomOut,
  setZoom,
  resetZoom,

  // 语音
  speechMode,
  speechVolume,
  speechRate,
  isReading,
  isMuted,
  speak,
  stopSpeech,
  toggleSingleRead,
  toggleContinuousRead,
  setVolume,
  setRate,
  toggleMute,

  // 视觉辅助
  highContrastEnabled,
  textOnlyEnabled,
  largeCursorEnabled,
  toggleHighContrast,
  toggleTextOnly,
  toggleLargeCursor,

  // 阅读辅助线
  readingGuideEnabled,
  toggleReadingGuide,

  // 大字提示
  largeTooltipEnabled,
  toggleLargeTooltip,

  // 工具栏
  toolbarVisible,
  toggleToolbar,
  showToolbar,
  hideToolbar,

  // 导航
  goHome,
  goBack,
  goForward,
  openHelp,

  // 通用
  reset,
  saveState,
  init,
} = useAccessibility(options);
```

### 其他 Composables

| Composable        | 描述           |
| ----------------- | -------------- |
| `useZoom`         | 页面缩放功能   |
| `useSpeech`       | 语音合成功能   |
| `useVisualAid`    | 视觉辅助功能   |
| `useReadingGuide` | 阅读辅助线功能 |
| `useLargeTooltip` | 大字提示功能   |
| `useStorage`      | 存储管理       |
| `useKeyboard`     | 键盘快捷键     |

## 🧩 组件

| 组件                   | 描述           |
| ---------------------- | -------------- |
| `AccessibilityToolbar` | 主工具栏组件   |
| `AccessibilityTrigger` | 工具栏触发按钮 |
| `ReadingGuide`         | 阅读辅助线组件 |
| `LargeTooltip`         | 大字提示组件   |

### 图标组件

插件导出所有内置图标组件，可单独使用：

```typescript
import {
  IconZoomIn,
  IconZoomOut,
  IconHome,
  IconHighContrast,
  IconLargeCursor,
  IconReadingGuide,
  IconTextOnly,
  IconLargeTooltip,
  IconVolume,
  IconMute,
  IconPointReading,
  IconContinuousReading,
  IconSpeechRate,
  IconReset,
  IconHelp,
  IconClose,
} from "vue-accessibility-plugin";
```

## 🎨 样式自定义

插件使用 CSS 变量，可轻松自定义主题：

```css
:root {
  /* 工具栏颜色 */
  --a11y-toolbar-bg: #1a1a2e;
  --a11y-toolbar-text: #ffffff;
  --a11y-toolbar-accent: #4f46e5;

  /* 按钮样式 */
  --a11y-button-hover-bg: rgba(255, 255, 255, 0.1);
  --a11y-button-active-bg: rgba(79, 70, 229, 0.3);

  /* 阅读辅助线 */
  --a11y-reading-guide-color: rgba(255, 215, 0, 0.3);
  --a11y-reading-guide-height: 30px;

  /* 大字提示 */
  --a11y-tooltip-bg: #000000;
  --a11y-tooltip-text: #ffffff;
  --a11y-tooltip-font-size: 18px;
}
```

## 🔧 开发

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览构建结果
pnpm preview
```

## 📄 类型导出

```typescript
export type {
  StorageStrategy,
  SpeechMode,
  AccessibilityState,
  HotkeyConfig,
  SpeechConfig,
  TargetsConfig,
  CallbacksConfig,
  PluginOptions,
  UseAccessibilityReturn,
  UseZoomOptions,
  UseSpeechOptions,
  UseVisualAidOptions,
  UseReadingGuideOptions,
  UseLargeTooltipOptions,
  UseKeyboardOptions,
};
```

## 🌐 浏览器支持

- Chrome >= 60
- Firefox >= 55
- Safari >= 12
- Edge >= 79

> 注意：语音合成功能依赖 Web Speech API，部分浏览器可能不支持或支持有限。

## 📝 License

[MIT](./LICENSE)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！
