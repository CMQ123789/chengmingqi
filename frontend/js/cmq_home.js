/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 */
/* cmq_home.js —— 营地首页交互：轮播 / 频道切换 / 点赞 / 全文展开 / 底部导航 */
'use strict';
document.addEventListener('DOMContentLoaded', () => {
  /* ---------- 轮播图（通用：推荐频道 / 圈子频道） ---------- */
  function initCarousel(boxId) {
    const box = document.getElementById(boxId);
    if (!box) return;
    const track = box.querySelector('.cmq_carousel-track');
    const dotsBox = box.querySelector('.cmq_carousel-dots');
    const slides = track.children;
    const total = slides.length;
    let cur = 0;
    let timer = 0;
    for (let i = 0; i < total; i++) {
      const d = document.createElement('button');
      d.className = 'cmq_carousel-dot' + (i === 0 ? ' cmq_dot-active' : '');
      d.setAttribute('aria-label', '第' + (i + 1) + '张');
      d.addEventListener('click', () => go(i));
      dotsBox.appendChild(d);
    }
    function go(i) {
      cur = (i + total) % total;
      track.style.transform = 'translateX(-' + cur * 100 + '%)';
      dotsBox.querySelectorAll('.cmq_carousel-dot').forEach((d, k) => {
        d.classList.toggle('cmq_dot-active', k === cur);
      });
    }
    function play() { timer = setInterval(() => go(cur + 1), 3500); }
    function stop() { clearInterval(timer); }
    let startX = 0, startY = 0;
    box.addEventListener('touchstart', e => {
      stop();
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    box.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1));
      play();
    }, { passive: true });
    play();
  }
  initCarousel('cmqCarousel');
  initCarousel('cirCarousel');

  /* ---------- 顶部频道 ---------- */
  document.querySelectorAll('.cmq_tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const name = tab.getAttribute('data-channel');
      document.querySelectorAll('.cmq_tab').forEach(t => t.classList.remove('cmq_tab-active'));
      tab.classList.add('cmq_tab-active');
      document.title = '王者营地 - ' + name;
      /* 关注 / 推荐 / 圈子 频道切换 */
      const rec = document.getElementById('feedRecommend');
      const fol = document.getElementById('feedFollow');
      const cir = document.getElementById('feedCircle');
      if (rec && fol && cir) {
        rec.hidden = name !== '推荐';
        fol.hidden = name !== '关注';
        cir.hidden = name !== '圈子';
      }
      if (name !== '推荐' && name !== '关注' && name !== '圈子') cmq_toast('「' + name + '」频道内容开发中');
    });
  });

  /* ---------- AI / 快捷入口 ---------- */
  document.getElementById('btnAi').addEventListener('click', () => { location.href = 'ai.html'; });
  document.getElementById('btnBolt').addEventListener('click', () => cmq_toast('快捷功能入口开发中'));

  /* ---------- 关注频道头像行 ---------- */
  document.querySelectorAll('.cmq_fl-avitem').forEach(item => {
    item.addEventListener('click', () => {
      const name = item.getAttribute('data-fl');
      if (name === '关注更多') cmq_toast('关注更多创作者功能开发中');
      else cmq_toast('进入「' + name + '」主页功能开发中');
    });
  });

  /* ---------- 圈子频道交互 ---------- */
  const btnCirMore = document.getElementById('btnCirMore');
  if (btnCirMore) btnCirMore.addEventListener('click', () => cmq_toast('发现更多圈子开发中'));
  document.querySelectorAll('.cmq_cir-card').forEach(card => {
    card.addEventListener('click', () => cmq_toast('进入「' + card.alt + '」开发中'));
  });
  const btnFollowAuthor = document.getElementById('btnFollowAuthor');
  if (btnFollowAuthor) btnFollowAuthor.addEventListener('click', () => {
    const followed = btnFollowAuthor.classList.toggle('cmq_cir-followed');
    btnFollowAuthor.textContent = followed ? '已关注' : '关注';
    cmq_toast(followed ? '已关注「半糖雾霾噗」' : '已取消关注');
  });

  /* ---------- 帖子操作：点赞 / 分享 / 评论 ---------- */
  document.querySelectorAll('.cmq_post-act').forEach(btn => {
    btn.addEventListener('click', () => {
      const act = btn.getAttribute('data-act');
      if (act === '赞') {
        btn.classList.toggle('cmq_liked');
        cmq_toast(btn.classList.contains('cmq_liked') ? '已点赞' : '已取消点赞');
      } else {
        cmq_toast(act + '功能开发中');
      }
    });
  });

  /* ---------- 全文展开 / 收起 ---------- */
  const btnMore = document.getElementById('btnMore');
  const fold = document.querySelector('.cmq_post-fold');
  btnMore.addEventListener('click', () => {
    const open = fold.classList.toggle('cmq_post-fold-open');
    btnMore.textContent = open ? '收起' : '…全文';
  });

  /* ---------- 帖子配图点击 ---------- */
  document.querySelectorAll('[data-img]').forEach(img => {
    img.addEventListener('click', () => cmq_toast('查看大图功能开发中'));
  });

  /* ---------- 底部导航 ---------- */
  document.querySelectorAll('.cmq_nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const name = item.getAttribute('data-nav');
      if (item.classList.contains('cmq_nav-active')) return;
      document.querySelectorAll('.cmq_nav-item').forEach(n => n.classList.remove('cmq_nav-active'));
      item.classList.add('cmq_nav-active');
      if (name === '我') { location.href = 'me.html'; return; }
      if (name === '放映') { location.href = 'play.html'; return; }
      if (name === '聊天') { location.href = 'chat.html'; return; }
      cmq_toast('「' + name + '」页面开发中');
    });
  });
});
