/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * controllers/cmq_ai_controller.js —— 营地AI对话（真实大模型 / 英雄库演示回复）
 */
const { cmqPool } = require('../models/cmq_db');
const { cmq_ok, cmq_err } = require('./cmq_res');
const CMQ_CONFIG = require('../cmq_config');

/* 演示模式回复引擎：意图识别 + 英雄库 + 话题知识库，组织攻略式回答 */
const CMQ_SKIN_KB = {
  '曹操': '曹操目前爆料的传说限定皮肤「乱世枭雄」即将上线，附带全新击杀特效与专属语音，首周参与营地活动可享折扣。',
  '貂蝉': '貂蝉的「遇见胡旋」「仲夏夜之梦」都是高分皮肤，新皮肤情报建议关注营地爆料频道。',
  '孙悟空': '孙悟空「至尊宝」「全息碎影」人气极高，返场时间以官方公告为准。'
};
const CMQ_SPECIAL_HERO_KB = {
  '刀锋宝贝': '刀锋宝贝是一名机动型战士（新手推荐指数4星）：\n· 被动：技能命中后强化下次普攻，记得"技能+平A"交替输出\n· 连招口诀：1技能突进贴脸 → 平A → 2技能格挡反击 → 大招收割残血\n· 出装思路：暗影战斧起手撑减CD，之后补纯净苍穹和名刀保命\n· 对局思路：前期多游走支援中路，团战绕后切射手，别先手开团'
};
const CMQ_OUTFIT_KB = {
  '1': '影忍足 + 暗影战斧 + 反伤刺甲 + 不祥征兆 + 魔女斗篷 + 名刀·司命（半肉抗压流）',
  '2': '秘法之靴 + 回响法杖 + 博学者之怒 + 虚无法杖 + 贤者之书 + 辉月（爆发法师流）',
  '3': '急速战靴 + 无尽战刃 + 末世 + 破晓 + 逐日之弓 + 名刀·司命（暴击输出流）',
  '4': '近卫荣耀 + 抵抗之靴 + 极影 + 不祥征兆 + 魔女斗篷 + 霸者重装（保护辅助流）',
  '5': '贪婪之噬 + 抵抗之靴 + 暗影战斧 + 碎星锤 + 名刀·司命 + 破军（打野刺客流）'
};
const CMQ_RUNE_KB = {
  '1': '10异变 + 10鹰眼 + 10隐匿（物理百穿流）',
  '2': '10梦魇 + 10心眼 + 10狩猎（法术穿透流）',
  '3': '10无双 + 10鹰眼 + 10夺萃（暴击吸血流）',
  '4': '10宿命 + 10虚空 + 10调和（肉度辅助流）',
  '5': '10异变 + 10鹰眼 + 10狩猎（野区爆发流）'
};
/* 英雄别名 → 标准名 */
const CMQ_HERO_ALIAS = { '吕奉先': '吕布', '奉先': '吕布', '卧龙': '诸葛亮', '舞姬': '貂蝉', '昭君': '王昭君', '香香': '孙尚香', '小鲁班': '鲁班七号' };

async function cmq_demo_reply(message, history) {
  const msg = String(message).trim();
  const askPlay = /怎么玩|怎么完|攻略|出装|铭文|连招|上手|教学/.test(msg);
  const askSkin = /皮肤|时装/.test(msg);
  const askCounter = /克制|怕谁|克谁|打不过/.test(msg);
  const askActivity = /活动|版本|体验服|赛季|更新|联动/.test(msg);
  const askRank = /上分|段位|打王者|上号|排位|冲分/.test(msg);
  const isGreeting = /^(你好|您好|hi|hello|在吗|嗨)[!！。~～]?$/i.test(msg);

  /* 1) 查英雄库（支持别名） */
  let hero = null;
  let query = msg;
  for (const [alias, std] of Object.entries(CMQ_HERO_ALIAS)) {
    if (msg.includes(alias)) { query = msg.replace(alias, std); break; }
  }
  try {
    const [rows] = await cmqPool.query(
      'SELECT h.*, c.cmq_name AS category_name FROM cmq_heroes h LEFT JOIN cmq_categories c ON c.id=h.cmq_category_id WHERE INSTR(?, h.cmq_name) > 0 LIMIT 1', [query]);
    if (rows.length) hero = rows[0];
  } catch (e) { console.error('[cmq-ai] 英雄库查询失败', e.message); }

  /* 2) 特殊英雄知识库（英雄表之外的） */
  for (const [name, guide] of Object.entries(CMQ_SPECIAL_HERO_KB)) {
    if (msg.includes(name)) {
      if (askSkin) return `关于${name}的皮肤：` + (CMQ_SKIN_KB[name] || `目前营地暂无${name}的新皮肤爆料，建议关注营地爆料频道获取最新消息～`);
      return guide;
    }
  }

  /* 3) 命中英雄：按意图组织回答 */
  if (hero) {
    let skillsText = '';
    try { skillsText = JSON.parse(hero.cmq_skills || '[]').map(s => s.name + '（' + s.desc + '）').join('；'); } catch (e) {}
    if (askSkin) {
      return CMQ_SKIN_KB[hero.cmq_name] || `${hero.cmq_name}的皮肤可以到营地皮肤馆查看，新皮肤爆料请关注营地首页活动公告～`;
    }
    if (askCounter) {
      return `${hero.cmq_name}的克制思路：他依赖${/吸血|回复/.test(hero.cmq_description || '') ? '吸血续航' : '核心技能'}输出，优先选择带强控或重伤装备的英雄针对他；对线时留好位移躲关键技能，团战让辅助贴身保护后排。`;
    }
    if (askPlay) {
      return `${hero.cmq_name}（${hero.cmq_title}·${hero.category_name}）上手指南：
【技能要点】${skillsText || hero.cmq_description}
【定位】难度${hero.cmq_difficulty}/5，热度${hero.cmq_popularity}。${hero.cmq_description || '注意进场时机'}
【出装】${CMQ_OUTFIT_KB[hero.cmq_category_id] || '参考营地出装助手推荐'}
【铭文】${CMQ_RUNE_KB[hero.cmq_category_id] || '通用物理/法术铭文均可'}
一句话总结：先进训练营练两把连招，再打人机找手感，稳了再上排位～`;
    }
    return `${hero.cmq_name}（${hero.cmq_title}）：${hero.cmq_description || '强力英雄'}。想看具体攻略可以直接问我"${hero.cmq_name}怎么玩"或"${hero.cmq_name}出装"～`;
  }

  /* 4) 通用话题 */
  if (isGreeting) return '你好呀，我是营地AI助手！可以问我：\n· 英雄攻略（如"曹操怎么玩"）\n· 皮肤情报（如"貂蝉新皮肤"）\n· 版本活动、上分建议等话题～';
  if (askSkin) return '近期皮肤情报：曹操传说限定「乱世枭雄」即将上线，首周有折扣活动；更多爆料可以到营地首页查看，或直接问我某位英雄的皮肤～';
  if (askActivity) return '当前版本活动一览：\n· 万象棋联动棋盘「锦绣星河」已上线，完成对局领联动奖励\n· 王者荣耀世界S2体验服招募中，营地首页可报名\n· 新赛季段位继承已开启，详情见营地公告';
  if (askRank) return '上分小建议：\n· 优先练2-3个版本强势英雄，别贪多\n· 排位前先打一局人机热手，保持状态\n· 连败两把就停手休息，心态是上分第一要素\n· 多看小地图，支援比单杀更容易赢';
  if (askPlay) return '英雄攻略要带英雄名哦～比如"曹操怎么玩""貂蝉出装""兰陵王铭文"，我会给你技能要点、出装和铭文的完整攻略';
  return '这个问题有点超出我的知识范围啦～我是游戏助手，更擅长：英雄攻略、出装铭文、皮肤情报、版本活动，换个问题试试？';
}

/* POST /api/ai/chat  { message, history: [{role, content}] } */
async function cmq_ai_chat(req, res) {
  const { message, history } = req.body || {};
  if (!message) return cmq_err(res, 1, '消息不能为空');

  if (!CMQ_CONFIG.aiApiKey) {
    return cmq_ok(res, { reply: await cmq_demo_reply(message, history) });
  }
  try {
    const msgs = [{ role: 'system', content: '你是「王者营地」App的AI游戏助手营地AI，熟悉王者荣耀的英雄玩法、出装、版本活动等。回答简洁友好，使用中文，控制在300字以内。' }];
    (Array.isArray(history) ? history.slice(-10) : []).forEach(h => {
      if (h && h.role && h.content) msgs.push({ role: h.role === 'assistant' ? 'assistant' : 'user', content: String(h.content) });
    });
    msgs.push({ role: 'user', content: String(message) });
    const r = await fetch(CMQ_CONFIG.aiBaseUrl + '/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + CMQ_CONFIG.aiApiKey },
      body: JSON.stringify({ model: CMQ_CONFIG.aiModel, messages: msgs })
    });
    const j = await r.json();
    return cmq_ok(res, { reply: (j.choices && j.choices[0].message.content) || '（无回复）' });
  } catch (e) {
    console.error('[cmq-ai] 大模型调用失败', e.message);
    return cmq_err(res, 502, 'AI服务调用失败：' + e.message);
  }
}

module.exports = { cmq_ai_chat };
