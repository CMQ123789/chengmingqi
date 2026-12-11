/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * cmq_config.js —— 服务器与AI配置（端口固定 8212；数据库与AI凭据在 .env）
 */
require('dotenv').config({ path: require('path').join(__dirname, '.env') });

module.exports = {
  port: 8212,
  /* 大模型接口配置：填入 aiApiKey 后 /api/ai/chat 调用真实模型，留空则为演示模式 */
  aiApiKey: process.env.AI_API_KEY || '',
  aiBaseUrl: process.env.AI_BASE_URL || 'https://api.siliconflow.cn/v1',
  aiModel: process.env.AI_MODEL || 'Qwen/Qwen2.5-7B-Instruct'
};
