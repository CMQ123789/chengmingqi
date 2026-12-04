/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * controllers/cmq_admin_controller.js —— 后台管理：三实体 CRUD（搜索+分页）+ 仪表盘统计
 */
const crypto = require('crypto');
const { cmqPool, cmq_hash_password } = require('../models/cmq_db');
const { cmq_ok, cmq_err } = require('./cmq_res');

/* 通用列表（搜索+分页） */
async function cmq_admin_list(req, res, table, cols) {
  const { keyword = '', page = 1, pageSize = 10 } = req.query;
  const params = [];
  let whereSql = '';
  if (keyword) {
    whereSql = 'WHERE ' + cols.map(c => c + ' LIKE ?').join(' OR ');
    cols.forEach(() => params.push(`%${keyword}%`));
  }
  const limit = Math.min(parseInt(pageSize) || 10, 50);
  const offset = (Math.max(parseInt(page) || 1, 1) - 1) * limit;
  const [[{ n }]] = await cmqPool.query(`SELECT COUNT(*) AS n FROM ${table} ${whereSql}`, params);
  const [rows] = await cmqPool.query(`SELECT * FROM ${table} ${whereSql} ORDER BY id LIMIT ? OFFSET ?`, [...params, limit, offset]);
  return cmq_ok(res, { total: n, page: Number(page) || 1, pageSize: limit, list: rows });
}

/* GET /api/admin/heroes?keyword=&page=&pageSize= */
function cmq_admin_heroes(req, res) { return cmq_admin_list(req, res, 'cmq_heroes', ['cmq_name', 'cmq_title']); }

/* GET /api/admin/news */
function cmq_admin_news(req, res) { return cmq_admin_list(req, res, 'cmq_news', ['cmq_title', 'cmq_summary']); }

/* GET /api/admin/users */
function cmq_admin_users(req, res) { return cmq_admin_list(req, res, 'cmq_users', ['cmq_username', 'cmq_nickname', 'cmq_phone']); }

/* POST /api/admin/heroes  { cmq_name, cmq_category_id, ... } */
async function cmq_admin_add_hero(req, res) {
  const b = req.body || {};
  if (!b.cmq_name || !b.cmq_category_id) return cmq_err(res, 1, '名称与分类不能为空');
  const [r] = await cmqPool.query(
    'INSERT INTO cmq_heroes (cmq_category_id, cmq_name, cmq_title, cmq_image, cmq_difficulty, cmq_popularity, cmq_description, cmq_skills) VALUES (?,?,?,?,?,?,?,?)',
    [b.cmq_category_id, b.cmq_name, b.cmq_title || '', b.cmq_image || '', b.cmq_difficulty || 3, b.cmq_popularity || 50, b.cmq_description || '', b.cmq_skills || '[]']);
  return cmq_ok(res, { id: r.insertId }, '新增英雄成功');
}

/* PUT /api/admin/heroes/:id */
async function cmq_admin_update_hero(req, res) {
  const b = req.body || {};
  const [r] = await cmqPool.query(
    'UPDATE cmq_heroes SET cmq_name=?, cmq_title=?, cmq_difficulty=?, cmq_popularity=?, cmq_description=? WHERE id=?',
    [b.cmq_name, b.cmq_title || '', b.cmq_difficulty || 3, b.cmq_popularity || 50, b.cmq_description || '', req.params.id]);
  if (!r.affectedRows) return cmq_err(res, 1, '英雄不存在');
  return cmq_ok(res, null, '修改英雄成功');
}

/* DELETE /api/admin/heroes/:id */
async function cmq_admin_delete_hero(req, res) {
  const [r] = await cmqPool.query('DELETE FROM cmq_heroes WHERE id=?', [req.params.id]);
  if (!r.affectedRows) return cmq_err(res, 1, '英雄不存在');
  return cmq_ok(res, null, '删除英雄成功');
}

/* POST /api/admin/news */
async function cmq_admin_add_news(req, res) {
  const b = req.body || {};
  if (!b.cmq_title) return cmq_err(res, 1, '标题不能为空');
  const [r] = await cmqPool.query(
    'INSERT INTO cmq_news (cmq_title, cmq_cover, cmq_summary, cmq_content, cmq_author) VALUES (?,?,?,?,?)',
    [b.cmq_title, b.cmq_cover || '', b.cmq_summary || '', b.cmq_content || '', b.cmq_author || '营地编辑部']);
  return cmq_ok(res, { id: r.insertId }, '新增资讯成功');
}

/* PUT /api/admin/news/:id */
async function cmq_admin_update_news(req, res) {
  const b = req.body || {};
  const [r] = await cmqPool.query(
    'UPDATE cmq_news SET cmq_title=?, cmq_summary=?, cmq_content=?, cmq_author=? WHERE id=?',
    [b.cmq_title, b.cmq_summary || '', b.cmq_content || '', b.cmq_author || '营地编辑部', req.params.id]);
  if (!r.affectedRows) return cmq_err(res, 1, '资讯不存在');
  return cmq_ok(res, null, '修改资讯成功');
}

/* DELETE /api/admin/news/:id */
async function cmq_admin_delete_news(req, res) {
  const [r] = await cmqPool.query('DELETE FROM cmq_news WHERE id=?', [req.params.id]);
  if (!r.affectedRows) return cmq_err(res, 1, '资讯不存在');
  return cmq_ok(res, null, '删除资讯成功');
}

/* DELETE /api/admin/users/:id */
async function cmq_admin_delete_user(req, res) {
  const [r] = await cmqPool.query('DELETE FROM cmq_users WHERE id=?', [req.params.id]);
  if (!r.affectedRows) return cmq_err(res, 1, '用户不存在');
  return cmq_ok(res, null, '删除用户成功');
}

/* GET /api/admin/overview —— ECharts 仪表盘真实数据 */
async function cmq_admin_overview(req, res) {
  const [[{ users }]] = await cmqPool.query('SELECT COUNT(*) AS users FROM cmq_users');
  const [[{ heroes }]] = await cmqPool.query('SELECT COUNT(*) AS heroes FROM cmq_heroes');
  const [[{ news }]] = await cmqPool.query('SELECT COUNT(*) AS news FROM cmq_news');
  const [[{ favs }]] = await cmqPool.query('SELECT COUNT(*) AS favs FROM cmq_favorites');
  const [[{ views }]] = await cmqPool.query('SELECT IFNULL(SUM(cmq_views),0) AS views FROM cmq_news');
  const [byCategory] = await cmqPool.query(
    `SELECT c.cmq_name AS name, COUNT(h.id) AS value FROM cmq_categories c
     LEFT JOIN cmq_heroes h ON h.cmq_category_id = c.id GROUP BY c.id, c.cmq_name ORDER BY c.id`);
  const [topHeroes] = await cmqPool.query('SELECT cmq_name AS name, cmq_popularity AS value FROM cmq_heroes ORDER BY cmq_popularity DESC LIMIT 8');
  const [hotNews] = await cmqPool.query('SELECT cmq_title AS name, cmq_views AS value FROM cmq_news ORDER BY cmq_views DESC LIMIT 8');
  return cmq_ok(res, { users, heroes, news, favs, views, byCategory, topHeroes, hotNews });
}

module.exports = {
  cmq_admin_heroes, cmq_admin_news, cmq_admin_users, cmq_admin_overview,
  cmq_admin_add_hero, cmq_admin_update_hero, cmq_admin_delete_hero,
  cmq_admin_add_news, cmq_admin_update_news, cmq_admin_delete_news, cmq_admin_delete_user
};
