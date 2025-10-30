# 前端面试博客网站 - 项目配置说明

## 1. 技术栈选择

### 1.1 核心技术栈

- **包管理器**: pnpm - 高性能的npm替代品，支持monorepo
- **构建工具**: Vite - 快速的前端构建工具，支持热模块替换
- **编程语言**: TypeScript - 提供类型安全的JavaScript
- **状态管理**: Pinia - Vue的现代状态管理库
- **UI框架**: Element Plus - 企业级UI组件库
- **路由**: Vue Router - Vue的官方路由库
- **HTTP客户端**: Axios - 用于API请求

### 1.2 辅助工具

- **ESLint**: 代码检查工具
- **Prettier**: 代码格式化工具
- **vite-plugin-pages**: 基于文件系统的路由生成
- **vite-plugin-components**: 按需导入组件

## 2. 项目结构

```
frontend-interview-blog-vue/
├── public/                 # 静态资源
├── src/                    # 源代码
│   ├── api/                # API请求
│   ├── assets/             # 资源文件
│   │   ├── images/         # 图片资源
│   │   ├── styles/         # 样式文件
│   ├── components/         # 公共组件
│   │   ├── common/         # 通用组件
│   │   ├── layout/         # 布局组件
│   ├── composables/        # 组合式API
│   ├── hooks/              # 自定义钩子
│   ├── pages/              # 页面组件
│   │   ├── index.vue       # 首页
│   │   ├── core-knowledge/ # 核心知识页面
│   │   ├── interview-questions/ # 面试题解页面
│   │   ├── project-packaging/ # 项目包装页面
│   │   ├── ai-recommendation/ # AI推荐页面
│   ├── router/             # 路由配置
│   ├── stores/             # Pinia状态管理
│   ├── types/              # TypeScript类型定义
│   ├── utils/              # 工具函数
│   ├── App.vue             # 根组件
│   ├── main.ts             # 入口文件
│   ├── env.d.ts            # 环境变量类型定义
├── .eslintrc.js            # ESLint配置
├── .prettierrc.js          # Prettier配置
├── index.html              # HTML入口
├── package.json            # 项目依赖
├── tsconfig.json           # TypeScript配置
├── tsconfig.node.json      # TypeScript配置（Node）
├── vite.config.ts          # Vite配置
```

## 3. 核心依赖配置

### 3.1 package.json

```json
{
  "name": "frontend-interview-blog-vue",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vue-tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@element-plus/icons-vue": "^2.3.1",
    "axios": "^1.6.8",
    "element-plus": "^2.6.1",
    "pinia": "^2.1.7",
    "prismjs": "^1.29.0",
    "vue": "^3.4.21",
    "vue-router": "^4.3.0"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0.4",
    "eslint": "^8.57.0",
    "eslint-plugin-vue": "^9.23.0",
    "prettier": "^3.2.5",
    "typescript": "^5.2.2",
    "vite": "^5.2.0",
    "vite-plugin-components": "^0.26.0",
    "vite-plugin-pages": "^0.32.1",
    "vue-tsc": "^2.0.6"
  }
}
```

## 4. Vite配置

### 4.1 vite.config.ts

```typescript
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import Pages from "vite-plugin-pages";
import Components from "vite-plugin-components";
import { ElementPlusResolver } from "unplugin-vue-components/resolvers";

export default defineConfig({
  plugins: [
    vue(),
    Pages(), // 基于文件系统的路由生成
    Components({
      resolvers: [ElementPlusResolver()], // 自动导入Element Plus组件
    }),
  ],
  resolve: {
    alias: {
      "@": "/src", // 设置@为src目录的别名
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/assets/styles/styles" as *;`, // 全局导入样式
      },
    },
  },
  server: {
    port: 3000, // 开发服务器端口
    open: true, // 自动打开浏览器
  },
});
```

## 5. TypeScript配置

### 5.1 tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020", // 编译目标
    "useDefineDefine": false,
    "lib": ["ES2020", "DOM", "DOM.Iterable"], // 包含的库
    "module": "ESNext", // 模块系统
    "skipLibCheck": true, // 跳过库检查

    /* Bundler mode */
    "moduleResolution": "bundler", // 模块解析方式
    "allowImportingTsExtensions": true, // 允许导入.ts文件
    "resolveJsonModule": true, // 解析JSON模块
    "isolatedModules": true, // 孤立模块
    "noEmit": true, // 不输出文件
    "jsx": "preserve", // JSX处理方式

    /* Linting */
    "strict": true, // 严格模式
    "noUnusedLocals": true, // 不允许未使用的局部变量
    "noUnusedParameters": true, // 不允许未使用的参数
    "noFallthroughCasesInSwitch": true, // 不允许switch语句中的fallthrough

    /* Path aliases */
    "baseUrl": ".", // 基础URL
    "paths": {
      "@/*": ["src/*"] // 路径别名
    }
  },
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.tsx", "src/**/*.vue"], // 包含的文件
  "references": [{ "path": "./tsconfig.node.json" }] // 引用的配置文件
}
```

### 5.2 tsconfig.node.json

```json
{
  "compilerOptions": {
    "composite": true, // 复合项目
    "skipLibCheck": true, // 跳过库检查
    "module": "ESNext", // 模块系统
    "moduleResolution": "bundler", // 模块解析方式
    "allowSyntheticDefaultImports": true, // 允许合成默认导入
    "strict": true // 严格模式
  },
  "include": ["vite.config.ts"] // 包含的文件
}
```

## 6. 应用入口配置

### 6.1 src/main.ts

```typescript
import { createApp } from "vue";
import { createPinia } from "pinia";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import { router } from "./router";
import App from "./App.vue";

// 创建应用实例
const app = createApp(App);

// 安装插件
app.use(createPinia()); // 状态管理
app.use(router); // 路由
app.use(ElementPlus); // UI组件库

// 挂载应用
app.mount("#app");
```

## 7. 路由配置

### 7.1 src/router/index.ts

```typescript
import { createRouter, createWebHistory } from "vue-router";
import Home from "@/pages/index.vue";
import CoreKnowledge from "@/pages/core-knowledge/index.vue";
import InterviewQuestions from "@/pages/interview-questions/index.vue";
import ProjectPackaging from "@/pages/project-packaging/index.vue";
import AiRecommendation from "@/pages/ai-recommendation/index.vue";

export const routes = [
  {
    path: "/",
    name: "home",
    component: Home,
  },
  {
    path: "/core-knowledge",
    name: "core-knowledge",
    component: CoreKnowledge,
  },
  {
    path: "/interview-questions",
    name: "interview-questions",
    component: InterviewQuestions,
  },
  {
    path: "/project-packaging",
    name: "project-packaging",
    component: ProjectPackaging,
  },
  {
    path: "/ai-recommendation",
    name: "ai-recommendation",
    component: AiRecommendation,
  },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});
```

## 8. Pinia状态管理配置

### 8.1 主题状态管理 (src/stores/themeStore.ts)

```typescript
import { defineStore } from "pinia";

interface ThemeState {
  isDarkMode: boolean;
}

export const useThemeStore = defineStore("theme", {
  state: (): ThemeState => ({
    isDarkMode:
      localStorage.getItem("theme") === "dark" ||
      (!localStorage.getItem("theme") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches),
  }),
  actions: {
    toggleTheme() {
      this.isDarkMode = !this.isDarkMode;
      localStorage.setItem("theme", this.isDarkMode ? "dark" : "light");
      document.documentElement.classList.toggle("dark", this.isDarkMode);
    },
    initTheme() {
      document.documentElement.classList.toggle("dark", this.isDarkMode);
    },
  },
});
```

### 8.2 面试题状态管理 (src/stores/interviewStore.ts)

```typescript
import { defineStore } from "pinia";

interface InterviewQuestion {
  id: string;
  title: string;
  category: string;
  content: string;
  answer: string;
  codeExample?: string;
  codeLanguage?: string;
}

interface InterviewState {
  questions: InterviewQuestion[];
  loading: boolean;
  expandedQuestionIds: string[];
}

export const useInterviewStore = defineStore("interview", {
  state: (): InterviewState => ({
    questions: [],
    loading: false,
    expandedQuestionIds: [],
  }),
  actions: {
    async fetchQuestions() {
      // 实现获取面试题的逻辑
    },
    toggleQuestionExpansion(id: string) {
      // 实现切换面试题展开/收起的逻辑
    },
    isQuestionExpanded(id: string): boolean {
      // 实现判断面试题是否展开的逻辑
    },
    async loadMoreQuestions() {
      // 实现加载更多面试题的逻辑
    },
  },
});
```

### 8.3 AI推荐状态管理 (src/stores/aiRecommendationStore.ts)

```typescript
import { defineStore } from "pinia";

interface AiRecommendationState {
  formData: {
    experience: string;
    level: string;
    companyType: string;
    frameworks: string[];
    focusAreas: string[];
  };
  recommendations: {
    questions: {
      id: string;
      title: string;
      category: string;
      content: string;
      answer: string;
    }[];
    plan: string[];
  };
  loading: boolean;
  showResults: boolean;
}

export const useAiRecommendationStore = defineStore("aiRecommendation", {
  state: (): AiRecommendationState => ({
    formData: {
      experience: "3-5",
      level: "senior",
      companyType: "internet",
      frameworks: [],
      focusAreas: [],
    },
    recommendations: {
      questions: [],
      plan: [],
    },
    loading: false,
    showResults: false,
  }),
  actions: {
    updateFormData(data: Partial<AiRecommendationState["formData"]>) {
      // 实现更新表单数据的逻辑
    },
    toggleFramework(framework: string) {
      // 实现切换技术栈的逻辑
    },
    toggleFocusArea(area: string) {
      // 实现切换关注领域的逻辑
    },
    async generateRecommendations() {
      // 实现生成推荐的逻辑
    },
    resetForm() {
      // 实现重置表单的逻辑
    },
  },
});
```

## 9. 开发和构建命令

### 9.1 开发环境

```bash
pnpm dev
```

### 9.2 构建生产版本

```bash
pnpm build
```

### 9.3 预览生产版本

```bash
pnpm preview
```

## 10. 项目启动流程

1. 安装依赖

```bash
pnpm install
```

2. 启动开发服务器

```bash
pnpm dev
```

3. 访问 http://localhost:3000 查看网站

## 11. 总结

本项目采用了现代化的前端技术栈，包括pnpm、Vite、TypeScript、Pinia和Element Plus，实现了一个功能完整的前端面试博客网站。项目配置注重性能优化、代码质量和开发效率，提供了良好的开发体验和用户体验。

通过Vite的快速构建、TypeScript的类型安全、Pinia的状态管理和Element Plus的组件库，项目具有良好的可维护性和可扩展性，可以轻松应对未来的功能扩展和性能优化需求。
