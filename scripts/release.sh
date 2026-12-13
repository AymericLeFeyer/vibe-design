#!/usr/bin/env bash
# Publie une version de Vibe Design : version montée, paquet construit, tag et release GitHub avec le paquet joint.
#   npm run release -- patch|minor|major [dossier-d-app…]
# Les apps données ensuite passent à la nouvelle version (npm install), il reste à les commiter et les déployer.
set -euo pipefail
cd "$(dirname "$0")/.."
bump="${1:-patch}"; shift || true
[ -z "$(git status --porcelain)" ] || { echo "Des modifications ne sont pas commitées." >&2; exit 1; }
version=$(npm version "$bump" -m "Vibe Design %s")
pkg="vibe-design-${version#v}.tgz"
npm pack --silent >/dev/null
git push --follow-tags
gh release create "$version" "$pkg" --title "Vibe Design $version" --notes "Paquet : $pkg"
url="https://github.com/AymericLeFeyer/vibe-design/releases/download/$version/$pkg"
rm -f "$pkg"
echo "$url"
for app in "$@"; do (cd "$app" && npm install --no-audit --no-fund -D "$url" >/dev/null && echo "→ $app passe à $version"); done
