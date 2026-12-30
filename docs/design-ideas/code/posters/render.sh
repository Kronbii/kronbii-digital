#!/bin/bash
# one poster: ./render.sh <scene> <width> <height> <samples a side> <out.png> [zoom,dx,dy,grains]
# PLAYWRIGHT is the path of a playwright-core, if there is none here
exec node "$(dirname "$0")/render.cjs" "$@"
