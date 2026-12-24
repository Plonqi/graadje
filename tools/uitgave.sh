#!/usr/bin/env bash
# Controleert een gebouwde APK en zet hem in uitgave/: bash tools/uitgave.sh [apk]
# Alles in uitgave/ op main is meteen online, dus hier wordt streng gekeken.
set -euo pipefail
stop() { echo "Niet klaargezet: $1" >&2; exit 1; }
root="$(cd "$(dirname "$0")/.." && pwd)"
apk="$(realpath "${1:-$root/android/app/build/outputs/apk/debug/app-debug.apk}")"
cd "$root"
# Met een andere sleutel kan niemand bijwerken zonder de app eerst te verwijderen
key=feb9ed7b9dddf4560f6da11f8b640ba5e6882bbc382aaeadcf2edbd279dd6c44

tools="$(ls -d "${ANDROID_HOME:?wijs ANDROID_HOME naar de Android-SDK}"/build-tools/*/ | sort -V | tail -n 1)"
info="$("${tools}aapt2" dump badging "$apk")"; info="${info%%$'\n'*}"
want="name='nl.graadje.app' versionCode='$(jq -r .code uitgave/versie.json)' versionName='$(jq -r .versie uitgave/versie.json)'"
[[ "$info" == *"$want"* ]] || stop "de APK past niet bij uitgave/versie.json ($info)"
signed="$("${tools}apksigner" verify --print-certs "$apk" 2>/dev/null)" || stop "de APK is niet goed ondertekend"
[[ "$signed" == *"certificate SHA-256 digest: $key"* ]] || stop "de APK is met een andere sleutel ondertekend"

old="$(git show origin/main:uitgave/versie.json 2>/dev/null | jq -r .code || true)"
[ -z "$old" ] || [ "$(jq -r .code uitgave/versie.json)" -gt "$old" ] || stop "code moet hoger zijn dan $old, die staat al online"

inside="$(mktemp -d)"; trap 'rm -rf "$inside"' EXIT
unzip -q "$apk" 'assets/*' -d "$inside"
diff -rq "$inside/assets" web || stop "de APK is gebouwd met een oudere interface"

cp "$apk" uitgave/Graadje.apk
(cd uitgave && sha256sum versie.json Graadje.apk > controle.txt)
echo "Klaar: versie $(jq -r .versie uitgave/versie.json) staat in uitgave/"
