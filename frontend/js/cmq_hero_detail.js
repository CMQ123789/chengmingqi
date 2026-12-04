/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * cmq_hero_detail.js —— 英雄详情页：解析 URL ?id= 并渲染详情
 */
'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const id = new URLSearchParams(location.search).get('id');
  if (!id) {
    cmq_toast('缺少英雄参数，返回列表页');
    setTimeout(() => { location.href = 'heroes.html'; }, 1200);
    return;
  }

  async function loadDetail() {
    try {
      const h = await cmq_fetch('/api/heroes/' + id);
      console.log('[cmq] 英雄详情:', h);
      document.title = '王者营地 - ' + h.cmq_name;
      document.getElementById('heroImg').src = 'images/' + h.cmq_image;
      document.getElementById('heroImg').alt = h.cmq_name;
      document.getElementById('heroName').textContent = h.cmq_name;
      document.getElementById('heroTitle').textContent = h.cmq_title;
      document.getElementById('heroCat').textContent = h.category_name;
      document.getElementById('heroDiff').textContent = h.cmq_difficulty + ' / 5';
      document.getElementById('heroPop').textContent = h.cmq_popularity;
      document.getElementById('heroDesc').textContent = h.cmq_description || '暂无英雄故事';

      const list = document.getElementById('skillList');
      let skills = [];
      try { skills = JSON.parse(h.cmq_skills || '[]'); } catch (e) { skills = []; }
      if (!skills.length) {
        list.innerHTML = '<p class="cmq_hd-noskill">暂无技能数据</p>';
        return;
      }
      skills.forEach((s, i) => {
        const row = document.createElement('div');
        row.className = 'cmq_hd-skill';
        row.innerHTML = `
          <em>${i + 1}</em>
          <div>
            <b>${s.name}</b>
            <p>${s.desc}</p>
          </div>`;
        list.appendChild(row);
      });
    } catch (e) {
      console.error('[cmq] 英雄详情加载失败:', e.message);
      cmq_toast('英雄详情加载失败：' + e.message);
    }
  }

  document.getElementById('btnBack').addEventListener('click', () => { location.href = 'heroes.html'; });
  loadDetail();
});
