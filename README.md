# 星野の秘密基地 (Hoshino's Secret Base)

一个充满二次元风格的可爱个人博客，由 React 19 + Express + Gemini AI 驱动。

## 功能特性

- **文章系统** — 支持分类、标签、搜索、排序（最新/热门/最多点赞），支持置顶文章
- **AI 看板娘评论** — 读者留言后，名为「星野」的 Gemini AI 看板娘会自动回复，语气傲娇可爱
- **AI 聊天室** — 与星野进行一对一对话，聊动漫、编程、绘画，提供温暖的陪伴
- **插画画廊** — 展示原创插画作品，支持点赞
- **时光轴** — 个人成长时间线展示
- **管理后台** — 登录后可对文章和评论进行 CRUD 管理，查看站点统计数据
- **毛玻璃 UI** — 采用 Glassmorphism 设计风格，粉紫渐变背景，支持亮色/暗色主题切换
- **可爱交互** — 点击粒子特效、颜文字快捷输入、代码块一键复制等

## 技术栈

| 类别 | 技术 |
|------|------|
| 前端框架 | React 19 + TypeScript |
| 样式方案 | TailwindCSS 4 |
| 构建工具 | Vite 6 |
| 图标库 | Lucide React |
| 动画 | Motion (Framer Motion) |
| 后端 | Express.js |
| AI | Google Gemini API (gemini-3.5-flash) |
| 服务端打包 | esbuild |

## 项目结构

```
web/
├── src/
│   ├── App.tsx          # 主应用组件（前端全部逻辑）
│   ├── main.tsx         # React 入口
│   ├── types.ts         # TypeScript 类型定义
│   └── index.css        # 全局样式 + TailwindCSS
├── public/
│   └── assets/images/   # 静态图片资源
├── server.ts            # Express 后端（API 路由 + 数据库）
├── schema.sql           # 数据库建表参考（项目内使用内存数据库）
├── index.html           # HTML 入口
├── vite.config.ts       # Vite 配置
├── tsconfig.json        # TypeScript 配置
├── .env.example         # 环境变量示例
└── package.json
```

## 快速开始

### 环境要求

- [Node.js](https://nodejs.org/) >= 18
- 一个 [Google Gemini API Key](https://aistudio.google.com/apikey)

### 本地运行

```bash
# 1. 克隆项目
git clone https://github.com/fengyanweb/xingyeblog.git
cd web

# 2. 安装依赖
npm install

# 3. 配置环境变量
# 复制 .env.example 为 .env.local，并填入你的 Gemini API Key
cp .env.example .env.local
# 编辑 .env.local，将 GEMINI_API_KEY 设为你的真实 Key

# 4. 启动开发服务器
npm run dev
```

启动后访问 http://localhost:3000

> **注意：** 如果不配置 `GEMINI_API_KEY`，博客的 AI 看板娘回复和 AI 聊天室功能将不可用，但其他功能（文章浏览、评论、画廊等）正常运行。

### 生产环境构建

```bash
# 构建前端 + 打包后端
npm run build

# 启动生产服务
npm start
```

## 可用脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器（前后端一体化，端口 3000） |
| `npm run build` | 构建前端 + 打包后端为 `dist/server.cjs` |
| `npm start` | 运行生产构建后的服务 |
| `npm run lint` | TypeScript 类型检查 |
| `npm run clean` | 清理构建产物 |

## API 接口

### 公开接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/articles` | 获取文章列表（支持 `?category=&tag=&search=&sortBy=`） |
| GET | `/api/articles/:id` | 获取文章详情（自动增加阅读量） |
| POST | `/api/articles/:id/like` | 点赞文章 |
| POST | `/api/articles/:id/favorite` | 收藏文章 |
| GET | `/api/articles/:id/comments` | 获取文章评论 |
| POST | `/api/articles/:id/comments` | 发表评论（可选 `enableAiReply` 触发 AI 回复） |
| GET | `/api/timeline` | 获取时光轴数据 |
| GET | `/api/gallery` | 获取画廊数据 |
| POST | `/api/gallery/:id/like` | 点赞画廊图片 |
| POST | `/api/ai-chat` | AI 聊天（发送对话消息数组） |

### 管理后台接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/admin/login` | 管理员登录 |
| POST | `/api/admin/articles` | 创建文章 |
| PUT | `/api/admin/articles/:id` | 更新文章 |
| DELETE | `/api/admin/articles/:id` | 删除文章 |
| GET | `/api/admin/comments` | 获取所有评论 |
| DELETE | `/api/admin/comments/:id` | 删除评论 |
| GET | `/api/admin/stats` | 获取站点统计数据 |

> 管理后台默认密码：`hoshino2026`，可在 `server.ts` 中修改。

## 关于 AI 看板娘「星野」

星野 (Hoshino) 是一个 19 岁元气满满的二次元全栈程序员兼插画博主，喜欢草莓苏打和猫咪。她的性格设定通过 Gemini API 的 System Instruction 注入，说话带有 `nya`、`desu` 等可爱的口癖和丰富的颜文字。

## 许可

本项目基于 Apache-2.0 许可开源。