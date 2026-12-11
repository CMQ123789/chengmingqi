/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-04 | 大模型：GLM-5.3-Flash
 * cmq_admin_manage.js —— 后台数据管理页：英雄/资讯/用户 三实体 CRUD（搜索 + 分页 + 增删改查）
 */
'use strict';
(function () {
  const $ = id => document.getElementById(id);

  /* 实体配置：表头 / 渲染列 / 编辑字段 */
  const ENTITIES = {
    heroes: {
      api: '/api/admin/heroes',
      addable: true,
      cols: [
        { key: 'id', label: 'ID' },
        { key: 'cmq_name', label: '名称' },
        { key: 'cmq_title', label: '称号' },
        { key: 'cmq_category_id', label: '分类ID' },
        { key: 'cmq_difficulty', label: '难度' },
        { key: 'cmq_popularity', label: '人气' }
      ],
      fields: [
        { key: 'cmq_name', label: '名称', type: 'text', required: true },
        { key: 'cmq_title', label: '称号', type: 'text' },
        { key: 'cmq_category_id', label: '分类ID(1-6)', type: 'number', required: true },
        { key: 'cmq_difficulty', label: '难度(1-5)', type: 'number' },
        { key: 'cmq_popularity', label: '人气', type: 'number' },
        { key: 'cmq_description', label: '描述', type: 'textarea' }
      ]
    },
    news: {
      api: '/api/admin/news',
      addable: true,
      cols: [
        { key: 'id', label: 'ID' },
        { key: 'cmq_title', label: '标题' },
        { key: 'cmq_author', label: '作者' },
        { key: 'cmq_views', label: '浏览量' },
        { key: 'cmq_created_at', label: '发布时间', fmt: v => (v || '').slice(0, 10) }
      ],
      fields: [
        { key: 'cmq_title', label: '标题', type: 'text', required: true },
        { key: 'cmq_author', label: '作者', type: 'text' },
        { key: 'cmq_summary', label: '摘要', type: 'textarea' },
        { key: 'cmq_content', label: '正文', type: 'textarea' }
      ]
    },
    users: {
      api: '/api/admin/users',
      addable: false,
      cols: [
        { key: 'id', label: 'ID' },
        { key: 'cmq_username', label: '账号' },
        { key: 'cmq_nickname', label: '昵称' },
        { key: 'cmq_phone', label: '手机号' },
        { key: 'cmq_role', label: '角色', fmt: v => Number(v) === 1 ? '管理员' : '用户' },
        { key: 'cmq_created_at', label: '注册时间', fmt: v => (v || '').slice(0, 10) }
      ]
    }
  };

  const state = { entity: 'heroes', keyword: '', page: 1, pageSize: 10, total: 0, demoUsed: false };

  /* ---------- 演示模式：CMQ_DEMO 内存数据（克隆一份供增删改） ---------- */
  const demoState = { heroes: [], news: [], users: [] };
  function demoIsOn() { return (window.cmq_is_demo || state.demoUsed) && !!window.CMQ_DEMO; }
  function demoCloneEntities() {
    if (demoState.heroes.length) return;
    const cp = v => JSON.parse(JSON.stringify(v));
    demoState.heroes = cp(window.CMQ_DEMO.heroes);
    demoState.news = cp(window.CMQ_DEMO.news);
    demoState.users = cp(window.CMQ_DEMO.users);
    console.log('[cmq-admin-manage] 演示数据已载入内存:', demoState);
  }
  /* 演示模式表格：客户端关键字过滤 + 分页 */
  function demoFilterPage(ent) {
    demoCloneEntities();
    const kw = state.keyword.toLowerCase();
    const src = demoState[state.entity] || [];
    const list = src.filter(row => !kw || ent.cols.some(c => String(row[c.key] ?? '').toLowerCase().indexOf(kw) >= 0));
    const total = list.length;
    const totalPages = Math.max(Math.ceil(total / state.pageSize), 1);
    const page = Math.min(Math.max(state.page, 1), totalPages);
    state.page = page;
    const start = (page - 1) * state.pageSize;
    return { list: list.slice(start, start + state.pageSize), total, page };
  }

  /* ---------- 实体表格 ---------- */
  function currentEntity() { return ENTITIES[state.entity]; }

  async function loadTable() {
    const ent = currentEntity();
    if (demoIsOn()) {
      console.log('[cmq-admin-manage] 列表数据(演示):', state.entity);
      return renderTable(ent, demoFilterPage(ent));
    }
    const qs = `?keyword=${encodeURIComponent(state.keyword)}&page=${state.page}&pageSize=${state.pageSize}`;
    try {
      const data = await cmq_fetch(ent.api + qs);
      console.log('[cmq-admin-manage] 列表数据:', state.entity, data);
      renderTable(ent, data);
    } catch (e) {
      console.error('[cmq-admin-manage] 列表加载失败:', e.message);
      if (window.CMQ_DEMO) {
        state.demoUsed = true;
        cmq_demo_toast_once();
        return renderTable(ent, demoFilterPage(ent));
      }
      cmq_toast('列表加载失败：' + e.message);
    }
  }

  /* 渲染表格（接口数据 / 演示数据共用，data: {list,total,page}） */
  function renderTable(ent, data) {
    state.total = data.total;
    $('theadRow').innerHTML = '<tr>' + ent.cols.map(c => `<th>${c.label}</th>`).join('') + '<th>操作</th></tr>';

    const tbody = $('tbodyRow');
    tbody.innerHTML = '';
    data.list.forEach(row => {
      const tr = document.createElement('tr');
      tr.innerHTML = ent.cols.map(c => `<td>${(c.fmt ? c.fmt(row[c.key]) : row[c.key]) ?? ''}</td>`).join('')
        + `<td class="cmq_adm-ops">
            ${ent.addable ? `<button data-act="edit" data-id="${row.id}">编辑</button>` : ''}
            <button data-act="del" data-id="${row.id}" class="cmq_adm-btn-del">删除</button>
          </td>`;
      tbody.appendChild(tr);
    });
    $('admEmpty').classList.toggle('cmq_adm-hide', data.list.length > 0);

    const totalPages = Math.max(Math.ceil(data.total / state.pageSize), 1);
    $('pageInfo').textContent = `第 ${data.page} / ${totalPages} 页 · 共 ${data.total} 条`;
    $('btnPrev').disabled = data.page <= 1;
    $('btnNext').disabled = data.page >= totalPages;
  }

  /* ---------- 新增 / 编辑弹窗 ---------- */
  let editingId = null;

  function openModal(row) {
    const ent = currentEntity();
    editingId = row ? row.id : null;
    $('modalTitle').textContent = (row ? '编辑' : '新增') + ' · ' + ({ heroes: '英雄', news: '资讯' }[state.entity] || '');
    const box = $('modalFields');
    box.innerHTML = '';
    ent.fields.forEach(f => {
      const wrap = document.createElement('div');
      wrap.className = 'cmq_adm-field';
      const label = `<label>${f.label}${f.required ? ' *' : ''}</label>`;
      if (f.type === 'textarea') {
        wrap.innerHTML = label + `<textarea data-key="${f.key}" rows="3">${row ? (row[f.key] || '') : ''}</textarea>`;
      } else {
        wrap.innerHTML = label + `<input data-key="${f.key}" type="${f.type}" value="${row ? (row[f.key] ?? '') : ''}">`;
      }
      box.appendChild(wrap);
    });
    $('admMask').classList.remove('cmq_adm-hide');
  }

  async function saveModal() {
    const ent = currentEntity();
    const body = {};
    let missing = false;
    ent.fields.forEach(f => {
      const el = document.querySelector(`#modalFields [data-key="${f.key}"]`);
      const v = el.value.trim();
      if (f.required && !v) missing = true;
      body[f.key] = f.type === 'number' ? (parseInt(v) || 0) : v;
    });
    if (missing) return cmq_toast('请填写带 * 的必填项');
    /* 演示模式：仅修改内存数组，不请求后端 */
    if (demoIsOn()) {
      demoCloneEntities();
      if (editingId) {
        const row = demoState[state.entity].find(x => String(x.id) === String(editingId));
        if (row) Object.assign(row, body);
        console.log('[cmq-admin-manage] 演示模式编辑:', state.entity, row);
      } else {
        const seq = state.entity === 'heroes' ? 'heroes' : 'news';
        const newId = Math.max.apply(null, demoState[seq].map(x => x.id).concat([0])) + 1;
        const row = Object.assign({ id: newId }, body);
        if (state.entity === 'news') { row.cmq_views = 0; row.cmq_created_at = '2026-12-04 12:00:00'; }
        demoState[seq].push(row);
        console.log('[cmq-admin-manage] 演示模式新增:', seq, row);
      }
      cmq_toast('演示模式：操作不会保存');
      $('admMask').classList.add('cmq_adm-hide');
      loadTable();
      return;
    }
    try {
      if (editingId) {
        await cmq_fetch(ent.api + '/' + editingId, { method: 'PUT', body: JSON.stringify(body) });
        cmq_toast('修改成功');
      } else {
        await cmq_fetch(ent.api, { method: 'POST', body: JSON.stringify(body) });
        cmq_toast('新增成功');
      }
      $('admMask').classList.add('cmq_adm-hide');
      loadTable();
    } catch (e) {
      console.error('[cmq-admin-manage] 保存失败:', e.message);
      cmq_toast('保存失败：' + e.message);
    }
  }

  /* ---------- 删除 ---------- */
  async function deleteRow(id) {
    if (!confirm('确认删除 ID 为 ' + id + ' 的记录？删除后不可恢复。')) return;
    /* 演示模式：仅修改内存数组，不请求后端 */
    if (demoIsOn()) {
      demoCloneEntities();
      const arr = demoState[state.entity];
      const idx = arr.findIndex(x => String(x.id) === String(id));
      if (idx >= 0) arr.splice(idx, 1);
      console.log('[cmq-admin-manage] 演示模式删除:', state.entity, id, '剩余', arr.length, '条');
      cmq_toast('演示模式：操作不会保存');
      loadTable();
      return;
    }
    try {
      await cmq_fetch(currentEntity().api + '/' + id, { method: 'DELETE' });
      cmq_toast('删除成功');
      loadTable();
    } catch (e) {
      console.error('[cmq-admin-manage] 删除失败:', e.message);
      cmq_toast('删除失败：' + e.message);
    }
  }

  /* ---------- 事件绑定 ---------- */
  $('btnLogout').addEventListener('click', () => {
    cmq_store_del('cmq_token');
    cmq_store_del('cmq_user');
    cmq_store_del('cmq_admin_token');
    location.href = 'admin.html';
  });

  document.querySelectorAll('.cmq_adm-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.cmq_adm-tab').forEach(t => t.classList.remove('cmq_adm-tab-on'));
      tab.classList.add('cmq_adm-tab-on');
      state.entity = tab.getAttribute('data-entity');
      state.keyword = '';
      $('admKeyword').value = '';
      state.page = 1;
      $('btnAdd').style.display = currentEntity().addable ? '' : 'none';
      loadTable();
    });
  });

  $('btnSearch').addEventListener('click', () => {
    state.keyword = $('admKeyword').value.trim();
    state.page = 1;
    loadTable();
  });
  $('admKeyword').addEventListener('keyup', e => { if (e.key === 'Enter') $('btnSearch').click(); });
  $('btnAdd').addEventListener('click', () => openModal(null));
  $('btnModalCancel').addEventListener('click', () => $('admMask').classList.add('cmq_adm-hide'));
  $('btnModalSave').addEventListener('click', saveModal);
  $('btnPrev').addEventListener('click', () => { state.page--; loadTable(); });
  $('btnNext').addEventListener('click', () => { state.page++; loadTable(); });
  $('tbodyRow').addEventListener('click', e => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const id = btn.getAttribute('data-id');
    if (btn.getAttribute('data-act') === 'del') return deleteRow(id);
    findRowAndEdit(id);
  });

  async function findRowAndEdit(id) {
    /* 演示模式：直接从内存数组取行 */
    if (demoIsOn()) {
      demoCloneEntities();
      const row = demoState[state.entity].find(x => String(x.id) === String(id));
      console.log('[cmq-admin-manage] 演示模式取编辑行:', state.entity, row);
      if (row) openModal(row);
      return;
    }
    try {
      const data = await cmq_fetch(currentEntity().api + `?page=1&pageSize=50`);
      const row = data.list.find(x => String(x.id) === String(id));
      if (row) openModal(row);
    } catch (e) { cmq_toast('获取编辑数据失败'); }
  }

  /* 登录守卫：非管理员直接回仪表盘页登录 */
  const user = cmq_store_get('cmq_user') || {};
  if (!cmq_get_token() || user.role !== 1) {
    location.replace('admin.html');
  } else {
    $('admWho').textContent = '管理员：' + (user.cmq_nickname || user.nickname || '管理员');
    loadTable();
  }
})();
