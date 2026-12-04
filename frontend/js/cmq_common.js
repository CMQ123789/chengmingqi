/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * cmq_common.js —— 公共工具：本地存储 / 带token请求 / Toast 提示
 */
'use strict';

/* 本地存储封装 */
const cmq_token_key = 'cmq_token';
const cmq_user_key = 'cmq_user';
function cmq_store_set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
function cmq_store_get(key) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
function cmq_store_del(key) { try { localStorage.removeItem(key); } catch (e) {} }
function cmq_get_token() { return cmq_store_get(cmq_token_key); }

/* 接口基地址：直接双击打开页面(file://)时自动指向本地服务器 */
const cmq_api_base = location.protocol.startsWith('http') ? '' : 'http://localhost:8212';

/* 统一请求：自动带 token，401 时清除登录态并跳转登录页 */
async function cmq_fetch(url, options = {}) {
  const headers = Object.assign({ 'Content-Type': 'application/json' }, options.headers || {});
  const token = cmq_get_token();
  if (token) headers['Authorization'] = 'Bearer ' + token;
  const res = await fetch(cmq_api_base + url, Object.assign({}, options, { headers }));
  let body = null;
  try { body = await res.json(); } catch (e) {}
  if (res.status === 401) {
    cmq_store_del(cmq_token_key);
    cmq_store_del(cmq_user_key);
    if (!location.pathname.endsWith('login.html')) location.href = 'login.html';
    console.error('[cmq] 登录已过期:', body && body.msg);
    throw new Error((body && body.msg) || '登录已过期');
  }
  if (!res.ok || !body || body.code !== 0) {
    console.error('[cmq] 接口错误:', url, body && body.msg);
    throw new Error((body && body.msg) || ('请求失败(' + res.status + ')'));
  }
  console.log('[cmq] 接口返回:', url, body.data);
  return body.data;
}

/* Toast 轻提示 */
function cmq_toast(msg, duration = 2200) {
  let host = document.getElementById('cmq_toast_host');
  if (!host) { host = document.createElement('div'); host.id = 'cmq_toast_host'; document.body.appendChild(host); }
  const t = document.createElement('div');
  t.className = 'cmq_toast';
  t.textContent = msg;
  host.appendChild(t);
  setTimeout(() => {
    t.classList.add('cmq_toast_out');
    setTimeout(() => t.remove(), 320);
  }, duration);
}