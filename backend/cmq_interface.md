<!--
姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
-->

# cmq_interface.md —— 接口文档（追加写入，禁止覆盖）

统一响应格式：`{ "code": 0, "msg": "提示信息", "data": {...} }`，code=0 成功，非 0 失败。
认证方式：`Authorization: Bearer <token>`（登录接口返回 token）。服务端口 8212。

## 2026-12-02 初始接口清单

| 接口路径 | 方法 | 请求参数（示例） | 响应格式（示例） |
|---|---|---|---|
| /api/user/sms | POST | `{"phone":"13012348823"}` | `{"code":0,"msg":"验证码已发送（演示环境固定为246810）","data":{"demoCode":"246810"}}` |
| /api/user/login | POST | 手机号登录：`{"phone":"13012348823","smsCode":"246810"}`；账号登录：`{"username":"admin","password":"admin123"}` | `{"code":0,"msg":"登录成功","data":{"token":"a1b2c3...","user":{"id":2,"username":"chengmingqi","nickname":"程茗琪","avatar":"cmq_avatar.jpg","phone":"13012348823"}}}` |
| /api/categories | GET | 无 | `{"code":0,"msg":"ok","data":[{"id":1,"cmq_name":"对抗路","cmq_icon":"sword","cmq_sort":1}, ...]}` |
| /api/heroes | GET | `?keyword=曹操&category=1&page=1&pageSize=10` | `{"code":0,"msg":"ok","data":{"total":16,"page":1,"pageSize":10,"list":[{英雄对象}]}}` |
| /api/heroes/:id | GET | 路径参数，如 `/api/heroes/1` | `{"code":0,"msg":"ok","data":{"id":1,"cmq_name":"曹操","cmq_title":"枭雄","cmq_category_id":1,"category_name":"对抗路","cmq_difficulty":4,"cmq_popularity":88,"cmq_description":"...","cmq_skills":"[{...}]"}}` |
| /api/news | GET | `?keyword=皮肤&page=1&pageSize=10` | `{"code":0,"msg":"ok","data":{"total":8,"page":1,"pageSize":10,"list":[{资讯对象}]}}` |
| /api/news/:id | GET | 路径参数，如 `/api/news/1`（浏览量+1） | `{"code":0,"msg":"ok","data":{资讯对象}}` |
| /api/ai/chat | POST | `{"message":"曹操新皮肤","history":[{"role":"user","content":"你好"}]}` | `{"code":0,"msg":"ok","data":{"reply":"近期皮肤情报：曹操新皮肤已在营地爆料中..."}}` |
| /api/admin/overview | GET | 无 | `{"code":0,"msg":"ok","data":{"users":8,"heroes":16,"news":8,"favs":8,"views":94628,"byCategory":[{"name":"对抗路","value":3}],"topHeroes":[{"name":"貂蝉","value":90}],"hotNews":[{"name":"KPL夏季赛常规赛赛程公布","value":20418}]}}` |
| /api/admin/heroes | GET | `?keyword=&page=&pageSize=` | 同 heroes 列表分页格式 |
| /api/admin/heroes | POST | `{"cmq_name":"芈月","cmq_category_id":1,"cmq_title":"永恒之月","cmq_difficulty":4,"cmq_popularity":60,"cmq_description":"..."}` | `{"code":0,"msg":"新增英雄成功","data":{"id":17}}` |
| /api/admin/heroes/:id | PUT | `{"cmq_name":"曹操","cmq_title":"枭雄","cmq_difficulty":4,"cmq_popularity":89,"cmq_description":"..."}` | `{"code":0,"msg":"修改英雄成功","data":null}` |
| /api/admin/heroes/:id | DELETE | 路径参数 | `{"code":0,"msg":"删除英雄成功","data":null}` |
| /api/admin/news | GET | `?keyword=&page=&pageSize=` | 分页列表格式 |
| /api/admin/news | POST | `{"cmq_title":"新活动上线","cmq_summary":"...","cmq_content":"..."}` | `{"code":0,"msg":"新增资讯成功","data":{"id":9}}` |
| /api/admin/news/:id | PUT | `{"cmq_title":"标题","cmq_summary":"...","cmq_content":"..."}` | `{"code":0,"msg":"修改资讯成功","data":null}` |
| /api/admin/news/:id | DELETE | 路径参数 | `{"code":0,"msg":"删除资讯成功","data":null}` |
| /api/admin/users | GET | `?keyword=&page=&pageSize=` | 分页列表格式 |
| /api/admin/users/:id | DELETE | 路径参数 | `{"code":0,"msg":"删除用户成功","data":null}` |

修改时间：2026-12-02（初始创建）

## 2026-12-02 追加接口

| 接口路径 | 方法 | 请求参数（示例） | 响应格式（示例） | 修改时间 |
|---|---|---|---|---|
| /api/user/register | POST | `{"username":"teststu01","password":"test123456","phone":"13999990001"}` | `{"code":0,"msg":"注册成功","data":{"id":9,"username":"teststu01"}}`；失败示例：`{"code":2,"msg":"用户名已被注册","data":null}` | 2026-12-02 |
| /api/user/login（修改） | POST | 账号登录返回新增 `role` 字段（1=管理员，0=普通用户），供后台管理页校验 | `{"code":0,"msg":"登录成功","data":{"token":"5ea2...","user":{"id":1,"username":"admin","nickname":"管理员","avatar":"","phone":"13800000001","role":1}}}` | 2026-12-02 |

修改时间：2026-12-02（新增注册接口，登录响应补充 role 字段）
| /api/ai/chat（修改） | POST | 配置真实大模型后调用硅基流动 Qwen/Qwen2.5-7B-Instruct（apiKey 在 .env：AI_API_KEY/AI_BASE_URL/AI_MODEL），仍支持 history 多轮上下文 | `{"code":0,"msg":"ok","data":{"reply":"曹操玩法建议：...(真实模型回复)"}}` | 2026-12-02 |
### 2026-12-09 后台接口鉴权拦截（安全加固）
- 拦截规则：/api/admin/* 全部接口需请求头 Authorization: Bearer <token>
- 校验逻辑：token 存在且未过期（cmq_tokens.cmq_expires_at > NOW()）且对应账号 cmq_role=1
- 未登录/伪造/过期/普通用户 → HTTP 401 {code:1, msg:'未登录，禁止访问管理接口'}
- 实测：无token 401；伪造token 401；admin登录后访问 200；普通用户token 401 | 修改时间 2026-12-09
