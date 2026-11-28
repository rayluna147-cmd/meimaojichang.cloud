---
title: "sing-box 客户端介绍与基础使用指南"
description: "全面介绍新一代全平台开源代理平台 sing-box：核心优势、全平台官方客户端（SFA/SFI/SFM）获取方式、JSON 远程订阅导入、路由分流机制与常见排障指南。"
category: "其他客户端"
tags: ["sing-box", "全平台客户端", "客户端教程", "SFA", "SFI"]
keywords: ["sing-box怎么配置", "sing-box机场", "sing-box客户端", "sing-box导入订阅", "sing-box使用教程"]
author: "没毛编辑部"
publishedAt: "2026-11-28"
updatedAt: "2026-11-28"
status: "published"
featured: false
relatedClients: ["sing-box", "clash-verge-rev", "v2rayng"]
relatedSlugs: ["airport-clients-comparison", "android-airport-clients-guide", "ios-airport-clients-guide"]
sources: ["https://sing-box.sagernet.org/", "https://github.com/SagerNet/sing-box"]
faq:
  - q: "sing-box 可以直接导入 Clash 订阅链接或通用 Base64 订阅吗？"
    a: "不可以。sing-box 官方图形客户端（SFA/SFI/SFM）仅原生解析符合 sing-box 规范的 JSON 配置文件，无法直接读取 Clash YAML 或普通 Base64 节点列表。你需要使用机场后台原生提供的「sing-box 订阅链接」。"
  - q: "sing-box 和 Clash Verge Rev、v2rayN 之间是什么关系？"
    a: "sing-box 本身是新一代全平台通用代理内核，同时官方也为 Android 和苹果生态提供了轻量级图形客户端；而 v2rayN 等桌面客户端也可以把 sing-box 作为底层内核来调用，两者并不冲突。"
  - q: "iPhone 上下载官方 sing-box（SFI）需要付费吗？"
    a: "sing-box for Apple platforms（SFI / SFM / SFT）在海外 App Store 提供免费下载，不需要像 Shadowrocket 或 Stash 那样付费购买，但同样需要海外区 Apple ID 才能搜索获取。"
  - q: "导入 sing-box 远程订阅时报错提示字段已废弃或解析失败怎么办？"
    a: "sing-box 内核版本迭代较快，不同大版本之间对 JSON 配置字段（例如规则集、DNS 或出站参数）有较严格的校验。遇到解析报错时，通常是机场生成的配置模板与客户端版本不匹配，建议检查客户端更新或联系机场同步最新模板。"
  - q: "Windows 电脑想用 sing-box，应该装哪个软件？"
    a: "sing-box 官方在 Windows 上主要提供命令行核心程序，普通用户不建议直接手写 JSON 运行。更省心的做法是使用支持 sing-box 内核的图形客户端（如 v2rayN），导入通用订阅后由客户端自动调度 sing-box 内核。"
---

**直接结论**：sing-box 是由 SagerNet 团队主导开发的新一代全平台开源代理平台，以架构统一、内存占用低、新协议支持全面（如 VLESS Reality、Hysteria2、TUIC、ShadowTLS 等）著称。如果你的机场后台原生提供 **sing-box 专用订阅链接**，可以直接在 Android (SFA)、iOS (SFI) 与 macOS (SFM) 上使用官方客户端导入运行；若机场未提供 sing-box 订阅，则在桌面端通过 [v2rayN](/clients/v2rayn/) 调用 sing-box 内核会更省心。

想了解 sing-box 在主流工具中的定位，可以先参考 [全平台机场客户端横向对比](/articles/airport-clients-comparison/)，或按设备查阅 [Android 机场客户端指南](/articles/android-airport-clients-guide/) 与 [iOS 机场客户端指南](/articles/ios-airport-clients-guide/)。

## 一、为什么越来越多机场开始支持 sing-box？

在过去很长一段时间里，代理客户端生态高度割裂：Xray 体系擅长传统单节点与轻量路由，Clash 体系擅长基于 YAML 的策略组与精细分流，而 Hysteria2、TUIC 等基于 QUIC 的新一代传输协议又各自为战。

sing-box 的核心目标就是提供一个 **统一、高性能、跨平台的通用代理内核**：

- **全协议原生集成**：内置支持 Shadowsocks、VMess、VLESS（含 Reality）、Trojan、Hysteria2、TUIC、WireGuard 等主流协议，无需为不同协议频繁切换软件。
- **统一的规则集（Rule Set）与分流能力**：通过轻量的二进制规则集（`.srs`）实现高速域名与 IP 分流，在移动端（尤其是内存受限的 iOS Network Extension 环境）表现尤为省电稳定。
- **覆盖主流消费级平台**：官方同时维护 Android、iOS、iPadOS、macOS 与 Apple TV 图形客户端，且全部开源免费，适合不想在苹果生态额外付费购买客户端、同时所用机场又提供 sing-box 订阅的用户。

## 二、全平台官方客户端一览与获取方式

sing-box 在不同操作系统上的官方形态名称不同，下载前请先确认对应平台：

| 平台 | 官方客户端名称 | 获取渠道 | 使用特点 |
| --- | --- | --- | --- |
| **Android** | sing-box for Android (**SFA**) | GitHub Releases / Google Play / F-Droid | 支持远程 JSON 订阅、分应用代理（Per-App Proxy）与 Clash 风格策略组切换 |
| **iOS / iPadOS** | sing-box for iOS (**SFI**) | 海外区 App Store（免费） | 原生适配 iOS 内存限制，稳定性高，支持通过 iCloud 或扫描二维码导入配置 |
| **macOS** | sing-box for macOS (**SFM**) | 海外区 App Store / GitHub Releases | 支持系统代理与虚拟网卡（TUN）模式，界面极简 |
| **Apple TV** | sing-box for tvOS (**SFT**) | 海外区 App Store | 适合客厅流媒体设备直接配置代理 |
| **Windows / Linux** | 命令行核心（CLI） | GitHub Releases | 普通用户推荐通过 [v2rayN](/clients/v2rayn/) 等图形壳调用，无需手动维护 JSON |

官方项目主页与各平台下载入口汇总见 [sing-box 客户端百科](/clients/sing-box/)。请务必从官方 GitHub 或正规应用商店下载，不要使用来历不明的修改版。

## 三、远程订阅导入完整步骤（以 SFA / SFI / SFM 为例）

sing-box 官方客户端的界面设计在安卓与苹果端高度一致，核心操作集中在 **Profiles（配置）** 与 **Dashboard（仪表盘）** 两个标签页。

### 1. 获取正确的机场订阅链接

登录你的机场后台，在订阅链接列表中明确找到 **「sing-box 订阅链接」**。
- *关键提醒*：不要复制 Clash YAML 链接，也不要复制通用 Base64 链接。如果机场后台没有标注 sing-box 订阅，说明该机场尚未原生适配 sing-box 官方客户端，此时建议改用 [Clash Verge Rev](/clients/clash-verge-rev/)、Stash 或 v2rayNG。

### 2. 新建远程配置文件

1. 打开 sing-box 客户端，切换到底部或侧边栏的 **「Profiles（配置）」** 页面。
2. 点击新建配置（`New Profile` / `+`）：
   - **Name（名称）**：填写机场名称，便于区分。
   - **Type（类型）**：选择 **`Remote（远程）`**。
   - **URL（订阅地址）**：粘贴刚刚复制的 sing-box 订阅链接，确保首尾没有空格。
   - **Auto Update（自动更新）**：建议开启，并将更新间隔设为 12 小时或 24 小时。
3. 点击 **Create（创建）**，客户端会自动向机场拉取 JSON 配置并做格式校验。若配置无误，列表中会出现新建的配置文件。

### 3. 启动连接与切换节点策略组

1. 切换到 **「Dashboard（仪表盘）」** 页面，在配置选择栏中点击选中刚刚导入的 Profile。
2. 点击主开关 **「Enabled（启用）」**，首次启动时按系统提示允许添加 VPN 配置。
3. 连接建立后，在 Dashboard 或 **「Groups（策略组）」** 标签页中，可以看到机场预设的节点分组（类似 Clash 的策略组体验）。点击组名即可展开节点列表、查看延迟并手动切换地区节点。

## 四、路由分流、TUN 与分应用代理机制

与 v2rayNG 或 Clash 客户端不同，sing-box 官方客户端本身**不强行内置一套固定分流规则**，它的路由行为完全由导入的 **JSON 配置文件** 决定。

### 1. 路由分流的核心逻辑

一份合格的机场 sing-box 远程配置，通常已经在 JSON 中写好了以下三层结构：
- **DNS 分流**：国内域名交由国内 DNS 解析，海外域名通过加密 DNS 或远程解析，防止 DNS 污染。
- **规则集匹配（Rule Set）**：自动拉取国内外域名库、IP 库以及流媒体/AI 服务规则集，实现国内直连、海外分流、广告拦截。
- **出站策略组（Selector / URLTest）**：让你在图形界面里按业务或地区自由切换出口节点。

如果你连接后发现国内网站变慢，通常不是客户端按钮漏点了，而是机场下发的 sing-box 模板中缺少国内直连规则，或者规则集文件（`.srs`）首次下载失败。此时可以查看客户端的 **「Logs（日志）」** 页面，确认规则集是否下载成功。

### 2. Android 端（SFA）分应用代理设置

在安卓版 SFA 中，你可以对特定 App 做放行或接管：
1. 进入「Settings（设置）」或对应配置的高级网络选项，找到 **Per-App Proxy（分应用代理）**。
2. 开启后可选择 **Exclude（排除/绕过模式）**，勾选国内银行、支付、微信、网购等不需要走代理的 App，既能避免银行类应用风控，也能减少不必要的流量转发。
3. 保存设置后，返回 Dashboard 断开并重新开启代理即可生效。

### 3. macOS 端（SFM）系统代理与 TUN 说明

在 macOS 上使用 SFM 时，官方默认通过系统网络扩展（Network Extension / TUN）接管流量，因此浏览器、终端命令行和桌面应用都可以统一走分流规则。如果发现本地开发服务（如 `localhost` 或局域网 NAS）无法访问，需检查机场 JSON 配置的 `route` 字段中是否已正确放行 `ip_is_private: true`（私有局域网直连）。

## 五、看懂 sing-box 配置结构与版本兼容要点

普通用户虽然不需要手写 JSON 配置，但了解 sing-box 配置文件的四个核心区块，能让你在遇到报错日志时一眼看懂问题出在哪里：

1. **`inbounds`（入站）**：定义客户端如何在本机接管流量，常见为 `tun`（虚拟网卡模式）或 `mixed`（混合 HTTP/SOCKS 监听端口）。如果日志提示 `inbounds` 报错，通常是本地端口被其他软件占用，或系统未授予虚拟网卡权限。
2. **`outbounds`（出站）**：存放机场下发的所有代理节点信息（如 VLESS、Hysteria2、Trojan 节点）以及策略组（`selector` 手动选择、`urltest` 自动测速）、直连（`direct`）和拦截（`block`）出口。
3. **`dns`（域名解析）**：定义国内外域名分别交给哪组 DNS 服务器解析，以及是否启用 Fake-IP。如果连接后海外网站能打开但国内网站极慢，或者部分 App 提示域名解析失败，往往是 `dns` 区块配置不当。
4. **`route`（路由分流）**：决定流量按什么规则分发到不同的出站节点，现代配置普遍结合 `rule_set`（规则集）实现轻量化高速分流。

### 版本兼容与机场适配提醒

与 Clash 生态相对稳定的配置规范不同，sing-box 的官方迭代节奏较快，部分旧版 JSON 字段会在大版本升级后被标记为废弃（deprecated）甚至直接移除。因此在使用官方客户端时，需要注意以下三点实用原则：

- **确认机场是否原生维护 sing-box 模板**：真正适配 sing-box 的机场，后台会单独提供 sing-box 订阅入口，并随官方核心更新同步调整 JSON 模板。不要强行把通用订阅塞进不明来源的在线转换工具，这不仅容易导致字段过时无法启动，还存在订阅链接泄露的隐私风险。
- **不要盲目追新测试版（Beta / Alpha）**：日常主力设备请始终使用 App Store 或 GitHub Releases 中的正式稳定版（Stable），避免因为测试版引入破坏性配置变更，导致机场现有订阅突然无法启动。
- **机场未提供 sing-box 订阅时的替代方案**：如果你的主力机场目前只提供 Clash 订阅和通用 Base64 订阅，在 Windows 上可以通过 [v2rayN](/clients/v2rayn/) 导入通用订阅并由客户端自动调用 sing-box 内核；在 iOS / macOS 上则可以直接使用 [Stash](/clients/stash/) 或 [Shadowrocket](/clients/shadowrocket/)，无需硬凑 sing-box 官方客户端。

## 六、常见报错症状与根因对照表

由于 sing-box 对 JSON 语法和版本字段校验非常严格，新手遇到的问题大多集中在配置兼容性上：

| 报错症状 / 异常表现 | 常见根因 | 针对性处理方法 |
| --- | --- | --- |
| 创建远程配置时提示 `invalid JSON` 或解析失败 | 复制成了 Clash YAML 或 Base64 通用订阅，或机场返回了错误网页 | 确认链接为机场原生的 sing-box 订阅；用浏览器打开链接验证返回内容是否为 `{...}` JSON 结构 |
| 启动时日志报错提示某字段 `deprecated` 或 `unknown field` | 客户端版本与机场生成的 sing-box 配置模板版本不匹配 | 将客户端更新至最新稳定版，或在机场后台反馈更新 sing-box 订阅模板 |
| 配置文件导入成功，但启动开关瞬间弹回关闭状态 | JSON 中存在无效端口、规则集下载超时、或 iOS 端内存超限 | 打开「Logs（日志）」查看最后一条红色报错信息；精简过于庞大的规则集 |
| 连接成功但所有节点超时、无法打开网页 | 套餐到期、流量耗尽、设备系统时间误差过大，或本地未同步最新订阅 | 核对机场账号状态；校准设备系统时间；在 Profiles 中手动点击更新配置 |
| 首次连接时前 10–30 秒网页打不开，随后恢复正常 | 客户端正在后台首次拉取远端 `.srs` 规则集文件 | 耐心等待首次规则集缓存完成，后续重连会直接读取本地缓存 |
| 安卓锁屏后断连，或 iOS 后台长时间无流量后断开 | 安卓后台省电策略杀进程，或运营商移动网络 NAT 超时 | 安卓端将 SFA 电池策略设为「无限制」；iOS 端在切换网络后重新开关一次代理 |

## 六、分系统排查路径

遇到无法导入或连上无网时，建议按设备平台快速定位：

### Android（SFA）排查路径
1. 打开 SFA 的 **「Logs（日志）」** 页面，尝试重新启动开关，直接观察是否出现 `fatal` 或 `error` 级别的字段解析报错。
2. 确认手机「设置 -> 应用管理 -> sing-box -> 电池」已设为 **无限制**，防止后台被系统回收。
3. 切换手机 4G/5G 数据网络与 Wi-Fi 对比测试，排除当前局域网对订阅域名或 UDP/QUIC 协议（如 Hysteria2）的阻断。

### iOS / macOS（SFI / SFM）排查路径
1. **检查系统 VPN 冲突**：确认设备「设置 -> VPN」中未同时运行 Shadowrocket、Stash 或企业 VPN。
2. **排查内存超限（仅 iOS）**：iOS 对 VPN 扩展进程有严格的内存上限。如果机场下发的 sing-box 配置里塞入了过多大型规则集，可能会导致扩展进程刚启动就闪退。此时可联系机场精简规则，或改用更轻量的配置。
3. **核查网络权限**：在 iOS「设置 -> sing-box」中确认允许使用「WLAN 与蜂窝网络」。

若上述步骤仍未解决问题，建议进一步查阅 [机场订阅导入失败怎么办？](/articles/subscription-import-failed/) 与 [机场连接超时怎么办？](/articles/airport-connection-timeout/)，按通用排障清单逐项核验。
