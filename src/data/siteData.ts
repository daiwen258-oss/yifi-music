// 网站内容数据 — 在此修改即可更新全站内容

export const siteData = {
  // 音乐人信息
  artist: {
    name: 'YI FI',
    tagline: '编码律动 · 感知未来',
    description: `厂牌 Audiotape 主理人，擅长音乐制作、母带、混音。
    创作混音制作 AI 音乐插件，用于测试 Beat 的 BPM 以及 KEY，
    并通过 AI 后期混音为厂牌人员制作单曲。`,
    email: '1179637377@qq.com',
  },

  // 导航栏
  nav: [
    { label: '首页', target: 'hero' },
    { label: '关于', target: 'about' },
    { label: '作品', target: 'projects' },
    { label: '联系', target: 'contact' },
  ],

  // 数据统计
  stats: [
    { value: 10, label: '已发布作品', suffix: '+' },
    { value: 100, label: '累计播放量', suffix: 'w' },
    { value: 3, label: '创作年限', suffix: '' },
    { value: 10, label: '合作艺人', suffix: '' },
  ],

  // 精选项目
  projects: [
    {
      id: 'yi-tong-lian',
      title: '忆痛恋',
      description: '一首由 AI 参与后期制作混音的歌曲，该歌曲在抖音短视频平台收获 45w 的游览量和 2w 的点赞。',
      coverUrl: '/1.jpg',
      platform: 'netease' as const,
      trackId: '3394426623',
      tags: ['二次元', '氛围', 'Emo'],
    },
    {
      id: '500-winters',
      title: '500个冬天',
      description: '一次纯 AI 制作的音乐挑战——视觉、封面、歌词、Flow、Beat、人声预设均由 AI 制作完成，全网 100w 游览量。',
      coverUrl: '/2.jpg',
      platform: 'netease' as const,
      trackId: '3349256909',
      tags: ['欧美', 'AI生成', 'Rap'],
    },
  ],

  // 社交链接
  socialLinks: [
    { platform: 'SoundCloud', url: 'https://soundcloud.com/', icon: 'Music' },
    { platform: 'Bilibili', url: 'https://bilibili.com/', icon: 'Video' },
    { platform: 'Weibo', url: 'https://weibo.com/', icon: 'MessageCircle' },
    { platform: 'GitHub', url: 'https://github.com/', icon: 'Code' },
    { platform: 'Instagram', url: 'https://instagram.com/', icon: 'Camera' },
  ],
} as const;
