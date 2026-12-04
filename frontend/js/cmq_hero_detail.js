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

  /* 渲染英雄详情（接口数据 / 演示数据共用） */
  function renderHero(h) {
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
  }

  /* 演示模式 / 接口失败兜底：从 CMQ_DEMO.heroes 按 id 查找 */
  function findDemoHero() {
    return (window.CMQ_DEMO || { heroes: [] }).heroes.find(x => String(x.id) === String(id));
  }

  async function loadDetail() {
    if (window.cmq_is_demo && window.CMQ_DEMO) {
      const h = findDemoHero();
      console.log('[cmq] 演示模式：英雄详情本地查找', h);
      if (!h) {
        cmq_toast('演示数据中未找到该英雄，返回列表页');
        setTimeout(() => { location.href = 'heroes.html'; }, 1200);
        return;
      }
      cmq_demo_toast_once();
      return renderHero(h);
    }
    try {
      const h = await cmq_fetch('/api/heroes/' + id);
      renderHero(h);
    } catch (e) {
      console.error('[cmq] 英雄详情加载失败:', e.message);
      const h = findDemoHero();
      if (h) {
        cmq_demo_toast_once();
        return renderHero(h);
      }
      cmq_toast('英雄详情加载失败：' + e.message);
    }
  }

  document.getElementById('btnBack').addEventListener('click', () => { location.href = 'heroes.html'; });
  loadDetail();
});
