-- MySQL dump 10.13  Distrib 8.0.30, for Win64 (x86_64)
--
-- Host: localhost    Database: cmq_wangzhe
-- ------------------------------------------------------
-- Server version	8.0.30

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `cmq_categories`
--

DROP TABLE IF EXISTS `cmq_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cmq_categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cmq_name` varchar(50) NOT NULL,
  `cmq_icon` varchar(255) DEFAULT '',
  `cmq_sort` int DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `cmq_name` (`cmq_name`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cmq_categories`
--

LOCK TABLES `cmq_categories` WRITE;
/*!40000 ALTER TABLE `cmq_categories` DISABLE KEYS */;
INSERT INTO `cmq_categories` VALUES (1,'对抗路','sword',1),(2,'中路','magic',2),(3,'发育路','bow',3),(4,'游走','shield',4),(5,'打野','blade',5),(6,'辅助','heart',6),(7,'赛事','trophy',7),(8,'活动','gift',8);
/*!40000 ALTER TABLE `cmq_categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cmq_favorites`
--

DROP TABLE IF EXISTS `cmq_favorites`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cmq_favorites` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cmq_user_id` int NOT NULL,
  `cmq_target_type` varchar(20) NOT NULL DEFAULT 'hero',
  `cmq_target_id` int NOT NULL,
  `cmq_created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cmq_favorites`
--

LOCK TABLES `cmq_favorites` WRITE;
/*!40000 ALTER TABLE `cmq_favorites` DISABLE KEYS */;
INSERT INTO `cmq_favorites` VALUES (1,1,'hero',1,'2026-12-02 14:50:58'),(2,1,'hero',4,'2026-12-02 14:50:58'),(3,2,'hero',1,'2026-12-02 14:50:58'),(4,2,'news',1,'2026-12-02 14:50:58'),(5,3,'hero',8,'2026-12-02 14:50:58'),(6,3,'news',3,'2026-12-02 14:50:58'),(7,4,'hero',10,'2026-12-02 14:50:58'),(8,5,'news',5,'2026-12-02 14:50:58');
/*!40000 ALTER TABLE `cmq_favorites` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cmq_heroes`
--

DROP TABLE IF EXISTS `cmq_heroes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cmq_heroes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cmq_category_id` int NOT NULL,
  `cmq_name` varchar(50) NOT NULL,
  `cmq_title` varchar(100) DEFAULT '',
  `cmq_image` varchar(255) DEFAULT '',
  `cmq_difficulty` int DEFAULT '3',
  `cmq_popularity` int DEFAULT '50',
  `cmq_description` text,
  `cmq_skills` text,
  PRIMARY KEY (`id`),
  KEY `cmq_category_id` (`cmq_category_id`),
  CONSTRAINT `cmq_heroes_ibfk_1` FOREIGN KEY (`cmq_category_id`) REFERENCES `cmq_categories` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cmq_heroes`
--

LOCK TABLES `cmq_heroes` WRITE;
/*!40000 ALTER TABLE `cmq_heroes` DISABLE KEYS */;
INSERT INTO `cmq_heroes` VALUES (1,1,'曹操','枭雄','cmq_hero_caocao.jpg',4,88,'乱世枭雄，依靠吸血与斩杀在对抗路持续压制，大招吸血能力让他在残局中越战越勇。','[{\"name\":\"三尖两刃刀\",\"desc\":\"挥砍造成范围物理伤害并减速\"},{\"name\":\"奸雄\",\"desc\":\"汲取周围敌人生命，转化为自身护盾\"},{\"name\":\"浴血枭雄\",\"desc\":\"大幅提升吸血与攻击力\"}]'),(2,1,'吕布','魔神','cmq_hero_lvbu.jpg',3,85,'魔神降世，方天画戟横扫战场，团战中以真实伤害克制一切坦克。','[{\"name\":\"横扫千军\",\"desc\":\"挥戟造成范围物理伤害\"},{\"name\":\"贪狼之握\",\"desc\":\"吸收护盾并强化下一次普攻\"},{\"name\":\"魔神降世\",\"desc\":\"跳向目标区域造成范围真实伤害\"}]'),(3,1,'夏侯惇','不羁','cmq_hero_xiahoudun.jpg',2,70,'控场型坦克，独眼枭雄，多个控制技能开团保护后排。','[{\"name\":\"豪气斩\",\"desc\":\"挥刀斩击并减速\"},{\"name\":\"龙卷闪\",\"desc\":\"投掷飞刃造成眩晕\"},{\"name\":\"不羁之风\",\"desc\":\"召唤风暴持续击退敌人\"}]'),(4,2,'貂蝉','绝世舞姬','cmq_hero_diaochan.jpg',5,90,'绝世舞姬，依靠大招范围内反复位移与真伤花舞收割战场。','[{\"name\":\"绽放舞步\",\"desc\":\"位移并抛出花球\"},{\"name\":\"芬芳力场\",\"desc\":\"展开舞域持续造成真实伤害\"},{\"name\":\"绝舞\",\"desc\":\"刷新位移强化机动\"}]'),(5,2,'诸葛亮','卧龙','cmq_hero_zhugeliang.jpg',4,82,'峡谷第一中单法师，策算无双，被动策算之书可以刷新技能并打出爆发。','[{\"name\":\"策算之书\",\"desc\":\"发射三颗法球\"},{\"name\":\"时空穿梭\",\"desc\":\"位移并减速敌人\"},{\"name\":\"东风破袭\",\"desc\":\"召唤连环陨星轰炸\"}]'),(6,2,'王昭君','冰雪之华','cmq_hero_wangzhaojun.jpg',3,75,'冰霜美人，大招凛冬将至覆盖大片区域，团战分割战场一绝。','[{\"name\":\"冰封之心\",\"desc\":\"召唤冰锥减速\"},{\"name\":\"禁锢寒霜\",\"desc\":\"冻结目标\"},{\"name\":\"凛冬将至\",\"desc\":\"召唤暴风雪持续伤害\"}]'),(7,3,'后羿','追日弓手','cmq_hero_houyi.jpg',2,80,'站桩输出之王，依靠被动分裂箭与控制大招在团战中火力全开。','[{\"name\":\"灼日之矢\",\"desc\":\"强化普攻造成灼烧\"},{\"name\":\"落日余晖\",\"desc\":\"范围眩晕射击\"},{\"name\":\"惩戒射击\",\"desc\":\"射出巨型太阳之光\"}]'),(8,3,'孙尚香','千金重弩','cmq_hero_sunshangxiang.jpg',4,86,'翻滚射手，平A如炮弹，灵活走位配合翻滚重炮秒杀脆皮。','[{\"name\":\"连珠火炮\",\"desc\":\"翻滚并强化下一次普攻\"},{\"name\":\"究极弩炮\",\"desc\":\"发射重炮击退敌人\"},{\"name\":\"红莲爆弹\",\"desc\":\"范围爆炸伤害\"}]'),(9,3,'鲁班七号','机关造物','cmq_hero_luban.jpg',2,78,'小短腿大输出，被动扫射拆解一切，团战站位是关键。','[{\"name\":\"河豚手雷\",\"desc\":\"投掷炸弹减速\"},{\"name\":\"无敌鲨嘴炮\",\"desc\":\"直线扫射\"},{\"name\":\"空中支援\",\"desc\":\"召唤导弹轰炸\"}]'),(10,5,'兰陵王','隐刃','cmq_hero_lanlingwang.jpg',4,84,'刺客之王，隐身接近后排，一套秒杀脆皮后从容撤离。','[{\"name\":\"秘剑·残光\",\"desc\":\"投掷飞镖标记\"},{\"name\":\"暗隐之爪\",\"desc\":\"进入隐身并加速\"},{\"name\":\"秘剑·极刑\",\"desc\":\"突进斩杀残血\"}]'),(11,5,'阿轲','信念之刃','cmq_hero_ake.jpg',5,76,'背刺女王，从背后攻击必定暴击，大招刷新机制让她收割不停。','[{\"name\":\"死吻\",\"desc\":\"突进背刺暴击\"},{\"name\":\"刺客信条\",\"desc\":\"隐身并加速\"},{\"name\":\"幻舞\",\"desc\":\"击杀刷新技能\"}]'),(12,5,'赵云','龙胆','cmq_hero_zhaoyun.jpg',3,81,'七进七出的常胜将军，突进控制兼备，打野节奏大师。','[{\"name\":\"惊雷之龙\",\"desc\":\"突进挑飞\"},{\"name\":\"破云之龙\",\"desc\":\"连续突刺\"},{\"name\":\"天翔之龙\",\"desc\":\"跃空横扫击飞\"}]'),(13,4,'蔡文姬','蓬莱仙子','cmq_hero_caiwenji.jpg',2,72,'移动治疗泉，大招群体回复与护盾，保人能力一流。','[{\"name\":\"仙音·绿绮\",\"desc\":\"弹奏治疗友军\"},{\"name\":\"仙音·胡笳\",\"desc\":\"范围眩晕敌人\"},{\"name\":\"仙音·长歌\",\"desc\":\"召唤治疗领域\"}]'),(14,4,'大乔','沧海之曜','cmq_hero_daqiao.jpg',4,68,'战术辅助之王，传送门送队友回家再瞬间返回战场。','[{\"name\":\"鲤跃之潮\",\"desc\":\"召唤水流推挤\"},{\"name\":\"宿命之海\",\"desc\":\"放逐目标\"},{\"name\":\"川流之息\",\"desc\":\"开启双向传送门\"}]'),(15,4,'张飞','狂兽','cmq_hero_zhangfei.jpg',2,74,'怒吼型肉盾，变大后的群控保护后排堪称移动城墙。','[{\"name\":\"画地为牢\",\"desc\":\"击退并眩晕\"},{\"name\":\"守护机关\",\"desc\":\"为友军套盾\"},{\"name\":\"狂兽血性\",\"desc\":\"变身巨兽群体击飞\"}]'),(16,6,'庄周','逍遥梦蝶','cmq_hero_zhuangzhou.jpg',1,66,'解控大师，骑鱼入梦，大招群体解除控制效果。','[{\"name\":\"化蝶\",\"desc\":\"放蝶群减速\"},{\"name\":\"蝴蝶效应\",\"desc\":\"解除自身控制\"},{\"name\":\"天人合一\",\"desc\":\"群体解控并减伤\"}]');
/*!40000 ALTER TABLE `cmq_heroes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cmq_news`
--

DROP TABLE IF EXISTS `cmq_news`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cmq_news` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cmq_title` varchar(200) NOT NULL,
  `cmq_cover` varchar(255) DEFAULT '',
  `cmq_summary` varchar(500) DEFAULT '',
  `cmq_content` text,
  `cmq_author` varchar(50) DEFAULT '营地编辑部',
  `cmq_views` int DEFAULT '0',
  `cmq_created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cmq_news`
--

LOCK TABLES `cmq_news` WRITE;
/*!40000 ALTER TABLE `cmq_news` DISABLE KEYS */;
INSERT INTO `cmq_news` VALUES (1,'曹操新皮肤「乱世枭雄」爆料','cmq_banner1.jpg','传说品质限定，首周享折扣','据营地爆料，曹操新皮肤乱世枭雄为传说品质限定，附带全新击杀特效与专属语音，上线首周参与活动可享折扣价。','营地爆料君',15230,'2026-12-02 14:50:58'),(2,'王者荣耀世界S2体验服招募开启','cmq_banner4.jpg','填写问卷即可报名','王者荣耀世界第二赛季体验服招募正式开启，玩家可在营地填写问卷报名，本次招募名额有限，先到先得。','营地快讯',9820,'2026-12-02 14:50:58'),(3,'万象棋联动棋盘「锦绣星河」上线','cmq_banner5.jpg','完成对局领联动奖励','万象棋全新联动棋盘锦绣星河正式上线，完成指定对局任务即可领取联动头像框与回城特效。','万象棋运营组',7312,'2026-12-02 14:50:58'),(4,'刀锋宝贝进阶玩法全解析','cmq_banner3.jpg','从出装到连招一篇讲透','刀锋宝贝上线后热度居高不下，本文从技能机制、出装思路到连招细节全面解析，助你快速上手。','攻略组',12654,'2026-12-02 14:50:58'),(5,'KPL夏季赛常规赛赛程公布','cmq_banner2.jpg','6月20日燃开战','KPL夏季赛常规赛赛程正式公布，6月20日开战，揭幕战由卫冕冠军对阵老牌劲旅，敬请期待。','赛事中心',20418,'2026-12-02 14:50:58'),(6,'体验服版本更新：英雄平衡性调整','cmq_banner3.jpg','多位热门英雄调整','本次体验服更新对多位热门英雄进行了平衡性调整，包含技能数值微调与机制优化，正式服预计下周同步。','策划有话说',8643,'2026-12-02 14:50:58'),(7,'营地AI助手正式上线beta版','cmq_banner5.jpg','你的贴身游戏助手','营地AI助手beta版正式上线，支持英雄攻略查询、活动资讯问答等多轮对话，欢迎体验反馈。','营地产品组',15320,'2026-12-02 14:50:58'),(8,'新赛季段位继承规则说明','cmq_banner1.jpg','你的段位会怎么变','新赛季即将开启，本文详细说明段位继承规则与奖励发放方式，帮大家提前规划冲分路线。','营地编辑部',5231,'2026-12-02 14:50:58');
/*!40000 ALTER TABLE `cmq_news` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cmq_tokens`
--

DROP TABLE IF EXISTS `cmq_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cmq_tokens` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cmq_user_id` int NOT NULL,
  `cmq_token` varchar(64) NOT NULL,
  `cmq_expires_at` datetime NOT NULL,
  `cmq_created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cmq_tokens`
--

LOCK TABLES `cmq_tokens` WRITE;
/*!40000 ALTER TABLE `cmq_tokens` DISABLE KEYS */;
INSERT INTO `cmq_tokens` VALUES (1,1,'seed-token-admin-0001','2026-12-09 14:50:58','2026-12-02 14:50:58'),(2,2,'seed-token-cmq-0002','2026-12-09 14:50:58','2026-12-02 14:50:58'),(3,3,'seed-token-0003','2026-12-01 14:50:58','2026-12-02 14:50:58'),(4,4,'seed-token-0004','2026-11-30 14:50:58','2026-12-02 14:50:58'),(5,5,'seed-token-0005','2026-12-05 14:50:58','2026-12-02 14:50:58'),(6,6,'seed-token-0006','2026-12-03 14:50:58','2026-12-02 14:50:58'),(7,7,'seed-token-0007','2026-11-29 14:50:58','2026-12-02 14:50:58'),(8,8,'seed-token-0008','2026-12-07 14:50:58','2026-12-02 14:50:58'),(9,2,'b81927dea3d148f6b4aa19e8a5902c55','2026-12-09 14:51:08','2026-12-02 14:51:08'),(10,2,'650d28f431794c308b7b365e660a4ff2','2026-12-09 14:58:29','2026-12-02 14:58:29'),(11,2,'de2494f29bae48ee8fb7eeb791d6a1e4','2026-12-09 14:59:29','2026-12-02 14:59:29'),(12,2,'1a130122c81743e6a6c8dc0bdca8b7b5','2026-12-09 15:26:40','2026-12-02 15:26:40'),(13,2,'00b06d92552c4ef5bef0dfa1d09de563','2026-12-09 15:28:32','2026-12-02 15:28:32'),(14,2,'ad83c1c6ebfd476896185656591b148b','2026-12-09 15:48:12','2026-12-02 15:48:12'),(15,2,'3cd85b5d59804fc692db6d5bdd56614a','2026-12-09 15:54:53','2026-12-02 15:54:53'),(16,2,'44a7b89b4f944617bdac7efa059043fb','2026-12-09 16:42:02','2026-12-02 16:42:02'),(17,2,'8ab50a6e791445fd9d12f00509291bf5','2026-12-09 16:50:18','2026-12-02 16:50:18'),(18,2,'b42d1bb245164d698be8a65c6594aaac','2026-12-09 16:55:08','2026-12-02 16:55:08'),(19,2,'5212cba591bf4c3187b6d9fdc3cd7448','2026-12-09 16:55:32','2026-12-02 16:55:32'),(20,2,'f65c50789a2542aba4063ed1b0bae7fb','2026-12-09 19:26:51','2026-12-02 19:26:51'),(21,2,'917c05675d08472b9799ce4654940b47','2026-12-09 19:27:31','2026-12-02 19:27:31'),(22,2,'e999914c34e842e4a678b53005475a1c','2026-12-09 19:33:39','2026-12-02 19:33:39'),(23,2,'a600576a495f43a4aca55221c761522c','2026-12-09 20:21:50','2026-12-02 20:21:50'),(24,2,'cb72da2b795f49aa9546f94b5f663f7d','2026-12-09 21:00:30','2026-12-02 21:00:30'),(25,2,'eacbcaa1ddea4fbe9219f1389978492a','2026-12-09 21:04:36','2026-12-02 21:04:36'),(26,2,'3794d42bdabf416395289ee7735dcac0','2026-12-09 21:16:38','2026-12-02 21:16:38'),(27,2,'cc9c42f3054a42f593ee55fe861eccb4','2026-12-09 21:17:46','2026-12-02 21:17:46'),(28,2,'837b83685d534d14b749de93b494ef13','2026-12-09 21:19:58','2026-12-02 21:19:58'),(29,2,'75dd6453ca2f460b8032fdbac339910c','2026-12-09 21:21:22','2026-12-02 21:21:22'),(30,2,'aad3a3aeef9b4e689057540aa10b80f6','2026-12-09 21:23:11','2026-12-02 21:23:11'),(31,1,'5ea201e797504836b8be9cd9f6435f96','2026-12-09 21:34:46','2026-12-02 21:34:46');
/*!40000 ALTER TABLE `cmq_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cmq_users`
--

DROP TABLE IF EXISTS `cmq_users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cmq_users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cmq_username` varchar(50) DEFAULT NULL,
  `cmq_phone` varchar(20) DEFAULT NULL,
  `cmq_password_hash` varchar(64) NOT NULL DEFAULT '',
  `cmq_salt` varchar(32) NOT NULL DEFAULT '',
  `cmq_nickname` varchar(50) NOT NULL,
  `cmq_avatar` varchar(255) DEFAULT '',
  `cmq_created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `cmq_role` tinyint NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `cmq_username` (`cmq_username`),
  UNIQUE KEY `cmq_phone` (`cmq_phone`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cmq_users`
--

LOCK TABLES `cmq_users` WRITE;
/*!40000 ALTER TABLE `cmq_users` DISABLE KEYS */;
INSERT INTO `cmq_users` VALUES (1,'admin','13800000001','90ea04fc9ed1200ad3928e48999a5a9c617db584891a648de67b2397a361a57a','5a94d84f496454f7','管理员','','2026-12-02 14:50:58',1),(2,'chengmingqi','13012348823','848f97e5547ec2dfe16378829f54fded0ee5c46428c364d1a66f6b73b7e1f639','4979c4d946b490d4','程茗琪','cmq_avatar.jpg','2026-12-02 14:50:58',0),(3,'wangzhaojun01','13800000002','4e791053d2c2915f3da9ba95b5c6e5c88687dfbe58fe6f28b6bf911339766be5','7a2d5b72ba710836','昭君出塞','cmq_avatar.jpg','2026-12-02 14:50:58',0),(4,'diaochan02','13800000003','9ef2003725e622e1781f2c4b338be0a842f6d42731415ee6e277d8d89b2036ea','fa2f54e97f20d785','舞姬小蝉','cmq_avatar.jpg','2026-12-02 14:50:58',0),(5,'houyi03','13800000004','555dce693fed450eac2272b5b5cbc363c79bda3ce68123214dfc2fb1902c7aff','6701a7d363743c10','追日少年','cmq_avatar.jpg','2026-12-02 14:50:58',0),(6,'lanling04','13800000005','27dd62d9fc2adbc1e34d89119b87e6924ff61749cb2c7089874a27799e1fa4d2','44f7c8b0732433f3','隐刃传说','cmq_avatar.jpg','2026-12-02 14:50:58',0),(7,'daqiao05','13800000006','04b4f7ce4c886a89dafc71dd6eb3698b48f4d693bbd75b884c80d4c70749fd80','6c6bef1bd434f3f2','沧海之光','cmq_avatar.jpg','2026-12-02 14:50:58',0),(8,'luban06','13800000007','210acb42fd8bc65cf1e467495e0b52ee030c04c88e0967520d179b94202fb2ef','e616c1d917f497a4','机关小七','cmq_avatar.jpg','2026-12-02 14:50:58',0),(9,'teststu01','13999990001','60a7e7acdf2d0af21a4ba37e85daf774fb61cec9207ac87f247d5e5cdaf0ae08','e1b73f8fbdd64d23','teststu01','cmq_avatar.jpg','2026-12-02 21:34:45',0);
/*!40000 ALTER TABLE `cmq_users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-02 21:35:38
