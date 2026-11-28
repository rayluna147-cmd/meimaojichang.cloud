export interface RankingDimension {
  key: string;
  name: string;
  description: string;
}

export const RANKING_DIMENSIONS: RankingDimension[] = [
  {
    key: 'pricing',
    name: '套餐价格与透明度',
    description: '核查官网标价、计费周期、流量限额、设备数限制与是否存在隐性附加条件。',
  },
  {
    key: 'stability',
    name: '稳定性与可用性资料',
    description: '关注长期运行记录、晚高峰表现说明与服务商公告透明度，不以单次峰值测速下结论。',
  },
  {
    key: 'performance',
    name: '独立实测记录',
    description: '仅采信标注了测试时间、地区、运营商、客户端版本与套餐档位的实测数据；无记录时明确标注暂无。',
  },
  {
    key: 'compatibility',
    name: '客户端兼容性',
    description: '是否原生提供 Clash / Mihomo、Shadowrocket、v2rayN / v2rayNG、sing-box 等标准订阅格式。',
  },
  {
    key: 'support',
    name: '服务说明与工单支持',
    description: '考察使用文档完整性、售后工单响应渠道以及退款/续费规则是否清晰。',
  },
  {
    key: 'freshness',
    name: '资料核验时效',
    description: '每条品牌档案均标注最近资料核验日期，超过核验周期的条目会提示用户以官网实时信息为准。',
  },
];

export const RANKING_META = {
  title: '机场推荐排行榜',
  defaultSlots: 6,
  lastUpdated: '2026-11-28',
  methodologyNote:
    '没毛机场排行榜采用可配置的编辑推荐排序（rankOrder），结合套餐透明度、客户端兼容性与可核验资料综合呈现。在尚未录入真实品牌资料或缺乏独立实测数据时，本站绝不生成虚假排名、虚假评分或虚构测速结果。',
  disclosureNote:
    '部分收录品牌可能包含推广链接，通过推广链接注册可能为本站带来佣金，但不影响用户实际支付价格，也不会改变本站对缺失资料的客观标注。',
  limitations:
    '网络服务表现受用户本地宽带运营商、所在地区、使用时段与设备环境影响显著，任何榜单仅作为决策参考框架，建议首次购买优先选择短期小额套餐自行验证。',
};
