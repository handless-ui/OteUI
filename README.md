<p align="center">
  <img src="./docs/assets/img/home.png" alt="OteUI 文档站" width="100%">
</p>

<h1 align="center">OteUI</h1>

<p align="center">
  <b>写一次，每块屏幕都好看。</b><br>
  基于 Vue 3 的跨端组件库，自带一套克制的默认主题。
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/oteui"><img src="https://img.shields.io/npm/v/oteui.svg" alt="Version"></a>
  <a href="https://zxl20070701.github.io/toolbox/#/npm-download?packages=oteui&interval=7"><img src="https://img.shields.io/npm/dm/oteui.svg" alt="Downloads"></a>
  <a href="https://github.com/handless-ui/OteUI"><img alt="GitHub stars" src="https://img.shields.io/github/stars/handless-ui/OteUI?style=social"></a>
  <img src="https://img.shields.io/badge/Vue-3-42b883" alt="Vue 3">
</p>

---

## 它是什么

跨端项目最难处理的不是组件不够多，而是「同一套交互，在 H5、WebView 和桌面容器里长得不一样」。

`OteUI` 在无头内核之上提供一层 `Ote*` 前缀组件与一套默认主题：装上即可获得统一的开关、单选与多选，视觉收敛、不留作者痕迹；需要定制时，也只需要覆盖几条状态类，而不是推倒重建。

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OteSwitch } from "oteui";

const on = ref(true);
</script>

<template>
    <ote-switch v-model="on" />
</template>
```

## 特点

- **开箱即用**：安装后引入组件与主题样式，立刻拥有可用的控件，不用先写一版皮肤。
- **默认主题克制**：圆角、间距、选中态统一收敛，不抢产品本身的视觉。
- **跨端一致**：只依赖 Vue 运行时与标准 DOM，在浏览器、WebView、Electron / Tauri 容器中渲染一致。
- **可完全接管**：基于无头内核实现，行为逻辑独立于视觉；用几条 CSS 变量或状态类即可换成自己的设计。
- **TypeScript**：提供类型声明，`v-model` 类型可推导。

## 安装

```bash
npm install --save oteui
```

## 快速上手

```js
import { createApp } from "vue";
import OteUI from "oteui";
import "oteui/dist/index.css";

createApp(App).use(OteUI).mount("#app");
```

> 别忘了引入 `oteui/dist/index.css`。按需引入只减少 JS 体积，样式文件仍需单独引入一次。

按需使用：

```vue
<script setup lang="ts">
import { OteSwitch } from "oteui";
</script>
```

或直接引用单组件：

```js
import OteSwitch from "oteui/src/components/Switch";
```

## 文档

文档站包含每个组件的**可交互 demo、属性表、渲染结构与默认主题覆盖示例**，并按访问方式自动选择运行时：本地（`file://`、`localhost`）直接用仓库里的构建产物与 `node_modules`，线上（GitHub Pages 等）自动走 CDN（unpkg，失败时依次回退 jsdelivr、npmmirror）。因此 `docs/` 可以单独发布，本地打开也不需要联网。

改文档在 `apis/`（见 [`apis/README.md`](./apis/README.md)），本地预览 `npm run docs:dev` 后打开 <http://localhost:20001/docs/>。

**入口： [`docs/index.html`](https://handless-ui.github.io/OteUI/)**

| 组件 | 文档 | 说明 |
| --- | --- | --- |
| Switch | [开关](https://handless-ui.github.io/OteUI/components/switch.html) | 两个互斥状态间切换，默认主题为 40 × 24 轨道（开为蓝、关为灰） |
| RadioGroup / Radio | [单选](https://handless-ui.github.io/OteUI/components/radio.html) | 一组互斥选项，整行卡片式选中态 |
| CheckGroup / Check | [多选](https://handless-ui.github.io/OteUI/components/check.html) | 字符串数组，选中项增减 |

指南：[安装与引入](https://handless-ui.github.io/OteUI/guide/installation.html) · [主题定制](https://handless-ui.github.io/OteUI/guide/theme.html) · [更新日志](https://handless-ui.github.io/OteUI/guide/changelog.html)

<p align="center">
  <img src="./docs/assets/img/switch.png" alt="Switch 组件文档页" width="100%">
</p>

## 生态

OteUI 的内核来自同作者的 [`vue-handless-ui`](https://github.com/handless-ui/vue-handless-ui)：先有零样式的交互层，再在其上长出默认主题。React 版本见 [`react-handless-ui`](https://github.com/handless-ui/react-handless-ui)。

## License

MIT License

Copyright (c) [zxl20070701](https://zxl20070701.github.io/notebook/home.html) 走一步，再走一步
