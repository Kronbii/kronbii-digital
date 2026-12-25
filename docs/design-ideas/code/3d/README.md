# 3D pictures and films, made by script

Each picture is one Python file for Blender (5.1, Cycles on the processor). The
file describes the objects in millimetres, and `studio.py` holds what they share:
materials, simple solids, the light, the camera, and a `run()` that renders one
still or a whole film. A film carries on from the last finished frame.

- `engine/`: a four-cylinder engine cut open. `data.json` holds the piston,
  valves, burn and gas temperature at every degree, from
  [the simulator](https://github.com/Kronbii/ICE-matlab-simulator).
- `rig/`: the drone bootcamp's bench rig. Wants the STL parts of
  [its repository](https://github.com/Kronbii/drone-control-bootcamp) in
  `rig/stl/`. It renders with a clear background; `GROUND=1` renders the
  backdrop alone, to lay under it.
- `tracker/`: the star tracker under a turning sky. Wants its printed parts in
  `tracker/stl/`, cut from [its CAD](https://github.com/Kronbii/star-tracker)
  with `parts.scad`.
- `cnrs/cedar.py`: a cedar with the flag and a weather station, in wind.
- `cnrs/gear.py`: the equipment. `A=case` packs it in a field case, `laid` lays it
  out, `wired` plugs it into a circuit board shaped like the flag's cedar,
  `board` lays that board beside it, and `sprig` adds a branch of cedar, its cone
  and the flag as a patch (the one on the site). It also wants `quad.blend`, my quad's model, which is
  not kept here.
- `cnrs/cedar_shape.py`: the outline of an old cedar of Lebanon, flat on top and
  widest in the middle. `cnrs/cedar_board.py` cuts the board from it and routes
  its copper, contacts to branches, with no lane crossing another.
- `cnrs/kit.py`, `cnrs/objects.py`: the ones turned down.
- `cnrs/flag.py`: the flag, drawn to the constitution's proportions with that
  cedar. Run it before the pictures that show the flag: it writes `flag.png`.

```bash
PYTHONPATH=. blender -b --factory-startup -P engine/engine.py -- still 10 engine.png 960x600 32
```

```bash
PYTHONPATH=. blender -b --factory-startup -P engine/engine.py -- film "$PWD/film" 960x600 32
```
