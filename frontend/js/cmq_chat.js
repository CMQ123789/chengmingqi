/*
  姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
  说明：聊天页交互（消息列表渲染、搜索过滤、入口点击）
*/
(function () {
  /* 消息数据（与参考截图一一对应） */
  const cmq_msgs = [
    { av: 'cmq_chat_av1.jpg', name: '长春下暴雨12', tag: '王者荣耀 16:45', preview: '[送灯牌]给好盆友送个亲密权嫂…', time: '昨天 21:21' },
    { av: 'cmq_chat_av2.jpg', name: 'ell', tag: '王者荣耀 00:37', preview: '[送灯牌]给闺蜜送个亲密权嫂…', time: '昨天 21:20' },
    { av: 'cmq_chat_av3.jpg', name: '那抹思念', tag: '王者荣耀 7天前', preview: '[送灯牌]给好盆友送个亲密权嫂…', time: '昨天 21:19' },
    { av: 'cmq_chat_av4.jpg', name: '营地小秘书', tag: '', preview: '【王者世界】S2资源包已下载完成，点击查看', time: '前天 08:28' },
    { av: 'cmq_chat_av5.jpg', name: 'djdjbj', tag: '王者荣耀 昨天16:47', preview: '[送灯牌]给闺蜜送个亲密权嫂，…', time: '7天前' },
    { av: 'cmq_chat_av6.jpg', name: '如初', tag: '王者荣耀 2天前', preview: '这周定了 一起开黑么?', time: '7天前' },
    { av: 'cmq_chat_av7.jpg', name: '午夜忧郁某qw', tag: '王者荣耀 昨天10:36', preview: '[送灯牌]给死党送个亲密权嫂…', time: '7天前' },
    { av: 'cmq_chat_av8.jpg', name: '欣欣哦呵', tag: '王者荣耀 7天前', preview: '你回沈阳了吗', time: '7天前' },
    { av: 'cmq_chat_av9.jpg', name: '此初心', tag: '王者荣耀 3天前', preview: '此角色在线，切换后他能及时收到消息', time: '7天前' }
  ];

  const list = document.getElementById('chatList');

  function cmq_render(keyword) {
    list.innerHTML = '';
    const kw = (keyword || '').trim();
    const rows = cmq_msgs.filter(m => !kw || m.name.indexOf(kw) > -1);
    if (!rows.length) {
      list.innerHTML = '<li class="cmq_chat-empty">没有找到相关好友</li>';
      return;
    }
    rows.forEach(m => {
      const li = document.createElement('li');
      li.className = 'cmq_chat-item';
      li.innerHTML =
        '<img class="cmq_chat-av" src="images/' + m.av + '" alt="">' +
        '<div class="cmq_chat-main">' +
          '<div class="cmq_chat-row1"><b>' + m.name + '</b>' +
            (m.tag ? '<i class="cmq_chat-tag">[' + m.tag + ']</i>' : '') +
            '<span class="cmq_chat-time">' + m.time + '</span></div>' +
          '<div class="cmq_chat-row2"><p>' + m.preview + '</p></div>' +
        '</div>';
      li.addEventListener('click', () => cmq_toast('与「' + m.name + '」的会话窗口开发中'));
      list.appendChild(li);
    });
  }
  cmq_render('');

  /* 搜索好友 */
  const search = document.getElementById('chatSearch');
  search.addEventListener('input', () => {
    console.log('[cmq_chat] 搜索:', search.value);
    cmq_render(search.value);
  });

  /* 快捷入口 */
  document.querySelectorAll('.cmq_chat-quickitem').forEach(item => {
    item.addEventListener('click', () => cmq_toast('「' + item.getAttribute('data-name') + '」功能开发中'));
  });

  /* 左侧栏 */
  document.querySelectorAll('.cmq_chat-railbtn').forEach(btn => {
    btn.addEventListener('click', () => cmq_toast('侧边功能开发中'));
  });

  /* 标题右侧添加好友 */
  document.querySelector('.cmq_chat-add').addEventListener('click', () => cmq_toast('添加好友功能开发中'));

  /* 底部导航 */
  document.querySelectorAll('.cmq_nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const name = item.getAttribute('data-nav');
      if (item.classList.contains('cmq_nav-active')) return;
      if (name === '首页') { location.href = 'home.html'; return; }
      if (name === '放映') { location.href = 'play.html'; return; }
      if (name === '我') { location.href = 'me.html'; return; }
      cmq_toast('「' + name + '」页面开发中');
    });
  });
})();
