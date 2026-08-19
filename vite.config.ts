import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig(({mode})=>{const env=loadEnv(mode,process.cwd(),'');const host=env.VITE_HOST||'127.0.0.1';const port=Number(env.VITE_PORT)||11001;const proxyPort=Number(env.PROXY_PORT)||11002;const proxyHost=env.PROXY_HOST||'127.0.0.1';return{plugins:[react()],server:{host,port,strictPort:true,proxy:{'/api':`http://${proxyHost}:${proxyPort}`}}}});
