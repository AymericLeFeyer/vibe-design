<div align="center">

# Vibe Design

**Le design system commun des apps vibe codées.**<br/>
Un seul endroit pour changer le style de toutes les apps : thème « salle de contrôle », fond nuit, filets cyan, chiffres monospace, panneaux à équerres. Sombre et clair, choix système par défaut.

[![Version](https://img.shields.io/github/v/release/AymericLeFeyer/vibe-design?label=version&color=0ea5e9)](https://github.com/AymericLeFeyer/vibe-design/releases/latest)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Tailwind 4](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-2b4593?logo=typescript&logoColor=white)

<br/>

<img src=".github/assets/scan-oeil.png" alt="Scan de Screen Time : étiquettes HUD reliées à l’œil, fond quadrillé et ligne de balayage" width="900" />

</div>

## Utilisé par

| App | Ce qu’elle montre | Version |
|---|---|---|
| [**People**](https://github.com/AymericLeFeyer/people) | carnet de contacts, anniversaires et Noël | 1.9.0 |
| [**Health**](https://github.com/AymericLeFeyer/health) | bague connectée, sorties, sommeil, alimentation, poids | 1.9.0 |
| [**Screen Time**](https://github.com/AymericLeFeyer/screen-time) | temps d’écran du Mac, de l’iPhone, de la PS5 et de Plex | 1.9.0 |
| [**Linktree admin**](https://github.com/AymericLeFeyer/linktree) | les liens du linktree AyLabs, publiés par commit | 1.9.0 |
| [**Content Studio**](https://github.com/AymericLeFeyer/aylabs) | fiches vidéos et produits du site AyLabs | 1.9.0 |
| [**Glance Admin**](https://github.com/AymericLeFeyer/glance-admin) | config du tableau de bord Glance et état des services | 1.9.0 |
| [**AyBot**](https://github.com/AymericLeFeyer/aybot-discord) | relais des vidéos YouTube vers Discord | 1.9.0 |
| [**Image Studio**](https://github.com/AymericLeFeyer/ai-image) | génération d’images par IA | 1.9.0 |
| [**NFC Manager**](https://github.com/AymericLeFeyer/nfc-manager) | tags NFC qui déclenchent des actions | 1.9.0 |
| [**Books**](https://github.com/AymericLeFeyer/books) | journal de lecture : chapitres racontés à la voix, fiches, recherche | 1.9.0 |
| [**Cars**](https://github.com/AymericLeFeyer/cars) | carnet de bord des voitures : pleins, kilométrage, entretiens, documents | 1.9.0 |
| [**Ayko**](https://github.com/AymericLeFeyer/ayko) | back-office de l’assistant IA de la maison : modèles Ollama et Claude, MCP, pièces et tablettes, raccourcis | 1.9.0 |
| [**Money**](https://github.com/AymericLeFeyer/money) | la compta d’AyLabs tirée du grand livre d’Indy | 1.9.0 |
| [**Montage Studio**](https://github.com/AymericLeFeyer/aylabs-remotion/tree/main/montage) | montage vidéo guidé par les agents du QG (DaVinci, Remotion, Creator Studio) | 1.9.0 |
| [**Todo**](https://github.com/AymericLeFeyer/todo) | tâches du quotidien | 1.9.0 |
| [**Cadeaux**](https://github.com/AymericLeFeyer/wishlist) | console d’admin des listes de cadeaux | 1.9.0 |
| [**Aynalytics**](https://github.com/AymericLeFeyer/aynalytics) | analytics des sites | 1.9.0 |
| [**Dofus Kamas**](https://github.com/AymericLeFeyer/dofus-kamas) | kamas sur Dofus : farm par zone, brisage, craft FM revente | 1.9.0 |
| [**Dofus Adventure Mode**](https://github.com/AymericLeFeyer/dofus-adventure-mode) | tous les donjons de Dofus en solo, au niveau du donjon | 1.9.0 |
| [**Creator Studio**](https://github.com/AymericLeFeyer/aylabs-creator-studio) | production des vidéos AyLabs, de l’idée à la publication | 1.9.0 |
| [**QG AyLabs**](https://github.com/AymericLeFeyer/qg-aylabs) | l’équipe d’agents IA : le labo, le Standardiste, Telegram | 1.9.0 |
| [**Projets**](https://github.com/AymericLeFeyer/projets) | projets, stories et tâches à dépiler, liés à Todo | 1.9.0 |
| [**Watched**](https://github.com/AymericLeFeyer/watched) | journal de films : notes sur 10, visionnages, import Letterboxd | 1.9.0 |
| [**News**](https://github.com/AymericLeFeyer/news) | la gazette quotidienne du QG, écrite par l’agent Journaliste | 1.9.0 |

Chaque app affiche dans son README un badge ![Vibe Design](https://img.shields.io/badge/Vibe%20Design-1.9.0-0ea5e9) avec la version qu’elle utilise, qui renvoie ici.

## En images

<table>
<tr>
<td width="50%" valign="top"><img src=".github/assets/en-bref.png" alt="Bloc « En bref » : pastilles BriefTag avec icône, état et résumé" /><br/><sub><b>En bref</b> : <code>BriefTag</code>, une pastille par sujet, avec son état (vert, jaune, rouge) et une phrase.</sub></td>
<td width="50%" valign="top"><img src=".github/assets/hud-pop.png" alt="Fenêtre HUD ouverte au clic sur une pastille" /><br/><sub><b>Fenêtre HUD</b> : <code>HudPop</code>, ouverte au clic sur une pastille, une étiquette ou un point ; elle s’ouvre et se referme comme une projection.</sub></td>
</tr>
<tr>
<td valign="top"><img src=".github/assets/indices.png" alt="Indices : cadrans de 0 à 100" /><br/><sub><b>Indices</b> : <code>Indices</code>, des cadrans <code>Gauge</code> de 0 à 100, sans texte dessous…</sub></td>
<td valign="top"><img src=".github/assets/indice-carte.png" alt="Carte d’un indice qui explique son calcul" /><br/><sub>… et au clic, la carte qui explique le calcul du score (le bloc peut grandir, jamais rétrécir).</sub></td>
</tr>
<tr>
<td valign="top"><img src=".github/assets/scan-radar.png" alt="Scan radar de People" /><br/><sub><b>Scan</b> : <code>ScanBackdrop</code> (grille et ligne de balayage) et étiquettes <code>.hud-tag</code> ; chaque app dessine son visuel (ici le radar de People).</sub></td>
<td valign="top"><img src=".github/assets/en-bref-clair.png" alt="En bref en thème clair" /><br/><img src=".github/assets/indices-clair.png" alt="Indices en thème clair" /><br/><sub>Le même rendu en <b>thème clair</b>.</sub></td>
</tr>
</table>

<img src=".github/assets/barre-laterale.png" alt="Barre latérale : menu, Réglages en bas, sources repliables avec voyant" width="220" align="right" />

**Cadre d’app** : `AppShell` pose la barre latérale (et la barre du bas sur téléphone). Une entrée `bottom: true` (Réglages) se range en bas, au-dessus des sources ; `bleed` met la page en plein cadre (sans marge ni largeur maximale, toute la hauteur), pour une scène ou une carte ; le bouton en bas de la barre la **replie** (choix retenu sur l’appareil) : logo seul, entrées réduites à leur icône (libellé au survol), titres de famille abrégés à 3 lettres (« PRO » pour Production), `SidebarSection` et `StatusRow` réduits à leur voyant ; `SidebarSection` se replie, avec un voyant qui résume ses `SourceRow` : vert si tout va bien, orange si une source est en retard, rouge si une est en erreur.

<br clear="right"/>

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
npm install -D https://github.com/AymericLeFeyer/vibe-design/releases/download/v1.9.0/vibe-design-1.9.0.tgz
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
des sous-titres de famille (`group: 'Production'` : le titre s'affiche devant la première entrée de chaque famille, dans la barre latérale et le menu « Plus » ; dans la barre latérale, un clic sur le titre replie la famille, comme dans Creator Studio : le choix reste sur l'appareil et une famille repliée garde visible l'écran ouvert),
des entrées rangées dans le menu « Plus » de la barre du bas (`mobile: 'more'`) ou en icône dans l'en-tête (`mobile: 'header'`),
et les pages en `children` (sinon `<Outlet />`).

Barre latérale repliée : rien à faire côté app, le bouton est en bas de la barre (à côté du thème) et rien ne change sur téléphone. Le contenu suit la largeur ; un élément fixe calé sur la barre (barre d’enregistrement…) utilise la variable `--vibe-side` (`md:left-(--vibe-side)` au lieu de `md:left-56`). Repliée, le contenu propre à l’app dans `sidebar` ne garde que ses icônes (les textes passent à taille nulle) : préférer `SidebarSection` / `StatusRow`, qui gardent leurs voyants.

## Ajouter une app

Une fois l’app branchée : l’ajouter au tableau « Utilisé par » ci-dessus, et mettre dans son README, sous le titre, le badge de la version utilisée :

```md
[![Vibe Design](https://img.shields.io/badge/Vibe%20Design-1.9.0-0ea5e9)](https://github.com/AymericLeFeyer/vibe-design)
```

À chaque mise à jour de Vibe Design dans les apps, monter la version du badge et du tableau.

## Changer le design de toutes les apps

1. Modifier ce dépôt, commiter.
2. `npm run release -- patch ~/Git/move ~/Git/screen-time` : publie la version et fait passer les apps dessus.
3. Dans chaque app : vérifier, commiter, déployer (`~/.claude/bin/ship <dossier>`).
