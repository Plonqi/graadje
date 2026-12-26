#!/usr/bin/env bash
# Klikt de hele app door in een browser: bash tools/controle/alles.sh 1 (of 2 of 3) [map voor de schermfoto's]
# Drie delen van elk ongeveer een minuut; draai ze na elkaar. Staat er onderaan FOUT, kijk dan in <map>/log.
cd "$(dirname "$0")"; deel="${1:?deel 1, 2 of 3}"; O="$(realpath -m "${2:-/tmp/graadje-controle}")/$deel"; mkdir -p "$O/log"; rm -f "$O"/log/*
Z=z-fold8-ultra,z-fold8,z-flip8,z-fold7,z-flip7,z-flip7-fe
xargs -P3 -I{} bash -c 'n=$(echo "{}" | tr " ,+" "___" | cut -c1-60); set -- {}; f=$1; shift; timeout 110 node $f.cjs "'"$O"'" "$@" > "'"$O"'/log/$n.txt" 2>&1 || echo "FOUT gestopt met $?" >> "'"$O"'/log/$n.txt"' <<L
$(case $deel in
1) printf '%s\n' 'scherm a' 'weetjes 390 844' 'weetjes 844 390 s25,z-fold8' 'scherm b,d' 'scherm c,e' update intro 'achtergrond 390 844' wisselen\ 390\ 844 "instellingen-maten 390 844 $Z";;
2) printf '%s\n' 'instellingen a' 'instellingen b' 'opening a' 'opening c' zoom lichten geluid 'uitelkaar 390 844 s26-ultra,iphone-17-pro,z-fold8+open' 'uitelkaar 320 568 z-flip8+open,nothing-3a,standaard' "instellingen-maten 390 844 ${Z//,/+open,}+open" 'instellingen-maten 360 640 s25,s26-ultra,iphone-17-pro,pixel-10-pro,iphone-duo+open';;
3) for i in iphone-duo ${Z//,/ }; do echo "vouwen 390 844 0 $i"; done; printf '%s\n' 'vouwen 360 640 1 z-fold8' 'vouwen 844 390 1 z-flip8' 'intro 360 640 z-flip7' 'opening b' 'opening d' 'taal 390 844' 'taal 320 568' 'weetjes 320 568 z-fold8-ultra,nothing-3a-lite' 'weetjes 1280 800 s25,standaard';;
esac)
L
echo "$(ls "$O/log" | wc -l) controles, $(cat "$O"/log/* | grep -c '^goed') keer goed"; grep -H FOUT "$O"/log/* && exit 1; echo "Alles goed. Schermfoto's: $O"
