#!/usr/bin/env bash
# Zijn de bestaande toestellen precies gelijk gebleven? bash tools/controle/vergelijk.sh [oude versie] ['<json>'] [deel 1 of 2]
# Voorbeeld: vergelijk.sh origin/main '{"view":"inside","yaw":0,"pitch":0}'. Doe dit voor outside, inside en heat. Een deel duurt ongeveer 40 seconden.
set -euo pipefail
root="$(cd "$(dirname "$0")/../.." && pwd)"; ref="${1:-origin/main}"; json="${2:-{\"view\":\"inside\",\"yaw\":0,\"pitch\":0\}}"; deel="${3:-1}"
sha="$(git -C "$root" rev-parse --short "$ref^{commit}")"; oud="/tmp/graadje-oud-$sha"; O="$(mktemp -d)"
[ -d "$oud" ] || { mkdir "$oud"; git -C "$root" archive "$sha" src web tools package.json | tar x -C "$oud"; ln -s "$root/node_modules" "$oud/node_modules"; }
ids="$(cd "$oud" && node -e "import('./src/phones.js').then((m)=>console.log(m.PHONES.map((p)=>p.id).filter((_, i)=>i%2==$deel%2).join('\n')))")"
A=$(echo "$ids" | awk 'NR%2' | paste -sd,); B=$(echo "$ids" | awk 'NR%2==0' | paste -sd,)
for d in "oud $oud" "nieuw $root"; do set -- $d; for g in "$A" "$B"; do (cd "$2"; timeout 110 node tools/thumbs.mjs "$O/$1" "$g" "$json" 176x340 >/dev/null) & done; done; wait
python3 -I - "$O" <<'P'
import sys,os
from PIL import Image,ImageChops
o=sys.argv[1]; bad=[]; L=sorted(os.listdir(o+'/oud'))
for f in L:
    a,b=(Image.open(f'{o}/{d}/{f}').convert('RGBA') for d in ('oud','nieuw')); m=max(e[1] for e in ImageChops.difference(a,b).getextrema())
    if m: bad.append((f,m))
print(len(L),'vergeleken, verschillen:',bad or 'geen')
P
