/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 */
/* cmq_agreement.js —— 协议页交互 */
'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const btnAgree = document.getElementById('btnAgree');
  const btnRefuse = document.getElementById('btnRefuse');

  btnAgree.addEventListener('click', () => {
    try { localStorage.setItem('cmq_agreed', '1'); } catch (e) {}
    location.href = 'login.html';
  });

  btnRefuse.addEventListener('click', () => {
    cmq_toast('您已拒绝协议，部分功能将无法使用');
  });

  // 协议链接占位：阻止跳转，给出提示
  document.querySelectorAll('.cmq_agree-text a').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); cmq_toast('《' + a.textContent.replace(/[《》]/g, '') + '》全文页面开发中'); });
  });
});
