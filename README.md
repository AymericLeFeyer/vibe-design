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
npm install -D https://github.com/AymericLeFeyer/vibe-design/releases/download/v1.4.0/vibe-design-1.4.0.tgz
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

## Garder l'ancien design d'une app (thème Legacy)

Une app déjà utilisée par d'autres peut proposer son ancien design à côté de Vibe Design :

- le plugin pose `data-design` sur `<html>` : la valeur gardée sur l'appareil, sinon `defaultDesign` (« vibe » par défaut ; People met `defaultDesign: 'legacy'` pour que ses utilisateurs passent à Vibe Design à la demande) ;
- `useDesign()` / `setDesign('legacy')` et `DesignPicker` (« Thème Vibe Design » / « Thème Legacy ») changent de design ;
- les styles de base de Vibe Design ne s'appliquent qu'au thème Vibe Design ; l'app met ses anciens tokens, polices
  (`--font-body`, `--font-head`) et styles de base sous `:root[data-design='legacy']`, et peut rebrancher ses tokens
  sur ceux de Vibe Design pour le thème Vibe Design (exemple : People 2.0).

Le mode clair / sombre (`data-theme`) est indépendant du thème de design.

## Centres de contrôle (HUD)

`HudPop` (fenêtre « // TITRE » avec crochets et état), `HudStat`, `StatusDot`, `Gauge` (cadran d'indice 0–100),
`Indices` (cadrans cliquables : la carte au clic explique le calcul du score), `BriefTag` (pastille « En bref »), `ScanBackdrop` (grille et balayage d'un scan), `useDismiss`, `STATUS` / `STATUS_WORD` / `HudTone`.
Le centre de contrôle type : à gauche un scan (`Panel` sans marge + `ScanBackdrop` + étiquettes `hud-tag` reliées par des traits),
à droite `Panel title="En bref"` (des `BriefTag`, la première en pleine largeur) puis `Panel title="Indices"` (`<Indices items=…>`, sans texte sous les cadrans). Dans `AppShell`, `bottom: true` pose une entrée (Réglages) en bas de la barre latérale, au-dessus des sources.

## Navigation

`AppShell` accepte des sous-pages (`children` d'une entrée, affichées sous elle dans sa section et en pastilles sur téléphone),
des entrées rangées dans le menu « Plus » de la barre du bas (`mobile: 'more'`) ou en icône dans l'en-tête (`mobile: 'header'`),
et les pages en `children` (sinon `<Outlet />`).

## Changer le design de toutes les apps

1. Modifier ce dépôt, commiter.
2. `npm run release -- patch ~/Git/move ~/Git/screen-time` : publie la version et fait passer les apps dessus.
3. Dans chaque app : vérifier, commiter, déployer (`~/.claude/bin/ship <dossier>`).
