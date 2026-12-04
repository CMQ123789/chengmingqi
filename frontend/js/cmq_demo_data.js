/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-04 | 大模型：GLM-5.3-Flash
 * cmq_demo_data.js —— 在线演示模式静态数据（全局 CMQ_DEMO）
 * 页面部署到 github.io / gitee 等静态托管无法访问后端接口时，各页面自动改用本数据渲染。
 * 数据与 backend/models/cmq_db.js 播种数据一一对应：8分类 / 16英雄 / 8资讯 / 8用户。
 */
'use strict';
(function () {
  const CMQ_DEMO = {
    /* 8 个分类（对应 cmq_categories 播种数据） */
    categories: [
      { id: 1, cmq_name: '对抗路', cmq_icon: 'sword', cmq_sort: 1 },
      { id: 2, cmq_name: '中路', cmq_icon: 'magic', cmq_sort: 2 },
      { id: 3, cmq_name: '发育路', cmq_icon: 'bow', cmq_sort: 3 },
      { id: 4, cmq_name: '游走', cmq_icon: 'shield', cmq_sort: 4 },
      { id: 5, cmq_name: '打野', cmq_icon: 'blade', cmq_sort: 5 },
      { id: 6, cmq_name: '辅助', cmq_icon: 'heart', cmq_sort: 6 },
      { id: 7, cmq_name: '赛事', cmq_icon: 'trophy', cmq_sort: 7 },
      { id: 8, cmq_name: '活动', cmq_icon: 'gift', cmq_sort: 8 }
    ],

    /* 16 个英雄（对应 cmq_heroes 播种数据，id 按插入顺序 1-16） */
    heroes: [
      { id: 1, cmq_category_id: 1, category_name: '对抗路', cmq_name: '曹操', cmq_title: '枭雄', cmq_image: 'cmq_hero_caocao.jpg', cmq_difficulty: 4, cmq_popularity: 88, cmq_description: '乱世枭雄，依靠吸血与斩杀在对抗路持续压制，大招吸血能力让他在残局中越战越勇。', cmq_skills: '[{"name":"三尖两刃刀","desc":"挥砍造成范围物理伤害并减速"},{"name":"奸雄","desc":"汲取周围敌人生命，转化为自身护盾"},{"name":"浴血枭雄","desc":"大幅提升吸血与攻击力"}]' },
      { id: 2, cmq_category_id: 1, category_name: '对抗路', cmq_name: '吕布', cmq_title: '魔神', cmq_image: 'cmq_hero_lvbu.jpg', cmq_difficulty: 3, cmq_popularity: 85, cmq_description: '魔神降世，方天画戟横扫战场，团战中以真实伤害克制一切坦克。', cmq_skills: '[{"name":"横扫千军","desc":"挥戟造成范围物理伤害"},{"name":"贪狼之握","desc":"吸收护盾并强化下一次普攻"},{"name":"魔神降世","desc":"跳向目标区域造成范围真实伤害"}]' },
      { id: 3, cmq_category_id: 1, category_name: '对抗路', cmq_name: '夏侯惇', cmq_title: '不羁', cmq_image: 'cmq_hero_xiahoudun.jpg', cmq_difficulty: 2, cmq_popularity: 70, cmq_description: '控场型坦克，独眼枭雄，多个控制技能开团保护后排。', cmq_skills: '[{"name":"豪气斩","desc":"挥刀斩击并减速"},{"name":"龙卷闪","desc":"投掷飞刃造成眩晕"},{"name":"不羁之风","desc":"召唤风暴持续击退敌人"}]' },
      { id: 4, cmq_category_id: 2, category_name: '中路', cmq_name: '貂蝉', cmq_title: '绝世舞姬', cmq_image: 'cmq_hero_diaochan.jpg', cmq_difficulty: 5, cmq_popularity: 90, cmq_description: '绝世舞姬，依靠大招范围内反复位移与真伤花舞收割战场。', cmq_skills: '[{"name":"绽放舞步","desc":"位移并抛出花球"},{"name":"芬芳力场","desc":"展开舞域持续造成真实伤害"},{"name":"绝舞","desc":"刷新位移强化机动"}]' },
      { id: 5, cmq_category_id: 2, category_name: '中路', cmq_name: '诸葛亮', cmq_title: '卧龙', cmq_image: 'cmq_hero_zhugeliang.jpg', cmq_difficulty: 4, cmq_popularity: 82, cmq_description: '峡谷第一中单法师，策算无双，被动策算之书可以刷新技能并打出爆发。', cmq_skills: '[{"name":"策算之书","desc":"发射三颗法球"},{"name":"时空穿梭","desc":"位移并减速敌人"},{"name":"东风破袭","desc":"召唤连环陨星轰炸"}]' },
      { id: 6, cmq_category_id: 2, category_name: '中路', cmq_name: '王昭君', cmq_title: '冰雪之华', cmq_image: 'cmq_hero_wangzhaojun.jpg', cmq_difficulty: 3, cmq_popularity: 75, cmq_description: '冰霜美人，大招凛冬将至覆盖大片区域，团战分割战场一绝。', cmq_skills: '[{"name":"冰封之心","desc":"召唤冰锥减速"},{"name":"禁锢寒霜","desc":"冻结目标"},{"name":"凛冬将至","desc":"召唤暴风雪持续伤害"}]' },
      { id: 7, cmq_category_id: 3, category_name: '发育路', cmq_name: '后羿', cmq_title: '追日弓手', cmq_image: 'cmq_hero_houyi.jpg', cmq_difficulty: 2, cmq_popularity: 80, cmq_description: '站桩输出之王，依靠被动分裂箭与控制大招在团战中火力全开。', cmq_skills: '[{"name":"灼日之矢","desc":"强化普攻造成灼烧"},{"name":"落日余晖","desc":"范围眩晕射击"},{"name":"惩戒射击","desc":"射出巨型太阳之光"}]' },
      { id: 8, cmq_category_id: 3, category_name: '发育路', cmq_name: '孙尚香', cmq_title: '千金重弩', cmq_image: 'cmq_hero_sunshangxiang.jpg', cmq_difficulty: 4, cmq_popularity: 86, cmq_description: '翻滚射手，平A如炮弹，灵活走位配合翻滚重炮秒杀脆皮。', cmq_skills: '[{"name":"连珠火炮","desc":"翻滚并强化下一次普攻"},{"name":"究极弩炮","desc":"发射重炮击退敌人"},{"name":"红莲爆弹","desc":"范围爆炸伤害"}]' },
      { id: 9, cmq_category_id: 3, category_name: '发育路', cmq_name: '鲁班七号', cmq_title: '机关造物', cmq_image: 'cmq_hero_luban.jpg', cmq_difficulty: 2, cmq_popularity: 78, cmq_description: '小短腿大输出，被动扫射拆解一切，团战站位是关键。', cmq_skills: '[{"name":"河豚手雷","desc":"投掷炸弹减速"},{"name":"无敌鲨嘴炮","desc":"直线扫射"},{"name":"空中支援","desc":"召唤导弹轰炸"}]' },
      { id: 10, cmq_category_id: 5, category_name: '打野', cmq_name: '兰陵王', cmq_title: '隐刃', cmq_image: 'cmq_hero_lanlingwang.jpg', cmq_difficulty: 4, cmq_popularity: 84, cmq_description: '刺客之王，隐身接近后排，一套秒杀脆皮后从容撤离。', cmq_skills: '[{"name":"秘剑·残光","desc":"投掷飞镖标记"},{"name":"暗隐之爪","desc":"进入隐身并加速"},{"name":"秘剑·极刑","desc":"突进斩杀残血"}]' },
      { id: 11, cmq_category_id: 5, category_name: '打野', cmq_name: '阿轲', cmq_title: '信念之刃', cmq_image: 'cmq_hero_ake.jpg', cmq_difficulty: 5, cmq_popularity: 76, cmq_description: '背刺女王，从背后攻击必定暴击，大招刷新机制让她收割不停。', cmq_skills: '[{"name":"死吻","desc":"突进背刺暴击"},{"name":"刺客信条","desc":"隐身并加速"},{"name":"幻舞","desc":"击杀刷新技能"}]' },
      { id: 12, cmq_category_id: 5, category_name: '打野', cmq_name: '赵云', cmq_title: '龙胆', cmq_image: 'cmq_hero_zhaoyun.jpg', cmq_difficulty: 3, cmq_popularity: 81, cmq_description: '七进七出的常胜将军，突进控制兼备，打野节奏大师。', cmq_skills: '[{"name":"惊雷之龙","desc":"突进挑飞"},{"name":"破云之龙","desc":"连续突刺"},{"name":"天翔之龙","desc":"跃空横扫击飞"}]' },
      { id: 13, cmq_category_id: 4, category_name: '游走', cmq_name: '蔡文姬', cmq_title: '蓬莱仙子', cmq_image: 'cmq_hero_caiwenji.jpg', cmq_difficulty: 2, cmq_popularity: 72, cmq_description: '移动治疗泉，大招群体回复与护盾，保人能力一流。', cmq_skills: '[{"name":"仙音·绿绮","desc":"弹奏治疗友军"},{"name":"仙音·胡笳","desc":"范围眩晕敌人"},{"name":"仙音·长歌","desc":"召唤治疗领域"}]' },
      { id: 14, cmq_category_id: 4, category_name: '游走', cmq_name: '大乔', cmq_title: '沧海之曜', cmq_image: 'cmq_hero_daqiao.jpg', cmq_difficulty: 4, cmq_popularity: 68, cmq_description: '战术辅助之王，传送门送队友回家再瞬间返回战场。', cmq_skills: '[{"name":"鲤跃之潮","desc":"召唤水流推挤"},{"name":"宿命之海","desc":"放逐目标"},{"name":"川流之息","desc":"开启双向传送门"}]' },
      { id: 15, cmq_category_id: 4, category_name: '游走', cmq_name: '张飞', cmq_title: '狂兽', cmq_image: 'cmq_hero_zhangfei.jpg', cmq_difficulty: 2, cmq_popularity: 74, cmq_description: '怒吼型肉盾，变大后的群控保护后排堪称移动城墙。', cmq_skills: '[{"name":"画地为牢","desc":"击退并眩晕"},{"name":"守护机关","desc":"为友军套盾"},{"name":"狂兽血性","desc":"变身巨兽群体击飞"}]' },
      { id: 16, cmq_category_id: 6, category_name: '辅助', cmq_name: '庄周', cmq_title: '逍遥梦蝶', cmq_image: 'cmq_hero_zhuangzhou.jpg', cmq_difficulty: 1, cmq_popularity: 66, cmq_description: '解控大师，骑鱼入梦，大招群体解除控制效果。', cmq_skills: '[{"name":"化蝶","desc":"放蝶群减速"},{"name":"蝴蝶效应","desc":"解除自身控制"},{"name":"天人合一","desc":"群体解控并减伤"}]' }
    ],

    /* 8 条资讯（对应 cmq_news 播种数据） */
    news: [
      { id: 1, cmq_title: '曹操新皮肤「乱世枭雄」爆料', cmq_cover: 'cmq_banner1.jpg', cmq_summary: '传说品质限定，首周享折扣', cmq_content: '据营地爆料，曹操新皮肤乱世枭雄为传说品质限定，附带全新击杀特效与专属语音，上线首周参与活动可享折扣价。', cmq_author: '营地爆料君', cmq_views: 15230, cmq_created_at: '2026-12-01 09:12:00' },
      { id: 2, cmq_title: '王者荣耀世界S2体验服招募开启', cmq_cover: 'cmq_banner4.jpg', cmq_summary: '填写问卷即可报名', cmq_content: '王者荣耀世界第二赛季体验服招募正式开启，玩家可在营地填写问卷报名，本次招募名额有限，先到先得。', cmq_author: '营地快讯', cmq_views: 9820, cmq_created_at: '2026-11-30 10:30:00' },
      { id: 3, cmq_title: '万象棋联动棋盘「锦绣星河」上线', cmq_cover: 'cmq_banner5.jpg', cmq_summary: '完成对局领联动奖励', cmq_content: '万象棋全新联动棋盘锦绣星河正式上线，完成指定对局任务即可领取联动头像框与回城特效。', cmq_author: '万象棋运营组', cmq_views: 7312, cmq_created_at: '2026-11-29 14:05:00' },
      { id: 4, cmq_title: '刀锋宝贝进阶玩法全解析', cmq_cover: 'cmq_banner3.jpg', cmq_summary: '从出装到连招一篇讲透', cmq_content: '刀锋宝贝上线后热度居高不下，本文从技能机制、出装思路到连招细节全面解析，助你快速上手。', cmq_author: '攻略组', cmq_views: 12654, cmq_created_at: '2026-11-28 11:47:00' },
      { id: 5, cmq_title: 'KPL夏季赛常规赛赛程公布', cmq_cover: 'cmq_banner2.jpg', cmq_summary: '6月20日燃开战', cmq_content: 'KPL夏季赛常规赛赛程正式公布，6月20日开战，揭幕战由卫冕冠军对阵老牌劲旅，敬请期待。', cmq_author: '赛事中心', cmq_views: 20418, cmq_created_at: '2026-11-27 16:20:00' },
      { id: 6, cmq_title: '体验服版本更新：英雄平衡性调整', cmq_cover: 'cmq_banner3.jpg', cmq_summary: '多位热门英雄调整', cmq_content: '本次体验服更新对多位热门英雄进行了平衡性调整，包含技能数值微调与机制优化，正式服预计下周同步。', cmq_author: '策划有话说', cmq_views: 8643, cmq_created_at: '2026-11-26 09:55:00' },
      { id: 7, cmq_title: '营地AI助手正式上线beta版', cmq_cover: 'cmq_banner5.jpg', cmq_summary: '你的贴身游戏助手', cmq_content: '营地AI助手beta版正式上线，支持英雄攻略查询、活动资讯问答等多轮对话，欢迎体验反馈。', cmq_author: '营地产品组', cmq_views: 15320, cmq_created_at: '2026-11-25 13:33:00' },
      { id: 8, cmq_title: '新赛季段位继承规则说明', cmq_cover: 'cmq_banner1.jpg', cmq_summary: '你的段位会怎么变', cmq_content: '新赛季即将开启，本文详细说明段位继承规则与奖励发放方式，帮大家提前规划冲分路线。', cmq_author: '营地编辑部', cmq_views: 5231, cmq_created_at: '2026-11-24 08:15:00' }
    ],

    /* 8 个用户（对应 cmq_users 播种数据，密码均为 sha256+盐 存储不在此展示） */
    users: [
      { id: 1, cmq_username: 'admin', cmq_phone: '13800000001', cmq_nickname: '管理员', cmq_avatar: '', cmq_role: 1, cmq_created_at: '2026-11-01 09:00:00' },
      { id: 2, cmq_username: 'chengmingqi', cmq_phone: '13012348823', cmq_nickname: '程茗琪', cmq_avatar: 'cmq_avatar.jpg', cmq_role: 0, cmq_created_at: '2026-11-02 10:10:00' },
      { id: 3, cmq_username: 'wangzhaojun01', cmq_phone: '13800000002', cmq_nickname: '昭君出塞', cmq_avatar: 'cmq_avatar.jpg', cmq_role: 0, cmq_created_at: '2026-11-03 11:20:00' },
      { id: 4, cmq_username: 'diaochan02', cmq_phone: '13800000003', cmq_nickname: '舞姬小蝉', cmq_avatar: 'cmq_avatar.jpg', cmq_role: 0, cmq_created_at: '2026-11-04 12:30:00' },
      { id: 5, cmq_username: 'houyi03', cmq_phone: '13800000004', cmq_nickname: '追日少年', cmq_avatar: 'cmq_avatar.jpg', cmq_role: 0, cmq_created_at: '2026-11-05 13:40:00' },
      { id: 6, cmq_username: 'lanling04', cmq_phone: '13800000005', cmq_nickname: '隐刃传说', cmq_avatar: 'cmq_avatar.jpg', cmq_role: 0, cmq_created_at: '2026-11-06 14:50:00' },
      { id: 7, cmq_username: 'daqiao05', cmq_phone: '13800000006', cmq_nickname: '沧海之光', cmq_avatar: 'cmq_avatar.jpg', cmq_role: 0, cmq_created_at: '2026-11-07 15:00:00' },
      { id: 8, cmq_username: 'luban06', cmq_phone: '13800000007', cmq_nickname: '机关小七', cmq_avatar: 'cmq_avatar.jpg', cmq_role: 0, cmq_created_at: '2026-11-08 16:10:00' }
    ],

    /* 仿 GET /api/admin/overview 仪表盘结构（users/heroes/news/favs/views/byCategory/topHeroes/hotNews） */
    overview: {
      users: 8,
      heroes: 16,
      news: 8,
      favs: 8,
      views: 94628,
      byCategory: [
        { name: '对抗路', value: 3 },
        { name: '中路', value: 3 },
        { name: '发育路', value: 3 },
        { name: '游走', value: 3 },
        { name: '打野', value: 3 },
        { name: '辅助', value: 1 },
        { name: '赛事', value: 0 },
        { name: '活动', value: 0 }
      ],
      topHeroes: [
        { name: '貂蝉', value: 90 },
        { name: '曹操', value: 88 },
        { name: '孙尚香', value: 86 },
        { name: '吕布', value: 85 },
        { name: '兰陵王', value: 84 },
        { name: '诸葛亮', value: 82 },
        { name: '赵云', value: 81 },
        { name: '后羿', value: 80 }
      ],
      hotNews: [
        { name: 'KPL夏季赛常规赛赛程公布', value: 20418 },
        { name: '营地AI助手正式上线beta版', value: 15320 },
        { name: '曹操新皮肤「乱世枭雄」爆料', value: 15230 },
        { name: '刀锋宝贝进阶玩法全解析', value: 12654 },
        { name: '王者荣耀世界S2体验服招募开启', value: 9820 },
        { name: '体验服版本更新：英雄平衡性调整', value: 8643 },
        { name: '万象棋联动棋盘「锦绣星河」上线', value: 7312 },
        { name: '新赛季段位继承规则说明', value: 5231 }
      ]
    },

    /* 演示 AI 回复（轮换使用） */
    ai_replies: [
      '你好呀，我是营地AI助手～王者峡谷目前有100多位英雄，分为坦克、战士、刺客、法师、射手、辅助六大职业。想了解某个英雄的出装或连招，可以直接问我哦，比如「貂蝉怎么出装」。',
      '关于上分建议：新手推荐从后羿、鲁班七号这类站桩射手或夏侯惇这类控场坦克入手，容错率高；进阶可以练习貂蝉、兰陵王等操作型英雄。记得多看小地图、掌握兵线节奏，胜率会稳步提升。',
      '本赛季福利多多：完成每日对局可以领取钻石和皮肤碎片，KPL赛事期间还有竞猜活动。关注营地福利中心签到，连续签到7天可以领取专属头像框，新赛季冲分加油！',
      '铭文搭配小课堂：射手通用搭配是红色无双、蓝色夺萃、绿色鹰眼；法师推荐红色梦魇、蓝色轮回、绿色心眼。刺客可以选择红色异变、蓝色隐匿、绿色鹰眼，前期伤害更高。祝你在峡谷旗开得胜！'
    ]
  };

  window.CMQ_DEMO = CMQ_DEMO;
  console.log('[cmq-demo] 演示数据已加载:', CMQ_DEMO);
})();
