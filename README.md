# 智能旅游助手 🗺️

基于 AI 大语言模型的旅游规划平台，支持个性化行程推荐与实时旅游咨询。前后端分离架构，移动端优先设计。

**在线演示：** https://travel-h5.netlify.app/

---

## 功能特性

- 🧭 **智能行程规划** — 输入目的地、预算、天数，AI 自动生成详细行程
- 💬 **实时旅游咨询** — AI 对话问答，即时解答旅游相关问题
- ⚡ **流式响应** — SSE 打字机效果，实时显示 AI 生成内容
- 📱 **移动端适配** — 基于 Vant UI，完全适配手机屏幕
- 🔄 **多模型支持** — 可通过环境变量切换硅基流动 / DeepSeek 等模型提供商

## 技术栈

**后端**

| 类别     | 技术                     |
| -------- | ------------------------ |
| 运行环境 | Node.js (ESM)            |
| 服务框架 | Express.js               |
| AI 集成  | LangChain.js             |
| 流式传输 | SSE (Server-Sent Events) |
| 模型接口 | 硅基流动 / DeepSeek      |

**前端**

| 类别      | 技术                    |
| --------- | ----------------------- |
| 框架      | Vue 3 + Composition API |
| UI 组件库 | Vant 4.x                |
| 状态管理  | Pinia                   |
| 路由      | Vue Router 4.x          |
| 请求      | Axios                   |
| 构建工具  | Vite                    |

## 本地运行

**后端**

```bash
cd server
npm install
cp .env.example .env  # 填入 API Key
npm run dev
```

**前端**

```bash
cd travel-h5
npm install
npm run dev
```

> 需要硅基流动或 DeepSeek 的 API Key，配置在 `server/.env` 中。

## 项目结构

├── server/ # 后端
│ └── src/
│ ├── routes/ # API 路由
│ ├── services/ # LangChain 推荐服务
│ └── utils/ # 流式响应工具

└── travel-h5/ # 前端
└── src/
├── views/ # 页面（首页、详情、对话、我的）
├── components/ # 业务组件
├── stores/ # Pinia 状态管理
└── utils/ # 请求工具
