#!/bin/sh
# Calcule toutes les images de l'emblème : sh rendus/rendre.sh <dossier de sortie>. Reprend où il s'est arrêté.
cd "$(dirname "$0")"; B=/Applications/Blender.app/Contents/MacOS/Blender; O=$1
T=$(python3 -c "print(','.join(str(i/16) for i in range(81)))")
L=$(python3 -c "print(','.join([f'g:{i/12:.4f}' for i in range(12)]+[f'b:{i/7:.4f}' for i in range(8)]+[f'o:{i/12:.4f}' for i in range(13)]))")
# Limite aussi les traitements CPU (préparation et débruitage) sur le Mac 8 Go.
r() { "$B" -b -t 2 -P embleme.py -- "$@" 2>&1 | grep --line-buffered -E "RENDU|Error"; }
r $O/large 1440 810 26 $T
r $O/large 1920 1080 32 $L
r $O/haut 608 1296 26 $T
r $O/haut 800 1706 32 $L
r $O/large-fixe 2560 1440 40 0,1,2,3,4,5
r $O/haut-fixe 1000 2132 40 0,1,2,3,4,5
