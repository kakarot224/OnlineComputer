import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',     // permet les connexions externes
    port: 5173,          // ton port de dev (change si nécessaire)
    strictPort: true,    // empêche le changement automatique du port
    allowedHosts: ['e631b8a081da.ngrok-free.app'], // ajoutez l'hôte ngrok ici a chaque nouvelle connexion ngrok
  }
})