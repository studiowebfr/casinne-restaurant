import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base : uniquement en build de production, pour servir depuis un dépôt de projet GitHub
// Pages — https://<user>.github.io/casinne-restaurant/. Le dev server reste sur '/' pour que
// http://localhost:5173 continue de fonctionner normalement. À remettre à '/' pour
// Netlify/Vercel/domaine dédié.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/casinne-restaurant/' : '/',
  plugins: [react()],
}))
