import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  server: {
    host: true, // 이걸 추가하면 자동으로 Network IP를 노출합니다.
    port: 5173, // 포트 고정 (선택사항)
  },
});
