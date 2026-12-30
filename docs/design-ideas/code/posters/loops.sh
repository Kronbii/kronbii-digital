#!/bin/bash
# the project posters, frame by frame: ./loops.sh <folder> [scene ...]
# run it again and it goes on where it stopped; about half an hour for all of them
cd "$(dirname "$0")"; F=$1; shift; mkdir -p "$F"
for x in field:36 wall:36 quad:60 desk:48 car:36 thermal:48 imu:48 gauge:60 tracker:48 engine:48 rig:48 star:48 home:48 hand:48 road:30 crack:48 aerial:48 pano:48 quest:36 blocks:48 river:48; do
  n=${x%:*}; if [ $# -gt 0 ] && [[ ! " $* " == *" $n "* ]]; then continue; fi
  if [ $n = field ]; then node loop.cjs $n 1120 630 1 "$F/$n" .98,0,0,600 36; else node loop.cjs $n 800 500 1 "$F/$n" 1,0,0,520 ${x#*:}; fi
done
