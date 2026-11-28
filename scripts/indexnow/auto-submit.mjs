#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'meimaojichang.cloud';
const KEY = '8f4e2a9c7d1b6e3f5a0c8d2e4b7a9f1c';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('dist/sitemap-0.xml');

function extractUrlsFromSitemap(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const xml = fs.readFileSync(filePath, 'utf8');
  const matches = [...xml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)];
  return matches.map((m) => m[1]);
}

async function run() {
  const cliUrls = process.argv.slice(2).filter((u) => u.startsWith('https://'));
  const urls = cliUrls.length > 0 ? cliUrls : extractUrlsFromSitemap(SITEMAP_PATH);

  if (urls.length === 0) {
    console.error('[IndexNow] 未找到可提交的 URL，请先运行 npm run build。');
    process.exit(1);
  }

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
    console.log(`[IndexNow] HTTP ${res.status} — 已向 Bing / IndexNow 提交 ${urls.length} 条 URL`);
    if (!res.ok) {
      console.error(await res.text());
      process.exit(1);
    }
  } catch (err) {
    console.error('[IndexNow] 提交异常：', err);
    process.exit(1);
  }
}

run();
