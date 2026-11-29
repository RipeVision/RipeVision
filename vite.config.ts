import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Serves public/ (fonts, clips, camera frames) at the root in dev and copies it into
// dist/ on build, so audio clips resolve as /clips/… and fonts as /fonts/… in both.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    // chokidar options. On Windows, a large document that is open/locked (a .pptx in
    // PowerPoint, a .zip mid-extract, etc.) makes fs.watch throw EBUSY and crash the
    // whole dev server. Those aren't build sources, so never watch them. (Keep any
    // such files OUT of the project folder — e.g. a reference .pptx lives in
    // ../Ripe_Vision.pptx, not in the watched tree.)
    watch: {
      ignored: (path: string) =>
        /\.(pptx?|odp|zip|rar|7z|pdf|docx?|xlsx?|csv|heic|heif|mov|mp4|avi|wmv|mkv)$/i.test(
          path,
        ),
    },
  },
  build: { outDir: 'dist', assetsDir: 'assets', chunkSizeWarningLimit: 1200 },
})
