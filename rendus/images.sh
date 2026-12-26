#!/bin/sh
# Convertit les rendus de Blender en images du site : sh rendus/images.sh <dossier des rendus>
cd "$(dirname "$0")/.."; I=$1
# Une fois converti, le PNG est vidé (peu de place disque) : le fichier vide indique à embleme.py que l'image est faite.
c() { [ -s "$2" ] && cwebp -quiet -mt -m 6 -sharp_yuv -q "$1" "$2" -o "$3.tmp" 2>/dev/null && mv "$3.tmp" "$3" && : > "$2"; }
for f in large:l haut:p; do d=${f%:*}; s=${f#*:}
  for n in $(seq 0 80); do c 74 "$I/$d/t$(printf %05d $(python3 -c "print(round($n*1000/16))")).png" "img/e-$s-t$(printf %02d $n).webp"; done
  for b in g:12:12 b:8:7 o:13:12; do g=${b%%:*}; r=${b#*:}; for n in $(seq 0 $((${r%:*} - 1))); do c 78 "$I/$d/$g$(printf %05d $(python3 -c "print(round(float('%.4f'%($n/${r#*:}))*1000))")).png" "img/e-$s-$g$(printf %02d $n).webp"; done; done
  for n in 0 1 2 3 4 5; do c 84 "$I/$d-fixe/t0${n}000.png" "img/e-$s-f0$n.webp"; done
done
ls img/e-* | wc -l; du -ch img/e-l-* | tail -1; du -ch img/e-p-* 2>/dev/null | tail -1
