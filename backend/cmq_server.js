/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * cmq_server.js —— 入口：连接 MySQL 并启动 HTTP 服务（端口 8212）
 */
const app = require('./cmq_app');
const { cmq_db_init } = require('./models/cmq_db');
const CMQ_CONFIG = require('./cmq_config');

(async () => {
  await cmq_db_init();
  app.listen(CMQ_CONFIG.port, () => {
    console.log('[cmq-server] 已启动: http://localhost:' + CMQ_CONFIG.port);
  });
})().catch(e => {
  console.error('[cmq-server] 启动失败:', e.message);
  process.exit(1);
});
