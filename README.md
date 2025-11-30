# React SPA INP 性能演示项目

这是一个基于 React 的单页应用（SPA）演示项目，用于展示 SPA 的核心概念和优势。

## 项目简介

本项目是一个任务管理系统（TaskFlow），展示了单页应用的关键特性：

- **客户端路由**：使用自定义的 `usePath` 和 `useNavigate` 实现页面切换，无需整页刷新
- **状态保持**：侧边栏等共享组件在页面切换时保持状态
- **流畅体验**：页面切换无闪烁，提供类似原生应用的体验

## 技术栈

- **React 18**：UI 框架
- **TypeScript**：类型安全
- **Vite**：构建工具和开发服务器
- **Tailwind CSS**：样式框架
- **Radix UI**：无障碍 UI 组件库

## 项目结构

```
react-spa-inp-performance-demo/
├── src/
│   ├── widgets/        # 基础 UI 组件（按钮、输入框、表格等）
│   ├── components/     # 业务组件（侧边栏、顶部栏、布局等）
│   ├── icons/          # 图标组件
│   ├── utils/          # 工具函数
│   ├── data/           # 数据文件
│   ├── pages/          # 页面组件
│   │   ├── login.tsx   # 登录页
│   │   ├── tasks.tsx   # 任务列表页
│   │   └── settings.tsx # 设置页
│   ├── App.tsx         # 主应用组件
│   ├── main.tsx        # 应用入口
│   └── index.css       # 全局样式
├── index.html          # HTML 模板
├── package.json        # 项目配置
├── vite.config.ts      # Vite 配置
├── tailwind.config.js  # Tailwind 配置
└── tsconfig.json       # TypeScript 配置
```

## 开发

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

### 构建生产版本

```bash
pnpm build
```

## 许可证

MIT
