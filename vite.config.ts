import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export const THEME_COLOR = '#3b6fd8';

// GitHub Pages serves this project from /<repo>/; CI sets BASE_PATH. Local builds use the site root.
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['favicon.svg', 'icons/apple-touch-icon.png'],
      manifest: {
        name: 'World Clock',
        short_name: 'Clocks',
        description: 'See the time for the people you care about, anywhere in the world.',
        // Chrome resolves `id` against the origin, not this folder, and every app on the GitHub Pages
        // origin shares that origin. This matches the start_url-derived id that existing installs already use.
        id: 'customizable-world-clocks-dashboard/',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'any',
        theme_color: THEME_COLOR,
        background_color: '#eef1f6',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,json,webmanifest}'],
        maximumFileSizeToCacheInBytes: 4_000_000,
        navigateFallback: `${base}index.html`,
      },
    }),
  ],
});
