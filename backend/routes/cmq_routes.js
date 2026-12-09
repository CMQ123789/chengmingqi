/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * routes/cmq_routes.js —— RESTful 路由（全部以 /api/ 为前缀）
 */
const express = require('express');
const router = express.Router();
const userCtl = require('../controllers/cmq_user_controller');
const heroCtl = require('../controllers/cmq_hero_controller');
const newsCtl = require('../controllers/cmq_news_controller');
const adminCtl = require('../controllers/cmq_admin_controller');
const aiCtl = require('../controllers/cmq_ai_controller');
const { cmqPool } = require('../models/cmq_db');

/* 后台管理鉴权中间件：未登录 / token过期 / 非管理员账号 一律拦截 */
async function cmq_admin_auth(req, res, next) {
  const auth = req.headers['authorization'] || '';
  const token = auth.replace(/^Bearer\s+/i, '').trim();
  if (!token) {
    return res.status(401).json({ code: 1, msg: '未登录，禁止访问管理接口' });
  }
  try {
    const [rows] = await cmqPool.query(
      `SELECT t.cmq_user_id FROM cmq_tokens t
       JOIN cmq_users u ON u.id = t.cmq_user_id
       WHERE t.cmq_token = ? AND t.cmq_expires_at > NOW() AND u.cmq_role = 1`,
      [token]
    );
    if (!rows.length) {
      return res.status(401).json({ code: 1, msg: '登录已过期或该账号不是管理员' });
    }
    req.cmq_admin_id = rows[0].cmq_user_id;
    return next();
  } catch (e) {
    return next(e);
  }
}

/* 用户 */
router.post('/user/sms', userCtl.cmq_user_sms);
router.post('/user/register', userCtl.cmq_user_register);
router.post('/user/login', userCtl.cmq_user_login);

/* 分类 / 英雄 / 资讯 */
router.get('/categories', heroCtl.cmq_category_list);
router.get('/heroes', heroCtl.cmq_hero_list);
router.get('/heroes/:id', heroCtl.cmq_hero_detail);
router.get('/news', newsCtl.cmq_news_list);
router.get('/news/:id', newsCtl.cmq_news_detail);

/* AI */
router.post('/ai/chat', aiCtl.cmq_ai_chat);

/* 后台管理（三实体 CRUD + 仪表盘），全部经过管理员鉴权 */
router.use('/admin', cmq_admin_auth);
router.get('/admin/overview', adminCtl.cmq_admin_overview);
router.get('/admin/heroes', adminCtl.cmq_admin_heroes);
router.post('/admin/heroes', adminCtl.cmq_admin_add_hero);
router.put('/admin/heroes/:id', adminCtl.cmq_admin_update_hero);
router.delete('/admin/heroes/:id', adminCtl.cmq_admin_delete_hero);
router.get('/admin/news', adminCtl.cmq_admin_news);
router.post('/admin/news', adminCtl.cmq_admin_add_news);
router.put('/admin/news/:id', adminCtl.cmq_admin_update_news);
router.delete('/admin/news/:id', adminCtl.cmq_admin_delete_news);
router.get('/admin/users', adminCtl.cmq_admin_users);
router.delete('/admin/users/:id', adminCtl.cmq_admin_delete_user);

module.exports = router;
