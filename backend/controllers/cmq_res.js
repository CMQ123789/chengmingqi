/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * controllers/cmq_res.js —— 统一 JSON 响应格式 { code, msg, data }
 */
function cmq_ok(res, data = null, msg = 'ok') {
  res.json({ code: 0, msg, data });
}
function cmq_err(res, code, msg, httpStatus) {
  res.status(httpStatus || 200).json({ code, msg, data: null });
}
module.exports = { cmq_ok, cmq_err };
