# SaaS Landing Page - NexusFlow

一个具有现代科技感的SaaS产品着陆页，包含产品特性介绍、定价方案、客户案例等板块。

## 项目结构

```
.
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── src/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── mock.json
│   └── components/
│       ├── Navbar/
│       │   └── index.tsx
│       ├── Hero/
│       │   └── index.tsx
│       ├── Features/
│       │   └── index.tsx
│       ├── Pricing/
│       │   └── index.tsx
│       ├── Testimonials/
│       │   └── index.tsx
│       ├── CTA/
│       │   └── index.tsx
│       └── Footer/
│           └── index.tsx
└── README.md
```

## 文件说明

### 根目录文件

- **index.html**: HTML入口文件，包含基本的HTML结构和根节点
- **package.json**: 项目依赖和脚本配置
- **postcss.config.js**: PostCSS配置文件，用于Tailwind CSS处理
- **tailwind.config.js**: Tailwind CSS配置文件，定义了自定义颜色和动画
- **tsconfig.json**: TypeScript配置文件
- **tsconfig.node.json**: Node.js环境下的TypeScript配置
- **vite.config.ts**: Vite构建工具配置文件
- **README.md**: 项目说明文档

### src/ 目录

- **App.tsx**: 主应用组件，整合所有页面组件
- **index.css**: 全局样式文件，包含Tailwind指令和自定义样式类
- **main.tsx**: 应用入口文件
- **mock.json**: 模拟数据文件，包含功能特性、定价方案和客户评价数据

### src/components/ 目录

#### Navbar/
- **index.tsx**: 导航栏组件，包含响应式菜单和品牌标识

#### Hero/
- **index.tsx**: 英雄区域组件，展示产品核心价值和CTA按钮

#### Features/
- **index.tsx**: 产品特性展示组件，以卡片形式展示各项功能

#### Pricing/
- **index.tsx**: 定价方案组件，展示不同套餐选项

#### Testimonials/
- **index.tsx**: 客户评价组件，展示用户反馈

#### CTA/
- **index.tsx**: 行动号召组件，鼓励用户注册试用

#### Footer/
- **index.tsx**: 页脚组件，包含公司信息和链接

## 技术栈

- React 18
- TypeScript
- Tailwind CSS
- Framer Motion (动画效果)
- Lucide React (图标库)

## 运行项目

1. 安装依赖:
   ```bash
   pnpm install
   ```

2. 启动开发服务器:
   ```bash
   pnpm run dev
   ```

3. 构建生产版本:
   ```bash
   pnpm run build
   ```

## 设计特点

- 现代科技感设计，使用渐变色彩和玻璃态效果
- 响应式布局，适配各种屏幕尺寸
- 流畅的交互动画效果
- 清晰的信息架构和视觉层次
- 深色主题为主，突出科技感