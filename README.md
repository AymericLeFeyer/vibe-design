# Vibe Design

Le design system commun des apps vibe codées (Health, Screen Time…). Un seul endroit pour changer le style de toutes les apps.

Thème « salle de contrôle » : fond nuit, filets cyan, chiffres monospace, panneaux à équerres. Sombre et clair, choix système par défaut.

## Ce qu'il fournit

- **Style** (`vibe-design/theme.css`) : tokens sombre et clair, polices (Inter, Space Grotesk, JetBrains Mono), base, classes `.panel`, `.label`, `.num`, `.btn`, `.chip`, `.glow`, `.hud-pop`, `.hud-tag`, `.prose-hud`, animations.
- **Cadre d'app** : `AppShell` (barre latérale, en-tête et barre du bas sur téléphone), `SidebarSection`, `SourceRow`, `StatusRow`, `RefreshButton`.
- **Pages** : `PageHeader` et `DayBar` (même en-tête pour une page « du jour » et une page « période »), `PeriodPicker`, `usePeriod`, `useDay`, `Segmented`.
- **Briques** : `Panel`, `Stat`, `Notice`, `Empty`, `Swatch`, `useTip` / `TipBox` (infobulle des graphiques), `useWidth`, `useMedia`.
- **Thème** : `useTheme`, `ThemePicker`, `ThemeToggle`, `VibeToaster`.
- **Formats (français)** : `dur`, `clock`, `fmt`, `pct`, `ago`, `dayLabel`, `shortDate`, `longDate`, `addDays`, `cx`.

Chaque app ne garde que ses couleurs de données (une famille = une couleur) et ses graphiques métier.

## Brancher une app

```bash
npm install -D https://github.com/AymericLeFeyer/vibe-design/releases/download/v1.0.0/vibe-design-1.0.0.tgz
```

`vite.config.ts` :

```ts
import { vibeDesign } from 'vibe-design/vite';
plugins: [react(), tailwindcss(), vibeDesign({ app: 'mon-app' })]
```

`web/src/index.css` :

```css
@import 'tailwindcss';
@import 'vibe-design/theme.css';
:root { --activity: #f0782f; }
:root[data-theme='light'] { --activity: #f47230; }
@theme inline { --color-activity: var(--activity); }
```

`main.tsx` : `<VibeToaster />` à la place du `Toaster` de sonner. Le plugin pose le thème avant le premier rendu (fichier `/vibe-theme.js`, compatible avec une CSP `script-src 'self'`) : plus besoin de `theme.js` ni des balises `theme-color` / `color-scheme` dans `index.html`.

Dépendances attendues côté app : React 19, react-router, @tanstack/react-query, sonner, lucide-react, Tailwind 4, Vite.

## Changer le design de toutes les apps

1. Modifier ce dépôt, commiter.
2. `npm run release -- patch ~/Git/move ~/Git/screen-time` : publie la version et fait passer les apps dessus.
3. Dans chaque app : vérifier, commiter, déployer (`~/.claude/bin/ship <dossier>`).
