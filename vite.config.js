import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { qrcode } from 'vite-plugin-qrcode'

export default defineConfig({
  plugins: [react(), tailwindcss(), qrcode()],
  server: {
    // Listen on the LAN so a phone on the same Wi-Fi can open the dev server.
    host: true,
    port: 5180,
  },
})
