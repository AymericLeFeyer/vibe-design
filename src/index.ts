// Vibe Design : le design system commun des apps vibe codées.
// Style : import 'vibe-design/theme.css' (dans l'index.css de l'app). Vite : vibeDesign() de 'vibe-design/vite'.
export { AppShell, SidebarSection, StatusRow, SourceRow, RefreshButton, allOrFirstError, type NavItem, type Brand, type Tone } from './shell';
export { Panel, Stat, PageHeader, Segmented, Notice, Empty, Swatch, useMedia, type SegmentOption } from './ui';
export { PERIODS, usePeriod, rangeFor, PeriodPicker, useDay, DayBar } from './dates';
export { useTheme, setPref, getPref, ThemePicker, ThemeToggle, VibeToaster, type Theme, type ThemePref } from './theme';
export { useWidth, useTip, TipBox } from './chart';
export { dayLabel, shortDate, longDate, dur, clock, fmt, pct, ago, cx, addDays } from './format';
export { storeKey, themeKey } from './config';
export { useDesign, setDesign, getDesign, DesignPicker, type Design } from './design';
export { HudPop, HudStat, StatusDot, Gauge, Indices, type IndexItem, BriefTag, ScanBackdrop, useDismiss, STATUS, STATUS_WORD, type Tone as HudTone } from './hud';
