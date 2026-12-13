// Vibe Design — réglages Vite communs (JavaScript simple : Node ne retire pas les types sous node_modules).
//
//   import { vibeDesign } from 'vibe-design/vite';
//   plugins: [react(), tailwindcss(), vibeDesign({ app: 'screen-time' })]
//
// - pose le thème (système, sombre ou clair) avant le premier rendu : pas de flash de la mauvaise couleur ;
// - pose le thème de design choisi (data-design : « vibe » par défaut, ou un thème historique de l'app comme « legacy ») ;
// - indique aux composants sous quel nom l'app range ses préférences (thème, périodes) sur l'appareil ;
// - fait passer les sources TypeScript du design system par la compilation de l'app, avec un seul React.

const DARK = '#05080d';
const LIGHT = '#eef3f7';

/**
 * @param {{ app: string, themeKey?: string, storagePrefix?: string, defaultDesign?: string }} options
 *   app : identifiant court de l'app ; themeKey (défaut « <app>-theme ») et storagePrefix (défaut « <app> »)
 *   defaultDesign : thème de design tant que l'appareil n'en a pas choisi (défaut « vibe » ; « legacy » pour une app
 *   dont les utilisateurs gardent l'ancien design et passent à Vibe Design à la demande)
 *   gardent les préférences déjà enregistrées quand une app existante passe au design system.
 * @returns {import('vite').Plugin}
 */
export function vibeDesign({ app, themeKey = `${app}-theme`, storagePrefix = app, defaultDesign = 'vibe' }) {
  const boot = `(function(){var d=document.documentElement;d.dataset.vibeTheme=${JSON.stringify(themeKey)};d.dataset.vibeStore=${JSON.stringify(storagePrefix)};`
    + `d.dataset.designDefault=${JSON.stringify(defaultDesign)};try{d.dataset.design=localStorage.getItem(${JSON.stringify(`${storagePrefix}:design`)})||${JSON.stringify(defaultDesign)}}catch(e){d.dataset.design=${JSON.stringify(defaultDesign)}}`
    + `try{var p=localStorage.getItem(${JSON.stringify(themeKey)})||'system';var k=p==='dark'||(p!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);`
    + `d.dataset.theme=k?'dark':'light';var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',k?'${DARK}':'${LIGHT}')}catch(e){d.dataset.theme='dark'}})();`;
  // un fichier à part plutôt qu'un script en ligne : les apps interdisent les scripts en ligne (CSP script-src 'self')
  const FILE = 'vibe-theme.js';
  return {
    name: 'vibe-design',
    configureServer(server) {
      server.middlewares.use(`/${FILE}`, (_req, res) => { res.setHeader('Content-Type', 'text/javascript'); res.end(boot); });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: FILE, source: boot });
    },
    config: () => ({
      optimizeDeps: { exclude: ['vibe-design'] },
      // les polices restent des fichiers : une CSP « font-src 'self' » refuse les polices intégrées en data:
      build: { assetsInlineLimit: (file) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined) },
      resolve: { dedupe: ['react', 'react-dom', 'react-router', '@tanstack/react-query', 'sonner', 'lucide-react'] },
    }),
    transformIndexHtml: () => [
      { tag: 'meta', attrs: { name: 'theme-color', content: DARK }, injectTo: 'head-prepend' },
      { tag: 'meta', attrs: { name: 'color-scheme', content: 'dark light' }, injectTo: 'head-prepend' },
      { tag: 'script', attrs: { src: `/${FILE}` }, injectTo: 'head-prepend' },
    ],
  };
}
