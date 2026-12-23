export const UPDATED_AT = '2026-12-19';

export type PickCategory = 'stop' | 'laptop' | 'desktop' | 'dual';

export type ImageTone = 'white' | 'sky' | 'dark' | 'dual';

export interface PickProfile {
  slug: string;
  code: string;
  category: PickCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  verdictBadge: string;
  verdictTone: 'stop' | 'ok' | 'accent';
  primaryModel: string;
  primaryConfig: string;
  priceRmb: number;
  priceDisplay: string;
  eduPriceDisplay: string;
  image: string;
  imageAlt: string;
  imageTone: ImageTone;
  secondImage?: string;
  secondImageAlt?: string;
  tcoNote: string;
  alternative: string;
  alternativePrice: string;
  doNotBuy: string[];
  whyItWins: string[];
  upgradeTrigger: string;
  bestChannel: string;
  appleCareAdvice: string;
  officialUrl: string;
  officialLabel: string;
  specs: { label: string; value: string }[];
  tcoItems: { item: string; cost: number; note: string }[];
}

export interface SlopeStep {
  id: string;
  label: string;
  shortLabel: string;
  price: number;
  tag: 'stop' | 'sweet' | 'trap' | 'workstation' | 'dual' | 'flagship';
  tagLabel: string;
  image: string;
  imageTone: ImageTone;
  secondImage?: string;
  memory: string;
  storage: string;
  bandwidth: string;
  deltaFromPrev: string;
  realGain: string;
  watchOut: string;
}

export interface DiderotAddon {
  id: string;
  name: string;
  price: number;
  tier: 'needed-desktop' | 'optional' | 'bloat';
  tierLabel: string;
  note: string;
}

export interface LineupRow {
  model: string;
  chip: string;
  baseSpec: string;
  bandwidth: string;
  weightOrPorts: string;
  price: string;
  eduPrice: string;
  note: string;
  url: string;
}

export interface ChannelRow {
  name: string;
  pricing: string;
  warranty: string;
  verdict: string;
  tone: 'ok' | 'accent' | 'stop';
}

export interface AppleCareRow {
  device: string;
  fee: string;
  advice: string;
  recommend: boolean;
}

export interface SourceLink {
  title: string;
  url: string;
  scope: string;
}

export interface LocalModelRow {
  model: string;
  weights: string;
  comfortableRam: string;
  note: string;
}

export const PICK_PROFILES: PickProfile[] = [
  {
    slug: 'keep-your-old-mac',
    code: '00',
    category: 'stop',
    categoryLabel: '反内耗 · 止损',
    title: '没有真实瓶颈的人',
    subtitle: '过去 3 个月工作没被旧机卡住，只是测评看多了',
    verdictBadge: '最优解：不买',
    verdictTone: 'stop',
    primaryModel: '继续用你手头那台旧电脑',
    primaryConfig: '清理磁盘 / 关掉开机自启 / 按需用云端 AI',
    priceRmb: 0,
    priceDisplay: 'RMB 0',
    eduPriceDisplay: '省下 100%',
    image: '/images/imac.png',
    imageAlt: 'Apple Mac 全系多彩桌面参考图',
    imageTone: 'white',
    tcoNote: '零支出，保留全部现金流与明年新架构选择权',
    alternative: '若磁盘满了，买一块雷电 4 / USB4 外接 SSD',
    alternativePrice: '约 ¥600–¥1,200',
    doNotBuy: [
      '为了“万一以后要剪 8K / 跑本地大模型”提前买 64GB 或 128GB',
      '因为午夜色沾指纹或测评里跑分领先 20% 就强行换机',
      '为了还没下单的主机先加购显示器、扩展坞与万兆路由'
    ],
    whyItWins: [
      '当你还需要问别人“我到底需不需要换电脑”时，大概率就是不需要。',
      '数码产品买早一年多花折旧，晚一年买到的同价位内存/AI 性能更强。',
      '省下的预算足够覆盖多年云端大模型订阅，甚至一次旅行。'
    ],
    upgradeTrigger: '只有当“活动监视器内存压力长期黄/红、编译或导出明显耽误交付、系统不再安全更新、或硬件已故障”任意一条连续出现 2 周以上，再回到本页重新选。',
    bestChannel: '不打开官网结账页',
    appleCareAdvice: '不需要',
    officialUrl: 'https://support.apple.com/zh-cn/guide/activity-monitor/actmntr1004/mac',
    officialLabel: 'Apple 官方：如何查看内存压力',
    specs: [
      { label: '现金支出', value: 'RMB 0' },
      { label: '折旧损失', value: 'RMB 0' },
      { label: '决策耗时', value: '1 分钟收工' },
      { label: '后悔概率', value: '接近 0%' }
    ],
    tcoItems: [
      { item: '旧电脑继续服役', cost: 0, note: '情绪价值拉满，钱包零伤亡' },
      { item: '可选：清理/备份外接盘', cost: 0, note: '真的空间告急再添置' }
    ]
  },
  {
    slug: 'budget-light-office',
    code: '01',
    category: 'laptop',
    categoryLabel: '轻度 · 预算优先',
    title: '纯网页 / 文档 / 学习预算党',
    subtitle: '浏览器、Office、笔记、追剧为主，偶尔轻度修图',
    verdictBadge: '最稳性价比',
    verdictTone: 'ok',
    primaryModel: 'MacBook Air 13 英寸 (M5)',
    primaryConfig: '16GB 统一内存 · 512GB SSD · 1.23 kg',
    priceRmb: 8499,
    priceDisplay: 'RMB 8,499',
    eduPriceDisplay: '教育优惠 RMB 7,699',
    image: '/images/macbook-air.webp',
    imageAlt: 'MacBook Air M5 官方渲染图',
    imageTone: 'sky',
    tcoNote: '2026 款起步即 16GB/512GB，不用再加钱定制',
    alternative: 'MacBook Neo 13" (A18 Pro, 8GB/256GB, 仅限极轻度浏览器/文档)',
    alternativePrice: 'RMB 4,599（教育 ¥3,999）',
    doNotBuy: [
      '不要买 14 寸 MacBook Pro（多花 ¥7,500 几乎零感知提升）',
      '不要把 Air 的内存加到 32GB 或买 2TB 内置盘',
      '开发/多开重度应用者不要贪便宜买 8GB 封顶的 MacBook Neo'
    ],
    whyItWins: [
      'M5 世代 13" Air 直接标配 16GB 内存 + 512GB 存储，彻底终结了过去入门版“内存不够、硬盘爆满”的刀法。',
      '无风扇设计完全静音，1.23 kg 通勤无负担，配合教育优惠或授权补贴性价比极高。',
      '相比给 Mac mini 配齐显示器与键鼠（合计约 ¥9,599），裸机自带屏幕电池反而更便宜。'
    ],
    upgradeTrigger: '每天长时间不外接显示器且常分屏看文档/代码 → 加 ¥1,500 上 15 寸 Air（RMB 9,999）。',
    bestChannel: '教育商店（¥7,699）或授权电商标配补贴',
    appleCareAdvice: '经常外带且粗心可选购（¥1,899，教育九折）；仅在家用可省下。',
    officialUrl: 'https://www.apple.com.cn/macbook-air/',
    officialLabel: 'Apple 官网：MacBook Air',
    specs: [
      { label: '芯片', value: 'Apple M5 (10C CPU)' },
      { label: '内存 / 存储', value: '16GB / 512GB' },
      { label: '重量', value: '1.23 kg' },
      { label: '散热形态', value: '无风扇完全静音' }
    ],
    tcoItems: [
      { item: 'MacBook Air 13" M5 (16/512)', cost: 8499, note: '国行官方标配价' },
      { item: '内胆包 / 便携线材', cost: 200, note: '可选' }
    ]
  },
  {
    slug: 'mobile-dev-sweet-spot',
    code: '02',
    category: 'laptop',
    categoryLabel: '移动办公 · 轻度开发',
    title: '移动办公 / 全栈轻度开发主力',
    subtitle: 'Docker、VS Code、多标签浏览器、咖啡馆与工位切换',
    verdictBadge: '甜点黄金配',
    verdictTone: 'ok',
    primaryModel: 'MacBook Air 13 英寸 (M5)',
    primaryConfig: '24GB 统一内存 · 512GB SSD · 推荐银色/星光色',
    priceRmb: 9999,
    priceDisplay: '约 RMB 9,999',
    eduPriceDisplay: '教育优惠约 RMB 9,199',
    image: '/images/macbook-air.webp',
    imageAlt: 'MacBook Air 13 英寸 M5 官方渲染图',
    imageTone: 'sky',
    tcoNote: '把 ¥1,500 预算锁在 24GB 内存上，而非升级外观或硬盘',
    alternative: 'MacBook Air 13" 标配 16GB/512GB 或 15" 24GB/512GB',
    alternativePrice: 'RMB 8,499 / 约 ¥11,499',
    doNotBuy: [
      '不要为了“偶尔出门写代码”直接买 16 寸 MacBook Pro',
      '介意指纹别买午夜色（银色/星光色/天蓝色更耐看）',
      '不要花 ¥2,250 升 1TB 内置盘，资料用云盘或外接 SSD'
    ],
    whyItWins: [
      '24GB 内存是开发主力机的关键舒适线：IDE + 本地服务 + 容器 + 浏览器 30 个标签不再频繁 Swap。',
      '1.23 kg 重量 + 极长续航，是真正能让你愿意天天背出门的主力本。',
      '和 14 寸 MBP 14" M6（¥15,999）之间差了整整 ¥6,000，足够再买两台不错的 27" 4K 显示器。'
    ],
    upgradeTrigger: '经常长时间编译大型工程/剪 4K 多轨导致无风扇降频，或刚需 HDMI/SD/高刷 XDR 屏 → 上 14" M5 Pro。',
    bestChannel: '教育商店定制（省下内存差价）或官方翻新蹲 24GB 款',
    appleCareAdvice: '高频外出通勤推荐加购（¥1,899，教育九折），防碎屏/进水。',
    officialUrl: 'https://www.apple.com.cn/macbook-air/',
    officialLabel: 'Apple 官网：MacBook Air',
    specs: [
      { label: '芯片', value: 'Apple M5 (10C CPU)' },
      { label: '内存 / 存储', value: '24GB / 512GB' },
      { label: '重量', value: '1.23 kg' },
      { label: '色彩建议', value: '银色 / 星光 / 天蓝' }
    ],
    tcoItems: [
      { item: 'MacBook Air 13" M5 (24/512)', cost: 9999, note: '标配 ¥8,499 + 内存 +¥1,500 参考' },
      { item: '桌面 27" 4K 显示器（如需）', cost: 2000, note: 'Type-C 65W+ 一线连，已有可省' }
    ]
  },
  {
    slug: 'desk-mini-sweet-spot',
    code: '03',
    category: 'desktop',
    categoryLabel: '桌面 · 已有显示器',
    title: '固定工位桌面党（已有外设）',
    subtitle: '家里/办公室已有显示器与键鼠，只想要安静省心的桌面主机',
    verdictBadge: '桌面性价比王',
    verdictTone: 'ok',
    primaryModel: 'Mac mini (M6)',
    primaryConfig: '16GB 统一内存 · 512GB SSD · 2.5GbE 网口',
    priceRmb: 8499,
    priceDisplay: 'RMB 8,499',
    eduPriceDisplay: '教育优惠约 RMB 7,699',
    image: '/images/mac-mini.jpg',
    imageAlt: 'Mac mini 官方实拍图（手托银色机身）',
    imageTone: 'white',
    tcoNote: '若需重度多开或偶尔跑 7B–14B 本地模型，加约 ¥1,500 升 24GB（约 ¥9,999）；大文件放雷电 4 外接盘',
    alternative: 'Mac mini M6 标配 16GB/256GB + 雷电 4 外接硬盘盒 + 2TB NVMe',
    alternativePrice: '约 RMB 7,900–8,400',
    doNotBuy: [
      '没有万兆交换机和万兆 NAS，不要多花 ¥750 选配 10Gb 万兆网口（标配已是 2.5GbE）',
      '如果你连显示器、键鼠都没有，算上外设总价（约 ¥9,600+）不如买 MacBook Air',
      '不要在 M6 Mac mini 上把 SSD 升到 1TB（+¥2,250）或 2TB'
    ],
    whyItWins: [
      'M6 芯片提供 12C CPU / 12C GPU 与双 16C 神经网络引擎，日常办公、写代码、轻量本地 AI（7B–14B）绰绰有余。',
      '自带 3× 雷电 4、HDMI、正面 USB-C 与 2.5GbE 网口，极简占空间，几乎无需扩展坞。',
      '相比 Studio Display（¥11,999 起），配一台 ¥2,000–3,000 的 27" 4K 显示器即可获得极佳生产力。'
    ],
    upgradeTrigger: '明确需要 32GB 以上内存或原生雷电 5 高速盘阵列 → 上 Mac mini M5 Pro（¥12,999 起）。',
    bestChannel: '教育商店（M6 起价 ¥6,199）或授权平台补贴',
    appleCareAdvice: '通常可不买（¥899）。桌面无摔落/碎屏风险，国行自带主要部件 2 年三包。',
    officialUrl: 'https://www.apple.com.cn/mac-mini/',
    officialLabel: 'Apple 官网：Mac mini',
    specs: [
      { label: '芯片', value: 'Apple M6 (12C/12C)' },
      { label: '内存带宽', value: '最高 170 GB/s' },
      { label: '接口', value: '3×TB4 / HDMI / 2.5GbE' },
      { label: '标配起价', value: 'RMB 6,999 (16/256)' }
    ],
    tcoItems: [
      { item: 'Mac mini M6 (16/512)', cost: 8499, note: '官方 16/512 档' },
      { item: '雷电 4 硬盘盒 + 1TB/2TB 盘（可选）', cost: 1100, note: '约 2.8–3.2 GB/s 实测' }
    ]
  },
  {
    slug: 'pro-portable-creator',
    code: '04',
    category: 'laptop',
    categoryLabel: '专业移动 · 开发者/剪辑',
    title: '重度开发 / 剪辑（需要移动）',
    subtitle: '经常需要背着机器在客户/公司/家之间跑，需要持续高负载性能',
    verdictBadge: '单机最强平衡',
    verdictTone: 'accent',
    primaryModel: 'MacBook Pro 14 英寸 (M5 Pro)',
    primaryConfig: '24GB 统一内存 · 1TB SSD · 雷电 5',
    priceRmb: 17999,
    priceDisplay: 'RMB 17,999',
    eduPriceDisplay: '教育优惠 RMB 16,799',
    image: '/images/macbook-pro.png',
    imageAlt: 'MacBook Pro 官方影棚黑底渲染图',
    imageTone: 'dark',
    tcoNote: '直接跳过 14" M6（¥15,999），多 ¥2,000 换 M5 Pro + 24GB 内存 + 雷电 5',
    alternative: 'MacBook Air 15" M5 (24/512)（仅中度负载）',
    alternativePrice: '约 RMB 11,499',
    doNotBuy: [
      '不要买 14" M6 MacBook Pro（¥15,999 只差 ¥2,000，性价比不如直接上 M5 Pro）',
      '非专业调色/视觉发烧友，不要多花 ¥5,000 上 PROLED XDR OLED 触控屏（¥22,999）',
      '重度移动者慎选 16 寸（通勤负担显著增加，除非完全不外接显示器）'
    ],
    whyItWins: [
      '14" M5 Pro 是整个 MacBook Pro 产品线里差价最值的一档：只比入门 14" M6 贵 ¥2,000，却多出 8GB 内存、强得多的多核/GPU 性能、以及原生雷电 5。',
      '约 1.60 kg 机身兼顾散热风扇、XDR 高刷屏、HDMI 与 SD 卡槽，真正做到“一台顶全部”。',
      '在工位外接雷电 5 SSD 可跑出 6–7GB/s 读写，无需花高价把内置盘买到 4TB。'
    ],
    upgradeTrigger: '明确需要 48GB/64GB 内存或长时间 GPU 渲染/量化 70B 本地模型 → 转看 Mac Studio 或 16" Max。',
    bestChannel: '教育商店（¥16,799）或授权大促',
    appleCareAdvice: '强烈建议考虑（¥2,999，教育九折），高价笔记本屏幕维修成本极高。',
    officialUrl: 'https://www.apple.com.cn/macbook-pro/',
    officialLabel: 'Apple 官网：MacBook Pro',
    specs: [
      { label: '芯片', value: 'Apple M5 Pro' },
      { label: '内存 / 存储', value: '24GB / 1TB' },
      { label: '内存带宽', value: '约 307 GB/s' },
      { label: '重量', value: '约 1.60 kg' }
    ],
    tcoItems: [
      { item: 'MacBook Pro 14" M5 Pro (24/1TB)', cost: 17999, note: '官方标配价' },
      { item: 'AppleCare+ 3 年（建议）', cost: 2999, note: '教育商店可打九折' }
    ]
  },
  {
    slug: 'studio-workstation',
    code: '05',
    category: 'desktop',
    categoryLabel: '桌面主力 · 高负载/静音',
    title: '固定工位重负载 / 渲染 / 本地 AI',
    subtitle: '大型编译、4K/8K 视频后期、3D 渲染或希望稳跑中等本地模型',
    verdictBadge: '防滑坡终点站',
    verdictTone: 'accent',
    primaryModel: 'Mac Studio (M5 Max)',
    primaryConfig: '36GB 统一内存 · 512GB SSD · 雷电 5 外接扩展',
    priceRmb: 19999,
    priceDisplay: 'RMB 19,999',
    eduPriceDisplay: '教育优惠 RMB 18,399',
    image: '/images/mac-studio.png',
    imageAlt: 'Mac Studio 官方正面银色机身图',
    imageTone: 'white',
    tcoNote: '一旦你想把 Mac mini M5 Pro 配到 ¥18,000+，直接切这台就对了',
    alternative: 'Mac mini M5 Pro (24GB/512GB)',
    alternativePrice: 'RMB 12,999（教育 ¥12,199）',
    doNotBuy: [
      '不要把 Mac mini M5 Pro 加配到 2TB 或 64GB（总价 ¥18,999–¥20,499，被 Studio 全面反超）',
      '非离线隐私/科研刚需，别多花 ¥15,000 上 128GB（够买 4–8 年顶级云端 AI API）',
      '没有刚需别直接摸 ¥46,999 起的 M5 Ultra'
    ],
    whyItWins: [
      '起步就是 36GB 统一内存 + 18C CPU + 最高 614GB/s 带宽级架构，散热冗余远超 Mac mini。',
      '它是苹果整个“滑坡阶梯”上最清晰的性价比拐点：价格刚刚跨过 ¥19,999，但带宽、散热与接口层级直接跳了一大步。',
      '配合 512GB 内置盘 + 雷电 5 外接盘（实测 6–7GB/s），兼顾速度与可控总价。'
    ],
    upgradeTrigger: '明确要本地跑量化 70B/MoE 模型 → 选配 64GB（+¥3,000，约 ¥22,999）是比 128GB（+¥15,000）更理性的分水岭。',
    bestChannel: '教育商店（¥18,399）或官方翻新蹲 Max 基础款',
    appleCareAdvice: '可选可不选（¥1,599）。桌面安静固定摆放，国行主要部件自带 2 年三包。',
    officialUrl: 'https://www.apple.com.cn/mac-studio/',
    officialLabel: 'Apple 官网：Mac Studio',
    specs: [
      { label: '芯片', value: 'M5 Max (18C/32–40C)' },
      { label: '内存 / 存储', value: '36GB / 512GB' },
      { label: '内存带宽', value: '460–614 GB/s' },
      { label: '教育优惠', value: 'RMB 18,399 起' }
    ],
    tcoItems: [
      { item: 'Mac Studio M5 Max (36/512)', cost: 19999, note: '官方标配价' },
      { item: '雷电 5 硬盘盒 + 2TB NVMe（可选）', cost: 1600, note: '实测 6–7 GB/s' }
    ]
  },
  {
    slug: 'studio-plus-air-dual',
    code: '06',
    category: 'dual',
    categoryLabel: '双机组合 · 性价比奇袭',
    title: '家里重度算力 + 经常轻装出门',
    subtitle: '80% 时间在固定工位工作，20% 时间出差/咖啡馆/开会',
    verdictBadge: '比单背旗舰省 ¥3,501',
    verdictTone: 'ok',
    primaryModel: 'Mac Studio (M5 Max) + MacBook Air 13" (M5)',
    primaryConfig: '36/512 桌面工作站 + 16/512 (1.23 kg) 随身本',
    priceRmb: 28498,
    priceDisplay: 'RMB 28,498',
    eduPriceDisplay: '教育组合约 RMB 26,098',
    image: '/images/studio-plus-air.png',
    imageAlt: 'Mac Studio M5 Max 与 MacBook Air 13 英寸 M5 双机组合图',
    imageTone: 'white',
    tcoNote: '比单买一台 MacBook Pro 16" M5 Max（¥31,999）还便宜 ¥3,501',
    alternative: '单台 MacBook Pro 14" M5 Pro (24/1TB) + 工位显示器',
    alternativePrice: 'RMB 17,999',
    doNotBuy: [
      '不要花 ¥31,999+ 买一台 16 寸 M5 Max 当“全天候背包哑铃”',
      '如果你讨厌管理两台设备的文件/环境同步，老老实实回归单台 14" M5 Pro',
      '不要为了双机同时买两套顶级显示器与两份多余订阅'
    ],
    whyItWins: [
      '反直觉的数学真相：Studio（¥19,999）+ Air 13"（¥8,499）= ¥28,498，比单台 MBP 16" M5 Max（¥31,999）还省 ¥3,501。',
      '出门时你背的是 1.23 kg、静音长续航的 Air；回家时你面对的是零噪音、高带宽的 Studio，两头都不将就。',
      '工作文件通过 Git / iCloud Drive / 局域网同步，装个 Tailscale 还能随时远程连回家（iPad 也能当瘦客户端），故障时互为热备机。'
    ],
    upgradeTrigger: '如果外出也需要重度视频渲染/编译而非远程连回家，请改为单台 14" M5 Pro 或 16" M5 Max。',
    bestChannel: '两台均可走教育商店（合计再省约 ¥2,400）或大促补贴',
    appleCareAdvice: '只给经常出门的 Air 买 AC+（¥1,899），家里不动的 Studio 可省下。',
    officialUrl: 'https://www.apple.com.cn/mac/',
    officialLabel: 'Apple 官网：Mac 全系比较',
    specs: [
      { label: '固定主力', value: 'Studio M5 Max 36/512' },
      { label: '随身副机', value: 'Air 13" M5 16/512' },
      { label: '出门重量', value: '1.23 kg' },
      { label: '对比 16" Max', value: '省 RMB 3,501' }
    ],
    tcoItems: [
      { item: 'Mac Studio M5 Max (36/512)', cost: 19999, note: '固定算力底座' },
      { item: 'MacBook Air 13" M5 (16/512)', cost: 8499, note: '随身轻装终端' }
    ]
  },
  {
    slug: 'local-ai-workstation',
    code: '07',
    category: 'desktop',
    categoryLabel: '桌面主力 · 本地 AI 长驻',
    title: '本地大模型 / Personal Agent 长驻',
    subtitle: '要在自己机器上常跑 30B–70B 量化模型、知识库或 24 小时 Agent，且预算撑得住',
    verdictBadge: '本地 AI 理性分水岭',
    verdictTone: 'accent',
    primaryModel: 'Mac Studio (M5 Max)',
    primaryConfig: '64GB 统一内存 · 1TB SSD · 40 核 GPU · 614 GB/s 带宽',
    priceRmb: 25249,
    priceDisplay: '约 RMB 25,249',
    eduPriceDisplay: '教育优惠约 RMB 23,649',
    image: '/images/mac-studio.png',
    imageAlt: 'Mac Studio M5 Max 官方正面银色机身图',
    imageTone: 'white',
    tcoNote: '64GB 是能从容放下 70B 级 4-bit 模型 + 系统/软件余量的入场线；硬盘靠 1TB 内置或雷电 5 外接盘，别再上 128GB',
    alternative: 'Mac Studio M5 Max (36GB/512GB) 先跑 30B 级模型，确认不够再升级',
    alternativePrice: 'RMB 19,999',
    doNotBuy: [
      '没实测过内存压力就直接加 ¥15,000 上 128GB：先确认 64GB 真放不下再升',
      '不要把预算先花在 2TB/4TB 内置盘上：硬盘可外接，统一内存不能后装',
      '不要为了“一步到位”摸 M5 Ultra（¥46,999 起）：没有明确商业用途或超大模型需求，多花的钱够买多年云端旗舰'
    ],
    whyItWins: [
      '40 核 GPU + 614 GB/s 带宽：70B 级 4-bit 量化权重约 38–45GB，再留 8–12GB 给 macOS、浏览器、IDE、Docker 与 KV Cache，64GB 仍有余量，不用为了聊天关掉所有软件。',
      '64GB 是本地 AI 的理性分水岭：比 36GB 基础款多约 ¥3,000，却能从“勉强跑 30B”跨到“舒服跑 70B”；又比 128GB 省约 ¥12,000。',
      '桌面固定机身散热冗余充足，适合 24 小时常驻 Agent、本地服务与批量任务；出门带轻薄本或 iPad，通过 Tailscale 远程连回家即可。'
    ],
    upgradeTrigger: '模型权重 + 常驻服务 + KV Cache 实测长期顶满 64GB（内存压力长期红、频繁 Swap），或明确要跑 120B 级 / 多模型并行 / 私有化部署时，才看 Mac Studio M5 Ultra（¥46,999 起，96GB–512GB）。',
    bestChannel: '教育商店或官方翻新蹲 64GB 定制款（定制机通常不参与平台补贴）',
    appleCareAdvice: '可选可不选（¥1,599）；桌面固定摆放，国行主要部件自带 2 年三包。',
    officialUrl: 'https://www.apple.com.cn/mac-studio/',
    officialLabel: 'Apple 官网：Mac Studio',
    specs: [
      { label: '芯片', value: 'Apple M5 Max (40 核 GPU)' },
      { label: '内存 / 存储', value: '64GB / 1TB' },
      { label: '内存带宽', value: '614 GB/s' },
      { label: '参考定价', value: '约 RMB 25,249' }
    ],
    tcoItems: [
      { item: 'Mac Studio M5 Max (64GB/1TB)', cost: 25249, note: '36/512 基础款 ¥19,999 + 内存约 ¥3,000 + 硬盘约 ¥2,250 估算' },
      { item: '雷电 5 外接硬盘盒 + 2TB NVMe（可选）', cost: 1600, note: '素材/模型归档，实测 6–7 GB/s' }
    ]
  }
];

export const LOCAL_MODEL_ROWS: LocalModelRow[] = [
  { model: '8B', weights: '4–6 GB', comfortableRam: '16 GB 可跑', note: '和浏览器、文档同开不紧张' },
  { model: '14B', weights: '8–10 GB', comfortableRam: '24 GB 起步', note: '16GB 能跑，但要多关几个应用' },
  { model: '32B', weights: '17–22 GB', comfortableRam: '32–36 GB 起步', note: '24GB 很紧，建议 36GB 以上' },
  { model: '70B', weights: '38–45 GB', comfortableRam: '64 GB 舒适', note: '36GB 放不下，需 64GB 档' },
  { model: '120B', weights: '65–80 GB', comfortableRam: '96–128 GB', note: '64GB 只能靠更低量化硬塞，建议 Ultra 96GB+' }
];

export const SLOPE_STEPS: SlopeStep[] = [
  {
    id: 'old',
    label: '旧电脑继续用',
    shortLabel: '旧机 ¥0',
    price: 0,
    tag: 'stop',
    tagLabel: '止损基准',
    image: '/images/imac.png',
    imageTone: 'white',
    memory: '现有',
    storage: '现有',
    bandwidth: '现有',
    deltaFromPrev: '起点',
    realGain: '保留全部现金，先验证是否存在真实工作瓶颈。',
    watchOut: '只要旧机还能流畅完成 95% 日常任务，这一档就是满分答案。'
  },
  {
    id: 'neo',
    label: 'MacBook Neo 13" (A18 Pro)',
    shortLabel: 'Neo ¥4.6k',
    price: 4599,
    tag: 'sweet',
    tagLabel: '极轻入门',
    image: '/images/macbook-neo.png',
    imageTone: 'white',
    memory: '8GB（封顶）',
    storage: '256GB',
    bandwidth: '—',
    deltaFromPrev: '+¥4,599',
    realGain: '最便宜的全新官方 macOS 笔记本（教育 ¥3,999）。',
    watchOut: '8GB 内存不可升级，开发、多容器与 AI 场景请直接跳过。'
  },
  {
    id: 'mini-m6',
    label: 'Mac mini M6 (16/256)',
    shortLabel: 'mini M6 ¥7k',
    price: 6999,
    tag: 'sweet',
    tagLabel: '桌面起点',
    image: '/images/mac-mini.jpg',
    imageTone: 'white',
    memory: '16GB',
    storage: '256GB',
    bandwidth: '~170 GB/s',
    deltaFromPrev: '+¥2,400',
    realGain: '真正的桌面性价比锚点，12C CPU/GPU + 3×雷电 4 + 2.5GbE。',
    watchOut: '若你没有显示器与键鼠，加外设后总价会反超 MacBook Air 13"。'
  },
  {
    id: 'air-13',
    label: 'MacBook Air 13" M5 (16/512)',
    shortLabel: 'Air 13" ¥8.5k',
    price: 8499,
    tag: 'sweet',
    tagLabel: '大众最优',
    image: '/images/macbook-air.webp',
    imageTone: 'sky',
    memory: '16GB',
    storage: '512GB',
    bandwidth: '—',
    deltaFromPrev: '+¥1,500',
    realGain: '自带屏幕/键盘/电池，1.23 kg 静音续航，起步即 16+512。',
    watchOut: '大多数人其实应该停在这一档（或加 ¥1,500 升 24GB 内存）。'
  },
  {
    id: 'mini-pro',
    label: 'Mac mini M5 Pro (24/512)',
    shortLabel: 'mini Pro ¥13k',
    price: 12999,
    tag: 'sweet',
    tagLabel: '性能甜点',
    image: '/images/mac-mini.jpg',
    imageTone: 'white',
    memory: '24GB',
    storage: '512GB',
    bandwidth: '~307 GB/s',
    deltaFromPrev: '+¥4,500',
    realGain: '跨进 Pro 芯片与原生雷电 5，外接高速盘可达 6–7GB/s。',
    watchOut: '从此开始最容易触发“再加两千”滑坡效应，请盯紧下方交叉点。'
  },
  {
    id: 'mini-trap',
    label: 'Mac mini M5 Pro 加配陷阱 (24/2TB)',
    shortLabel: '加配陷阱 ¥19k',
    price: 18999,
    tag: 'trap',
    tagLabel: '交叉陷阱',
    image: '/images/mac-mini.jpg',
    imageTone: 'white',
    memory: '24GB',
    storage: '2TB',
    bandwidth: '~307 GB/s',
    deltaFromPrev: '+¥6,000',
    realGain: '仅仅多了 1.5TB 官方高价内置固态（约 ¥3.75–4.5/GB）。',
    watchOut: '已经逼近 Mac Studio M5 Max（¥19,999）！继续加钱买 mini 属于典型冤大头。'
  },
  {
    id: 'studio-max',
    label: 'Mac Studio M5 Max (36/512)',
    shortLabel: 'Studio ¥20k',
    price: 19999,
    tag: 'workstation',
    tagLabel: '滑坡终点',
    image: '/images/mac-studio.png',
    imageTone: 'white',
    memory: '36GB',
    storage: '512GB',
    bandwidth: '460–614 GB/s',
    deltaFromPrev: '+¥1,000',
    realGain: '只比加配 mini 贵 ¥1,000，内存/带宽/散热/接口全部跃迁一大档。',
    watchOut: '固定桌面重负载用户在这里停手，大文件用雷电 5 外接盘。'
  },
  {
    id: 'dual',
    label: '双机组合：Studio Max + Air 13"',
    shortLabel: '双机 ¥28.5k',
    price: 28498,
    tag: 'dual',
    tagLabel: '黄金奇袭',
    image: '/images/studio-plus-air.png',
    imageTone: 'white',
    memory: '36GB + 16GB',
    storage: '512GB + 512GB',
    bandwidth: '614 GB/s 底座',
    deltaFromPrev: '+¥8,499',
    realGain: '在家静音工作站 + 出门 1.23 kg 轻薄本，两头不妥协。',
    watchOut: '算下来反而比下面那台 16 寸 M5 Max 单机便宜 ¥3,501。'
  },
  {
    id: 'mbp-16-max',
    label: 'MacBook Pro 16" M5 Max (36/2TB)',
    shortLabel: '16" Max ¥32k',
    price: 31999,
    tag: 'flagship',
    tagLabel: '移动旗舰',
    image: '/images/macbook-pro.png',
    imageTone: 'dark',
    memory: '36GB',
    storage: '2TB',
    bandwidth: '最高 614 GB/s',
    deltaFromPrev: '+¥3,501',
    realGain: '顶级单机便携算力，适合必须背着满血工作站跨城的人。',
    watchOut: '非“差旅刚需剪 8K/渲染”者，往往不如双机组合实用。'
  },
  {
    id: 'studio-ultra',
    label: 'Mac Studio M5 Ultra',
    shortLabel: 'Ultra ¥47k+',
    price: 46999,
    tag: 'flagship',
    tagLabel: '极客顶峰',
    image: '/images/mac-studio.png',
    imageTone: 'white',
    memory: '最高可选 512GB',
    storage: '可扩展至 16TB',
    bandwidth: '1.2 TB/s',
    deltaFromPrev: '+¥15,000',
    realGain: '1.2TB/s 带宽，真正为工作室级渲染与超大离线 LLM 设计。',
    watchOut: '如果它不能直接帮你赚回差价，多花的钱够买十几年顶级云端 AI。'
  }
];

export const DIDEROT_ADDONS: DiderotAddon[] = [
  {
    id: 'monitor-4k',
    name: '27" 4K IPS 显示器（带 Type-C 65W+）',
    price: 2000,
    tier: 'needed-desktop',
    tierLabel: '台式首购必买',
    note: 'macOS 缩放至 2560×1440 日常清晰细腻，性价比远胜万元原厂屏。'
  },
  {
    id: 'tb-ssd',
    name: '雷电 4 外接硬盘盒 + 2TB NVMe SSD',
    price: 1300,
    tier: 'optional',
    tierLabel: '替代官方硬盘',
    note: '实测约 2.7–3.2GB/s，比苹果官方升级省下一大半“固态税”。'
  },
  {
    id: 'studio-display',
    name: '升级为 Apple Studio Display (27" 5K)',
    price: 11999,
    tier: 'bloat',
    tierLabel: '迪德罗膨胀',
    note: '买的是苹果一体化工业设计与扬声器/镜头，不是办公刚需。'
  },
  {
    id: '10gbe',
    name: '官网勾选 10Gb 万兆网口',
    price: 750,
    tier: 'bloat',
    tierLabel: '没 NAS 别勾',
    note: '2026 款 mini 标配已是 2.5GbE，没有万兆内网链路等于白加。'
  },
  {
    id: 'desk-pack',
    name: '迪德罗全家桶（扩展坞+键盘鼠标+升降桌+UPS）',
    price: 4500,
    tier: 'bloat',
    tierLabel: '常见超支包',
    note: '建议先用现有外设跑 30 天，哪个真不顺手再单独换。'
  }
];

export const LINEUP_ROWS: LineupRow[] = [
  {
    model: 'MacBook Neo 13"',
    chip: 'A18 Pro (6C/5C)',
    baseSpec: '8GB / 256GB (512GB ¥5,299)',
    bandwidth: '—',
    weightOrPorts: '超轻薄入门',
    price: '¥4,599',
    eduPrice: '¥3,999',
    note: '仅适合极轻度文档/网页',
    url: 'https://www.apple.com.cn/mac/'
  },
  {
    model: 'MacBook Air 13"',
    chip: 'M5 (10C/8–10C)',
    baseSpec: '16GB / 512GB',
    bandwidth: '—',
    weightOrPorts: '1.23 kg · 无风扇',
    price: '¥8,499',
    eduPrice: '¥7,699',
    note: '大众最优解',
    url: 'https://www.apple.com.cn/macbook-air/'
  },
  {
    model: 'MacBook Air 15"',
    chip: 'M5 (10C/10C)',
    baseSpec: '16GB / 512GB',
    bandwidth: '—',
    weightOrPorts: '1.51 kg · 无风扇',
    price: '¥9,999',
    eduPrice: '¥9,199',
    note: '大屏轻薄常不外接',
    url: 'https://www.apple.com.cn/macbook-air/'
  },
  {
    model: 'MacBook Pro 14"',
    chip: 'M6 (12C/12C)',
    baseSpec: '16GB / 1TB',
    bandwidth: '~170 GB/s',
    weightOrPorts: '约 1.55 kg · 主动散热',
    price: '¥15,999',
    eduPrice: '¥15,199',
    note: '夹在中间，不如加 ¥2,000 上 Pro',
    url: 'https://www.apple.com.cn/macbook-pro/'
  },
  {
    model: 'MacBook Pro 14"',
    chip: 'M5 Pro (15–18C)',
    baseSpec: '24GB / 1TB',
    bandwidth: '~307 GB/s',
    weightOrPorts: '约 1.60 kg · 雷电 5',
    price: '¥17,999',
    eduPrice: '¥16,799',
    note: '专业移动最佳平衡',
    url: 'https://www.apple.com.cn/macbook-pro/'
  },
  {
    model: 'MacBook Pro 16"',
    chip: 'M5 Pro / M5 Max',
    baseSpec: '24GB / 1TB 起',
    bandwidth: '307–614 GB/s',
    weightOrPorts: '更大散热与屏幕',
    price: '¥21,999 起',
    eduPrice: '¥20,399 起',
    note: 'Max 款 ¥31,999 起',
    url: 'https://www.apple.com.cn/macbook-pro/'
  },
  {
    model: 'MBP PROLED XDR',
    chip: 'M5 Pro / M5 Max',
    baseSpec: '24GB / 1TB 起',
    bandwidth: '307–614 GB/s',
    weightOrPorts: '14"/16" 双层串联 OLED 触控',
    price: '¥22,999 起',
    eduPrice: '见官网',
    note: '比常规 Pro 贵约 ¥5,000',
    url: 'https://www.apple.com.cn/macbook-pro/'
  },
  {
    model: 'Mac mini',
    chip: 'M6 (12C/12C)',
    baseSpec: '16GB / 256GB',
    bandwidth: '~170 GB/s',
    weightOrPorts: '3×TB4 · 2.5GbE (万兆+¥750)',
    price: '¥6,999',
    eduPrice: '¥6,199',
    note: '已有显示器桌面首选',
    url: 'https://www.apple.com.cn/mac-mini/'
  },
  {
    model: 'Mac mini',
    chip: 'M5 Pro (15–18C)',
    baseSpec: '24GB / 512GB',
    bandwidth: '~307 GB/s',
    weightOrPorts: '3×TB5 · 2.5GbE (万兆+¥750)',
    price: '¥12,999',
    eduPrice: '¥12,199',
    note: '总价过 ¥18,000 转 Studio',
    url: 'https://www.apple.com.cn/mac-mini/'
  },
  {
    model: 'iMac 24"',
    chip: 'M6',
    baseSpec: '16GB / 256GB',
    bandwidth: '~170 GB/s',
    weightOrPorts: '24" 4.5K 一体机',
    price: '¥12,499',
    eduPrice: '见官网',
    note: '追求极简桌面颜值之选',
    url: 'https://www.apple.com.cn/imac/'
  },
  {
    model: 'Mac Studio',
    chip: 'M5 Max',
    baseSpec: '36GB / 512GB',
    bandwidth: '460–614 GB/s',
    weightOrPorts: '桌面工作站 · 最高 128GB',
    price: '¥19,999',
    eduPrice: '¥18,399',
    note: '滑坡交叉点最优跃迁',
    url: 'https://www.apple.com.cn/mac-studio/'
  },
  {
    model: 'Mac Studio',
    chip: 'M5 Ultra',
    baseSpec: '高内存起步，最高 512GB',
    bandwidth: '1.2 TB/s',
    weightOrPorts: '最高 36C CPU / 80C GPU',
    price: '¥46,999 起',
    eduPrice: '见官网',
    note: '极客 / 工作室离线 AI',
    url: 'https://www.apple.com.cn/mac-studio/'
  }
];

export const CHANNEL_ROWS: ChannelRow[] = [
  {
    name: '国行教育商店',
    pricing: '直降 ¥800–¥2,500，AppleCare+ 九折',
    warranty: '完整国行 1 年整机 + 主要部件 2 年三包',
    verdict: '有师生资格首选',
    tone: 'ok'
  },
  {
    name: '授权电商 / 平台补贴',
    pricing: '热门标配款常有明显补贴价',
    warranty: '认准官方授权与正规发票，享国行三包',
    verdict: '非定制标配最划算',
    tone: 'ok'
  },
  {
    name: 'Apple 官方认证翻新',
    pricing: '通常明显低于原价，库存随机更新',
    warranty: '官方全面检测 + 1 年有限保修',
    verdict: '蹲到刚需配置极香',
    tone: 'accent'
  },
  {
    name: '国行官网正价定制',
    pricing: '原价，支持任意内存/硬盘/网口定制',
    warranty: '14 天无理由退货 + 完整 2 年三包',
    verdict: '刚需定制或想留退货权',
    tone: 'accent'
  },
  {
    name: '港版 / 日版',
    pricing: '汇率与税差可能更低',
    warranty: '无内地 2 年三包风险、键盘/插头及凭证核验成本',
    verdict: '非当地常驻慎选',
    tone: 'stop'
  }
];

export const APPLECARE_ROWS: AppleCareRow[] = [
  { device: 'Mac mini', fee: 'RMB 899', advice: '无屏幕不摔落，通常可不买', recommend: false },
  { device: 'Mac Studio', fee: 'RMB 1,599', advice: '固定桌面，主要部件自带 2 年三包', recommend: false },
  { device: 'MacBook Air 13" / 15"', fee: 'RMB 1,899 / 2,199', advice: '高频通勤外带推荐（教育九折）', recommend: true },
  { device: 'MacBook Pro 14" M6 / Pro / Max', fee: 'RMB 2,599 / 2,999', advice: '维修屏贵，外出主力推荐买', recommend: true },
  { device: 'MacBook Pro 16"', fee: 'RMB 3,599', advice: '大屏磕碰风险高，外出建议买', recommend: true },
  { device: 'MacBook Pro PROLED XDR (14"/16")', fee: 'RMB 3,399 / 4,099', advice: '双层 OLED 屏幕昂贵，必买级别', recommend: true }
];

export const SOURCE_LINKS: SourceLink[] = [
  { title: 'Apple 中国 · Mac 产品总览', url: 'https://www.apple.com.cn/mac/', scope: '在售机型与官方规格' },
  { title: 'Apple 中国 · MacBook Air', url: 'https://www.apple.com.cn/macbook-air/', scope: 'M5 13"/15" 价格与重量' },
  { title: 'Apple 中国 · MacBook Pro', url: 'https://www.apple.com.cn/macbook-pro/', scope: 'M6 / M5 Pro / M5 Max / PROLED XDR' },
  { title: 'Apple 中国 · Mac mini', url: 'https://www.apple.com.cn/mac-mini/', scope: 'M6 / M5 Pro 规格与起售价' },
  { title: 'Apple 中国 · Mac Studio', url: 'https://www.apple.com.cn/mac-studio/', scope: 'M5 Max / M5 Ultra 与带宽上限' },
  { title: 'Apple 中国 · 显示器专区', url: 'https://www.apple.com.cn/displays/', scope: 'Studio Display / Studio Display XDR' },
  { title: 'Apple 中国 · 教育商店', url: 'https://www.apple.com.cn/cn-edu/store', scope: '教育优惠与 AC+ 九折' },
  { title: 'Apple 中国 · 官方认证翻新', url: 'https://www.apple.com.cn/shop/refurbished/mac', scope: '翻新测试与 1 年保修政策' },
  { title: 'Apple 中国 · AppleCare+ (Mac)', url: 'https://www.apple.com.cn/support/products/mac/', scope: '3 年保修价格与自负费标准' },
  { title: 'Apple 中国 · 三包保修政策', url: 'https://www.apple.com.cn/legal/warranty/', scope: '整机 1 年 + 主要部件 2 年' }
];
