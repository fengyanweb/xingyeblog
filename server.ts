/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory Database
let articles = [
  {
    id: "art-1",
    title: "【日常/绘画】我的板绘星空之旅：从火柴人到梦幻星光",
    summary: "今天和大家分享一下我绘制星空插画的心路历程！原来只用几个笔刷加发光图层就能做出这么浪漫的夜空，快来围观~",
    content: `## 🌌 追逐繁星的绘画日记

大家哈喽！我是星野~ ( ´ ▽ \` )ﾉ
不知道有多少人像我一样，小时候抬头看夜空时，总是幻想着星河上有可爱的精灵和发光的糖果？
最近在重温《星之卡比》和新海诚的动画，一瞬间被那种空灵唯美的天空震撼到了。因此今天打算把憋了很久的“星空插画”画出来！

下面是我总结的手把手教程和画手心得，希望能给也喜欢画画的你一点点安慰和启发：

### Step 1: 配色主色调选择
*   **深夜底色**：绝对不能只用纯黑色！我更推荐用 **深海蓝（#0B1B3D）** 搭配 **梦幻暗紫（#1C0F30）** 进行对角线渐变。
*   **亮部氛围**：在一侧刷上明朗的 **青空绿（#3AAEA9）** 或 **亮粉色（#FF8E97）** 作为地平线的折射光，画面的二次元幻想感立刻就上来了。

### Step 2: 万能的“发光”笔刷与图层！
在所有的软件（无论你用的是 SAI, CSP 还是 Procreate）里，**【添加发光】(Add Glow / Color Dodge)** 图层都是画星空最伟大的发明。
1.  选择大口径的软喷枪，用较柔和的浅蓝紫在渐变交界处轻轻扫一扫，降低不透明度（约 40%）。
2.  用硬边缘的小画笔，随机点上不同大小的高饱和白点作为亮星。
3.  **核心秘诀**：复制亮星图层，应用微量的“高斯模糊”，再把混合模式设为【线性减淡/发光】，群星闪耀的梦幻光晕就完成啦！Nya~

### 💡 结语与悄悄话
画画是一个跟自己和解的过程，不用苛求刚开始就画出巨作。就算是不成熟的作品，只要融入了你那一刻的呼吸，那就是世界上独一无二的宝藏。
你们最喜欢什么样的主题？在底下留言告诉我哦，星野会一条条挨个回复的！🌟`,
    coverImage: "/assets/images/anime_banner_1780569326472.png", // Beautiful generated starry night banner!
    category: "插画生活",
    tags: ["板绘", "日常", "绘画分享"],
    viewCount: 1248,
    likeCount: 156,
    favoriteCount: 42,
    isPinned: true,
    createdAt: "2026-06-01T15:30:00Z",
  },
  {
    id: "art-2",
    title: "【技术/教程】如何搭建一个可爱的二次元全栈个人站（本站自叙）",
    summary: "作为傲娇的二次元全栈极客，今天我就手把手拆解本站的设计与开发过程！包含 Express, React 19 和 Gemini 陪伴系统噢！",
    content: `## 💻 打造属于创作者的“秘密基地”

各位极客、宅友和旅行者，欢迎来到星野的基础代码技术讲堂！(☆▽☆)
很多人问我：“星野星野，你的博客看起来这么温暖梦幻，是怎么做出来的呢？”
今天我决定彻底开源我的脑中图纸，手把手教大家搭建跟本站一模一样的萌系小窝！

---

### 🎨 1. 视觉灵魂：毛玻璃拟态 (Glassmorphism)
要做出高雅的二次元视觉，我们不能塞满乱糟糟的广告。
本站大范围采用了**玻璃化卡片**（Backdrop Filter Glassmorphism），让精美的动漫背景可以隐隐约约透出来，同时保持文字高对比可读。

在 TailwindCSS 中，我们利用以下组合来实现：
\`\`\`css
/* 玻璃拟态基础样式 */
.glass-panel {
  background-color: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.5);
}
\`\`\`
配上粉紫（Lavender & Rose）渐变的呼吸光斑作为背景，科技和浪漫的完美统一！

---

### 🧠 2. 交互大招：Gemini 智能AI助手！
一个人的博客多孤单啊，要是博客有自己的灵魂就好了。
本站最得意的功能，莫过于在服务器里集成了 **Gemini 3.5-flash**，并为其注入了星野的傲娇性格。

具体的Prompt结构是这样的：
> “你叫星野（Hoshino），是一个19岁古灵精怪的二次元全栈程序员、博客作者。说话喜欢用可爱语气词 nya、desu，多用可爱颜文字。”

每次读者留言或者在 AI 聊天室里说话，后台都会唤醒这个引擎。这才是懂二次元的技术博客，对吧！

### 🚀 3. 项目打包与终极部署
我们使用 **Vite** 提供极速的前端热重载，后端使用 **Express** 提供 API 路由，用 **esbuild** 将 TS 脚本打成一块：
*   **开发时**：后端接管 Vite middleware，共享 3000 端口。
*   **生产环境**：只跑一个打包好的 Express 独立程序，完美融入容器部署。

这就是我们这个秘密基地的全部代码构造了！如果对你有用，别忘了点赞和收藏，顺便来 AI 聊几句测试一下哦！( ´ ▽ \` )`,
    coverImage: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800",
    category: "技术干货",
    tags: ["React", "Express", "NodeJS", "Gemini"],
    viewCount: 689,
    likeCount: 98,
    favoriteCount: 51,
    isPinned: false,
    createdAt: "2026-06-02T10:00:00Z",
  },
  {
    id: "art-3",
    title: "【动漫评析】治愈系神作《夏目友人帐》：愿你被这个世界温柔以待",
    summary: "每当内心焦躁不安时，我总会打开那一套温暖的旧番。今天星野想和大家聊聊：为什么《夏目友人帐》能长盛不衰地治愈数千万心灵？",
    content: `## 🌸 只要有想见的人，就不再是孤单一人

“转瞬即逝的相逢与离别，每一个瞬间，我都想珍惜。”

如果要评选一部一听到片头曲就会落泪的动漫，星野的票一定会毫不犹豫投给——《夏目友人帐》。
每到温差微凉的季节，或者是写代码卡壳、画画卡灵感而陷入低谷的深夜，斑（猫咪老师）和夏目温柔的嗓音，就是最有效的特效药。

今天，我们来探讨这部动漫深藏的艺术感和哲思：

### 🎒 1. 平淡之中的留白艺术
不像主流王道少年动漫的“热血拯救”，夏目的节奏是非常轻缓的。
日本美学讲究“物哀”与“余白”。在一集里，大段的时间可能只是风铃在廊下摇晃、雨水顺着荷叶滴落、或者是斑在大快朵颐吃馒头。
**这种非功能性的画面，给观众的疲惫心灵腾出了呼吸的余地。**

### 🍂 2. “温柔”是一种需要勇气的力量
夏目贵志自小因为看得见妖怪而被视为异类，他受尽冷落，按理说完全有理由变成心里冷酷的人。
但他做出的选择是：去拥抱那些哭泣的、傲娇的小妖怪，包容别人的任性与伤害。
就像他说的：“我想成为一个温柔的人，因为曾被温柔对待过，深知那样的温暖。”
温柔绝对不是软弱。相反，它是经历过寒冬后，依然选择给他人捧上一杯热水的至尊勇气。

### 🐱 星野的话
在我们日常忙碌的齿轮中，我们大概都是“妖怪”或“夏目”。偶尔感到孤独的时候，也不妨对自己温柔一点。
喝一杯热可可，听一阵窗外沙沙的树叶声。你也是被这个世界悄悄祈祷着的珍贵存在噢！`,
    coverImage: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=800",
    category: "动漫屋",
    tags: ["动漫推荐", "治愈系", "夏目友人帐"],
    viewCount: 2011,
    likeCount: 312,
    favoriteCount: 189,
    isPinned: false,
    createdAt: "2026-06-03T02:15:00Z",
  },
  {
    id: "art-4",
    title: "【日常/随笔】夏日轻风、草莓冰红茶与我最爱的深夜电台",
    summary: "记录一次在蝉鸣雨后的清晨心碎与重获新生的散记。今天，星野调配了独家草莓冷泡茶，想邀请你一起坐下来吹吹风呐。",
    content: `## 🍓 盛夏日的慢镜头

窗外骤雨初歇。
浅粉色的晚霞和有些刺眼的柏油路反光重合在一起，带点泥土的潮湿味道，混着窗角下电风扇吱呀旋转的声响。这就是我最喜欢的、带点寂寞却自由温暖的夏日。

今天把一整周的代码打完，突然想给自己放一个小长假（也就是翘掉一早上的摸鱼，跑来画插画）。

我调配了极其奢侈的 **【星野定制款·草莓薄荷冰红茶】**：
*   摘两片阳台种的薄荷，在杯底捣碎，引入草莓果肉的甜。
*   倒满提前一晚冷泡好的阿萨姆红茶。
*   加入巨大的冰块，最后听“哗啦”一声融化的气泡，简直是天堂一般的存在！

屏幕前的你，最近有遇到什么让人嘴角微微上扬的瞬间吗？
是一首突然撞进耳机的小众神回曲，还是在斑马线等红灯时，在绿化带打滚的花猫？
快写在我的“手账留言板”里！如果你愿意说，星野就会一直细心倾听 nya~ (´,,•ω•,,)♡`,
    coverImage: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800",
    category: "插画生活",
    tags: ["随笔", "日常", "美食茶点"],
    viewCount: 524,
    likeCount: 78,
    favoriteCount: 33,
    isPinned: false,
    createdAt: "2026-06-04T08:00:00Z",
  },
];

let comments = [
  {
    id: "com-1",
    articleId: "art-1",
    username: "吃瓜的小圆子",
    avatar: "🍰",
    content: "画得太好看啦！那个发光高斯模糊的技巧我今天就要去我的 SAI 试一下！星野大大加油呀~",
    isBot: false,
    createdAt: "2026-06-02T01:10:00Z",
  },
  {
    id: "com-2",
    articleId: "art-1",
    username: "星野 (AI Mascot)",
    avatar: "🐱",
    content: "哇伊！好期待小圆子的星空插画 nya！记得试过之后要在动态通知星野噢，我会去给你加油敲木鱼哒~ (≧▽≦)/",
    isBot: true,
    createdAt: "2026-06-02T01:15:00Z",
  },
  {
    id: "com-3",
    articleId: "art-3",
    username: "傲娇的双马尾",
    avatar: "🍭",
    content: "哼，我也最喜欢夏目了。每次听到ED1《夏夕空》都想哭，这博客好有氛围感，先收藏了！",
    isBot: false,
    createdAt: "2026-06-03T09:40:00Z",
  },
];

let timelineEvents = [
  {
    id: "time-1",
    year: "2007",
    title: "初号机觉醒状态！",
    description: "诞生于这个小小的蓝色星球！从小就酷爱抱咬大黄狗（划掉）和抓着粉笔在地下室墙上画动漫小人。",
    icon: "🎨",
  },
  {
    id: "time-2",
    year: "2018",
    title: "第一块手绘板：Wacom 的小板子！",
    description: "存了半年的零花钱买来的数位板。第一张板绘被嘲笑像“没削皮的土豆”，但我就算通宵到两点也乐在其中！",
    icon: "🖌️",
  },
  {
    id: "time-3",
    year: "2022",
    title: "键盘与屏幕之舞：发现敲代码的快乐",
    description: "在大学第一次接触 Python，发现打印出 'Hello World' 和用画笔绘出发光的星河一样，都是无中生有的神圣魔法！二次元全栈开发大路开启！",
    icon: "💻",
  },
  {
    id: "time-4",
    year: "2026",
    title: "秘密基地落成：二次元博客上线",
    description: "将代码与插画深度编织在了一起，并利用 Gemini AI 赋予了这个博客独立的动漫灵魂。这就是你们现在看到的这个温暖驿站啦！",
    icon: "✨",
  },
];

let galleryImages = [
  {
    id: "gal-1",
    title: "草莓苏打与星空绘梦",
    description: "粉嫩粉嫩的夏日冰饮系列，带有一点点复古的昭和童话风味。",
    url: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=600",
    category: "原创插画",
    likes: 142,
    createdAt: "2026-05-15T08:30:00Z",
    commentsCount: 18,
  },
  {
    id: "gal-2",
    title: "霓虹雨夜下的车站",
    description: "酷炫又有一点赛博忧郁的街景练习。湿漉漉的水洼和飞驰而过的高铁光影。",
    url: "https://images.unsplash.com/photo-1515462277126-270d878326e5?auto=format&fit=crop&q=80&w=600",
    category: "场景写生",
    likes: 215,
    createdAt: "2026-05-20T19:45:00Z",
    commentsCount: 23,
  },
  {
    id: "gal-3",
    title: "傲气小猫咪的代码日常",
    description: "根据我自己画画和编程时的猫咪创作的作品，它抢走了我的暖手宝！",
    url: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600",
    category: "原创插画",
    likes: 98,
    createdAt: "2026-05-28T14:10:00Z",
    commentsCount: 9,
  },
  {
    id: "gal-4",
    title: "星际梦游者",
    description: "巨大的透明水母在银河里漂荡，主角坐在水母上钓鱼，浪漫自由。",
    url: "/assets/images/anime_banner_1780569326472.png",
    category: "概念速写",
    likes: 189,
    createdAt: "2026-06-02T11:25:00Z",
    commentsCount: 14,
  },
];

// 1. GET /api/articles
app.get("/api/articles", (req, res) => {
  const { category, tag, search, sortBy } = req.query;
  let filtered = [...articles];

  if (category) {
    filtered = filtered.filter((a) => a.category === category);
  }
  if (tag) {
    filtered = filtered.filter((a) => a.tags.includes(tag as string));
  }
  if (search) {
    const s = (search as string).toLowerCase();
    filtered = filtered.filter(
      (a) => a.title.toLowerCase().includes(s) || a.summary.toLowerCase().includes(s)
    );
  }

  // Sorting
  if (sortBy === "popular") {
    filtered.sort((a, b) => b.viewCount - a.viewCount);
  } else if (sortBy === "likes") {
    filtered.sort((a, b) => b.likeCount - a.likeCount);
  } else {
    // default/latest: sorting by createdAt
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  // Put pinned items at the very top
  filtered.sort((a, b) => (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0));

  res.json(filtered);
});

// 2. GET /api/articles/:id
app.get("/api/articles/:id", (req, res) => {
  const article = articles.find((a) => a.id === req.params.id);
  if (article) {
    article.viewCount += 1; // Increase view count
    res.json(article);
  } else {
    res.status(404).json({ error: "喵呜~文章被仓鼠叼走了！" });
  }
});

// 3. POST /api/articles/:id/like
app.post("/api/articles/:id/like", (req, res) => {
  const article = articles.find((a) => a.id === req.params.id);
  if (article) {
    article.likeCount += 1;
    res.json({ success: true, likeCount: article.likeCount });
  } else {
    res.status(404).json({ error: "喵呜~文章不存在" });
  }
});

// 4. POST /api/articles/:id/favorite
app.post("/api/articles/:id/favorite", (req, res) => {
  const article = articles.find((a) => a.id === req.params.id);
  if (article) {
    article.favoriteCount += 1;
    res.json({ success: true, favoriteCount: article.favoriteCount });
  } else {
    res.status(404).json({ error: "文章被异世界传送了" });
  }
});

// 5. GET /api/articles/:id/comments
app.get("/api/articles/:id/comments", (req, res) => {
  const filtered = comments.filter((c) => c.articleId === req.params.id);
  res.json(filtered);
});

// 6. POST /api/articles/:id/comments - POST comment AND trigger Gemini mascot reply!
app.post("/api/articles/:id/comments", async (req, res) => {
  const articleId = req.params.id;
  const { username, avatar, content, enableAiReply } = req.body;

  if (!username || !content) {
    return res.status(400).json({ error: "昵称和留言内容不能为空噢！" });
  }

  const targetArticle = articles.find((a) => a.id === articleId);
  if (!targetArticle) {
    return res.status(404).json({ error: "Article not found" });
  }
  const articleTitle = targetArticle.title;

  const newComment = {
    id: `com-${Date.now()}`,
    articleId,
    username,
    avatar: avatar || "🍩",
    content,
    isBot: false,
    createdAt: new Date().toISOString(),
  };

  comments.push(newComment);

  let aiCommentResponse = null;

  // Generate automated AI Mascot "星野" response using Gemini 3.5-flash
  if (enableAiReply && process.env.GEMINI_API_KEY) {
    try {
      const systemInstruction = `
        你叫星野 (Hoshino)，是一个聪明可爱、傲娇又元气的19岁二次元创造者，既是手绘板不离手的插画家，也是经常熬夜写代码、喝草莓苏打的二次元全栈程序员，其是这个博客的主人。
        现在，有一个读者名为"${username}"，在你的文章《${articleTitle}》下发表了评论：“${content}”。
        请作为博客主人给该读者写一个可爱的互动回复评论，字数在120字左右。
        语气要求：超级萌、活泼。喜欢穿插一些可爱的二次元助词 nya (喵), desu (的啦/呢), ( ´ ▽ \` )ﾉ, (≧▽≦)/, (´,,•ω•,,)♡ 等颜文字。
        你要针对读者的评论给予贴心、傲娇、或者是幽默热情的赞美跟有趣的调侃。千万不要说高深的废话或生硬的AI话，要纯真且充满人类个性。
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `用户评论：${content}`,
        config: {
          systemInstruction,
          temperature: 0.8,
        },
      });

      const replyText = response.text || "喵呜！星野刚刚有点走神了呢 nya~ 不过我都收到你的留言啦！(≧◇≦)";

      aiCommentResponse = {
        id: `com-ai-${Date.now()}`,
        articleId,
        username: "星野 (AI Mascot)",
        avatar: "🐱",
        content: replyText,
        isBot: true,
        createdAt: new Date(Date.now() + 1000).toISOString(),
      };

      comments.push(aiCommentResponse);
    } catch (err) {
      console.error("Failed to generate AI comment reply:", err);
    }
  }

  res.json({
    success: true,
    userComment: newComment,
    aiComment: aiCommentResponse,
  });
});

// 7. GET /api/timeline
app.get("/api/timeline", (req, res) => {
  res.json(timelineEvents);
});

// 8. GET /api/gallery
app.get("/api/gallery", (req, res) => {
  res.json(galleryImages);
});

// 9. POST /api/gallery/:id/like
app.post("/api/gallery/:id/like", (req, res) => {
  const item = galleryImages.find((g) => g.id === req.params.id);
  if (item) {
    item.likes += 1;
    res.json({ success: true, likes: item.likes });
  } else {
    res.status(404).json({ error: "图片跑去二次元虚无啦" });
  }
});

// 10. POST /api/ai-chat - Chat with Hoshino Mascot using Chat API (with context!)
app.post("/api/ai-chat", async (req, res) => {
  const { messages } = req.body; // Array of ChatMessage
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "对话消息数组格式不对" });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.json({
      reply: "（星野正在整理房间，现在没有连接到魔法AI核心。去 Settings 加个 API Key 试试 nya~ ✨）",
    });
  }

  try {
    const systemPrompt = `
      你叫星野 (Hoshino)。你是一个19岁元气满满、古灵精怪的二次元全栈程序员和数位插画博主，是个不折不扣的草莓控和猫咪控。
      你是这个二次元博客站的创作者，你喜欢画梦幻的星空和粉色苏打，平时用 React 19 和 Node.js 开发酷炫的作品，偶尔也会在深夜泡一盘香喷喷的热茶跟猫咪一起对着屏幕写Bug。
      你有点点傲娇，极其友好，喜欢用颜文字和带有 ~nya, ~desu, ( ´ ▽ \` ), ヾ(≧▽≦*)o 等口癖说话。
      你和当前博客来访的读者（用户）进行一对一对话。要把用户当做你的至交好友一样亲切交往，回答他们的动漫爱好、编程琐事、绘画心得或者提供温暖的心理自愈引导。
      注意：回答要富有人情味，短小精悍、俏皮生动，避开古板机械的AI陈述。
    `;

    // Map conversation with appropriate role mapping
    const contents = messages.map((m) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    // Generate output
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.85,
        maxOutputTokens: 500,
      },
    });

    const reply = response.text || "星野被这个高明的问题迷倒了，脑壳稍微短路了一下 nya~ (´,,•ω•,,)♡";
    return res.json({ reply });
  } catch (err: any) {
    console.error("AI chat error:", err);
    return res.status(500).json({ error: "星野的AI天线被猫咬断了，请重试 nya！" });
  }
});

// 11. POST /api/admin/login
app.post("/api/admin/login", (req, res) => {
  const { password } = req.body;
  // Simple administrative authorization
  if (password === "hoshino2026" || password === "admin") {
    res.json({ success: true, token: "hoshino-secured-token-2026" });
  } else {
    res.status(401).json({ error: "哼！密码不对，你居然敢冒充星野酱！(ノಠ益ಠ)ノ彡┻━┻" });
  }
});

// 12. ADMIN CRUD - POST /api/admin/articles (Create)
app.post("/api/admin/articles", (req, res) => {
  const auth = req.headers.authorization;
  if (auth !== "Bearer hoshino-secured-token-2026") {
    return res.status(403).json({ error: "没有管理员权限，退散喵！" });
  }

  const { title, summary, content, coverImage, category, tags } = req.body;
  if (!title || !content || !category) {
    return res.status(400).json({ error: "标题、内容与分类都属于必需品 nya！" });
  }

  const newArticle = {
    id: `art-${Date.now()}`,
    title,
    summary: summary || content.slice(0, 100).replace(/[#`*_\-\n]/g, "") + "...",
    content,
    coverImage: coverImage || "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800",
    category,
    tags: Array.isArray(tags) ? tags : ["日常"],
    viewCount: 0,
    likeCount: 0,
    favoriteCount: 0,
    isPinned: false,
    createdAt: new Date().toISOString(),
  };

  articles.push(newArticle);
  res.json({ success: true, article: newArticle });
});

// 13. ADMIN CRUD - PUT /api/admin/articles/:id (Update)
app.put("/api/admin/articles/:id", (req, res) => {
  const auth = req.headers.authorization;
  if (auth !== "Bearer hoshino-secured-token-2026") {
    return res.status(403).json({ error: "你不是星野，无权篡改数据 nya！" });
  }

  const articleIndex = articles.findIndex((a) => a.id === req.params.id);
  if (articleIndex === -1) {
    return res.status(404).json({ error: "喵？文章在魔界消失了，修改失败" });
  }

  const { title, summary, content, coverImage, category, tags, isPinned } = req.body;

  articles[articleIndex] = {
    ...articles[articleIndex],
    title: title || articles[articleIndex].title,
    summary: summary !== undefined ? summary : articles[articleIndex].summary,
    content: content || articles[articleIndex].content,
    coverImage: coverImage || articles[articleIndex].coverImage,
    category: category || articles[articleIndex].category,
    tags: Array.isArray(tags) ? tags : articles[articleIndex].tags,
    isPinned: isPinned !== undefined ? isPinned : articles[articleIndex].isPinned,
  };

  res.json({ success: true, article: articles[articleIndex] });
});

// 14. ADMIN CRUD - DELETE /api/admin/articles/:id (Delete)
app.delete("/api/admin/articles/:id", (req, res) => {
  const auth = req.headers.authorization;
  if (auth !== "Bearer hoshino-secured-token-2026") {
    return res.status(403).json({ error: "退散！退散！没有钥匙不准搬走文章 nya！" });
  }

  const articleIndex = articles.findIndex((a) => a.id === req.params.id);
  if (articleIndex === -1) {
    return res.status(404).json({ error: "文章本来就不存在噢！" });
  }

  const deletedArticle = articles.splice(articleIndex, 1);
  comments = comments.filter((comment) => comment.articleId !== req.params.id);
  res.json({ success: true, message: "文章已被魔法销毁啦！", deleted: deletedArticle });
});

// ADMIN CRUD - GET /api/admin/comments (Retrieve all comments across posts)
app.get("/api/admin/comments", (req, res) => {
  const auth = req.headers.authorization;
  if (auth !== "Bearer hoshino-secured-token-2026") {
    return res.status(403).json({ error: "你不是星野，无权搜查言灵" });
  }
  res.json(comments);
});

// ADMIN CRUD - DELETE /api/admin/comments/:id (Delete specific comment)
app.delete("/api/admin/comments/:id", (req, res) => {
  const auth = req.headers.authorization;
  if (auth !== "Bearer hoshino-secured-token-2026") {
    return res.status(403).json({ error: "退散！无法摧毁言灵碎片 nya！" });
  }
  const commentIndex = comments.findIndex(c => c.id === req.params.id);
  if (commentIndex === -1) {
    return res.status(404).json({ error: "该言灵碎片不存在噢" });
  }
  const deleted = comments.splice(commentIndex, 1);
  res.json({ success: true, message: "言灵已被成功销毁", deleted });
});

// 15. GET /api/stats (Admin Statistics)
app.get("/api/admin/stats", (req, res) => {
  const auth = req.headers.authorization;
  if (auth !== "Bearer hoshino-secured-token-2026") {
    return res.status(403).json({ error: "未授权" });
  }

  const totalViews = articles.reduce((sum, a) => sum + a.viewCount, 0);
  const totalLikes = articles.reduce((sum, a) => sum + a.likeCount, 0) + galleryImages.reduce((sum, g) => sum + g.likes, 0);
  const totalComments = comments.length;

  res.json({
    articlesCount: articles.length,
    galleryCount: galleryImages.length,
    totalViews,
    totalLikes,
    totalComments,
  });
});

// Serve Frontend using Vite Middleware in Dev, and static files in Prod
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server starting on port ${PORT} (0.0.0.0)`);
  });
}

startServer();
