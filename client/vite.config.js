import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

// Vite dev server configuration for mobile access over LAN:
//   - host: '0.0.0.0'  → exposed to other devices on the Wi-Fi network
//   - https            → mkcert-generated cert (required for getUserMedia /
//                        camera on mobile browsers). Run once to generate:
//                        mkcert -cert-file certs/cert.pem -key-file certs/key.pem localhost 127.0.0.1 <YOUR_LAN_IP>
//   - /api proxy       → forwards frontend calls to the Flask backend on :5000
//
// After `npm run dev`, Vite prints both localhost and Network URLs.
// Open the Network URL on your phone (e.g. https://10.53.185.11:5173).
const certPath = path.resolve(__dirname, 'certs/cert.pem');
const keyPath  = path.resolve(__dirname, 'certs/key.pem');
const hasCerts = fs.existsSync(certPath) && fs.existsSync(keyPath);

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    https: hasCerts
      ? { cert: fs.readFileSync(certPath), key: fs.readFileSync(keyPath) }
      : false,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
