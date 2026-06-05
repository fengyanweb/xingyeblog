-- ====================================================================
-- ✨ DB DDL SCHEMA & SEED DATA FOR HOSHINO'S SECRET SPACE (星野的秘密基地) ✨
-- Works out of the box in MySQL, PostgreSQL or SQLite
-- ====================================================================

-- 1. Table structure for `articles`
CREATE TABLE IF NOT EXISTS articles (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    summary TEXT,
    content TEXT NOT NULL,
    cover_image VARCHAR(512),
    category VARCHAR(100) NOT NULL,
    tags TEXT, -- Stored as JSON-array string or comma-separated string
    view_count INT DEFAULT 0,
    like_count INT DEFAULT 0,
    favorite_count INT DEFAULT 0,
    is_pinned BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Table structure for `comments`
CREATE TABLE IF NOT EXISTS comments (
    id VARCHAR(50) PRIMARY KEY,
    article_id VARCHAR(50) NOT NULL,
    username VARCHAR(100) NOT NULL,
    avatar VARCHAR(50) NOT NULL,
    content TEXT NOT NULL,
    is_bot BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE
);

-- 3. Table structure for `timeline_events`
CREATE TABLE IF NOT EXISTS timeline_events (
    id VARCHAR(50) PRIMARY KEY,
    year VARCHAR(10) NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    icon VARCHAR(10) NOT NULL
);

-- 4. Table structure for `gallery_images`
CREATE TABLE IF NOT EXISTS gallery_images (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    url VARCHAR(512) NOT NULL,
    category VARCHAR(100) NOT NULL,
    likes INT DEFAULT 0
);

-- ====================================================================
-- 🌱 SEED INITIAL DATA 🌱
-- ====================================================================

-- Seeding articles
INSERT INTO articles (id, title, summary, content, cover_image, category, tags, view_count, like_count, favorite_count, is_pinned, created_at)
VALUES 
(
  'art-1', 
  '【日常/绘画】我的板绘星空之旅：从火柴人到梦幻星光', 
  '今天和大家分享一下我绘制星空插画的心路历程！原来只用几个笔刷加发光图层就能做出这么浪漫的夜空，快来围观~',
  '## 🌌 追逐繁星的绘画日记\n\n大家哈喽！我是星野~ ( ´ ▽ ` )ﾉ\n不知道有多少人像我一样，小时候抬头看夜空时，总是幻想着星河上有可爱的精灵和发光的糖果？\n最近在重温《星之卡比》和新海诚的动画，一瞬间被那种空灵唯美的天空震撼到了。因此今天打算把憋了很久的“星空插画”画出来！\n\n下面是我总结的手把手教程和画手心得，希望能给也喜欢画画的你一点点安慰和启发：\n\n### Step 1: 配色主色调选择\n*   **深夜底色**：绝对不能只用纯黑色！我更推荐用 **深海蓝（#0B1B3D）** 搭配 **梦幻暗紫（#1C0F30）** 进行对角线渐变。\n*   **亮部氛围**：在一侧刷上明朗的 **青空绿（#3AAEA9）** 或 **亮粉色（#FF8E97）** 作为地平线的折射光，画面的二次元幻想感立刻就上来了。\n\n### Step 2: 万能的“发光”笔刷与图层！\n在所有的软件（无论你用的是 SAI, CSP 还是 Procreate）里，**【添加发光】(Add Glow / Color Dodge)** 图层都是画星空最伟大的发明。\n1.  选择大口径的软喷枪，用较柔和的浅蓝紫在渐变交界处轻轻扫一扫，降低不透明度（约 40%）。\n2.  用硬边缘的小画笔，随机点上不同大小的高饱和白点作为亮星。\n3.  **核心秘诀**：复制亮星图层，应用微量的“高斯模糊”，再把混合模式设为【线性减淡/发光】，群星闪耀的梦幻光晕就完成啦！Nya~\n\n### 💡 结语与悄悄话\n画画是一个跟自己和解的过程，不用苛求刚开始就画出巨作。就算是不成熟的作品，只要融入了你那一刻的呼吸，那就是世界上独一无二的宝藏。\n你们最喜欢什么样的主题？在底下留言告诉我哦，星野会一条条挨个回复的！🌟',
  '/src/assets/images/anime_banner_1780569326472.png',
  '插画生活',
  '["板绘", "日常", "绘画分享"]',
  1248, 156, 42, TRUE, '2026-06-01 15:30:00'
),
(
  'art-2',
  '【技术/教程】如何搭建一个可爱的二次元全栈个人站（本站自叙）',
  '作为傲娇的二次元全栈极客，今天我就手把手拆解本站的设计与开发过程！包含 Express, React 19 和 Gemini 陪伴系统噢！',
  '## 💻 打造属于创作者的“秘密基地”\n\n各位极客、宅友和旅行者，欢迎来到星野的基础代码技术讲堂！(☆▽☆)\n很多人问我：“星野星野，你的博客看起来这么温暖梦幻，是怎么做出来的呢？”\n今天我决定彻底开源我的脑中图纸，手把手教大家搭建跟本站一模一样的萌系小窝！\n\n---\n\n### 🎨 1. 视觉灵魂：毛玻璃拟态 (Glassmorphism)\n要做出高雅 of 二次元视觉，我们不能塞满乱糟糟的广告。\n本站大范围采用了**玻璃化卡片**（Backdrop Filter Glassmorphism），让精美的动漫背景可以隐隐约约透出来，同时保持文字高对比可读。\n\n在 TailwindCSS 中，我们利用以下组合来实现：\n\`\`\`css\n/* 玻璃拟态基础样式 */\n.glass-panel {\n  background-color: rgba(255, 255, 255, 0.4);\n  backdrop-filter: blur(12px);\n  border: 1px solid rgba(255, 255, 255, 0.5);\n}\n\`\`\`\n配上粉紫（Lavender & Rose）渐变的呼吸光斑作为背景，科技和浪漫的完美统一！\n\n---\n\n### 🧠 2. 交互大招：Gemini 智能看板娘！\n一个人的博客多孤单啊，要是博客有自己的灵魂就好了。\n本站最得意的功能，莫过于在服务器里集成了 **Gemini 3.5-flash**，并给她注入了星野的傲娇性格。\n\n### 🚀 3. 项目打包与终极部署\n我们使用 **Vite** 提供极速的前端热重载，后端使用 **Express** 提供 API 路由，用 **esbuild** 将 TS 脚本打成一块。\n\n这就是我们这个秘密基地的全部代码构造了！如果对你有用，别忘了点赞和收藏，顺便来 AI 聊几句测试一下哦！( ´ ▽ ` )',
  'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800',
  '技术干货',
  '["React", "Express", "NodeJS", "Gemini"]',
  689, 98, 51, FALSE, '2026-06-02 10:00:00'
);

-- Seeding comments
INSERT INTO comments (id, article_id, username, avatar, content, is_bot, created_at)
VALUES 
('com-1', 'art-1', '吃瓜的小圆子', '🍰', '画得太好看啦！那个发光高斯模糊的技巧我今天就要去我的 SAI 试一下！星野大大加油呀~', FALSE, '2026-06-02 01:10:00'),
('com-2', 'art-1', '星野 (AI Mascot)', '🐱', '哇伊！好期待小圆子的星空插画 nya！记得试过之后要在动态通知星野噢，我会去给你加油敲木鱼哒~ (≧▽≦)/', TRUE, '2026-06-02 01:15:00');

-- Seeding timeline_events
INSERT INTO timeline_events (id, year, title, description, icon)
VALUES
('time-1', '2007', '初号机觉醒状态！', '诞生于这个小小的蓝色星球！从小就酷爱用粉笔在墙上画动漫小人。', '🎨'),
('time-2', '2018', '第一块手绘板！', '存了半年的零花钱买来的数位板。第一张板绘被嘲笑像“没削皮的土豆”，但我就算通宵到两点也乐在其中！', '🖌️'),
('time-3', '2022', '发现编程的快乐', '在大学第一次接触 Python，发现打印出 "Hello World" 和用画笔绘出心目中的奇境一样，都是无中生有的神圣魔法！二次元全栈开发大路开启！', '💻'),
('time-4', '2026', '秘密基地落成', '将代码与插画深度编织在了一起，并利用 Gemini AI 赋予了这个博客独立的动漫灵魂。这就是你们现在看到的这个时光成长轨啦！', '✨');

-- Seeding gallery_images
INSERT INTO gallery_images (id, title, description, url, category, likes)
VALUES
('gal-1', '草莓苏打与星空绘梦', '粉嫩粉嫩的夏日冰饮系列，带有一点点复古的昭和童话风味。', 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=600', '原创插画', 142),
('gal-2', '霓虹雨夜下的车站', '酷炫又有一点赛博忧郁的街景练习。湿漉漉的水洼和飞驰而过的高铁光影。', 'https://images.unsplash.com/photo-1515462277126-270d878326e5?auto=format&fit=crop&q=80&w=600', '场景写生', 215),
('gal-3', '傲气小猫咪的代码日常', '根据我自己画画和编程时的猫咪创作的作品，它抢走了我的暖手宝！', 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600', '原创插画', 98);
