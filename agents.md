# AGENTS.md —— 项目规则（供协作的 AI 助手阅读）

## 项目结构与技术栈
- 前端：frontend/ 目录
  - 原生 HTML、CSS、JavaScript，禁止使用任何第三方库、框架、CDN 链接
  - 目录结构：frontend/ 下建 css/、js/、fonts/、images/ 子目录
  - fonts/ 存放 iconfont 图标文件（如果有）
- 后端：backend/ 目录，Node.js + Express，RESTful+MVC 风格，
  所有接口以 /api/ 为前缀，端口固定为 8212
- 使用 express.static 托管 frontend/ 静态资源目录。
- 后端通过 cors 中间件开放全部跨域访问，本配置仅用于课程作业。
- 后端依赖安装：预先将 npm 源切换为国内镜像：
  npm config set registry https://registry.npmmirror.com
- 后端依赖安装：npm i 包名
- 数据库：MySQL（凭据见 backend/.env，不得出现在代码或 AGENTS.md 中）
- 数据库凭据写入 backend/.env（变量名：DB_USER、DB_PASSWORD、DB_HOST、DB_NAME），
  不得出现在代码或 AGENTS.md 中；.env 同时加入 .gitignore
- 根据后端的要求自行建立和修改数据库表，每张表建立后，插入至少 8 条有真实业务意义的测试数据

## 命名与注释
- CSS 类名、JS 变量名、JS 函数名、数据库表名（及字段相关命名）一律以 cmq_ 开头
- 每个文件头部包含注释块：
  姓名：程茗琪 | 学号：24002120212 | 时间：yyyy-mm-dd | 大模型：{本次使用的大模型名称}

## 记录文件（一律追加写入，禁止覆盖已有内容）
- chengmingqi_prompt.md（项目根目录）：每次向 AI 发出开发指令后，追加记录：时间 | 提示词全文 | 大模型名称
- backend/cmq_interface.md：每次创建或修改接口后，追加：接口路径 | HTTP 方法 | 请求参数（含示例）| 响应格式（含 JSON 示例）| 修改时间
- backend/cmq_database.md：每次建表、改表或插入数据后，按执行顺序追加对应 SQL 语句（含测试数据的 INSERT），要求仅凭此文件即可在新机器上完整重建数据库
- 统一 JSON 响应格式：{ "code": 0, "msg": "提示信息", "data": {...} }，code=0 表示成功，非 0 表示失败

## 前端约定
- 服务器返回的数据和错误信息输出到浏览器控制台（console.log / console.error）
- 新建 HTML 页面后，在 frontend/index.html 中追加超链接入口；文件名包含 detail 的页面除外

---

## 本项目页面流程（业务约定）
- 根路径打开 frontend/index.html 入口页，自动跳转 agreement.html 协议页（第一个界面固定为协议页）。
- 协议页「同意」→ 快捷登录页 login.html；「一键登录」→ 首页 home.html；首页顶部 AI 图标 → ai.html 营地AI对话页。
- 快捷登录页底部「手机」图标 → 手机号验证码登录视图；短信验证码演示环境固定为 246810。
- 营地AI：/api/ai/chat 支持上下文对话，配置大模型 apiKey 后调用真实模型。
- 后台管理要求：三实体 CRUD + 搜索分页 + ECharts 仪表盘（读取真实数据），ECharts 使用本地 lib/echarts.min.js。
- 后台接口安全（2026-12-09 起）：/api/admin/* 全部接口必须经过管理员鉴权中间件
  （cmq_routes.js 的 cmq_admin_auth），校验请求头 Authorization: Bearer <token>，
  要求 token 在 cmq_tokens 表中未过期且对应账号 cmq_role=1；
  未登录 / token伪造或过期 / 普通用户一律返回 HTTP 401 {code:1}。
  新增后台接口时必须同样挂在该中间件之后，禁止裸露。
