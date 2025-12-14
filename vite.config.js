import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
// https://vitejs.dev/config/
export default defineConfig(function (_a) {
    var mode = _a.mode;
    // Load env file based on `mode` in the current working directory.
    var env = loadEnv(mode, process.cwd(), '');
    return {
        plugins: [react()],
        define: {
            // This "polyfills" process.env.API_KEY so it works in the browser
            'process.env': {
                API_KEY: env.VITE_API_KEY
            }
        }
    };
});
