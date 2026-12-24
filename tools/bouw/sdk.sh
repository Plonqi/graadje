#!/usr/bin/env bash
# Haalt de Android-SDK op bij Google (dl.google.com): bash tools/bouw/sdk.sh [map]. Hiermee aanvaard je de licentie van de SDK.
set -euo pipefail
sdk="$(realpath -m "${1:-$HOME/android-sdk}")"; mkdir -p "$sdk"/{licenses,build-tools,platforms}; tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
haal() { [ -d "$sdk/$2" ] && return; curl -fsSL -o "$tmp/a.zip" "https://dl.google.com/android/repository/$1"; rm -rf "$tmp/u"; unzip -q "$tmp/a.zip" -d "$tmp/u"; mv "$tmp"/u/* "$sdk/$2"; }
haal build-tools_r34-linux.zip build-tools/34.0.0
haal platform-35_r02.zip platforms/android-35
printf '\n24333f8a63b6825ea9c5514f83c2829b004d1fee' > "$sdk/licenses/android-sdk-license"
echo "ANDROID_HOME=$sdk"
