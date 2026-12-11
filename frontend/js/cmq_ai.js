/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 */
/* cmq_ai.js —— 营地AI 对话页 */
(function () {
  const hero = document.getElementById('aiHero');
  const hotLabel = document.getElementById('aiHotLabel');
  const chips = document.getElementById('aiChips');
  const msgs = document.getElementById('aiMsgs');
  const input = document.getElementById('aiInput');
  const btnSend = document.getElementById('btnSend');
  const chatLog = []; // [{role, content}] 供接口带上下文

  /* 返回首页 */
  document.getElementById('btnBack').addEventListener('click', () => {
    location.href = 'home.html';
  });
  document.getElementById('btnMore').addEventListener('click', () => cmq_toast('更多功能开发中'));

  /* 发送一条消息 */
  async function send(text) {
    text = (text || '').trim();
    if (!text) return;
    enterChat();
    addRow('user', text);
    input.value = '';
    const typing = addTyping();
    /* 演示模式：静态托管无法调用后端与大模型，返回本地演示回答 */
    if (window.cmq_is_demo) {
      setTimeout(() => {
        typing.remove();
        addRow('ai', cmq_demo_reply(text));
        scrollBottom();
      }, 700);
      input.value = '';
      return;
    }
    try {
      /* cmq_fetch 已解析响应体并校验 code，直接返回 data */
      const data = await cmq_fetch('/api/ai/chat', {
        method: 'POST',
        body: JSON.stringify({ message: text, history: chatLog.slice(-10) })
      });
      addRow('ai', data.reply);
      chatLog.push({ role: 'user', content: text });
      chatLog.push({ role: 'assistant', content: data.reply });
    } catch (e) {
      addRow('ai', '网络开小差了，请稍后再试～');
      return;
    }
    typing.remove();
    scrollBottom();
  }

  /* 演示模式回答：按关键词匹配英雄要点，兜底为通用提示 */
  function cmq_demo_reply(text) {
    const t = (text || '').toLowerCase();
    const heroes = (window.CMQ_DEMO && CMQ_DEMO.heroes) || [];
    const hit = heroes.find(h => t.indexOf(h.cmq_name) >= 0 || (h.cmq_title && t.indexOf(h.cmq_title) >= 0));
    if (hit) {
      const skills = JSON.parse(hit.cmq_skills || '[]');
      return hit.cmq_name + '（' + hit.cmq_title + '）：' + hit.cmq_description +
        ' 核心技能：' + skills.map(s => s.name + '——' + s.desc).join('；');
    }
    if (/出装|装备/.test(t)) return '出装思路：前期以核心输出装为主，中期补防御保命，后期根据对方阵容灵活调整。你可以问我具体英雄，比如"貂蝉怎么出装"。';
    if (/你好|hi|hello|你是/.test(t)) return '你好，我是营地AI助手（在线演示模式）。想聊英雄玩法可以问我"曹操怎么玩"、"貂蝉出装"这类问题～';
    return '在线演示模式下我只会回答英雄相关的问题哦，比如"后羿怎么玩"、"兰陵王出装"。完整版AI助手请本地运行项目体验～';
  }

  /* 首次提问后隐藏欢迎区，切换为对话视图 */
  function enterChat() {
    if (!hero.classList.contains('cmq_ai-hide')) {
      hero.classList.add('cmq_ai-hide');
      hotLabel.classList.add('cmq_ai-hide');
      chips.classList.add('cmq_ai-hide');
      document.getElementById('aiSpacer').classList.add('cmq_ai-hide');
      msgs.classList.remove('cmq_ai-hide');
    }
  }

  function addRow(role, text) {
    const row = document.createElement('div');
    row.className = 'cmq_ai-row ' + (role === 'user' ? 'cmq_ai-row-user' : 'cmq_ai-row-ai');
    const bubble = document.createElement('div');
    bubble.className = 'cmq_ai-bubble';
    bubble.textContent = text;
    row.appendChild(bubble);
    msgs.appendChild(row);
    scrollBottom();
    return row;
  }

  function addTyping() {
    const row = document.createElement('div');
    row.className = 'cmq_ai-row cmq_ai-row-ai';
    row.innerHTML = '<div class="cmq_ai-bubble"><span class="cmq_ai-typing"><i></i><i></i><i></i></span></div>';
    msgs.appendChild(row);
    scrollBottom();
    return row;
  }

  function scrollBottom() { msgs.scrollTop = msgs.scrollHeight; }

  chips.addEventListener('click', (ev) => {
    const chip = ev.target.closest('.cmq_ai-chip');
    if (chip) send(chip.textContent);
  });
  btnSend.addEventListener('click', () => send(input.value));
  input.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') send(input.value); });
})();
