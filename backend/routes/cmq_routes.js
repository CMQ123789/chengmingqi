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

/* 后台管理（三实体 CRUD + 仪表盘） */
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
