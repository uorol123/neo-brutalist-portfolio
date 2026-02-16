# 新极作品集

一个基于 Vue 3 的新野兽主义风格作品集落地页 - 粗犷几何形状、酸性绿配色、动感排版、滚动动画和完整的暗色/亮色主题切换。

## 设计理念

**反 AI 美学**：拒绝千篇一律的蓝紫渐变、毛玻璃效果和柔和阴影。拥抱：
- 原始粗犷的 3px 实线黑色边框
- 硬阴影（无模糊效果）
- 酸性绿 (#CCFF00) 点缀在纯粹单色上
- 动感排版，字母逐一动画
- 非对称 Bento 网格布局
- 无限滚动文字横幅
- 拒绝圆角（除完整圆形外）

## 技术栈

| 技术 | 用途 |
|------|------|
| **Vue 3** | Composition API + `<script setup>` |
| **Vite** | 快速开发服务器 |
| **Tailwind CSS** | 原子化样式 |
| **GSAP** | 高性能动画（ScrollTrigger） |
| **Lenis** | 平滑滚动体验 |
| **VueUse** | 实用工具集 |

## 字体系统

| 角色 | 字体 | 风格 |
|------|------|-------|
| 标题 | Anton | 粗体、冲击力、紧凑 |
| 副标题 | Syne | 几何、独特 |
| 正文 | IBM Plex Sans | 清晰、易读 |
| 代码/强调 | Space Mono | 技术感 |

## 配色方案

```css
/* 主色 */
--acid-green: #CCFF00      /* 酸性绿 - 品牌色 */
--pure-black: #000000      /* 纯黑 - 暗色模式背景 */
--off-white: #F5F5F0       /* 米白 - 亮色模式背景 */
--deep-black: #0A0A0A      /* 深黑 - 主要文本 */
--safety-orange: #FF6B00   /* 安全橙 - 次要强调色 */
```

## 项目结构

```
vue-project/
├── index.html                 # 入口 HTML
├── package.json              # 依赖配置
├── vite.config.js            # Vite 配置
├── tailwind.config.js        # Tailwind 配置
├── postcss.config.js         # PostCSS 配置
├── README.md                 # 项目说明
└── src/
    ├── main.js               # 应用入口
    ├── App.vue               # 根组件
    ├── components/           # 组件目录
    │   ├── TheHeader.vue         # 固定顶部导航
    │   ├── TheHero.vue           # 动感排版首屏
    │   ├── TheMarquee.vue        # 无限滚动横幅
    │   ├── ProjectCard.vue       # 粗犷项目卡片
    │   ├── TheAbout.vue          # 统计 + 关于
    │   ├── TheContact.vue        # 巨大邮箱 CTA
    │   ├── TheFooter.vue         # 极简页脚
    │   └── ThemeSwitcher.vue     # 主题切换器
    ├── composables/          # 组合式函数
    │   ├── useCustomCursor.js    # 自定义光标
    │   ├── useKineticText.js     # 文字动画
    │   ├── useSmoothScroll.js    # 平滑滚动
    │   ├── useTheme.js           # 主题管理
    │   ├── useMouseParallax.js   # 鼠标视差
    │   └── useMagneticButton.js  # 磁力按钮
    ├── styles/
    │   └── main.css          # Tailwind + 自定义样式
    └── data/
        └── projects.js       # 项目数据
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 **http://localhost:5173**

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 核心功能

### 1. 主题切换系统

三种模式无缝切换：
- **暗色模式** - 深黑背景 + 酸性绿强调
- **亮色模式** - 米白背景 + 黑色边框
- **跟随系统** - 自动匹配系统偏好

主题偏好自动保存到本地存储。

### 2. 动感排版

- 首屏标题单词逐个动画入场
- 滚动时标题字母逐一显示
- 无限滚动文字横幅

### 3. 交互动画

| 效果 | 描述 |
|------|------|
| 鼠标视差 | 几何形状跟随鼠标移动 |
| 磁力按钮 | 按钮跟随鼠标轻微移动 |
| 卡片倾斜 | 项目卡片 3D 倾斜效果 |
| 滚动揭示 | 元素滚动时淡入显示 |
| 数字计数 | 统计数字动态增长 |

### 4. 自定义光标

双层光标系统：
- 中心圆点跟随鼠标
- 外围圆圈带延迟跟随
- 悬停交互元素时放大
- 使用混合模式确保在任何背景可见

### 5. 平滑滚动

Lenis 提供的丝滑滚动体验，自动处理锚点链接。

## 响应式设计

完全响应式，支持：

| 设备 | 尺寸 | 适配 |
|------|------|------|
| 手机 | 320px+ | 单列布局，汉堡菜单 |
| 平板 | 768px+ | 两列网格 |
| 桌面 | 1024px+ | 三列网格 |
| 大屏 | 1440px+ | 最大宽度限制 |

## 浏览器支持

现代浏览器（ES6+）：
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 自定义配置

### 修改主题色

编辑 `tailwind.config.js`:

```js
colors: {
  acid: {
    DEFAULT: '#CCFF00',  // 修改为你喜欢的颜色
  }
}
```

### 修改项目数据

编辑 `src/data/projects.js`:

```js
export const projects = [
  {
    id: 1,
    number: '01',
    title: '你的项目标题',
    category: 'Web 应用',
    description: '项目描述',
    year: '2024',
    tags: ['Vue.js', 'Tailwind'],
    color: '#CCFF00',
  }
]
```

### 添加新页面

1. 在 `src/components/` 创建组件
2. 在 `src/App.vue` 中导入并使用

## 性能优化

- ✅ 按需导入 Vue 组合式 API
- ✅ GSAP ScrollTrigger 懒加载动画
- ✅ 图片懒加载（如需要）
- ✅ 生产环境自动压缩

## 部署

### Vercel

```bash
npm run build
# 将 dist 目录部署到 Vercel
```

### Netlify

```bash
npm run build
# 将 dist 目录部署到 Netlify
```

### 传统服务器

```bash
npm run build
# 上传 dist 目录内容到服务器
```

## 常见问题

### Q: 如何禁用自定义光标？

编辑 `src/App.vue`，注释掉 `useCustomCursor()` 行。

### Q: 如何更改动画速度？

在各个组件中调整 `duration` 参数（单位：秒）。

### Q: 亮色模式下卡片看不清？

检查 `src/styles/main.css` 中的 `.card-raw` 样式定义。

## 许可证

MIT License

---

基于 Vue 3 + Tailwind CSS 构建
设计：新野兽主义 / 反 AI 美学
