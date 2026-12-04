/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 */
/* cmq_login.js —— 登录页交互：视图切换 / 倒计时 / 短信登录 / 一键登录 */
'use strict';
document.addEventListener('DOMContentLoaded', () => {
  cmq_init_bg('cmqBg');

  const quickView = document.getElementById('viewQuick');
  const phoneView = document.getElementById('viewPhone');

  /* 视图切换 */
  document.getElementById('btnToPhone').addEventListener('click', () => switchView('phone'));
  document.getElementById('btnBack').addEventListener('click', () => switchView('quick'));
  function switchView(name) {
    const isPhone = name === 'phone';
    quickView.classList.toggle('cmq_view-active', !isPhone);
    phoneView.classList.toggle('cmq_view-active', isPhone);
    document.getElementById('btnHelp').style.visibility = isPhone ? 'hidden' : 'visible';
  }

  /* 帮助按钮 */
  document.getElementById('btnHelp').addEventListener('click', () => cmq_toast('遇到问题？请联系客服或查看帮助中心'));

  /* 底部第三方登录占位（两个视图共用 data-third） */
  document.querySelectorAll('[data-third]').forEach(btn => {
    btn.addEventListener('click', () => {
      const kind = btn.getAttribute('data-third');
      cmq_toast(kind === 'qq' ? 'QQ登录功能演示中…' : kind === 'wechat' ? '微信登录功能演示中…' : '更多登录方式敬请期待');
    });
  });

  /* 演示模式登录：返回演示用户并写入登录态（静态托管无后端，POST 会 405） */
  function cmq_demo_login(nickname) {
    const demoUser = (window.CMQ_DEMO && CMQ_DEMO.users[0]) || { id: 2, cmq_username: 'chengmingqi', cmq_nickname: '程茗琪', cmq_role: 0 };
    if (nickname) demoUser = Object.assign({}, demoUser, { cmq_nickname: nickname });
    cmq_store_set(cmq_token_key, 'demo-token-pages');
    cmq_store_set(cmq_user_key, demoUser);
    cmq_toast('登录成功（在线演示模式），正在进入营地…');
    setTimeout(() => { location.href = 'home.html'; }, 900);
  }

  /* 一键登录（演示：使用内置演示账号） */
  document.getElementById('btnQuickLogin').addEventListener('click', async () => {
    if (window.cmq_is_demo) { cmq_demo_login(); return; }
    try {
      const data = await cmq_fetch('/api/user/login', {
        method: 'POST',
        body: JSON.stringify({ phone: '13012348823', smsCode: '246810' })
      });
      cmq_store_set(cmq_token_key, data.token);
      cmq_store_set(cmq_user_key, data.user);
      cmq_toast('登录成功，正在进入营地…');
      setTimeout(() => { location.href = 'home.html'; }, 900);
    } catch (e) {
      cmq_toast(e.message);
    }
  });

  /* 手机号登录 */
  const inputPhone = document.getElementById('inputPhone');
  const inputSms = document.getElementById('inputSms');
  const btnSms = document.getElementById('btnSms');
  const btnLogin = document.getElementById('btnLogin');

  btnSms.addEventListener('click', () => {
    const phone = inputPhone.value.trim();
    if (!/^1[3-9]\d{9}$/.test(phone)) { cmq_toast('请输入正确的手机号'); return; }
    if (window.cmq_is_demo) { cmq_toast('验证码已发送（在线演示码 246810）'); countdown(60); return; }
    cmq_fetch('/api/user/sms', { method: 'POST', body: JSON.stringify({ phone }) })
      .then(() => {
        cmq_toast('验证码已发送（演示码 246810）');
        countdown(60);
      })
      .catch(e => cmq_toast(e.message));
  });

  function countdown(sec) {
    btnSms.disabled = true;
    let left = sec;
    btnSms.textContent = left + 's后重发';
    const timer = setInterval(() => {
      left--;
      if (left <= 0) { clearInterval(timer); btnSms.disabled = false; btnSms.textContent = '获取验证码'; }
      else btnSms.textContent = left + 's后重发';
    }, 1000);
  }

  btnLogin.addEventListener('click', async () => {
    const phone = inputPhone.value.trim();
    const sms = inputSms.value.trim();
    if (!/^1[3-9]\d{9}$/.test(phone)) { cmq_toast('请输入正确的手机号'); return; }
    if (!/^\d{4,6}$/.test(sms)) { cmq_toast('请输入验证码'); return; }
    if (window.cmq_is_demo) { cmq_demo_login(); return; }
    try {
      const data = await cmq_fetch('/api/user/login', {
        method: 'POST',
        body: JSON.stringify({ phone, smsCode: sms })
      });
      cmq_store_set(cmq_token_key, data.token);
      cmq_store_set(cmq_user_key, data.user);
      cmq_toast('登录成功，正在进入营地…');
      setTimeout(() => { location.href = 'home.html'; }, 900);
    } catch (e) {
      cmq_toast(e.message);
    }
  });

  /* 输入框即时校验反馈（多余字符过滤） */
  inputPhone.addEventListener('input', () => { inputPhone.value = inputPhone.value.replace(/\D/g, '').slice(0, 11); });
  inputSms.addEventListener('input', () => { inputSms.value = inputSms.value.replace(/\D/g, '').slice(0, 6); });
});
