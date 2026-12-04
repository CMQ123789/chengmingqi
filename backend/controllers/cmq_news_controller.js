/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * controllers/cmq_news_controller.js —— 资讯列表（搜索+分页）/ 资讯详情
 */
const { cmqPool } = require('../models/cmq_db');
const { cmq_ok, cmq_err } = require('./cmq_res');

/* GET /api/news?keyword=&page=1&pageSize=10 */
async function cmq_news_list(req, res) {
  const { keyword = '', page = 1, pageSize = 10 } = req.query;
  const where = [];
  const params = [];
  if (keyword) { where.push('(cmq_title LIKE ? OR cmq_summary LIKE ?)'); params.push(`%${keyword}%`, `%${keyword}%`); }
  const whereSql = where.length ? 'WHERE ' + where.join(' AND ') : '';
  const limit = Math.min(parseInt(pageSize) || 10, 50);
  const offset = (Math.max(parseInt(page) || 1, 1) - 1) * limit;

  const [[{ n }]] = await cmqPool.query(`SELECT COUNT(*) AS n FROM cmq_news ${whereSql}`, params);
  const [rows] = await cmqPool.query(
    `SELECT id, cmq_title, cmq_cover, cmq_summary, cmq_author, cmq_views, cmq_created_at
     FROM cmq_news ${whereSql} ORDER BY cmq_created_at DESC LIMIT ? OFFSET ?`,
    [...params, limit, offset]);
  return cmq_ok(res, { total: n, page: Number(page) || 1, pageSize: limit, list: rows });
}

/* GET /api/news/:id —— 浏览量 +1 */
async function cmq_news_detail(req, res) {
  const [rows] = await cmqPool.query('SELECT * FROM cmq_news WHERE id=?', [req.params.id]);
  if (!rows.length) return cmq_err(res, 1, '资讯不存在');
  await cmqPool.query('UPDATE cmq_news SET cmq_views = cmq_views + 1 WHERE id=?', [req.params.id]);
  return cmq_ok(res, rows[0]);
}

module.exports = { cmq_news_list, cmq_news_detail };
