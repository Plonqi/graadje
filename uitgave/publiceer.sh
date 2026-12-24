#!/usr/bin/env bash
# Zet de APK uit deze map online als release. Wordt gestart door de knop "Zet versie online".
set -euo pipefail
stop() { echo "::error::$1"; exit 1; }
cd "$(dirname "$0")/.."

shopt -s nullglob
files=(uitgave/Graadje-*.apk)
[ "${#files[@]}" -eq 1 ] || stop "Er moet precies één APK in de map uitgave staan, nu zijn het er ${#files[@]}."
apk="${files[0]}"
version="$(basename "$apk" .apk)"; version="${version#Graadje-}"
[[ "$version" =~ ^[0-9]+(\.[0-9]+){1,2}$ ]] || stop "Geen geldig versienummer: $version"

grep -qF "versionName '$version'" android/app/build.gradle || stop "De APK is versie $version, maar de code is een andere versie."
(cd uitgave && sha256sum --check --strict --quiet controle.txt) || stop "De APK is beschadigd of niet de versie die is klaargezet."
grep -qxF "Nieuw in $version" uitgave/tekst.md || stop "De tekst hoort niet bij versie $version."

# Alleen een nieuwere versie dan alles wat al online staat
online="$(gh release list --limit 100 --json tagName --jq '.[].tagName')" || stop "Kan de bestaande versies niet opvragen."
newest="$(printf '%s\n' "$online" "v$version" | sed '/^$/d' | sort -V | tail -n 1)"
if grep -qxF "v$version" <<< "$online"; then stop "Versie $version staat al online."; fi
[ "$newest" = "v$version" ] || stop "Er staat al een nieuwere versie online: $newest."

gh release create "v$version" "$apk" --title "Graadje $version" --notes-file uitgave/tekst.md --latest
echo "### Graadje $version staat online" >> "${GITHUB_STEP_SUMMARY:-/dev/null}"
