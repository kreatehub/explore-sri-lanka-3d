# Architecture

```
pipeline/ (Python, offline)      src/ (browser)
Overture + elevation + imagery   globe/   CesiumJS island view, city selection
  -> build_city.py               engine/  Three.js game
  -> public/world/<city>/          world/   streaming, meshing, materials, sky, collision
data/landmarks.json                player/  input, controller, camera, avatar
                                 services/ catalog (Supabase or bundled), progress
                                 ui/      React screens
```

**Two renderers, one at a time.** CesiumJS handles the island at geographic scale. Three.js runs the street-level game in a flat local frame. Only one is alive at once, so they never compete for the GPU.

**The player does not know the renderer.** `PlayerController` talks to `WorldQuery` (`groundAt`, `resolve`, `cast`) in `engine/world/World.ts`. A different geographic source, such as Cesium 3D Tiles, replaces the world by implementing those three methods.

**Coordinates.** One unit is one metre. `x` is east, `z` is south, `y` is height above sea level. `engine/geo.ts` converts using the origin in `city.json`.

**Tiles.** The city is cut into 500 m gzip tiles. A worker decodes and meshes them; each becomes a few draw calls through texture arrays. Distant districts are drawn as simple boxes from `far.bin`. Trees, lamps and vehicles are instanced.

**Landmarks.** `data/landmarks.json` names the map feature. The pipeline resolves the position and outline from that feature and fails if it is missing. `engine/landmarks/index.ts` holds the hand-made models, fitted to those outlines.

**People.** `engine/people/library.ts` loads rigged glTF people and motion clips. `Rig` blends captured gaits by speed, sharing one phase that advances with distance, so feet do not slide. It then plants the feet on kerbs, turns the head and blinks. `Crowd.ts` walks people along mapped streets.

**Quality.** Low, Medium and High change resolution, view distance, shadows, grass, people and texture size (`engine/settings.ts`).
