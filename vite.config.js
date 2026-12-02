import { defineConfig } from 'vite';
import { readFileSync } from 'fs';
import { resolve } from 'path';
const cleanRoutes = {
  '/about': 'about.html',
  '/competitions': 'competitions.html',
  '/contribute': 'contribute.html',
  '/sponsors': 'sponsors.html',
  '/founders': 'founders.html',
  '/careers': 'careers.html',
  '/morrow': 'morrow.html',
  '/catalyst': 'catalyst.html',
  '/verifycertificate': 'verifycertificate.html',
  '/verifyorbix': 'verifyorbix.html',
  '/manitya': 'manitya.html',
  '/orbix': 'orbix.html',
  '/orbixclaim': 'orbixclaim.html',
  '/confirmcatalyst': 'confirmcatalyst.html',
  '/verifycatalyst': 'verifycatalyst.html',
  '/catalystassistance': 'catalystassistance.html',
  '/eternaluniversity': 'eternaluniversity.html',
  '/communitycatalouge': 'communitycatalouge.html',
  '/round2morrow': 'round2morrow.html',
  '/dashboard': 'dashboard.html',
  '/admin': 'admin.html',
  '/idcard': 'idcard.html'
};
const redirectRoutes = {
  '/communitycatalogue': '/communitycatalouge',
  '/community-catalogue': '/communitycatalouge',
  '/round2': '/round2morrow',
  '/certificates': '/verifycertificate',
  '/certificates/catalyst2026': '/verifycertificate',
  '/certificates/orbix2026': '/verifyorbix',
  '/id': '/idcard'
};
export default defineConfig({
  base: '/',
  plugins: [
    {
      name: 'id-card-rewrite',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const urlPath = (req.url || '').split('?')[0];
          if (redirectRoutes[urlPath]) {
            res.statusCode = 301;
            res.setHeader('Location', redirectRoutes[urlPath]);
            res.end();
            return;
          }
          if (cleanRoutes[urlPath]) {
            const pagePath = resolve(__dirname, cleanRoutes[urlPath]);
            res.setHeader('Content-Type', 'text/html');
            res.end(readFileSync(pagePath, 'utf-8'));
            return;
          }
          if (urlPath.startsWith('/certificates/catalyst2026/')) {
            const pagePath = resolve(__dirname, 'verifycertificate.html');
            res.setHeader('Content-Type', 'text/html');
            res.end(readFileSync(pagePath, 'utf-8'));
            return;
          }
          if (urlPath.startsWith('/certificates/orbix2026/')) {
            const pagePath = resolve(__dirname, 'verifyorbix.html');
            res.setHeader('Content-Type', 'text/html');
            res.end(readFileSync(pagePath, 'utf-8'));
            return;
          }
          if (urlPath.startsWith('/id/')) {
            const idcardPath = resolve(__dirname, 'idcard.html');
            res.setHeader('Content-Type', 'text/html');
            res.end(readFileSync(idcardPath, 'utf-8'));
            return;
          }
          next();
        });
      }
    }
  ],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: './index.html',
        manitya: './manitya.html',
        dashboard: './dashboard.html',
        competitions: './competitions.html',
        morrow: './morrow.html',
        contribute: './contribute.html',
        about: './about.html',
        founders: './founders.html',
        sponsors: './sponsors.html',
        careers: './careers.html',
        admin: './admin.html',
        idcard: './idcard.html',
        round2morrow: './round2morrow.html',
        catalyst: './catalyst.html',
        confirmcatalyst: './confirmcatalyst.html',
        verifycatalyst: './verifycatalyst.html',
        catalystassistance: './catalystassistance.html',
        eternaluniversity: './eternaluniversity.html',
        communitycatalouge: './communitycatalouge.html',
        orbix: './orbix.html',
        orbixclaim: './orbixclaim.html',
        verifycertificate: './verifycertificate.html',
        verifyorbix: './verifyorbix.html',
        notFound: './404.html'
      }
    }
  }
});
