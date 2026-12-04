/*
  姓名：程茗琪 | 学号：24002120212 | 时间：2025-01-15 | 大模型：GLM
  说明：放映页交互（Tab切换、静音按钮、卡片点击）
*/
(function () {
  // 静音按钮切换
  var btnMute = document.getElementById('btnMute');
  if (btnMute) {
    btnMute.addEventListener('click', function () {
      btnMute.classList.toggle('cmq_play-mute--off');
      cmq_toast(btnMute.classList.contains('cmq_play-mute--off') ? '已开启声音' : '已静音');
    });
  }

  // Tab 切换高亮
  var tabs = document.querySelectorAll('#playTabs .cmq_play-tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('cmq_play-tab--on'); });
      tab.classList.add('cmq_play-tab--on');
      console.log('[cmq_play] 切换频道:', tab.textContent);
      if (tab.textContent !== '精选') cmq_toast(tab.textContent + '频道内容筹备中');
    });
  });

  // 底部导航跳转（与首页/我保持一致）
  document.querySelectorAll('.cmq_nav-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var name = item.getAttribute('data-nav');
      if (item.classList.contains('cmq_nav-active')) return;
      if (name === '首页') { location.href = 'home.html'; return; }
      if (name === '我') { location.href = 'me.html'; return; }
      if (name === '聊天') { location.href = 'chat.html'; return; }
      cmq_toast('「' + name + '」页面开发中');
    });
  });

  // 卡片点击
  document.querySelectorAll('.cmq_play-card').forEach(function (card) {
    card.addEventListener('click', function () {
      var title = card.querySelector('h3').textContent.replace(/<br>/, ' ');
      cmq_toast('「' + title + '」播放器开发中');
    });
  });
})();
