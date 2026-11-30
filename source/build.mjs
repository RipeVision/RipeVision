// Builds the site into the repo root: ../index.html + ../assets/app.{js,css}.
// Output is a single classic script with relative paths, so the site works on
// GitHub Pages (no Actions needed), any static host, or by double-clicking index.html.
//   npm run build   → one-off production build
//   npm run dev     → rebuild on save + local server at http://localhost:5173
import * as esbuild from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const dev = process.argv.includes('--dev')

const finish = {
  name: 'finish',
  setup(b) {
    b.onEnd((r) => {
      if (r.errors.length) return
      const cssPath = path.join(root, 'assets/app.css')
      // CSS references fonts as /fonts/… in source; make them relative to assets/.
      const css = fs.readFileSync(cssPath, 'utf8').replace(/url\((["']?)\/fonts\//g, 'url($1../fonts/')
      fs.writeFileSync(cssPath, css)
      const js = fs.readFileSync(path.join(root, 'assets/app.js'))
      const v = crypto.createHash('sha1').update(js).update(css).digest('hex').slice(0, 8)
      const html = fs.readFileSync(path.join(here, 'index.template.html'), 'utf8').replaceAll('__V__', v)
      fs.writeFileSync(path.join(root, 'index.html'), html)
      console.log(`built assets/app.js (${(js.length / 1024).toFixed(0)} kB) · v=${v}`)
    })
  },
}

const opts = {
  entryPoints: { app: path.join(here, 'src/main.tsx') },
  outdir: path.join(root, 'assets'),
  bundle: true,
  format: 'iife',
  splitting: false,
  minify: !dev,
  sourcemap: dev,
  target: 'es2019',
  jsx: 'automatic',
  external: ['/fonts/*'],
  define: { 'process.env.NODE_ENV': dev ? '"development"' : '"production"', 'import.meta.env.DEV': String(dev) },
  logLevel: 'warning',
  plugins: [finish],
}

if (dev) {
  const ctx = await esbuild.context(opts)
  await ctx.watch()
  const { port } = await ctx.serve({ servedir: root, port: 5173 })
  console.log(`dev server → http://localhost:${port}`)
} else {
  await esbuild.build(opts)
}
