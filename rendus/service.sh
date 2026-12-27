#!/bin/sh
# Série complète sur le Home Lab (service utilisateur exelium-rendu) : calcul, et conversion au fil de l'eau.
cd "$(dirname "$0")/.." || exit 1; O=$PWD/rendus/sortie; R=$HOME/.local/opt/blender-libs/racine/usr
export LD_LIBRARY_PATH=$R/lib/x86_64-linux-gnu PATH=$R/bin:$PATH
compte() { ls img/e-*.webp | wc -l; }
[ "$(compte)" -ge 240 ] && { echo "FINI : 240 images"; exit 0; }
( while sleep 60; do sh rendus/images.sh "$O" >/dev/null; done ) & boucle=$!
sh rendus/rendre.sh "$O"; code=$?
kill $boucle; wait $boucle 2>/dev/null
sh rendus/images.sh "$O"
[ $code -eq 0 ] && [ "$(compte)" -ge 240 ] && { echo "FINI : 240 images"; exit 0; }
echo "INCOMPLET : $(compte)/240 (code $code)"; exit 1
