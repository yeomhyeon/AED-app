import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// https://vitejs.dev/config/
export default defineConfig(function (_a) {
    var command = _a.command;
    return ({
        // GitHub Pages는 https://yeomhyeon.github.io/AED-app/ 하위 경로로 서빙되므로
        // 프로덕션 빌드에서만 base를 저장소 이름으로 설정한다. dev 서버는 '/' 유지.
        base: command === 'build' ? '/AED-app/' : '/',
        plugins: [react()],
        server: {
            host: true,
            port: process.env.PORT ? Number(process.env.PORT) : undefined,
        },
    });
});
