---
title: "Mac 机场客户端推荐与使用指南"
description: "面向 Apple Silicon（M 系列）与 Intel Mac 用户的机场客户端推荐：对比 Clash Verge Rev、Stash、Quantumult X 与 sing-box，附架构识别与权限避坑。"
category: "客户端指南"
tags: ["macOS", "Mac", "Clash Verge Rev", "Stash"]
keywords: ["Mac机场客户端", "macOS机场软件推荐", "Mac梯子客户端"]
author: "没毛编辑部"
publishedAt: "2026-11-28"
updatedAt: "2026-11-28"
status: "published"
featured: false
relatedClients: ["clash-verge-rev", "stash", "quantumult-x", "sing-box"]
relatedSlugs: ["clash-verge-rev-tutorial", "stash-client-guide", "airport-clients-comparison"]
sources: ["Clash Verge Rev 官方仓库", "Apple App Store 官方应用页"]
faq:
  - q: "Mac 下载 Clash Verge Rev 应该选 arm64 还是 x64？"
    a: "搭载 M1 / M2 / M3 / M4 等 Apple 芯片的 Mac 选择 arm64（或 aarch64）版本；老款 Intel 芯片 Mac 选择 x64 版本。"
  - q: "macOS 打开开源客户端提示「无法验证开发者」或「已损坏」怎么办？"
    a: "这是 macOS Gatekeeper 对未公证开源软件的默认拦截。只要确认安装包来自官方 GitHub 仓库，可在「系统设置 -> 隐私与安全性」底部点击「仍要打开」放行。"
  - q: "Mac 上开启系统代理后，为什么终端（Terminal）里的 git 和 curl 还是不走代理？"
    a: "macOS 的图形界面系统代理默认不会自动作用于命令行工具。你可以在客户端中点击「复制终端代理命令」粘贴到终端临时生效，或者直接开启 TUN 模式接管全局流量。"
  - q: "Clash Verge Rev 和 Stash 在 Mac 上应该怎么选？"
    a: "追求免费开源、轻量化和活跃更新，选 Clash Verge Rev；如果你同时使用 iPhone 和 iPad，希望通过 iCloud 自动同步 Clash 规则配置且愿意在海外 App Store 买断，选 Stash 更省心。"
---

**直接结论**：在 macOS 平台上，追求免费开源、稳定更新与良好中文体验的用户，首选 **[Clash Verge Rev](/clients/clash-verge-rev/)**；如果你身处苹果全家桶生态（Mac + iPhone + iPad），希望通过 iCloud 无缝同步 Clash 规则配置且愿意在海外 App Store 一次性买断，**[Stash](/clients/stash/)** 是非常顺手的原生选择；有复杂分流脚本与抓包调试需求的进阶用户可考虑 **[Quantumult X](/clients/quantumult-x/)**；偏好官方统一内核与极简架构的用户则可体验 **[sing-box](/clients/sing-box/)**（SFM）。

相较于 Windows，macOS 的网络权限模型（如 Gatekeeper 安全拦截、Network Extension 虚拟网卡授权、系统代理与终端环境隔离）有其独特逻辑。很多 Mac 新手第一次配置机场客户端时，往往卡在「芯片架构选错」「安装包打不开」或「浏览器能上外网但终端连不上」这几个环节。本文按实际安装与使用顺序，把 macOS 端的选型、配置与避坑细节一次讲透。

## 一、macOS 主流机场客户端横向对比

| 客户端 | 价格与获取渠道 | 芯片架构支持 | 兼容订阅格式 | 核心特点与适用人群 |
| --- | --- | --- | --- | --- |
| [Clash Verge Rev](/clients/clash-verge-rev/) | 免费开源（GitHub Releases） | Apple Silicon (`arm64`) & Intel (`x64`) | Clash / Mihomo YAML | 免费、轻量、更新活跃，适合绝大多数 Mac 日常与开发用户 |
| [Stash](/clients/stash/) | 海外 App Store 付费买断 | Apple Silicon & Intel（通用应用） | Clash YAML 原生兼容 | 苹果生态原生设计、支持 iCloud 跨设备同步，适合全家桶用户 |
| [Quantumult X](/clients/quantumult-x/) | 海外 App Store 付费买断 | Apple Silicon（兼容运行 iOS/iPadOS 版） | 圈 X 专用订阅 | 精细分流与重写脚本能力强，适合进阶规则玩家 |
| [sing-box](/clients/sing-box/) (SFM) | 免费开源（GitHub / App Store） | Apple Silicon & Intel | sing-box JSON | 官方原生客户端，资源占用低，适合机场提供专用订阅的用户 |

### 为什么不同用户适合不同客户端？
- **日常办公、学术检索与软件开发**：**Clash Verge Rev** 几乎没有门槛，内置 mihomo 内核，支持系统代理与 TUN 模式，且不依赖海外 Apple ID 即可直接安装使用。
- **多苹果设备协同**：如果你在 iPhone 上已经买了 **Stash**，在 Mac 上同样使用 Stash 可以通过 iCloud 自动同步订阅、策略组和覆写规则，免去在每台设备上重复维护的麻烦。
- **跨平台对比**：如果你同时拥有 Windows 和 Mac 电脑，希望两边操作界面和规则逻辑完全一致，选择 **Clash Verge Rev** 可以大幅降低学习成本；更多跨平台对比可参考 [全平台机场客户端对比指南](/articles/airport-clients-comparison/)。

## 二、安装前的关键核对：Apple Silicon 与 Intel 芯片区分

在 GitHub Releases 下载 macOS 安装包（`.dmg`）时，第一件事是确认自己 Mac 的处理器架构，不要随意盲选：

1. 点击屏幕左上角的苹果图标（） -> 选择 **「关于本机」**。
2. 查看「芯片」或「处理器」一栏：
   - 如果显示 **Apple M1 / M2 / M3 / M4**（含 Pro / Max / Ultra 系列），你的电脑属于 **Apple Silicon** 架构，请下载文件名中带有 `aarch64` 或 `arm64` 的 DMG 安装包。
   - 如果显示 **Intel Core i5 / i7 / i9** 等字样，你的电脑属于 **Intel** 架构，请下载文件名中带有 `x64` 或 `x86_64` 的 DMG 安装包。
   - 如果下载页面提供 `universal` 通用包，则同时兼容两种架构，但文件体积会略大一些。

**架构选错会怎样？** 在 Apple Silicon Mac 上误装 Intel (`x64`) 版本，系统会尝试通过 Rosetta 2 转译运行，不仅内存占用和耗电会增加，在开启 TUN 模式或更新内置内核时还可能遇到权限与兼容性异常；而在 Intel Mac 上安装 `arm64` 版本则根本无法启动。

## 三、macOS 安装与 Gatekeeper 权限放行步骤

对于从 App Store 下载的 Stash 或 Quantumult X，安装流程与普通苹果应用完全一致。对于从 GitHub 下载的开源软件（如 Clash Verge Rev），macOS 的 Gatekeeper 安全机制默认会拦截未经过苹果公证的应用，按以下规范步骤处理即可：

1. **正确拖拽安装**：双击下载好的 `.dmg` 文件，在弹出的窗口中将应用图标拖入右侧的 `Applications`（应用程序）文件夹，**不要直接在挂载的 DMG 磁盘镜像里双击运行**，否则无法正常保存配置或安装辅助服务。
2. **处理「无法验证开发者」提示**：首次从「应用程序」打开时，如果系统提示「无法打开，因为无法验证开发者」，先点击「好」或「取消」，然后打开 **「系统设置 -> 隐私与安全性」**，向下滚动到「安全性」区域，你会看到刚才被拦截的应用名称，点击旁边的 **「仍要打开」** 并输入开机密码或验证触控 ID 即可。
3. **处理「文件已损坏，无法打开」提示**：在新版 macOS 上，部分未签名开源应用被浏览器下载后会被打上隔离属性（quarantine），从而触发「已损坏」误报。**前提是你 100% 确认安装包来自官方 GitHub 仓库**，可以打开「终端（Terminal）」，对应用程序目录中的对应 `.app` 执行移除隔离属性命令：
   ```bash
   sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"
   ```
   执行后重新打开应用即可正常启动。如果安装包来源不明，切勿执行此命令，应立即删除并重新从官方渠道获取。

## 四、标准配置流程与终端代理设置

完成安装后，按以下 4 步即可让 Mac 顺畅联网：

1. **导入匹配格式的订阅**：前往机场后台复制对应的 Clash / Mihomo 订阅链接（使用 Stash 或 Clash Verge Rev）或 sing-box 订阅链接，粘贴到客户端的订阅/配置栏中并点击导入。
2. **激活配置并选择规则模式**：确认新导入的配置文件已被选中，将代理模式设为 **「规则（Rule）」**，随后在节点列表执行一次延迟测试，选择延迟低且稳定的节点或策略组。
3. **开启系统代理**：打开客户端的「系统代理」开关，此时 Safari、Chrome、Edge 等浏览器以及支持 macOS 系统代理的软件会立刻按规则分流。
4. **按需开启 TUN 模式或配置终端代理**：
   - **开发者常用方案一（临时终端代理）**：如果你只是偶尔在终端里执行 `git clone`、`brew install`、`pip` 或 `npm`，不需要常驻 TUN 模式。在 Clash Verge Rev 菜单栏图标中点击「复制环境变量」，直接粘贴到终端运行即可让当前终端窗口走代理。
   - **开发者常用方案二（开启 TUN 模式）**：如果你希望所有命令行工具、Docker 拉取镜像、IDE 插件和不支持系统代理的桌面应用全部自动按规则分流，可以直接在客户端开启 **TUN 模式**。首次开启时，macOS 会弹出系统弹窗要求授权安装辅助服务（Helper）或添加 VPN/Network Extension 配置，输入开机密码允许即可。

关于菜单细节与进阶覆写规则，可继续查阅 [Clash Verge Rev 使用教程](/articles/clash-verge-rev-tutorial/) 或 [Stash 客户端使用指南](/articles/stash-client-guide/)。

## 五、macOS 系统代理、TUN 模式与终端环境深度对比

很多从 Windows 转到 macOS 的用户，或者平时重度使用终端（Terminal / iTerm2 / Warp）的开发者，最常遇到的问题就是「为什么 Safari 能打开谷歌，但终端里 `git clone` 依然超时？」。理解下面这张对比表，就能彻底解决 macOS 的流量接管问题：

| 流量接管方式 | 生效范围 | 权限与系统改动 | 适用场景与优缺点 |
| --- | --- | --- | --- |
| 系统代理（System Proxy） | Safari、Chrome、Edge 及遵循 macOS 系统网络设置的图形界面应用 | 无需 root 授权，仅修改当前网络接口的 HTTP/SOCKS 代理配置 | **日常浏览首选**，最轻量、不干扰公司 VPN 和本地局域网；但命令行工具默认不生效 |
| 终端环境变量（`http_proxy` 等） | 仅对当前终端会话内运行的命令行工具（`curl`、`git`、`brew`、`pip`、`npm`）生效 | 零系统改动，关闭终端窗口即失效 | **开发者按需使用首选**，在客户端一键复制命令粘贴即可，不影响其他程序 |
| TUN 模式（虚拟网卡 / Network Extension） | 接管系统绝大多数 TCP/UDP 流量，含终端、IDE、Docker 镜像拉取与不支持系统代理的软件 | 首次启用需输入开机密码授权安装辅助服务或 VPN 配置 | **全自动省心**，但需注意避开公司内网网段与企业 VPN 路由冲突 |

**实用配置建议**：
- 普通办公与网页用户：日常只开「系统代理」+「规则模式」即可，稳定省电。
- 开发者与高频终端用户：如果不常同时连公司 VPN，可以直接开启「TUN 模式」一劳永逸；如果经常需要切换公司内网 VPN，则建议关闭 TUN，改用「系统代理 + 终端快捷别名（alias）」按需为终端开启代理。

## 六、macOS 安全提醒与多设备协同建议

### 1. 海外 App Store 下载安全红线
如果你选择在 Mac 上购买 Stash 或 Quantumult X，需要登录海外 Apple ID。请务必遵守与 iOS 相同的安全原则：**只在 App Store 应用内切换海外账号下载，绝对不要在「系统设置 -> Apple 账户（iCloud）」中登录来路不明的共享账号**，以免导致整台 Mac 被远程锁定或个人文件被同步泄露。下载完成后，应立即在 App Store 内切回自己的常用账号。

### 2. 保护订阅链接与局域网共享开关
在公司、咖啡馆或机场等公共 Wi-Fi 环境下使用 MacBook 时，请确认客户端中的 **「允许局域网连接（Allow LAN）」处于关闭状态**，避免同一局域网下的其他设备扫描并占用你的本地代理端口。同时不要将带有完整订阅地址的截图发到公开社区或群聊中。

### 3. 苹果全家桶跨设备协同策略
- **如果你追求零额外费用**：Mac 上安装免费开源的 [Clash Verge Rev](/clients/clash-verge-rev/)，iPhone 上购买最划算的 [Shadowrocket](/clients/shadowrocket/)。两者虽然不自动同步本地配置，但只要各自导入同一机场的订阅链接，日常使用完全顺畅。
- **如果你追求多端规则无缝同步**：Mac、iPhone 和 iPad 统一使用 [Stash](/clients/stash/)，借助你自己的 iCloud 账号自动同步订阅、策略组和自定义覆写规则，在一台设备上修改分流规则，其余设备会自动生效。

## 七、macOS 常见故障排查清单

| 常见故障现象 | 常见根源 | 快速解决方法 |
| --- | --- | --- |
| 打开应用提示「无法验证开发者」或「已损坏」 | macOS Gatekeeper 对未公证开源软件的默认拦截 | 确认来自官方 GitHub 后，在「隐私与安全性」点击仍要打开，或用 `xattr` 移除隔离属性 |
| 开启系统代理后终端命令依然超时 | 命令行工具默认不读取 macOS 图形界面系统代理 | 从客户端复制终端代理命令粘贴执行，或开启 TUN 模式 |
| 开启 TUN 模式后公司内网或本地 NAS 访问异常 | 虚拟网卡接管了内网网段或与企业 VPN 路由冲突 | 将私有网段与内网域名加入直连/绕过列表；连企业 VPN 时先关闭 TUN |
| 强制退出客户端后 Safari 和 Chrome 全部断网 | 网络设置中残留了未清除的 HTTP/SOCKS 代理勾选 | 重新打开客户端正常关闭系统代理，或前往「系统设置 -> 网络 -> 代理」手动取消勾选 |
| MacBook 合盖休眠唤醒后短暂断流 | 唤醒时网卡重新初始化导致长连接或 TUN 假死 | 在客户端内关闭再重新开启 TUN 模式，或重启一次内核即可恢复 |

### 排查时的一条黄金原则
在 macOS 上排查网络问题，**切忌同时打开两个代理软件**（例如同时运行 Clash Verge Rev 和 Stash，或者同时开启系统代理与浏览器代理插件）。一旦出现网页打不开的情况，先检查菜单栏顶部是否挂着多个代理图标，只保留一个客户端并确认系统时间自动同步准确，绝大多数「玄学断网」都会立刻消失。

更多 macOS 客户端收录与官方入口，可随时访问 [macOS 客户端专题](/clients/macos/) 查看。
