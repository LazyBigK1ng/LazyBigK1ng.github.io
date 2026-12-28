/* ============================================================================
 *  ✿  二次元主题 · 个性化配置文件
 *  ---------------------------------------------------------------------------
 *  只改这个文件，就能把博客变成你自己的样子：
 *    · site     —— 首页横幅上的文字、起始日期、GitHub 地址
 *    · buttons  —— 右下角/右中那排「自定义按钮」（增删都行）
 *    · backgrounds —— 背景图切换列表
 *    · quotes   —— 「抽一句」里的一句话
 *    · mascot   —— 看板娘的名字和台词
 *    · effects  —— 樱花、鼠标星光等特效开关
 *    · music    —— 音乐盒播放列表（本地 mp3 / 音频直链 / B 站视频）
 *
 *  ⚠ 注意：文件里的中文引号「」只是说明，代码里的字符串请用英文引号。
 * ========================================================================== */

window.ANIME_CONFIG = {

  /* ---------------- 站点信息 ---------------- */
  site: {
    name: "LazyBigKing の 博客",
    eyebrow: "✦ WELCOME TO MY LITTLE UNIVERSE ✦",
    // 首页横幅会逐字打出来的句子（可以写多句轮播）
    typed: [
      "在代码与花火之间，记录一点微光。",
      "愿你在这里，偶遇喜欢的故事。",
      "吾名唤做LazyBigKing，呜哈哈哈哈哈。"
    ],
    startDate: "2026-6-10",       // 建站日期（用于「已运行 N 天」）
    github: "https://github.com/LazyBigK1ng",
    footerNote: "用 ❤ 与 ☕ 搭建"
  },

  /* ---------------- 首页横幅 ---------------- */
  hero: {
    enabled: true,
    showMascot: true,
    chips: true,
    actions: [
      { label: "随机逛逛", action: "random", icon: "random", primary: true },
      { label: "抽一句话", action: "quote", icon: "quote" },
      { label: "音乐盒", action: "music", icon: "music" },
      { label: "GitHub", href: "https://github.com/LazyBigK1ng", icon: "github", blank: true }
    ]
  },

  /* ---------------- 右侧 / 底部 按钮坞 ----------------
   * 按钮支持两种写法：
   *   { label: "文字", href: "链接" }        → 跳转链接
   *   { label: "文字", action: "动作" }      → 执行动作
   * 可用 action：random(随机文章)、quote(抽一句话)、background(换背景)、
   *              top(回到顶部)、theme(切换昼夜)、mascot(看板娘说话)、
   *              share(复制当前链接)、music(打开/收起音乐盒)
   * 可用 icon  ：home / tag / random / quote / palette / top / github /
   *              rss / link / heart / book / star / music
   * 想加友链？复制一行改掉 label 和 href 即可。
   * -------------------------------------------------- */
  buttons: [
    { label: "回到首页", href: "", icon: "home" },
    { label: "标签云", href: "tag.html", icon: "tag" },
    { label: "随机文章", action: "random", icon: "random" },
    { label: "抽一句话", action: "quote", icon: "quote" },
    { label: "音乐盒", action: "music", icon: "music" },
    { label: "更换背景", action: "background", icon: "palette" },
    { label: "切换昼夜", action: "theme", icon: "moon" },
    { label: "回到顶部", action: "top", icon: "top" }
  ],

  /* ---------------- 背景 ----------------
   * theme: light 只在浅色模式自动使用，dark 只在深色模式自动使用，any 都行
   * url  ：图片放在 static/anime/ 里，这里写 anime/图片名
   * -------------------------------------------------- */
  backgrounds: [
    { id: "day", label: "晴空", url: "anime/bg-day.svg", theme: "light" },
    { id: "sakura", label: "樱花", url: "anime/bg-sakura.svg", theme: "light" },
    { id: "dusk", label: "黄昏", url: "anime/bg-dusk.svg", theme: "light" },
    { id: "night", label: "星夜", url: "anime/bg-night.svg", theme: "dark" },
    { id: "aurora", label: "极光", url: "anime/bg-aurora.svg", theme: "dark" }
  ],
  defaultBackground: "auto",   // auto = 根据昼夜自动挑选；也可以填某个 id

  /* ---------------- 「抽一句」的句子 ---------------- */
  quotes: [
    { text: "愿你所有的努力，都在某个春天开出花来。", from: "本站随笔" },
    { text: "代码会报错，但晚风不会。", from: "本站随笔" },
    { text: "把喜欢的东西留在身边，日子就不会太难过。", from: "本站随笔" },
    { text: "星星是天空的标点，用来停顿那些说不出口的话。", from: "本站随笔" },
    { text: "如果累了，就把自己调成飞行模式吧。", from: "懒大王" },
    { text: "我们都是在黑夜里，给彼此点灯的人。", from: "本站随笔" },
    { text: "慢慢来，比较快。", from: "本站随笔" },
    { text: "世界很吵，记得给自己留一格静音。", from: "本站随笔" },
    { text: "春天会迟到，但不会缺席。", from: "懒大王" },
    { text: "把平凡的日子，过成闪闪发光的样子。", from: "本站随笔" },
    { text: "想做的事现在就去做，想见的人现在就去见。", from: "本站随笔" },
    { text: "所有的热爱，都值得被认真对待。", from: "本站随笔" },
    { text: "今天也要像猫咪一样，理直气壮地偷懒五分钟。", from: "懒大王" },
    { text: "你走过的每一步，都算数。", from: "本站随笔" }
  ],

  /* ---------------- 看板娘 ---------------- */
  mascot: {
    enabled: true,
    name: "LazyBigKing",
    image: "anime/mascot.png",
    greetings: [
      "欢迎回来！今天也要元气满满哦～",
      "诶嘿，被你发现啦。要不要抽一句话带走？",
      "偷偷告诉你：右边那排小按钮都可以点哦。",
    ]
  },

  /* ---------------- 特效开关 ---------------- */
  effects: {
    petals: true,        // 飘落的樱花
    petalCount: 26,      // 桌面端花瓣数量
    cursor: true,        // 鼠标星光（仅桌面）
    clickBurst: true,    // 点击时的小花瓣爆开
    avatarRing: true     // 头像旋转光环
  },

  /* ---------------- 文章页 ---------------- */
  post: {
    toc: true,           // 自动生成目录
    tocMinHeadings: 2,   // 至少几个标题才显示目录
    meta: true,          // 显示字数 / 阅读时间 / 日期 / 标签
    progress: true,      // 顶部阅读进度条
    copyLink: true,      // 复制当前链接
    lightbox: true,      // 点击图片放大
    wordsPerMinute: 380  // 中文阅读速度（字/分钟）
  },

  /* ---------------- 音乐盒 ----------------
   * 本地 mp3：把文件放到 static/anime/music/，src 写 anime/music/文件名.mp3
   * 音频直链：src 写 https://...mp3（mp3/m4a/ogg/wav 等）
   * B 站视频：bilibili 写 BV 号或完整视频链接（用官方内嵌小窗，播放画面+声音）
   * 页面右上角「＋」也可以直接粘贴链接临时添加（保存在浏览器本地）
   * -------------------------------------------------- */
  music: {
    enabled: true,
    title: "音乐盒",
    defaultVolume: 0.8,     // 默认音量 0~1
    showVolume: true,       // 是否显示音量条
    autoplayNext: true,     // 一首播完自动下一首
    autoplay: true,         // 进入页面自动播放（浏览器限制时首次点击后出声）
    tracks: [
      { title: "不闻不问", artist: "罗森涛", src: "anime/music/《不闻不问》-罗森涛-“是我的控制欲 表现得太肆意”_音频.mp3" },
      { title: "空心", artist: "光泽", src: "anime/music/《空心》光泽丨百万级录音棚试听丨【Hi-Res无损】_音频.mp3" },
      { title: "City Of Stars", artist: "Ryan Gosling, Emma Stone", src: "anime/music/「爱乐之城」City Of Stars 完整版 - Ryan Gosling，Emma Stone【Hi-Res】_音频.mp3" },
      { title: "简单爱", artist: "周杰伦", src: "anime/music/【4K Hi-Res】简单爱-周杰伦_音频.mp3" },
      { title: "模特", artist: "李荣浩", src: "anime/music/【李荣浩】模特 (官方版MV)_音频.mp3" },
      { title: "别问很可怕", artist: "J.Sheon", src: "anime/music/【顶级音质 DSEE HX】J.Sheon-《别问很可怕》R＆B 唉为何你的秘密不删~_音频.mp3" },
      { title: "不只是场梦", artist: "李玖哲", src: "anime/music/【顶级音质 DSEE】李玖哲-《不只是场梦》方大同作曲编曲 方味十足_音频.mp3" },
      { title: "爱情废柴", artist: "周杰伦", src: "anime/music/【𝐇𝐢-𝐑𝐞𝐬·无损音质】《爱情废柴》-周杰伦-“曲终人散 你也走散，我承认我是爱情里的废柴”_音频.mp3" },
      { title: "瘦子", artist: "丁世光", src: "anime/music/【𝐇𝐢-𝐑𝐞𝐬无损音质】_《瘦子》 丁世光_音频.mp3" },
      { title: "不说", artist: "周公", src: "anime/music/【𝐇𝐢-𝐑𝐞𝐬无损音质】｜《不说》- 周公 -‘你都不懂 就当我没说’_音频.mp3" },
      { title: "反方向的钟", artist: "周杰伦", src: "anime/music/【𝐇𝐢-𝐑𝐞𝐬无损音质】｜《反方向的钟》- 周杰伦 -‘𝙈𝙑视听’_音频.mp3" },
      { title: "太阳与地球", artist: "卢广仲", src: "anime/music/【𝐇𝐢-𝐑𝐞𝐬无损音质】｜《太阳与地球》- 卢广仲 -‘最靠近的我们 怎么 绕着 绕着 就错过’_音频.mp3" },
      { title: "小孩", artist: "罗森涛", src: "anime/music/【𝐇𝐢-𝐑𝐞𝐬无损音质】｜《小孩》- 罗森涛 -‘明知道有的人走不到最后  却还是太依赖’_音频.mp3" },
      { title: "手写的从前", artist: "周杰伦", src: "anime/music/【𝐇𝐢-𝐑𝐞𝐬无损音质】｜《手写的从前》- 周杰伦 -‘我将你深埋在 心里面’_音频.mp3" },
      { title: "丑八怪", artist: "薛之谦", src: "anime/music/丑八怪-薛之谦 _ Hi-Res无损音质_音频.mp3" },
      { title: "慢慢", artist: "张学友", src: "anime/music/在百万豪装录音棚大声听 张学友《慢慢》【Hi-res】_音频.mp3" },
      { title: "不将就", artist: "李荣浩", src: "anime/music/在百万豪装录音棚大声听 李荣浩《不将就》【Hi-res】_音频.mp3" },
      { title: "动物世界", artist: "薛之谦", src: "anime/music/在百万豪装录音棚大声听 薛之谦《动物世界》【Hi-res】_音频.mp3" },
      { title: "演员", artist: "薛之谦", src: "anime/music/在百万豪装录音棚大声听 薛之谦《演员》【Hi-res】_音频.mp3" },
      { title: "特别的人", artist: "方大同", src: "anime/music/方大同《特别的人》百万豪装录音棚大声听【Hi-res】_音频.mp3" },
      { title: "输情歌", artist: "J.Sheon", src: "anime/music/日推歌单 _ “饶舌最后还是输情歌”_《输情歌》_ 原唱：J.Sheon_音频.mp3" },
      { title: "trust me", artist: "未知歌手", src: "anime/music/日推歌单｜《trust me》｜.mp3" },
      { title: "你走", artist: "松紧先生", src: "anime/music/松紧先生(李宗锦) 你走 MV_音频.mp3" },
      { title: "老男孩", artist: "筷子兄弟", src: "anime/music/筷子兄弟《老男孩》百万豪装录音棚大声听_音频.mp3" }
    ]
  },

  /* 首页每条文章左侧的小图标（按标题自动分配） */
  thumbEmojis: ["🌸", "⭐", "🌙", "🎀", "🍙", "🫧", "🪷", "🍥", "✨", "🌿", "☕", "🎧"]
};
