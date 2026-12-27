#!/bin/sh
# Calcule toutes les images de l'emblème : sh rendus/rendre.sh <dossier de sortie>. Reprend où il s'est arrêté.
# Réglages facultatifs : BLENDER (programme) et FILS (nombre de fils du processeur).
cd "$(dirname "$0")" || exit 1; O=$1
if [ "$(uname)" = Darwin ]; then B=${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}; N=${FILS:-2}
else B=${BLENDER:-$HOME/.local/opt/blender-4.5.18-linux-x64/blender}; N=${FILS:-4}; fi
T=$(python3 -c "print(','.join(str(i/16) for i in range(81)))")
L=$(python3 -c "print(','.join([f'g:{i/12:.4f}' for i in range(12)]+[f'b:{i/7:.4f}' for i in range(8)]+[f'o:{i/12:.4f}' for i in range(13)]))")
# Un échec de Blender arrête la série, pour que le service la reprenne. (--python-exit-code : une erreur Python compte aussi.)
r() { { "$B" -b -t "$N" --python-exit-code 1 -P embleme.py -- "$@" 2>&1; echo "CODE $?"; } | awk '/RENDU|Error/ { print; fflush() } /^CODE / { c = $2 } END { exit c }' || exit 1; }
# Du plus utile au plus fin : images fixes (toutes les pages), défilement, puis mouvements de repos.
r "$O/large-fixe" 2560 1440 40 0,1,2,3,4,5
r "$O/haut-fixe" 1000 2132 40 0,1,2,3,4,5
r "$O/large" 1440 810 26 "$T"
r "$O/haut" 608 1296 26 "$T"
r "$O/large" 1920 1080 32 "$L"
r "$O/haut" 800 1706 32 "$L"
