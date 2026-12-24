#!/usr/bin/env bash
# Bouwt en test de Android-app: bash tools/bouw/app.sh. Daarna: bash tools/uitgave.sh
set -euo pipefail
root="$(cd "$(dirname "$0")/../.." && pwd)"; export ANDROID_HOME="${ANDROID_HOME:-$HOME/android-sdk}"
[ -d "$ANDROID_HOME/build-tools" ] || bash "$root/tools/bouw/sdk.sh" "$ANDROID_HOME"
key=FEB9ED7B9DDDF4560F6DA11F8B640BA5E6882BBC382AAEADCF2EDBD279DD6C44
have="$(keytool -list -v -keystore ~/.android/debug.keystore -storepass android 2>/dev/null | grep -m1 'SHA256:' | sed 's/.*SHA256: *//' | tr -d ': ' || true)"
[ "$have" = "$key" ] || echo "LET OP: de sleutel van Graadje staat niet in ~/.android/debug.keystore. Testen kan, maar deze app kun je niet online zetten." >&2
cd "$root/android"; rm -rf app/build/outputs/apk app/build/intermediates/apk app/build/intermediates/incremental/packageDebug
gradle --no-daemon --parallel -I "$root/tools/bouw/mirror.gradle" testDebugUnitTest assembleDebug lintDebug
