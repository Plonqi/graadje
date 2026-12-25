#!/usr/bin/env bash
# Klikt de hele app door in een browser: bash tools/controle/alles.sh 1 (of 2, 3 of 4) [map voor de schermfoto's]
# Deel 1 tot 3 duren elk ongeveer een minuut, deel 4 (reparatiemodus) een paar; draai ze na elkaar. Staat er onderaan FOUT, kijk dan in <map>/log.
cd "$(dirname "$0")"; deel="${1:?deel 1, 2, 3 of 4}"; O="$(realpath -m "${2:-/tmp/graadje-controle}")/$deel"; mkdir -p "$O/log"; rm -f "$O"/log/*
Z=z-fold8-ultra,z-fold8,z-flip8,z-fold7,z-flip7,z-flip7-fe
T=110; [ "$deel" = 4 ] && T=580 # de reparatie speelt alles na en duurt een paar minuten
xargs -P3 -I{} bash -c 'n=$(echo "{}" | tr " ,+" "___" | cut -c1-60); set -- {}; f=$1; shift; timeout '"$T"' node $f.cjs "'"$O"'" "$@" > "'"$O"'/log/$n.txt" 2>&1 || echo "FOUT gestopt met $?" >> "'"$O"'/log/$n.txt"' <<L
$(case $deel in
1) printf '%s\n' 'scherm a' 'scherm b,d' 'scherm c,e' update 'achtergrond 390 844' 'gereedschap 390 844' 'gereedschap 844 390' wisselen\ 390\ 844 "instellingen-maten 390 844 $Z";;
2) printf '%s\n' 'instellingen a' 'instellingen b' zoom "instellingen-maten 390 844 ${Z//,/+open,}+open" 'instellingen-maten 360 640 s25,s26-ultra,iphone-17-pro,pixel-10-pro,iphone-duo+open';;
4) printf '%s\n' 'reparatie 390 844' 'reparatie 320 568' 'reparatie 640 360' 'reparatie 1280 800';;
3) for i in iphone-duo ${Z//,/ }; do echo "vouwen 390 844 0 $i"; done; printf '%s\n' 'vouwen 360 640 1 z-fold8' 'vouwen 844 390 1 z-flip8';;
esac)
L
echo "$(ls "$O/log" | wc -l) controles, $(cat "$O"/log/* | grep -c '^goed') keer goed"; grep -H FOUT "$O"/log/* && exit 1; echo "Alles goed. Schermfoto's: $O"
