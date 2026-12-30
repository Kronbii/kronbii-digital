#!/bin/bash
# all five, wide and for a phone: ./all.sh <samples a side> <wide height> <phone height> <out folder>
cd "$(dirname "$0")"; mkdir -p "$4"
for n in ahla night medals workshop beirut; do
  case $n in beirut) v=1.32,-.035,-.02;; night) v=1.1,.02,.03;; medals) v=1.02,0,.02;; workshop) v=.98,-.05,.02;; ahla) v=1.38,0,.0;; esac
  ./render.sh $n $(($2*16/9)) $2 $1 "$4/$n.png"
  ./render.sh $n $(($3*93/100)) $3 $1 "$4/$n-tall.png" $v,620
done
