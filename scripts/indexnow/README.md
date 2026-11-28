# IndexNow 批量提交说明（可选）

本目录提供面向 Bing 及支持 IndexNow 协议的搜索引擎的 URL 通知脚本。

## 安全规范

1. **不要把密钥写入前端 JavaScript 或提交私密配置到公开仓库**。
2. 按 IndexNow 官方验证方式：生成随机十六进制密钥（如 32 位），在 `public/<你的密钥>.txt` 放置与密钥同名的纯文本验证文件（文件内容即为密钥本身）。
3. 提交时通过环境变量传入 `INDEXNOW_KEY`。

## 使用方法

```bash
# PowerShell
$env:INDEXNOW_KEY="你的密钥"
node scripts/indexnow/submit.mjs https://meimaojichang.cloud/ https://meimaojichang.cloud/rankings/
```

> 提示：HTTP 200 / 202 仅表示搜索引擎已收到变更通知，不代表页面已经立即收录。请同时在 Bing Webmaster Tools 中提交 `https://meimaojichang.cloud/sitemap-index.xml`。
