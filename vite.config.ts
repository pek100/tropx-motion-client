import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // Changed from 3000 to avoid conflict with Electron renderer
    host: '0.0.0.0', // Listen on all interfaces (IPv4 + IPv6)
  },
});
