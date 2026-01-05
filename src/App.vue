<script setup lang="ts">
import { AccessibilityToolbar } from "./index";
import { sessionStorageStrategy } from "./storage";

const options = {
  storage: sessionStorageStrategy,
  helpPath: "https://example.com/help",
};
</script>

<template>
  <div class="demo-app">
    <header>
      <h1>Vue Accessibility Plugin Demo</h1>
    </header>

    <main>
      <section>
        <h2>功能说明</h2>
        <p>
          这是一个无障碍辅助工具插件的演示页面。点击右上角的"无障碍"按钮打开工具栏。
        </p>

        <h3>支持的功能</h3>
        <ul>
          <li><strong>放大/缩小</strong> - 调整页面缩放比例</li>
          <li><strong>高对比度</strong> - 黑底白字模式</li>
          <li><strong>纯文本</strong> - 移除装饰性元素</li>
          <li><strong>大鼠标</strong> - 增大鼠标光标</li>
          <li><strong>辅助线</strong> - 跟随鼠标的十字参考线</li>
          <li><strong>大字幕</strong> - 悬停时显示大字号提示</li>
          <li><strong>指读</strong> - 悬停时朗读内容</li>
          <li><strong>连读</strong> - 从悬停位置连续朗读</li>
        </ul>
      </section>

      <section>
        <h3>测试区域</h3>
        <p>将鼠标悬停在此段落上测试大字幕和语音功能。</p>
        <a href="#">这是一个链接</a>
        <button type="button">这是一个按钮</button>
        <input type="text" placeholder="输入框测试" />
      </section>
    </main>

    <AccessibilityToolbar :options="options" />
  </div>
</template>

<style>
.demo-app {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: system-ui, -apple-system, sans-serif;
}

header {
  margin-bottom: 30px;
}

section {
  margin-bottom: 30px;
}

h1 {
  color: #1677ff;
}

h2,
h3 {
  color: #333;
}

ul {
  line-height: 1.8;
}

button {
  padding: 8px 16px;
  margin: 0 10px;
  cursor: pointer;
}

input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>
