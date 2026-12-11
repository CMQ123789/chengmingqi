# 王者营地移动端网站（三级项目）

《高级网页设计I》三级项目 —— 模仿「王者营地」App 的移动端网站。
姓名：程茗琪　学号：24002120212

## 运行方式

后端 Node.js + Express，数据库 MySQL（配置见 `backend/.env`）：

```bash
npm config set registry https://registry.npmmirror.com
cd backend
npm i            # express / cors / mysql2 / dotenv
node cmq_server.js
# 浏览器打开 http://localhost:8212
```

## 目录结构

```
frontend/                     前端（express.static 托管）
  css/cmq.css                 全局样式（cmq_ 前缀）
  js/                         cmq_common.js 公共工具、cmq_bg.js canvas动画、各页面JS
  images/                     Logo、背景、头像、轮播与帖子配图
  fonts/                      iconfont 图标包
  lib/                        echarts.min.js（后台仪表盘用）
  index.html                  入口页（全部页面链接入口，自动跳协议页）
  agreement.html login.html home.html ai.html
  welfare.html play.html chat.html me.html
  heroes.html hero_detail.html（?id= 传参）
  admin.html                  后台管理（登录+ECharts仪表盘+三实体CRUD）
backend/                      Node.js + Express，RESTful + MVC
  cmq_server.js               入口（端口 8212）
  cmq_app.js                  Express 应用（cors + static + 路由）
  routes/cmq_routes.js        /api/ 路由
  controllers/                用户/英雄/资讯/后台/AI 控制器
  models/cmq_db.js            MySQL 连接池 + 建库建表 + 测试数据播种
  .env                        数据库凭据（不入库）
  cmq_interface.md            接口文档（追加写入）
  cmq_database.md             数据库全量SQL（追加写入）
chengmingqi_prompt.md         AI开发指令记录（追加写入）
212程茗琪/                    课堂实践作业目录（高级网页设计课程作业）
```

## 页面流程

1. 打开 `http://localhost:8212` → 入口页展示全部页面链接 → 自动进入协议页 `agreement.html`
2. 协议页「同意」→ 快捷登录页 `login.html`；「一键登录」→ 首页 `home.html`
3. 首页顶栏 AI 图标 → 营地AI对话页 `ai.html`（多轮对话，真实大模型）
4. 登录页底部「手机」图标 → 手机号验证码登录（演示码 246810）
5. 入口页「英雄图鉴列表页」→ `heroes.html`（搜索+分类筛选+分页）→ 点击卡片 → `hero_detail.html?id=`（URL传参详情页）
6. 入口页「后台管理」→ `admin.html`（管理员登录 admin/admin123 → ECharts 仪表盘 + 英雄/资讯/用户三实体增删改查）

## 后端接口（统一返回 {code, msg, data}，详见 backend/cmq_interface.md）

用户登录 / 分类 / 英雄列表与详情（搜索+分页）/ 资讯列表与详情 / AI对话（真实大模型：硅基流动 Qwen/Qwen2.5-7B-Instruct）/ 后台三实体 CRUD + 仪表盘统计。

## 技术要点

- 前台页面：入口页、协议页、快捷登录、手机号登录、首页、营地AI（持续扩展，目标8+）
- JS 效果：轮播图（自动播放+手势滑动）、视图切换、60s 倒计时、点赞交互、全文展开、Toast
- 动画：canvas 粒子光弧背景、打字指示器 keyframes、按钮/角标 transition+animation
- 登录：手机验证码 + 账号密码（sha256 加盐），token 存 localStorage
- 全部资源本地化，无 CDN 依赖
- 数据库：MySQL 8.0，6 张表，每表 ≥8 条真实业务测试数据
