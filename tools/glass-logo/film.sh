#!/bin/bash
# hero film (glass in front of the clinic photo) + stills. Needs sdf.bin and photo.rgb next to it.
cd "$(dirname "$0")" && mkdir -p fr
python3 sdf.py && python3 photo.py
gcc -O3 -march=native -ffast-math -fopenmp glass.c -lm -o glass
[ -f iceA.raw ] || SCENE=2 ./glass -38 7 1000 1000 49 0 .84 0 0 iceA.raw
[ -f iceB.raw ] || SCENE=2 ./glass 34 8 1000 1000 49 0 .84 0 0 iceB.raw
[ -f lightA.raw ] || SCENE=0 ./glass -36 7 1000 1000 36 0 .84 0 0 lightA.raw
for i in $(seq 0 179); do
  f=fr/$(printf %03d $i).raw; [ "$(stat -c %s $f 2>/dev/null)" = 3240015 ] && continue
  t=$(python3 -c "import math;print(-6+50*math.sin(-math.pi/2+math.pi*$i/179))")
  SCENE=1 ./glass $t 6 900 900 16 0 .74 0 0 fr/$(printf %03d $i).raw
done
python3 pack.py film
