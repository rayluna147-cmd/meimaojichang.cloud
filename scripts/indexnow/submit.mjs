#!/usr/bin/env node
/**
 * Bing / IndexNow URL 批量提交脚本（可选工具）
 * 注意：密钥通过环境变量 INDEXNOW_KEY 提供，严禁写入前端 JS 或公开仓库。
 */

const HOST = 'meimaojichang.cloud';
const KEY = process.env.INDEXNOW_KEY;
const KEY_LOCATION = process.env.INDEXNOW_KEY_LOCATION || `https://${HOST}/${KEY}.txt`;

const urls = process.argv.slice(2).filter((u) => u.startsWith('https://'));

if (!KEY) {
  console.error('[IndexNow] 错误：未设置环境变量 INDEXNOW_KEY。请先在本地环境中配置密钥。');
  process.exit(1);
}

if (urls.length === 0) {
  console.error('[IndexNow] 用法：INDEXNOW_KEY=你的密钥 node scripts/indexnow/submit.mjs https://meimaojichang.cloud/ ...');
  process.exit(1);
}

async function submit() {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });

    console.log(`[IndexNow] HTTP 状态码: ${res.status}`);
    if (res.ok) {
      console.log(`[IndexNow] 已成功提交 ${urls.length} 条 URL（注意：提交成功仅代表已接收通知，不代表已立即收录）。`);
    } else {
      const text = await res.text();
      console.error(`[IndexNow] 提交失败：${text}`);
      process.exit(1);
    }
  } catch (err) {
    console.error('[IndexNow] 网络请求异常：', err);
    process.exit(1);
  }
}

submit();
