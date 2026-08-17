import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig(({mode})=>{const env=loadEnv(mode,process.cwd(),'');const port=Number(env.VITE_PORT)||11001;const proxyPort=Number(env.PROXY_PORT)||11002;return{plugins:[react()],server:{port,strictPort:true,proxy:{'/api':`http://localhost:${proxyPort}`}}}});
