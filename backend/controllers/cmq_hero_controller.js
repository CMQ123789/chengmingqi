/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * controllers/cmq_hero_controller.js —— 分类 / 英雄列表（搜索+分页）/ 英雄详情
 */
const { cmqPool } = require('../models/cmq_db');
const { cmq_ok, cmq_err } = require('./cmq_res');

/* GET /api/categories */
async function cmq_category_list(req, res) {
  const [rows] = await cmqPool.query('SELECT * FROM cmq_categories ORDER BY cmq_sort');
  return cmq_ok(res, rows);
}

/* GET /api/heroes?keyword=&category=&page=1&pageSize=10 */
async function cmq_hero_list(req, res) {
  const { keyword = '', category = '', page = 1, pageSize = 10 } = req.query;
  const where = [];
  const params = [];
  if (keyword) { where.push('(h.cmq_name LIKE ? OR h.cmq_title LIKE ?)'); params.push(`%${keyword}%`, `%${keyword}%`); }
  if (category) { where.push('h.cmq_category_id=?'); params.push(category); }
  const whereSql = where.length ? 'WHERE ' + where.join(' AND ') : '';
  const limit = Math.min(parseInt(pageSize) || 10, 50);
  const offset = (Math.max(parseInt(page) || 1, 1) - 1) * limit;

  const [[{ n }]] = await cmqPool.query(`SELECT COUNT(*) AS n FROM cmq_heroes h ${whereSql}`, params);
  const [rows] = await cmqPool.query(
    `SELECT h.*, c.cmq_name AS category_name FROM cmq_heroes h
     LEFT JOIN cmq_categories c ON c.id = h.cmq_category_id
     ${whereSql} ORDER BY h.cmq_popularity DESC LIMIT ? OFFSET ?`,
    [...params, limit, offset]);
  return cmq_ok(res, { total: n, page: Number(page) || 1, pageSize: limit, list: rows });
}

/* GET /api/heroes/:id */
async function cmq_hero_detail(req, res) {
  const [rows] = await cmqPool.query(
    `SELECT h.*, c.cmq_name AS category_name FROM cmq_heroes h
     LEFT JOIN cmq_categories c ON c.id = h.cmq_category_id WHERE h.id=?`, [req.params.id]);
  if (!rows.length) return cmq_err(res, 1, '英雄不存在');
  return cmq_ok(res, rows[0]);
}

module.exports = { cmq_category_list, cmq_hero_list, cmq_hero_detail };
