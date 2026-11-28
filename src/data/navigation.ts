export interface NavSubItem {
  label: string;
  href: string;
  desc?: string;
  children?: { label: string; href: string }[];
}

export interface NavItem {
  label: string;
  href: string;
  sections?: {
    title: string;
    items: NavSubItem[];
  }[];
}

export const PRIMARY_NAV: NavItem[] = [
  {
    label: '首页',
    href: '/',
  },
  {
    label: '机场推荐',
    href: '/airport-recommendations/',
    sections: [
      {
        title: '核心推荐榜单',
        items: [
          { label: '机场推荐排行榜', href: '/rankings/', desc: '按可核验维度与编辑标准排序' },
          { label: '2026 机场推荐', href: '/airport-recommendations/', desc: '综合选购框架与推荐入口' },
          { label: '梯子推荐专题', href: '/ladder-recommendations/', desc: '面向新手与日常使用的梯子指南' },
          { label: '性价比机场', href: '/value-airports/', desc: '预算与流量平衡的筛选维度' },
        ],
      },
      {
        title: '品牌与价格维度',
        items: [
          { label: '机场品牌大全', href: '/airport-brands/', desc: '已收录与待核验品牌档案库' },
          { label: '机场价格与套餐对比', href: '/airport-pricing/', desc: '月付、季付、年付与流量包解析' },
          { label: '机场怎么选指南', href: '/articles/how-to-choose-airport/', desc: '价格、流量、稳定性与兼容性' },
          { label: '机场与 VPN 区别', href: '/articles/airport-vs-vpn/', desc: '协议、订阅与适用场景对比' },
        ],
      },
    ],
  },
  {
    label: '机场评测',
    href: '/reviews/',
    sections: [
      {
        title: '评测体系与档案',
        items: [
          { label: '机场评测中心', href: '/reviews/', desc: '单品牌独立评测与资料核验' },
          { label: '机场品牌数据库', href: '/brands/', desc: '按平台、价格与特性检索品牌' },
          { label: '品牌横向对比', href: '/comparisons/', desc: '套餐结构、客户端兼容性对比' },
          { label: '可核验评测标准', href: '/articles/airport-review-methodology/', desc: '公开透明的测试与资料核验方法' },
        ],
      },
      {
        title: '购买与风险排查',
        items: [
          { label: '机场品牌怎么判断', href: '/articles/how-to-evaluate-airport-brand/', desc: '购买前必须核对的关键信息' },
          { label: '套餐价格详解', href: '/articles/airport-pricing-guide/', desc: '避开低价陷阱与隐性限制' },
          { label: '编辑与评测原则', href: '/editorial-policy/', desc: '资料来源、更新机制与独立声明' },
        ],
      },
    ],
  },
  {
    label: '客户端百科',
    href: '/clients/',
    sections: [
      {
        title: '按操作系统',
        items: [
          { label: 'Windows 客户端专题', href: '/clients/windows/', desc: 'Clash Verge Rev / v2rayN / CFW' },
          { label: 'macOS 客户端专题', href: '/clients/macos/', desc: 'Clash Verge Rev / Stash / Quantumult X' },
          { label: 'Android 客户端专题', href: '/clients/android/', desc: 'v2rayNG / Clash Meta / sing-box' },
          { label: 'iOS / iPhone 专题', href: '/clients/ios/', desc: 'Shadowrocket / Quantumult X / Stash' },
        ],
      },
      {
        title: '主流软件独立百科',
        items: [
          { label: 'Clash Verge Rev', href: '/clients/clash-verge-rev/' },
          { label: 'Clash Meta (mihomo)', href: '/clients/clash-meta/' },
          { label: 'Clash for Windows', href: '/clients/clash-for-windows/' },
          { label: 'Shadowrocket 小火箭', href: '/clients/shadowrocket/' },
          { label: 'Quantumult X', href: '/clients/quantumult-x/' },
          { label: 'Stash', href: '/clients/stash/' },
          { label: 'v2rayN', href: '/clients/v2rayn/' },
          { label: 'v2rayNG', href: '/clients/v2rayng/' },
          { label: 'sing-box', href: '/clients/sing-box/' },
        ],
      },
    ],
  },
  {
    label: '使用教程',
    href: '/tutorials/',
    sections: [
      {
        title: '上手与配置教程',
        items: [
          { label: '教程总览中心', href: '/tutorials/', desc: '从零开始掌握订阅与客户端' },
          { label: '订阅导入教程', href: '/tutorials/import-subscription/', desc: '全平台机场订阅导入方法' },
          { label: '订阅更新教程', href: '/tutorials/update-subscription/', desc: '自动与手动更新节点列表' },
          { label: '客户端横向对比', href: '/articles/airport-clients-comparison/', desc: '不同软件定位与适用人群' },
        ],
      },
      {
        title: '故障排查与知识库',
        items: [
          { label: '故障排查中心', href: '/troubleshooting/', desc: '超时、断连、更新失败排查' },
          { label: '连接失败排查', href: '/troubleshooting/connection-failed/', desc: '系统代理、节点与时间同步' },
          { label: '知识库', href: '/knowledge/', desc: '机场基础、套餐与网络常识' },
          { label: '常见问题 FAQ', href: '/faq/', desc: '高频问题直达解答' },
        ],
      },
    ],
  },
];

export const BENTO_ENTRIES = [
  {
    title: '机场排行榜',
    en: 'RANKINGS',
    desc: '基于透明度、兼容性与可核验资料整理的动态榜单，不虚构评分与测速。',
    href: '/rankings/',
    accent: 'klein',
    icon: 'chart',
  },
  {
    title: '梯子推荐',
    en: 'RECOMMENDATIONS',
    desc: '从新手入门到日常稳定使用，理清选择标准、预算分配与避坑要点。',
    href: '/ladder-recommendations/',
    accent: 'dark',
    icon: 'compass',
  },
  {
    title: '性价比机场',
    en: 'VALUE PICKS',
    desc: '拆解月付、季付、年付与流量套餐的真实单价与限制条件。',
    href: '/value-airports/',
    accent: 'light',
    icon: 'scale',
  },
  {
    title: '机场品牌库',
    en: 'BRAND DIRECTORY',
    desc: '持续扩充的独立机场品牌档案，支持按平台、价格区间与特性检索。',
    href: '/brands/',
    accent: 'light',
    icon: 'database',
  },
  {
    title: 'Clash 客户端',
    en: 'CLASH ENCYCLOPEDIA',
    desc: 'Clash Verge Rev、Clash Meta 与 CFW 现状说明及订阅配置指南。',
    href: '/clients/clash-verge-rev/',
    accent: 'dark',
    icon: 'terminal',
  },
  {
    title: '手机客户端',
    en: 'MOBILE CLIENTS',
    desc: 'iPhone 小火箭、Quantumult X、Stash 与 Android v2rayNG 完整教程。',
    href: '/clients/ios/',
    accent: 'klein',
    icon: 'mobile',
  },
];

export const FOOTER_LINKS = {
  navigation: [
    { label: '机场推荐排行榜', href: '/rankings/' },
    { label: '机场品牌库', href: '/brands/' },
    { label: '客户端百科', href: '/clients/' },
    { label: '使用教程', href: '/tutorials/' },
    { label: '故障排查', href: '/troubleshooting/' },
    { label: '知识库与 FAQ', href: '/knowledge/' },
  ],
  about: [
    { label: '关于没毛机场', href: '/about/' },
    { label: '编辑与评测原则', href: '/editorial-policy/' },
    { label: '推广合作说明', href: '/disclosure/' },
    { label: '隐私政策', href: '/privacy/' },
    { label: '使用条款', href: '/terms/' },
    { label: '联系方式', href: '/contact/' },
    { label: 'HTML 网站地图', href: '/sitemap/' },
  ],
};
