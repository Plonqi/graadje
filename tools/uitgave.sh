#!/usr/bin/env bash
# Zet een gebouwde APK klaar voor de publiceerknop: bash tools/uitgave.sh <apk>
set -euo pipefail
apk="$(realpath "$1")"; cd "$(dirname "$0")/.."
version="$(sed -nE "s/.*versionName '([^']+)'.*/\1/p" android/app/build.gradle)"
grep -qxF "Nieuw in $version" uitgave/tekst.md || { echo "Schrijf eerst uitgave/tekst.md voor versie $version"; exit 1; }
rm -f uitgave/Graadje-*.apk
cp "$apk" "uitgave/Graadje-$version.apk"
(cd uitgave && sha256sum "Graadje-$version.apk" > controle.txt)
echo "Klaar: uitgave/Graadje-$version.apk"
