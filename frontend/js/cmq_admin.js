/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-04 | 大模型：GLM-5.3-Flash
 * cmq_admin.js —— 后台仪表盘页：管理员登录校验(role=1) + 统计卡片 + ECharts 图表
 * （增删改查已拆分至 admin_manage.html / cmq_admin_manage.js）
 */
'use strict';
(function () {
  const viewLogin = document.getElementById('viewLogin');
  const viewMain = document.getElementById('viewMain');
  const $ = id => document.getElementById(id);

  const state = { charts: [], demoUsed: false };

  /* ---------- 演示模式：CMQ_DEMO 内存数据 ---------- */
  function demoIsOn() { return (window.cmq_is_demo || state.demoUsed) && !!window.CMQ_DEMO; }

  /* 演示模式登录成功（不请求后端） */
  function demoLoginSuccess() {
    const user = { id: 1, cmq_username: 'admin', cmq_nickname: '管理员', cmq_phone: '13800000001', cmq_role: 1, role: 1 };
    cmq_store_set('cmq_token', 'demo-token-admin');
    cmq_store_set('cmq_user', user);
    state.demoUsed = true;
    $('admWho').textContent = '管理员：' + user.cmq_nickname;
    enterMain();
  }

  /* ---------- 登录 ---------- */
  async function adminLogin() {
    const username = $('admUser').value.trim();
    const password = $('admPwd').value;
    if (!username || !password) return cmq_toast('请输入账号和密码');
    if (window.cmq_is_demo) {
      if (username === 'admin' && password === 'admin123') {
        console.log('[cmq-admin] 演示模式登录: admin');
        return demoLoginSuccess();
      }
      return cmq_toast('演示模式仅支持 admin/admin123');
    }
    try {
      const data = await cmq_fetch('/api/user/login', {
        method: 'POST',
        body: JSON.stringify({ username, password })
      });
      console.log('[cmq-admin] 登录返回:', data);
      if (data.user.role !== 1) {
        cmq_toast('该账号不是管理员');
        return;
      }
      cmq_store_set('cmq_token', data.token);
      cmq_store_set('cmq_user', data.user);
      $('admWho').textContent = '管理员：' + data.user.nickname;
      enterMain();
    } catch (e) {
      console.error('[cmq-admin] 登录失败:', e.message);
      if (window.CMQ_DEMO && username === 'admin' && password === 'admin123') {
        cmq_demo_toast_once();
        return demoLoginSuccess();
      }
      cmq_toast(e.message);
    }
  }

  function enterMain() {
    viewLogin.classList.add('cmq_adm-hide');
    viewMain.classList.remove('cmq_adm-hide');
    loadOverview();
  }

  /* ---------- 仪表盘 ---------- */
  const STAT_ITEMS = [
    { key: 'users', label: '注册用户' },
    { key: 'heroes', label: '英雄总数' },
    { key: 'news', label: '资讯总数' },
    { key: 'favs', label: '收藏总数' },
    { key: 'views', label: '资讯总浏览' }
  ];

  async function loadOverview() {
    if (demoIsOn()) {
      const d = window.CMQ_DEMO.overview;
      console.log('[cmq-admin] 仪表盘数据(演示):', d);
      return renderOverview(d);
    }
    try {
      const d = await cmq_fetch('/api/admin/overview');
      console.log('[cmq-admin] 仪表盘数据:', d);
      renderOverview(d);
    } catch (e) {
      console.error('[cmq-admin] 仪表盘加载失败:', e.message);
      if (window.CMQ_DEMO) {
        state.demoUsed = true;
        cmq_demo_toast_once();
        return renderOverview(window.CMQ_DEMO.overview);
      }
      cmq_toast('仪表盘加载失败：' + e.message);
    }
  }

  /* 渲染仪表盘（接口数据 / 演示数据共用） */
  function renderOverview(d) {
    const box = $('statCards');
    box.innerHTML = '';
    STAT_ITEMS.forEach(it => {
      const div = document.createElement('div');
      div.className = 'cmq_adm-card';
      div.innerHTML = `<b>${d[it.key]}</b><span>${it.label}</span>`;
      box.appendChild(div);
    });
    renderCharts(d);
  }

  function renderCharts(d) {
    state.charts.forEach(c => c.dispose());
    state.charts = [
      mkChart('chartPie', {
        type: 'pie', radius: '62%',
        data: d.byCategory,
        label: { color: '#c9cfda' }
      }, '分类英雄数'),
      mkChart('chartBarHero', {
        type: 'bar', data: d.topHeroes.map(x => x.value),
        labels: d.topHeroes.map(x => x.name), color: '#e8b04b'
      }, '人气值'),
      mkChart('chartBarNews', {
        type: 'bar', data: d.hotNews.map(x => x.value),
        labels: d.hotNews.map(x => x.name), color: '#5a9cf8'
      }, '浏览量')
    ];
  }

  function mkChart(domId, opt, seriesName) {
    const chart = echarts.init($(domId));
    let option;
    if (opt.type === 'pie') {
      option = {
        backgroundColor: 'transparent',
        tooltip: { trigger: 'item' },
        legend: { bottom: 0, textStyle: { color: '#9aa2b0', fontSize: 11 } },
        series: [{ name: seriesName, type: 'pie', radius: '58%', data: opt.data, label: opt.label }]
      };
    } else {
      option = {
        backgroundColor: 'transparent',
        tooltip: { trigger: 'axis' },
        grid: { left: 60, right: 16, top: 20, bottom: 46 },
        xAxis: { type: 'category', data: opt.labels, axisLabel: { color: '#9aa2b0', fontSize: 11, rotate: 20 } },
        yAxis: { type: 'value', axisLabel: { color: '#9aa2b0' }, splitLine: { lineStyle: { color: '#2a2f3a' } } },
        series: [{ name: seriesName, type: 'bar', data: opt.data, itemStyle: { color: opt.color, borderRadius: [4, 4, 0, 0] }, barMaxWidth: 30 }]
      };
    }
    chart.setOption(option);
    return chart;
  }

  /* ---------- 事件绑定 ---------- */
  $('btnAdmLogin').addEventListener('click', adminLogin);
  $('admPwd').addEventListener('keyup', e => { if (e.key === 'Enter') adminLogin(); });
  $('btnManage').addEventListener('click', () => { location.href = 'admin_manage.html'; });
  $('btnLogout').addEventListener('click', () => {
    cmq_store_del('cmq_token');
    cmq_store_del('cmq_user');
    cmq_store_del('cmq_admin_token');
    viewMain.classList.add('cmq_adm-hide');
    viewLogin.classList.remove('cmq_adm-hide');
    $('admUser').value = '';
    $('admPwd').value = '';
  });

  window.addEventListener('resize', () => state.charts.forEach(c => c.resize()));

  /* 已有管理员 token 则直接进入 */
  if (cmq_get_token() && (cmq_store_get('cmq_user') || {}).role === 1) enterMain();
})();
