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

/* ---------- 在线演示模式：静态托管(github.io / gitee.com)或 ?demo=1 时启用 ---------- */
(function () {
  window.cmq_is_demo = false;
  try {
    const host = location.hostname || '';
    const force = new URLSearchParams(location.search).get('demo') === '1';
    window.cmq_is_demo = force || /github\.io$/i.test(host) || /(^|\.)gitee\.com$/i.test(host);
  } catch (e) { console.error('[cmq] 演示模式判定失败:', e.message); }

  /* 预加载演示数据（document.write 同步注入，保证页面脚本执行前 CMQ_DEMO 已就绪） */
  if (window.cmq_is_demo) {
    document.write('<script src="js/cmq_demo_data.js"><\/script>');
    console.log('[cmq] 在线演示模式已开启（使用静态数据渲染）');
  }

  /* 页面顶部演示横幅：已存在则复用，不重复注入 */
  if (window.cmq_is_demo && !window.cmq_demo_banner) {
    const bar = document.createElement('div');
    bar.id = 'cmq_demo_banner';
    bar.setAttribute('style', 'position:fixed;top:0;left:0;right:0;z-index:99999;background:rgba(15,18,26,.78);color:#b8c0ce;font-size:11px;line-height:16px;padding:3px 8px;text-align:center;pointer-events:none;');
    bar.textContent = '在线演示模式 - 静态数据，完整功能请本地运行';
    const cmq_mount_banner = () => {
      if (!document.getElementById('cmq_demo_banner')) document.body.appendChild(bar);
    };
    if (document.body) cmq_mount_banner();
    else document.addEventListener('DOMContentLoaded', cmq_mount_banner);
    window.cmq_demo_banner = bar;
  }
})();

/* 演示数据兜底提示：每次页面加载只提示一次「在线演示模式」 */
function cmq_demo_toast_once() {
  if (cmq_demo_toast_once._shown) return;
  cmq_demo_toast_once._shown = true;
  cmq_toast('在线演示模式');
}