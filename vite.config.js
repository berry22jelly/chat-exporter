import { defineConfig } from 'vite';
import monkey from 'vite-plugin-monkey';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    monkey({
      entry: 'src/main.js',
      userscript: {
         grant: ['GM.registerMenuCommand'],
        namespace: 'berry22jelly/chat-exporter',
        match: ['https://chatgpt.com/**/**'],
      },
    }),
  ],
});
