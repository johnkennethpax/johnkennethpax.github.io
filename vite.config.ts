import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';
import { readdirSync, readFileSync } from 'node:fs';
import type { Plugin } from 'vite';

// Publishes the LaTeX resume PDFs (resume-latex/dist/) at the site root, e.g. /John_Kenneth_Paco_Resume.pdf.
function resumePdfs(): Plugin {
  const dir = resolve(import.meta.dirname, 'resume-latex/dist');
  const pdfs = () => readdirSync(dir).filter((f) => f.endsWith('.pdf'));
  return {
    name: 'resume-pdfs',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const name = req.url?.slice(1);
        if (!name || !pdfs().includes(name)) return next();
        res.setHeader('content-type', 'application/pdf');
        res.end(readFileSync(resolve(dir, name)));
      });
    },
    generateBundle() {
      for (const f of pdfs()) this.emitFile({ type: 'asset', fileName: f, source: readFileSync(resolve(dir, f)) });
    },
  };
}

// User site (johnkennethpax.github.io) is served from the domain root, so base stays '/'.
// The client build emits both pages; the SSR build (src/entry-server.tsx) is only used to pre-render them.
export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [react(), tailwindcss(), ...(isSsrBuild ? [] : [resumePdfs()])],
  build: isSsrBuild
    ? {}
    : {
        rollupOptions: {
          input: {
            main: resolve(import.meta.dirname, 'index.html'),
            resume: resolve(import.meta.dirname, 'resume/index.html'),
            // One case-study page per project: projects/<slug>.html
            ...Object.fromEntries(
              readdirSync(resolve(import.meta.dirname, 'projects'))
                .filter((f) => f.endsWith('.html'))
                .map((f) => [`project-${f.replace(/\.html$/, '')}`, resolve(import.meta.dirname, 'projects', f)]),
            ),
          },
        },
      },
}));
