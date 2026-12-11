/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * controllers/cmq_user_controller.js —— 用户：短信验证码 / 手机号登录 / 账号密码登录
 */
const crypto = require('crypto');
const { cmqPool, cmq_hash_password } = require('../models/cmq_db');
const { cmq_ok, cmq_err } = require('./cmq_res');

const SMS_DEMO_CODE = '246810'; // 演示环境固定验证码

/* POST /api/user/sms  { phone } */
async function cmq_user_sms(req, res) {
  const { phone } = req.body || {};
  if (!/^1\d{10}$/.test(phone || '')) return cmq_err(res, 1, '手机号格式不正确');
  console.log('[cmq-api] 发送短信验证码 ->', phone, '演示码:', SMS_DEMO_CODE);
  return cmq_ok(res, { demoCode: SMS_DEMO_CODE }, '验证码已发送（演示环境固定为246810）');
}

/* POST /api/user/login  { phone, smsCode } 或 { username, password } */
async function cmq_user_login(req, res) {
  const { phone, smsCode, username, password } = req.body || {};
  let user = null;

  if (phone && smsCode !== undefined) {
    if (!/^1\d{10}$/.test(phone)) return cmq_err(res, 1, '手机号格式不正确');
    if (smsCode !== SMS_DEMO_CODE) return cmq_err(res, 2, '验证码错误');
    [user] = await cmqPool.query('SELECT * FROM cmq_users WHERE cmq_phone=?', [phone]);
    if (!user.length) {
      const salt = crypto.randomBytes(8).toString('hex');
      const [r] = await cmqPool.query(
        'INSERT INTO cmq_users (cmq_username, cmq_phone, cmq_password_hash, cmq_salt, cmq_nickname, cmq_avatar) VALUES (?,?,?,?,?,?)',
        ['user' + phone.slice(-4), phone, cmq_hash_password(salt, 'cm123456'), salt, '营地用户' + phone.slice(-4), 'cmq_avatar.jpg']);
      [user] = await cmqPool.query('SELECT * FROM cmq_users WHERE id=?', [r.insertId]);
    }
  } else if (username && password) {
    [user] = await cmqPool.query('SELECT * FROM cmq_users WHERE cmq_username=?', [username]);
    if (!user.length || cmq_hash_password(user[0].cmq_salt, password) !== user[0].cmq_password_hash) {
      return cmq_err(res, 3, '账号或密码错误');
    }
  } else {
    return cmq_err(res, 1, '缺少登录参数');
  }

  const token = crypto.randomUUID().replace(/-/g, '');
  await cmqPool.query('INSERT INTO cmq_tokens (cmq_user_id, cmq_token, cmq_expires_at) VALUES (?,?,DATE_ADD(NOW(), INTERVAL 7 DAY))', [user[0].id, token]);
  const u = user[0];
  return cmq_ok(res, {
    token,
    user: { id: u.id, username: u.cmq_username, nickname: u.cmq_nickname, avatar: u.cmq_avatar, phone: u.cmq_phone, role: u.cmq_role }
  }, '登录成功');
}

/* POST /api/user/register  { username, password, phone, nickname? } */
async function cmq_user_register(req, res) {
  const { username, password, phone, nickname } = req.body || {};
  if (!username || !/^[A-Za-z0-9_\u4e00-\u9fa5]{3,20}$/.test(username)) return cmq_err(res, 1, '用户名需为3-20位字母数字下划线或中文');
  if (!password || password.length < 6) return cmq_err(res, 1, '密码至少6位');
  if (!/^1\d{10}$/.test(phone || '')) return cmq_err(res, 1, '手机号格式不正确');

  const [dupName] = await cmqPool.query('SELECT id FROM cmq_users WHERE cmq_username=?', [username]);
  if (dupName.length) return cmq_err(res, 2, '用户名已被注册');
  const [dupPhone] = await cmqPool.query('SELECT id FROM cmq_users WHERE cmq_phone=?', [phone]);
  if (dupPhone.length) return cmq_err(res, 2, '该手机号已注册');

  const salt = crypto.randomBytes(8).toString('hex');
  const [r] = await cmqPool.query(
    'INSERT INTO cmq_users (cmq_username, cmq_phone, cmq_password_hash, cmq_salt, cmq_nickname, cmq_avatar) VALUES (?,?,?,?,?,?)',
    [username, phone, cmq_hash_password(salt, password), salt, nickname || username, 'cmq_avatar.jpg']);
  console.log('[cmq-api] 注册成功 ->', username, '新用户id:', r.insertId);
  return cmq_ok(res, { id: r.insertId, username }, '注册成功');
}

module.exports = { cmq_user_sms, cmq_user_login, cmq_user_register };
