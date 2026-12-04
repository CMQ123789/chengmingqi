/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * cmq_app.js —— Express 应用：cors 全开放（仅课程作业使用）+ 静态托管 frontend/
 */
const express = require('express');
const cors = require('cors');
const path = require('path');
const routes = require('./routes/cmq_routes');
const { cmq_err } = require('./controllers/cmq_res');

const app = express();
app.use(cors());                 // 开放全部跨域（课程作业配置）
app.use(express.json());         // JSON 请求体解析
app.use(express.static(path.join(__dirname, '..', 'frontend'))); // 托管前端静态资源

app.use('/api', routes);

/* 404 */
app.use((req, res) => cmq_err(res, 404, '接口不存在: ' + req.path, 404));
/* 统一错误处理 */
app.use((err, req, res, next) => {
  console.error('[cmq-server] 错误:', err.message);
  cmq_err(res, 500, '服务器内部错误: ' + err.message, 500);
});

module.exports = app;
