/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * cmq_heroes.js —— 英雄图鉴列表页：搜索 + 分类筛选 + 分页
 */
'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('heroGrid');
  const catBox = document.getElementById('catChips');
  const input = document.getElementById('inputKeyword');
  const emptyTip = document.getElementById('emptyTip');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const pageInfo = document.getElementById('pageInfo');

  const state = { keyword: '', category: '', page: 1, pageSize: 10, total: 0 };

  document.getElementById('btnBack').addEventListener('click', () => { location.href = 'home.html'; });

  /* 渲染分类 chips（接口数据 / 演示数据共用） */
  function buildChips(cats) {
    console.log('[cmq] 分类列表:', cats);
    const all = document.createElement('button');
    all.className = 'cmq_hl-chip cmq_hl-chip-on';
    all.textContent = '全部';
    all.setAttribute('data-cat', '');
    catBox.appendChild(all);
    cats.forEach(c => {
      const b = document.createElement('button');
      b.className = 'cmq_hl-chip';
      b.textContent = c.cmq_name;
      b.setAttribute('data-cat', c.id);
      catBox.appendChild(b);
    });
    catBox.addEventListener('click', e => {
      const chip = e.target.closest('.cmq_hl-chip');
      if (!chip) return;
      catBox.querySelectorAll('.cmq_hl-chip').forEach(x => x.classList.remove('cmq_hl-chip-on'));
      chip.classList.add('cmq_hl-chip-on');
      state.category = chip.getAttribute('data-cat');
      state.page = 1;
      loadHeroes();
    });
  }

  /* 加载分类 chips */
  async function loadCats() {
    if (window.cmq_is_demo && window.CMQ_DEMO) {
      console.log('[cmq] 演示模式：分类使用本地数据');
      return buildChips(window.CMQ_DEMO.categories);
    }
    try {
      const cats = await cmq_fetch('/api/categories');
      buildChips(cats);
    } catch (e) {
      console.error('[cmq] 分类加载失败:', e.message);
      if (window.CMQ_DEMO) {
        cmq_demo_toast_once();
        return buildChips(window.CMQ_DEMO.categories);
      }
      cmq_toast('分类加载失败：' + e.message);
    }
  }

  /* 渲染英雄列表（接口数据 / 演示数据共用，data: {list,total,page}） */
  function renderHeroList(data) {
    state.total = data.total;
    grid.innerHTML = '';
    data.list.forEach(h => {
      const card = document.createElement('div');
      card.className = 'cmq_hl-card';
      card.innerHTML = `
        <img class="cmq_hl-img" src="images/${h.cmq_image}" alt="${h.cmq_name}">
        <div class="cmq_hl-info">
          <b>${h.cmq_name}</b>
          <span>${h.cmq_title}</span>
          <i>${h.category_name}</i>
        </div>`;
      card.addEventListener('click', () => { location.href = 'hero_detail.html?id=' + h.id; });
      grid.appendChild(card);
    });
    emptyTip.classList.toggle('cmq_hl-hide', data.list.length > 0);
    const totalPages = Math.max(Math.ceil(data.total / state.pageSize), 1);
    pageInfo.textContent = `第 ${data.page} / ${totalPages} 页 · 共 ${data.total} 个`;
    btnPrev.disabled = data.page <= 1;
    btnNext.disabled = data.page >= totalPages;
  }

  /* 演示模式：对 CMQ_DEMO.heroes 做客户端搜索 / 分类过滤 / 分页 */
  function demoHeroPage() {
    const kw = state.keyword.toLowerCase();
    const list = window.CMQ_DEMO.heroes.filter(h => {
      const catOk = !state.category || String(h.cmq_category_id) === String(state.category);
      const kwOk = !kw || (h.cmq_name + h.cmq_title).toLowerCase().indexOf(kw) >= 0;
      return catOk && kwOk;
    });
    const total = list.length;
    const totalPages = Math.max(Math.ceil(total / state.pageSize), 1);
    const page = Math.min(Math.max(state.page, 1), totalPages);
    state.page = page;
    const start = (page - 1) * state.pageSize;
    renderHeroList({ list: list.slice(start, start + state.pageSize), total, page });
  }

  /* 加载英雄列表 */
  async function loadHeroes() {
    if (window.cmq_is_demo && window.CMQ_DEMO) {
      console.log('[cmq] 演示模式：英雄列表本地过滤分页');
      return demoHeroPage();
    }
    const qs = `?keyword=${encodeURIComponent(state.keyword)}&category=${state.category}&page=${state.page}&pageSize=${state.pageSize}`;
    try {
      const data = await cmq_fetch('/api/heroes' + qs);
      console.log('[cmq] 英雄列表:', data);
      renderHeroList(data);
    } catch (e) {
      console.error('[cmq] 英雄列表加载失败:', e.message);
      if (window.CMQ_DEMO) {
        cmq_demo_toast_once();
        return demoHeroPage();
      }
      cmq_toast('英雄列表加载失败：' + e.message);
    }
  }

  /* 搜索 */
  function doSearch() {
    state.keyword = input.value.trim();
    state.page = 1;
    loadHeroes();
  }
  document.getElementById('btnSearch').addEventListener('click', doSearch);
  input.addEventListener('keyup', e => { if (e.key === 'Enter') doSearch(); });

  btnPrev.addEventListener('click', () => { state.page--; loadHeroes(); });
  btnNext.addEventListener('click', () => { state.page++; loadHeroes(); });

  loadCats();
  loadHeroes();
});
