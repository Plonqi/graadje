#!/usr/bin/env bash
# Maakt een release van de versie in deze map. Wordt gestart door de knop "Zet versie online".
# Alleen nodig voor wie nog 1.6 of ouder heeft: die versies kijken naar de releases.
set -euo pipefail
stop() { echo "::error::$1"; exit 1; }
cd "$(dirname "$0")"

sha256sum --check --strict --quiet controle.txt || stop "De APK hoort niet bij versie.json of is beschadigd."
version="$(jq -r .versie versie.json)"
[[ "$version" =~ ^[0-9]+(\.[0-9]+){1,2}$ ]] || stop "Geen geldig versienummer: $version"

online="$(gh release list --limit 100 --json tagName --jq '.[].tagName')" || stop "Kan de bestaande versies niet opvragen."
if grep -qxF "v$version" <<< "$online"; then
  echo "::notice::Versie $version staat al online. Er is niets veranderd."
  exit 0
fi
newest="$(printf '%s\n' "$online" "v$version" | sed '/^$/d' | sort -V | tail -n 1)"
[ "$newest" = "v$version" ] || stop "Er staat al een nieuwere versie online: $newest."

work="$(mktemp -d)"; trap 'rm -rf "$work"' EXIT
cp Graadje.apk "$work/Graadje-$version.apk"
{
  echo "Nieuw in $version"
  jq -r '.nieuw[] | "- " + .' versie.json
  printf '\nInstalleren: download Graadje-%s.apk hieronder en open het bestand op je telefoon.\n' "$version"
} > "$work/tekst.md"
gh release create "v$version" "$work/Graadje-$version.apk" --title "Graadje $version" --notes-file "$work/tekst.md" --latest
echo "::notice::Graadje $version staat online."
