/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 * models/cmq_db.js —— MySQL 连接池 + 建库建表 + 测试数据播种
 */
const mysql = require('mysql2/promise');
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const crypto = require('crypto');

const cmqPool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'cmq_wangzhe',
  waitForConnections: true,
  connectionLimit: 10,
  charset: 'utf8mb4'
});

/* 密码哈希：sha256(盐 + 明文)，禁止明文存储 */
function cmq_hash_password(salt, plain) {
  return crypto.createHash('sha256').update(salt + plain).digest('hex');
}

async function cmq_db_init() {
  /* 先不带库名连接，确保数据库存在 */
  const boot = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || ''
  });
  await boot.query("CREATE DATABASE IF NOT EXISTS cmq_wangzhe DEFAULT CHARSET utf8mb4 COLLATE utf8mb4_unicode_ci");
  await boot.end();

  await cmqPool.query(`
    CREATE TABLE IF NOT EXISTS cmq_users (
      id INT PRIMARY KEY AUTO_INCREMENT,
      cmq_username VARCHAR(50) UNIQUE,
      cmq_phone VARCHAR(20) UNIQUE,
      cmq_password_hash VARCHAR(64) NOT NULL DEFAULT '',
      cmq_salt VARCHAR(32) NOT NULL DEFAULT '',
      cmq_nickname VARCHAR(50) NOT NULL,
      cmq_avatar VARCHAR(255) DEFAULT '',
      cmq_role TINYINT NOT NULL DEFAULT 0,
      cmq_created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);

  /* 旧库迁移：补 cmq_role 列并标记管理员 */
  try {
    await cmqPool.query('ALTER TABLE cmq_users ADD COLUMN cmq_role TINYINT NOT NULL DEFAULT 0');
    console.log('[cmq-db] cmq_users 已补充 cmq_role 列');
  } catch (e) { /* 列已存在则忽略 */ }
  await cmqPool.query("UPDATE cmq_users SET cmq_role=1 WHERE cmq_username='admin' AND cmq_role=0");

  await cmqPool.query(`
    CREATE TABLE IF NOT EXISTS cmq_categories (
      id INT PRIMARY KEY AUTO_INCREMENT,
      cmq_name VARCHAR(50) NOT NULL UNIQUE,
      cmq_icon VARCHAR(255) DEFAULT '',
      cmq_sort INT DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);

  await cmqPool.query(`
    CREATE TABLE IF NOT EXISTS cmq_heroes (
      id INT PRIMARY KEY AUTO_INCREMENT,
      cmq_category_id INT NOT NULL,
      cmq_name VARCHAR(50) NOT NULL,
      cmq_title VARCHAR(100) DEFAULT '',
      cmq_image VARCHAR(255) DEFAULT '',
      cmq_difficulty INT DEFAULT 3,
      cmq_popularity INT DEFAULT 50,
      cmq_description TEXT,
      cmq_skills TEXT,
      FOREIGN KEY (cmq_category_id) REFERENCES cmq_categories(id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);

  await cmqPool.query(`
    CREATE TABLE IF NOT EXISTS cmq_news (
      id INT PRIMARY KEY AUTO_INCREMENT,
      cmq_title VARCHAR(200) NOT NULL,
      cmq_cover VARCHAR(255) DEFAULT '',
      cmq_summary VARCHAR(500) DEFAULT '',
      cmq_content TEXT,
      cmq_author VARCHAR(50) DEFAULT '营地编辑部',
      cmq_views INT DEFAULT 0,
      cmq_created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);

  await cmqPool.query(`
    CREATE TABLE IF NOT EXISTS cmq_favorites (
      id INT PRIMARY KEY AUTO_INCREMENT,
      cmq_user_id INT NOT NULL,
      cmq_target_type VARCHAR(20) NOT NULL DEFAULT 'hero',
      cmq_target_id INT NOT NULL,
      cmq_created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);

  await cmqPool.query(`
    CREATE TABLE IF NOT EXISTS cmq_tokens (
      id INT PRIMARY KEY AUTO_INCREMENT,
      cmq_user_id INT NOT NULL,
      cmq_token VARCHAR(64) NOT NULL,
      cmq_expires_at DATETIME NOT NULL,
      cmq_created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);

  await cmq_seed_if_empty();
  console.log('[cmq-db] MySQL 就绪: ' + (process.env.DB_NAME || 'cmq_wangzhe'));
}

/* 空表时播种测试数据（每表至少 8 条） */
async function cmq_seed_if_empty() {
  const [cats] = await cmqPool.query('SELECT COUNT(*) AS n FROM cmq_categories');
  if (cats[0].n > 0) return;

  await cmqPool.query(`INSERT INTO cmq_categories (id, cmq_name, cmq_icon, cmq_sort) VALUES
    (1,'对抗路','sword',1),(2,'中路','magic',2),(3,'发育路','bow',3),
    (4,'游走','shield',4),(5,'打野','blade',5),(6,'辅助','heart',6),
    (7,'赛事','trophy',7),(8,'活动','gift',8)`);

  await cmqPool.query(`INSERT INTO cmq_heroes (cmq_category_id, cmq_name, cmq_title, cmq_image, cmq_difficulty, cmq_popularity, cmq_description, cmq_skills) VALUES
    (1,'曹操','枭雄','cmq_hero_caocao.jpg',4,88,'乱世枭雄，依靠吸血与斩杀在对抗路持续压制，大招吸血能力让他在残局中越战越勇。','[{"name":"三尖两刃刀","desc":"挥砍造成范围物理伤害并减速"},{"name":"奸雄","desc":"汲取周围敌人生命，转化为自身护盾"},{"name":"浴血枭雄","desc":"大幅提升吸血与攻击力"}]'),
    (1,'吕布','魔神','cmq_hero_lvbu.jpg',3,85,'魔神降世，方天画戟横扫战场，团战中以真实伤害克制一切坦克。','[{"name":"横扫千军","desc":"挥戟造成范围物理伤害"},{"name":"贪狼之握","desc":"吸收护盾并强化下一次普攻"},{"name":"魔神降世","desc":"跳向目标区域造成范围真实伤害"}]'),
    (1,'夏侯惇','不羁','cmq_hero_xiahoudun.jpg',2,70,'控场型坦克，独眼枭雄，多个控制技能开团保护后排。','[{"name":"豪气斩","desc":"挥刀斩击并减速"},{"name":"龙卷闪","desc":"投掷飞刃造成眩晕"},{"name":"不羁之风","desc":"召唤风暴持续击退敌人"}]'),
    (2,'貂蝉','绝世舞姬','cmq_hero_diaochan.jpg',5,90,'绝世舞姬，依靠大招范围内反复位移与真伤花舞收割战场。','[{"name":"绽放舞步","desc":"位移并抛出花球"},{"name":"芬芳力场","desc":"展开舞域持续造成真实伤害"},{"name":"绝舞","desc":"刷新位移强化机动"}]'),
    (2,'诸葛亮','卧龙','cmq_hero_zhugeliang.jpg',4,82,'峡谷第一中单法师，策算无双，被动策算之书可以刷新技能并打出爆发。','[{"name":"策算之书","desc":"发射三颗法球"},{"name":"时空穿梭","desc":"位移并减速敌人"},{"name":"东风破袭","desc":"召唤连环陨星轰炸"}]'),
    (2,'王昭君','冰雪之华','cmq_hero_wangzhaojun.jpg',3,75,'冰霜美人，大招凛冬将至覆盖大片区域，团战分割战场一绝。','[{"name":"冰封之心","desc":"召唤冰锥减速"},{"name":"禁锢寒霜","desc":"冻结目标"},{"name":"凛冬将至","desc":"召唤暴风雪持续伤害"}]'),
    (3,'后羿','追日弓手','cmq_hero_houyi.jpg',2,80,'站桩输出之王，依靠被动分裂箭与控制大招在团战中火力全开。','[{"name":"灼日之矢","desc":"强化普攻造成灼烧"},{"name":"落日余晖","desc":"范围眩晕射击"},{"name":"惩戒射击","desc":"射出巨型太阳之光"}]'),
    (3,'孙尚香','千金重弩','cmq_hero_sunshangxiang.jpg',4,86,'翻滚射手，平A如炮弹，灵活走位配合翻滚重炮秒杀脆皮。','[{"name":"连珠火炮","desc":"翻滚并强化下一次普攻"},{"name":"究极弩炮","desc":"发射重炮击退敌人"},{"name":"红莲爆弹","desc":"范围爆炸伤害"}]'),
    (3,'鲁班七号','机关造物','cmq_hero_luban.jpg',2,78,'小短腿大输出，被动扫射拆解一切，团战站位是关键。','[{"name":"河豚手雷","desc":"投掷炸弹减速"},{"name":"无敌鲨嘴炮","desc":"直线扫射"},{"name":"空中支援","desc":"召唤导弹轰炸"}]'),
    (5,'兰陵王','隐刃','cmq_hero_lanlingwang.jpg',4,84,'刺客之王，隐身接近后排，一套秒杀脆皮后从容撤离。','[{"name":"秘剑·残光","desc":"投掷飞镖标记"},{"name":"暗隐之爪","desc":"进入隐身并加速"},{"name":"秘剑·极刑","desc":"突进斩杀残血"}]'),
    (5,'阿轲','信念之刃','cmq_hero_ake.jpg',5,76,'背刺女王，从背后攻击必定暴击，大招刷新机制让她收割不停。','[{"name":"死吻","desc":"突进背刺暴击"},{"name":"刺客信条","desc":"隐身并加速"},{"name":"幻舞","desc":"击杀刷新技能"}]'),
    (5,'赵云','龙胆','cmq_hero_zhaoyun.jpg',3,81,'七进七出的常胜将军，突进控制兼备，打野节奏大师。','[{"name":"惊雷之龙","desc":"突进挑飞"},{"name":"破云之龙","desc":"连续突刺"},{"name":"天翔之龙","desc":"跃空横扫击飞"}]'),
    (4,'蔡文姬','蓬莱仙子','cmq_hero_caiwenji.jpg',2,72,  '移动治疗泉，大招群体回复与护盾，保人能力一流。','[{"name":"仙音·绿绮","desc":"弹奏治疗友军"},{"name":"仙音·胡笳","desc":"范围眩晕敌人"},{"name":"仙音·长歌","desc":"召唤治疗领域"}]'),
    (4,'大乔','沧海之曜','cmq_hero_daqiao.jpg',4,68,'战术辅助之王，传送门送队友回家再瞬间返回战场。','[{"name":"鲤跃之潮","desc":"召唤水流推挤"},{"name":"宿命之海","desc":"放逐目标"},{"name":"川流之息","desc":"开启双向传送门"}]'),
    (4,'张飞','狂兽','cmq_hero_zhangfei.jpg',2,74,  '怒吼型肉盾，变大后的群控保护后排堪称移动城墙。','[{"name":"画地为牢","desc":"击退并眩晕"},{"name":"守护机关","desc":"为友军套盾"},{"name":"狂兽血性","desc":"变身巨兽群体击飞"}]'),
    (6,'庄周','逍遥梦蝶','cmq_hero_zhuangzhou.jpg',1,66,'解控大师，骑鱼入梦，大招群体解除控制效果。','[{"name":"化蝶","desc":"放蝶群减速"},{"name":"蝴蝶效应","desc":"解除自身控制"},{"name":"天人合一","desc":"群体解控并减伤"}]');
/* 模板字符串收尾 */
`);

  /* 用户密码均为 sha256+盐 存储；演示账号：admin/admin123、chengmingqi/cm123456 */
  const users = [
    ['admin', '13800000001', '管理员', 1],
    ['chengmingqi', '13012348823', '程茗琪', 0],
    ['wangzhaojun01', '13800000002', '昭君出塞', 0],
    ['diaochan02', '13800000003', '舞姬小蝉', 0],
    ['houyi03', '13800000004', '追日少年', 0],
    ['lanling04', '13800000005', '隐刃传说', 0],
    ['daqiao05', '13800000006', '沧海之光', 0],
    ['luban06', '13800000007', '机关小七', 0]
  ];
  for (const [name, phone, nick, isAdmin] of users) {
    const salt = crypto.randomBytes(8).toString('hex');
    const pwd = isAdmin ? 'admin123' : 'cm123456';
    await cmqPool.query(
      'INSERT INTO cmq_users (cmq_username, cmq_phone, cmq_password_hash, cmq_salt, cmq_nickname, cmq_avatar, cmq_role) VALUES (?,?,?,?,?,?,?)',
      [name, phone, cmq_hash_password(salt, pwd), salt, nick, isAdmin ? '' : 'cmq_avatar.jpg', isAdmin]
    );
  }

  await cmqPool.query(`INSERT INTO cmq_news (cmq_title, cmq_cover, cmq_summary, cmq_content, cmq_author, cmq_views) VALUES
    ('曹操新皮肤「乱世枭雄」爆料','cmq_banner1.jpg','传说品质限定，首周享折扣','据营地爆料，曹操新皮肤乱世枭雄为传说品质限定，附带全新击杀特效与专属语音，上线首周参与活动可享折扣价。','营地爆料君',15230),
    ('王者荣耀世界S2体验服招募开启','cmq_banner4.jpg','填写问卷即可报名','王者荣耀世界第二赛季体验服招募正式开启，玩家可在营地填写问卷报名，本次招募名额有限，先到先得。','营地快讯',9820),
    ('万象棋联动棋盘「锦绣星河」上线','cmq_banner5.jpg','完成对局领联动奖励','万象棋全新联动棋盘锦绣星河正式上线，完成指定对局任务即可领取联动头像框与回城特效。','万象棋运营组',7312),
    ('刀锋宝贝进阶玩法全解析','cmq_banner3.jpg','从出装到连招一篇讲透','刀锋宝贝上线后热度居高不下，本文从技能机制、出装思路到连招细节全面解析，助你快速上手。',  '攻略组',12654),
    ('KPL夏季赛常规赛赛程公布','cmq_banner2.jpg','6月20日燃开战','KPL夏季赛常规赛赛程正式公布，6月20日开战，揭幕战由卫冕冠军对阵老牌劲旅，敬请期待。','赛事中心',20418),
    ('体验服版本更新：英雄平衡性调整','cmq_banner3.jpg','多位热门英雄调整','本次体验服更新对多位热门英雄进行了平衡性调整，包含技能数值微调与机制优化，正式服预计下周同步。','策划有话说',8643),
    ('营地AI助手正式上线beta版','cmq_banner5.jpg','你的贴身游戏助手','营地AI助手beta版正式上线，支持英雄攻略查询、活动资讯问答等多轮对话，欢迎体验反馈。','营地产品组',15320),
    ('新赛季段位继承规则说明','cmq_banner1.jpg','你的段位会怎么变','新赛季即将开启，本文详细说明段位继承规则与奖励发放方式，帮大家提前规划冲分路线。','营地编辑部',5231)`);

  await cmqPool.query(`INSERT INTO cmq_favorites (cmq_user_id, cmq_target_type, cmq_target_id) VALUES
    (1,'hero',1),(1,'hero',4),(2,'hero',1),(2,'news',1),(3,'hero',8),
    (3,'news',3),(4,'hero',10),(5,'news',5)`);

  await cmqPool.query(`INSERT INTO cmq_tokens (cmq_user_id, cmq_token, cmq_expires_at) VALUES
    (1,'seed-token-admin-0001',DATE_ADD(NOW(), INTERVAL 7 DAY)),
    (2,'seed-token-cmq-0002',DATE_ADD(NOW(), INTERVAL 7 DAY)),
    (3,'seed-token-0003',DATE_ADD(NOW(), INTERVAL -1 DAY)),
    (4,'seed-token-0004',DATE_ADD(NOW(), INTERVAL -2 DAY)),
    (5,'seed-token-0005',DATE_ADD(NOW(), INTERVAL 3 DAY)),
    (6,'seed-token-0006',DATE_ADD(NOW(), INTERVAL 1 DAY)),
    (7,'seed-token-0007',DATE_ADD(NOW(), INTERVAL -3 DAY)),
    (8,'seed-token-0008',DATE_ADD(NOW(), INTERVAL 5 DAY))`);

  console.log('[cmq-db] 已播种测试数据：8分类 / 16英雄 / 8资讯 / 8用户 / 8收藏 / 8令牌');
}

module.exports = { cmqPool, cmq_db_init, cmq_hash_password };
