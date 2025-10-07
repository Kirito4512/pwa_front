import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: {
        enabled: false, 
      },
      manifest: {
        name: 'Todo App',
        short_name: 'Todo',
        description: 'Una app de tareas simple',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#007bff',
        icons: [
          { src: '/icons/icon192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon512x512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
    }),
  ],
});
