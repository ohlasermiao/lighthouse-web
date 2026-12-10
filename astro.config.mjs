import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://lighthouse.sync-value.com',
  // 静态站保持静态；仅 /my、/auth/* 以 prerender=false 走 SSR（会员中枢 M6）
  output: 'static',
  adapter: cloudflare(),
  build: { format: 'directory' },
  // 香港会员中心迁移提示条开关(hk-60):构建时 JP_HK_NOTICE=on 才显示,默认关。
  // 用法:JP_HK_NOTICE=on npm run build(静态页与 SSR 页都在构建时定死)。
  vite: {
    define: {
      __JP_HK_NOTICE__: JSON.stringify(process.env.JP_HK_NOTICE === 'on'),
    },
  },
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
