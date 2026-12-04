/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * cmq_me.js —— 个人中心页交互：导航跳转 / 王者日历展开收起 / 各入口提示
 */
'use strict';

document.addEventListener('DOMContentLoaded', function () {
  /* 底部导航：首页可跳转，其余提示开发中 */
  document.querySelectorAll('.cmq_nav-item').forEach(function (item) {
    item.addEventListener('click', function () {
      const name = item.getAttribute('data-nav');
      if (item.classList.contains('cmq_nav-active')) return;
      if (name === '首页') { location.href = 'home.html'; return; }
      if (name === '放映') { location.href = 'play.html'; return; }
      if (name === '聊天') { location.href = 'chat.html'; return; }
      cmq_toast('「' + name + '」页面开发中');
    });
  });

  /* 王者日历：展开/收起勋章列表 */
  const calBtn = document.getElementById('btnCalendar');
  const medalList = document.getElementById('medalList');
  calBtn.addEventListener('click', function () {
    const open = medalList.classList.toggle('cmq_me-medals-closed');
    calBtn.querySelector('.cmq_me-caret').style.transform = open ? 'rotate(-180deg)' : '';
  });

  /* 各入口轻提示 */
  const tips = {
    btnQr: '我的二维码名片开发中',
    btnMenu: '更多功能菜单开发中',
    btnEdit: '编辑资料开发中',
    btnShop: '营地商城开发中',
    rowMedal: '勋章馆开发中',
    rowVip: '星会员权益开发中'
  };
  Object.keys(tips).forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', function () { cmq_toast(tips[id]); });
  });
  /* 每日福利 → 营地福利中心 */
  const welfare = document.getElementById('btnWelfare');
  if (welfare) welfare.addEventListener('click', function () { location.href = 'welfare.html'; });
});
