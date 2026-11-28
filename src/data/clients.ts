export interface ClientSoftware {
  slug: string;
  name: string;
  shortName: string;
  platforms: ('Windows' | 'macOS' | 'Android' | 'iOS' | 'Linux')[];
  positioning: string;
  summary: string;
  maintenanceStatus: '活跃维护' | '社区维护' | '已停止维护';
  maintenanceNote: string;
  licenseOrPrice: string;
  officialUrl: string;
  downloadChannels: { label: string; url: string; note?: string }[];
  supportedSubscriptions: string[];
  keyFeatures: string[];
  installSteps: string[];
  importSteps: string[];
  commonIssues: { q: string; a: string }[];
  relatedArticleSlugs: string[];
  lastVerifiedAt: string;
}

export const CLIENTS: ClientSoftware[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    shortName: 'Clash Verge Rev',
    platforms: ['Windows', 'macOS', 'Linux'],
    positioning: '桌面端主流开源 Clash 图形客户端（基于 mihomo 内核）',
    summary:
      'Clash Verge Rev 是基于 Tauri 构建的跨平台代理客户端，内置 mihomo（原 Clash.Meta）内核，界面简洁、资源占用低，是目前 Windows 与 macOS 用户替代已停更 Clash for Windows 的主流选择。',
    maintenanceStatus: '活跃维护',
    maintenanceNote: '由开源社区持续维护，定期跟进 mihomo 内核更新与系统适配。',
    licenseOrPrice: '免费开源（GPL-3.0 许可证）',
    officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
    downloadChannels: [
      {
        label: 'GitHub Releases 官方发布页',
        url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
        note: '优先从官方 GitHub Releases 下载对应系统架构的安装包',
      },
    ],
    supportedSubscriptions: ['Clash YAML 订阅', 'Mihomo (Clash Meta) 扩展配置', '部分标准订阅链接（支持配置覆写）'],
    keyFeatures: [
      '内置 mihomo 内核，支持主流现代协议与规则分流',
      '支持系统代理模式与 TUN 虚拟网卡全局接管模式',
      '支持订阅配置定时自动更新与本地覆写（Merge / Script）',
      '内置延迟测试、流量统计与中文图形界面',
    ],
    installSteps: [
      '访问 Clash Verge Rev 的 GitHub Releases 页面，根据系统选择安装包（Windows 常见为 x64-setup.exe，macOS 区分 Apple Silicon arm64 与 Intel x64）。',
      '下载完成后运行安装程序；macOS 用户若遇到「无法验证开发者」提示，可在「系统设置 -> 隐私与安全性」中确认放行。',
      '首次启动后，建议在「设置」中将界面语言切换为简体中文，并确认内核状态正常。',
    ],
    importSteps: [
      '登录你的机场服务商后台，复制「Clash 订阅链接」。',
      '打开 Clash Verge Rev，进入左侧「订阅（Profiles）」页面。',
      '在顶部输入框粘贴订阅链接，点击「导入（Import）」，等待提示导入成功。',
      '点击刚导入的配置文件使其生效，进入「代理（Proxies）」选择合适的节点或自动选择组。',
      '进入「设置（Settings）」，开启「系统代理（System Proxy）」即可开始使用。',
    ],
    commonIssues: [
      {
        q: '开启系统代理后浏览器仍然无法访问怎么办？',
        a: '检查浏览器是否安装了冲突的代理插件（如 SwitchyOmega），并确认当前选中的节点延迟测试有正常返回值。',
      },
      {
        q: 'Windows 下开启 TUN 模式需要什么条件？',
        a: '需要先在设置中安装并启用服务模式（Service Mode），否则普通用户权限无法创建虚拟网卡。',
      },
    ],
    relatedArticleSlugs: [
      'clash-verge-rev-tutorial',
      'clash-subscription-import-update',
      'windows-airport-clients-guide',
      'mac-airport-clients-guide',
    ],
    lastVerifiedAt: '2026-11-28',
  },
  {
    slug: 'clash-meta',
    name: 'Clash Meta (mihomo)',
    shortName: 'Clash Meta',
    platforms: ['Windows', 'macOS', 'Android', 'Linux'],
    positioning: '新一代开源代理核心引擎（现更名为 mihomo）',
    summary:
      'Clash Meta 现已更名为 mihomo，是原 Clash 核心停止维护后社区延续发展的主流内核。它本身是命令行内核，被 Clash Verge Rev、Clash Meta for Android 等图形客户端广泛集成。',
    maintenanceStatus: '活跃维护',
    maintenanceNote: '项目已更名为 MetaCubeX/mihomo，处于持续迭代状态。',
    licenseOrPrice: '免费开源（GPL-3.0 许可证）',
    officialUrl: 'https://github.com/MetaCubeX/mihomo',
    downloadChannels: [
      {
        label: 'MetaCubeX / mihomo 官方仓库',
        url: 'https://github.com/MetaCubeX/mihomo',
        note: '普通用户建议直接使用集成了 mihomo 内核的图形客户端（如 Clash Verge Rev 或 Clash Meta for Android）',
      },
    ],
    supportedSubscriptions: ['Clash 标准 YAML 订阅', 'Mihomo 扩展语法（支持现代传输协议与分流规则）'],
    keyFeatures: [
      '兼容传统 Clash 规则配置，同时扩展支持更多新型协议',
      '支持 Geosite / GeoIP 精细分流与 DNS 防泄露机制',
      '跨平台核心架构，可运行于桌面端、移动端与路由器',
      '生态完善，主流机场均优先提供 Clash / Mihomo 订阅格式',
    ],
    installSteps: [
      '普通桌面用户无需单独安装命令行内核，直接安装 Clash Verge Rev 即可获得内置 mihomo 内核。',
      'Android 用户可选择基于 Meta 内核的安卓图形客户端（如 Clash Meta for Android）。',
      '进阶用户或路由器用户可从官方 Releases 获取对应架构的二进制文件配合配置文件运行。',
    ],
    importSteps: [
      '在图形客户端中粘贴机场提供的 Clash 订阅链接。',
      '若机场提供单独的「Clash Meta 订阅」与「旧版 Clash 订阅」，优先选择前者以获得完整节点支持。',
      '导入后检查节点列表是否完整显示，再开启系统代理或 VPN 开关。',
    ],
    commonIssues: [
      {
        q: '为什么旧版 Clash 客户端导入某些机场订阅会报错，而 Clash Meta 正常？',
        a: '因为许多机场已上线新协议，旧版 Clash 内核不支持这些字段，升级至集成 mihomo 内核的客户端即可解决。',
      },
    ],
    relatedArticleSlugs: ['clash-meta-guide', 'clash-verge-rev-tutorial', 'clash-subscription-import-update'],
    lastVerifiedAt: '2026-11-28',
  },
  {
    slug: 'clash-for-windows',
    name: 'Clash for Windows',
    shortName: 'Clash for Windows',
    platforms: ['Windows', 'macOS'],
    positioning: '早期经典桌面客户端（已停止维护，不建议新用户使用）',
    summary:
      'Clash for Windows（简称 CFW）曾是桌面端用户量最大的 Clash 图形客户端，但作者已于 2023 年底停止更新并删库归档。由于不再修复安全漏洞且不支持新协议，本站明确建议新用户转向 Clash Verge Rev 或 v2rayN。',
    maintenanceStatus: '已停止维护',
    maintenanceNote: '官方仓库已停止维护，第三方来路不明的「汉化版」「破解版」存在较高安全风险，请勿随意下载。',
    licenseOrPrice: '原为免费闭源软件（现已停更）',
    officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
    downloadChannels: [
      {
        label: '官方推荐替代方案：Clash Verge Rev',
        url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
        note: '原 CFW 已停止维护，强烈建议使用开源活跃维护的替代客户端',
      },
    ],
    supportedSubscriptions: ['早期 Clash YAML 订阅（不支持部分新协议）'],
    keyFeatures: [
      '历史上普及了桌面端 Clash 图形化配置体验',
      '目前因停更已无法兼容部分机场的新协议节点',
      '不建议继续在新设备上部署',
    ],
    installSteps: [
      '不建议新用户再寻找第三方网盘中的 Clash for Windows 安装包。',
      '若你正在寻找桌面端 Clash 客户端，请直接前往 Clash Verge Rev 百科页下载安装。',
    ],
    importSteps: [
      '现有 CFW 老用户可直接将原订阅链接复制到 Clash Verge Rev 的「订阅」栏完成无缝迁移。',
    ],
    commonIssues: [
      {
        q: '老版本 Clash for Windows 导入机场订阅提示解析失败怎么办？',
        a: '通常是因为机场订阅包含新协议字段，CFW 旧内核无法识别。更换为 Clash Verge Rev 即可正常导入。',
      },
    ],
    relatedArticleSlugs: ['clash-for-windows-status-and-alternatives', 'clash-verge-rev-tutorial', 'windows-airport-clients-guide'],
    lastVerifiedAt: '2026-11-28',
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    shortName: 'Shadowrocket',
    platforms: ['iOS'],
    positioning: 'iPhone / iPad 上普及度最高的轻量级代理客户端',
    summary:
      'Shadowrocket（中文俗称「小火箭」）是 iOS 与 iPadOS 平台上使用最广泛的代理客户端之一。它支持绝大多数机场订阅格式，配置门槛低，适合绝大多数苹果手机新手与日常用户。',
    maintenanceStatus: '活跃维护',
    maintenanceNote: '在非中国大陆区 App Store 持续保持版本更新。',
    licenseOrPrice: '付费买断（App Store 美区参考价约 $2.99，具体以商店实时标价为准）',
    officialUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    downloadChannels: [
      {
        label: 'Apple App Store（非国区账号）',
        url: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
        note: '需使用美区、港区等海外 Apple ID 在官方 App Store 购买下载，切勿安装来路不明的第三方描述文件',
      },
    ],
    supportedSubscriptions: ['通用 Base64 订阅', 'Shadowrocket 专用订阅', '部分 Clash / SIP008 订阅链接', '单节点二维码扫描'],
    keyFeatures: [
      '兼容几乎所有主流机场订阅格式与常见传输协议',
      '支持扫描二维码或粘贴链接一键导入机场节点',
      '内置「配置」「代理」「直连」「场景」等多种路由模式',
      '支持开启「打开时自动更新订阅」与节点连通性测试',
    ],
    installSteps: [
      '准备一个非中国大陆区的 Apple ID（如美区或港区）。',
      '在 iPhone 的 App Store 右上角退出当前账号，登录海外 Apple ID（注意：仅在 App Store 登录，不要在系统「设置 -> iCloud」中登录他人账号）。',
      '搜索「Shadowrocket」（核对开发者为 Shadow Launch Technology Limited）并完成购买下载。',
    ],
    importSteps: [
      '在机场官网复制「通用订阅链接」或「Shadowrocket 订阅链接」。',
      '打开 Shadowrocket，点击右上角「+」号，类型选择「Subscribe」。',
      '在 URL 栏粘贴订阅链接，备注填写机场名称，点击右上角「完成」。',
      '在首页将「全局路由」设为「配置」，点击「连通性测试」选择延迟较低的节点，打开顶部开关并允许添加 VPN 配置即可。',
    ],
    commonIssues: [
      {
        q: '小火箭连接后所有网页都打不开怎么办？',
        a: '检查「全局路由」是否误选为直连，确认机场套餐未过期且未超流量，并尝试重新更新订阅后切换其他节点。',
      },
      {
        q: '为什么 App Store 搜索不到 Shadowrocket？',
        a: '中国大陆区 App Store 已下架此类工具，需要切换至美区、港区、日区等海外 Apple ID 才能搜索和下载。',
      },
    ],
    relatedArticleSlugs: ['shadowrocket-complete-guide', 'iphone-shadowrocket-troubleshooting', 'ios-airport-clients-guide'],
    lastVerifiedAt: '2026-11-28',
  },
  {
    slug: 'quantumult-x',
    name: 'Quantumult X',
    shortName: 'Quantumult X',
    platforms: ['iOS', 'macOS'],
    positioning: '面向进阶用户的 iOS / Apple Silicon macOS 网络调试与规则代理工具',
    summary:
      'Quantumult X（简称圈 X）是一款功能强大的网络工具，除基础机场订阅代理外，还支持复杂的分流策略、重写（Rewrite）与脚本功能。更适合有一定配置基础、需要精细控制流量的用户。',
    maintenanceStatus: '活跃维护',
    maintenanceNote: '在海外 App Store 持续更新，支持 iOS、iPadOS 及 Apple Silicon 芯片的 macOS。',
    licenseOrPrice: '付费买断（App Store 美区参考价约 $7.99，具体以商店实时标价为准）',
    officialUrl: 'https://apps.apple.com/us/app/quantumult-x/id1443988620',
    downloadChannels: [
      {
        label: 'Apple App Store（非国区账号）',
        url: 'https://apps.apple.com/us/app/quantumult-x/id1443988620',
        note: '仅通过官方 App Store 获取，支持 iPhone/iPad 及 M 系列芯片 Mac',
      },
    ],
    supportedSubscriptions: ['Quantumult X 专用订阅', '标准节点列表订阅（需配合分流配置使用）'],
    keyFeatures: [
      '强大的策略组与精细化分流规则引擎',
      '支持 HTTP/HTTPS 请求重写与自定义脚本',
      '界面交互现代，支持分流图标与状态实时监控',
      'Apple Silicon Mac 可通过 App Store 直接安装使用',
    ],
    installSteps: [
      '使用海外 Apple ID 登录 App Store，搜索「Quantumult X」并购买下载。',
      '首次打开后，若不熟悉手动编写配置，建议先导入机场或可信社区提供的标准配置文件框架。',
    ],
    importSteps: [
      '打开 Quantumult X，点击右下角风车图标进入设置页。',
      '在「节点」分类下选择「节点资源」，点击右上角「+」添加机场提供的 Quantumult X 订阅链接。',
      '保存后返回主界面，点击右上角开关启动连接；建议在设置中确认分流模式为「规则分流」。',
    ],
    commonIssues: [
      {
        q: '新手应该买 Shadowrocket 还是 Quantumult X？',
        a: '如果只需要稳定使用机场订阅，Shadowrocket 价格更低且开箱即用；如果需要复杂分流与重写调试，再考虑 Quantumult X。',
      },
    ],
    relatedArticleSlugs: ['quantumult-x-guide', 'ios-airport-clients-guide', 'airport-clients-comparison'],
    lastVerifiedAt: '2026-11-28',
  },
  {
    slug: 'stash',
    name: 'Stash',
    shortName: 'Stash',
    platforms: ['iOS', 'macOS'],
    positioning: 'iOS 与 macOS 平台上原生兼容 Clash 规则体系的客户端',
    summary:
      'Stash 是专为苹果生态设计的网络工具，核心优势在于高度兼容 Clash 配置文件格式。如果你在电脑端习惯使用 Clash 订阅，希望在 iPhone 或 Mac 上获得一致的分流逻辑，Stash 是非常顺手的选择。',
    maintenanceStatus: '活跃维护',
    maintenanceNote: '在海外 App Store 持续更新，支持 iOS、iPadOS、macOS 及 tvOS。',
    licenseOrPrice: '付费买断（App Store 美区参考价约 $3.99，具体以商店实时标价为准）',
    officialUrl: 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349',
    downloadChannels: [
      {
        label: 'Apple App Store（非国区账号）',
        url: 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349',
        note: '需海外 Apple ID 下载',
      },
    ],
    supportedSubscriptions: ['Clash YAML 订阅（原生兼容）', 'Stash 专用覆写配置'],
    keyFeatures: [
      '直接导入机场提供的 Clash 订阅，无需额外格式转换',
      '支持多设备 iCloud 配置同步',
      '提供清晰的流量统计、策略组面板与覆写机制',
      '支持 iOS、macOS 与 Apple TV 生态',
    ],
    installSteps: [
      '使用海外 Apple ID 登录 App Store，搜索「Stash」并购买安装。',
      '安装完成后打开应用，按提示授予 VPN 配置权限。',
    ],
    importSteps: [
      '复制机场后台的「Clash 订阅链接」。',
      '打开 Stash，在首页点击当前配置文件栏，选择「从 URL 下载」。',
      '粘贴订阅链接并保存，选中该配置后返回首页点击「启动」即可。',
    ],
    commonIssues: [
      {
        q: 'Stash 导入订阅后提示部分字段不支持怎么办？',
        a: '检查机场是否提供标准 Clash/Mihomo 订阅，并确保 Stash 已更新到 App Store 最新版本。',
      },
    ],
    relatedArticleSlugs: ['stash-client-guide', 'ios-airport-clients-guide', 'mac-airport-clients-guide'],
    lastVerifiedAt: '2026-11-28',
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    shortName: 'v2rayN',
    platforms: ['Windows', 'macOS', 'Linux'],
    positioning: 'Windows 平台老牌开源多内核代理客户端',
    summary:
      'v2rayN 是 Windows 平台上历史悠久且持续活跃的开源代理客户端（新版本已支持跨平台），支持 Xray、sing-box 等多种内核切换，适合偏好轻量列表管理与通用订阅链接的用户。',
    maintenanceStatus: '活跃维护',
    maintenanceNote: '由 2dust 在 GitHub 持续维护，更新频率高。',
    licenseOrPrice: '免费开源（GPL-3.0 许可证）',
    officialUrl: 'https://github.com/2dust/v2rayN',
    downloadChannels: [
      {
        label: 'GitHub Releases 官方发布页',
        url: 'https://github.com/2dust/v2rayN/releases',
        note: '新手建议下载带有 With-Core 字样的完整压缩包，免去手动下载内核步骤',
      },
    ],
    supportedSubscriptions: ['通用 Base64 订阅', '单节点链接批量导入', '配合 sing-box / Xray 内核使用'],
    keyFeatures: [
      '支持 Xray、sing-box 等多内核自由切换',
      '绿色解压即用，配置直观，适合单节点与通用订阅管理',
      '支持系统代理、路由规则自定义与真连接延迟测试',
      '对各类通用订阅格式兼容性极强',
    ],
    installSteps: [
      '前往 GitHub Releases 下载 Windows 完整版（带 Core）压缩包。',
      '将压缩包解压到一个固定目录（避免路径中包含特殊符号或临时文件夹）。',
      '运行 `v2rayN.exe`；若提示缺少 .NET 运行时，按弹窗指引安装微软官方 .NET Desktop Runtime。',
    ],
    importSteps: [
      '打开 v2rayN，点击顶部菜单「订阅分组 -> 订阅分组设置」。',
      '点击「添加」，输入备注与机场提供的「通用订阅链接」，点击确定。',
      '返回主界面，点击「订阅分组 -> 更新全部订阅（不通过代理）」。',
      '选中一个节点按回车设为活动服务器，在底部将系统代理设为「自动配置系统代理」。',
    ],
    commonIssues: [
      {
        q: '更新订阅失败或节点列表为空怎么办？',
        a: '确认复制的是「通用订阅链接」而非 Clash YAML 链接；若直连更新失败，可先检查本地网络或联系机场确认最新订阅域名。',
      },
    ],
    relatedArticleSlugs: ['v2rayn-complete-guide', 'windows-airport-clients-guide', 'windows-client-connection-failed'],
    lastVerifiedAt: '2026-11-28',
  },
  {
    slug: 'v2rayng',
    name: 'v2rayNG',
    shortName: 'v2rayNG',
    platforms: ['Android'],
    positioning: 'Android 平台最普及的开源轻量代理客户端',
    summary:
      'v2rayNG 是安卓设备上使用最广泛的免费开源客户端，与 Windows 端的 v2rayN 同属 2dust 维护体系。体积小巧、省电稳定，支持绝大多数机场的通用订阅链接。',
    maintenanceStatus: '活跃维护',
    maintenanceNote: '在 GitHub Releases 与 Google Play 持续更新。',
    licenseOrPrice: '免费开源（GPL-3.0 许可证）',
    officialUrl: 'https://github.com/2dust/v2rayNG',
    downloadChannels: [
      {
        label: 'GitHub Releases 官方发布页',
        url: 'https://github.com/2dust/v2rayNG/releases',
        note: '现代安卓手机通常选择 arm64-v8a 架构的 APK 安装包',
      },
    ],
    supportedSubscriptions: ['通用 Base64 订阅', '单节点剪贴板与二维码导入'],
    keyFeatures: [
      '完全免费开源，无广告、体积轻量',
      '支持分应用代理（指定哪些 App 走代理或直连）',
      '支持真连接测试、路由分流与自定义 DNS',
      '适配绝大多数安卓手机与平板设备',
    ],
    installSteps: [
      '访问 v2rayNG 的 GitHub Releases 页面，下载 `arm64-v8a` 版本的 APK 文件（若不确定架构可选择 universal 通用版）。',
      '在手机上安装 APK，若系统提示允许安装未知来源应用，确认来自官方发布页后放行。',
    ],
    importSteps: [
      '打开 v2rayNG，点击左上角菜单进入「订阅分组设置」。',
      '点击右上角「+」，填写备注并粘贴机场「通用订阅链接」，点击右上角保存。',
      '返回主界面，点击右上角三点菜单选择「更新订阅」。',
      '选中任意节点，点击右下角「V」形连接按钮并允许创建 VPN 连接即可。',
    ],
    commonIssues: [
      {
        q: '安卓后台切出去后 v2rayNG 经常自动断开怎么办？',
        a: '在手机系统电池设置中将 v2rayNG 设为「无限制 / 允许后台运行」，并在多任务界面将其锁定，避免被系统省电策略清理。',
      },
    ],
    relatedArticleSlugs: ['v2rayng-android-tutorial', 'android-airport-clients-guide', 'android-client-connection-failed'],
    lastVerifiedAt: '2026-11-28',
  },
  {
    slug: 'sing-box',
    name: 'sing-box',
    shortName: 'sing-box',
    platforms: ['Windows', 'macOS', 'Android', 'iOS', 'Linux'],
    positioning: '新一代全平台统一架构开源代理内核与官方客户端',
    summary:
      'sing-box 是一个现代化的通用代理平台，提供统一的 JSON 配置体系与官方图形客户端（SFA / SFI / SFM）。它以高性能和广泛的协议兼容性著称，正被越来越多机场与第三方客户端采用。',
    maintenanceStatus: '活跃维护',
    maintenanceNote: '由 SagerNet 团队持续活跃开发，文档完善。',
    licenseOrPrice: '免费开源（GPL-3.0 许可证）',
    officialUrl: 'https://sing-box.sagernet.org/',
    downloadChannels: [
      {
        label: 'sing-box 官方文档与发布说明',
        url: 'https://sing-box.sagernet.org/',
        note: '提供 Android (SFA)、iOS/macOS (SFI/SFM) 及全平台内核下载指引',
      },
      {
        label: 'GitHub 官方仓库',
        url: 'https://github.com/SagerNet/sing-box',
        note: '可获取最新源码与 Releases',
      },
    ],
    supportedSubscriptions: ['sing-box JSON 远程配置', '部分机场直接提供 sing-box 专用订阅链接'],
    keyFeatures: [
      '统一内核架构，覆盖 Windows、macOS、Android、iOS 与 Linux',
      '原生支持多种新一代传输协议与精细化路由规则',
      '内存占用控制优秀，适合移动端长期驻留',
      '官方提供跨苹果与安卓生态的原生界面客户端',
    ],
    installSteps: [
      '根据你的设备前往 sing-box 官方文档查看对应客户端（Android 端 SFA 可从 GitHub 下载，iOS/macOS 端 SFI/SFM 可从海外 App Store 获取）。',
      '安装完成后打开应用，确认系统网络权限已授予。',
    ],
    importSteps: [
      '检查你的机场后台是否直接提供「sing-box 订阅链接」。',
      '在客户端「Profiles（配置）」页面点击新增，选择「Remote（远程）」，粘贴 sing-box 订阅 URL 并保存。',
      '回到主界面选中该配置并点击启用即可。若机场暂未提供 sing-box 格式，建议优先使用 Clash Verge Rev 或 v2rayNG。',
    ],
    commonIssues: [
      {
        q: '为什么把 Clash 订阅链接直接放进 sing-box 会报错？',
        a: 'sing-box 使用独立的 JSON 配置格式，不直接解析 Clash YAML 文件，需要机场提供 sing-box 专用订阅链接。',
      },
    ],
    relatedArticleSlugs: ['sing-box-basic-guide', 'airport-clients-comparison', 'android-airport-clients-guide'],
    lastVerifiedAt: '2026-11-28',
  },
];

export const PLATFORM_META = {
  windows: {
    name: 'Windows',
    title: 'Windows 机场客户端专题与推荐',
    desc: '覆盖 Windows 10 / 11 主流机场客户端：Clash Verge Rev、v2rayN 与已停更 Clash for Windows 的迁移建议。',
    recommendedSlugs: ['clash-verge-rev', 'v2rayn', 'sing-box', 'clash-for-windows'],
  },
  macos: {
    name: 'macOS',
    title: 'Mac / macOS 机场客户端专题与推荐',
    desc: '面向 Apple Silicon 与 Intel Mac 用户的机场客户端百科：Clash Verge Rev、Stash、Quantumult X 与 sing-box。',
    recommendedSlugs: ['clash-verge-rev', 'stash', 'quantumult-x', 'sing-box'],
  },
  android: {
    name: 'Android',
    title: 'Android 安卓机场客户端专题与推荐',
    desc: '安卓手机与平板机场客户端整理：v2rayNG、Clash Meta 生态与 sing-box 的安装与后台保活指南。',
    recommendedSlugs: ['v2rayng', 'clash-meta', 'sing-box'],
  },
  ios: {
    name: 'iOS',
    title: 'iPhone / iOS 机场客户端专题与推荐',
    desc: '苹果手机机场客户端完整指南：Shadowrocket 小火箭、Stash 与 Quantumult X 的海外 App Store 获取与配置。',
    recommendedSlugs: ['shadowrocket', 'stash', 'quantumult-x', 'sing-box'],
  },
} as const;

export function getClientBySlug(slug: string): ClientSoftware | undefined {
  return CLIENTS.find((c) => c.slug === slug);
}

export function getClientsByPlatform(platform: 'Windows' | 'macOS' | 'Android' | 'iOS'): ClientSoftware[] {
  return CLIENTS.filter((c) => c.platforms.includes(platform));
}
