#!/usr/bin/env node
import { existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const assetBaseUrl = process.env.VITE_LIBREOFFICE_WASM_URL;
if (!assetBaseUrl) {
  console.error(
    '[cloudflare-pages] VITE_LIBREOFFICE_WASM_URL is required. Upload the LibreOffice WASM assets to R2 and set this variable before building.'
  );
  process.exit(1);
}

let parsedUrl;
try {
  parsedUrl = new URL(assetBaseUrl);
} catch {
  console.error('[cloudflare-pages] VITE_LIBREOFFICE_WASM_URL must be a valid absolute URL.');
  process.exit(1);
}

if (parsedUrl.protocol !== 'https:') {
  console.error('[cloudflare-pages] VITE_LIBREOFFICE_WASM_URL must use HTTPS.');
  process.exit(1);
}

const wasmDir = join(process.cwd(), 'dist', 'libreoffice-wasm');
for (const filename of ['soffice.data.gz', 'soffice.wasm.gz']) {
  const filePath = join(wasmDir, filename);
  if (existsSync(filePath)) {
    rmSync(filePath);
    console.log(`[cloudflare-pages] excluded ${filename} from Pages output; it must be served from R2.`);
  }
}

console.log('[cloudflare-pages] build output prepared.');
