import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base is '/' for local dev; the Pages workflow sets VITE_BASE to the repo
// subpath (e.g. /anjaneyulu-portfolio/) so assets resolve on GitHub Pages.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
})
