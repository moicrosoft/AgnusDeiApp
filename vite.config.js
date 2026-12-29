import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  define: {
    'import.meta.env.AMPLIFY_BACKEND_URL':
      JSON.stringify(process.env.AMPLIFY_BACKEND_URL ?? ''),

    'import.meta.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY':
      JSON.stringify(
        process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY ?? ''
      ),
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
})
