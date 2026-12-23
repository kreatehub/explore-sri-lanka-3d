# Explore Sri Lanka 3D

Free-roam 3D exploration of Sri Lanka in the browser. Central Colombo is walkable; Galle, Kandy, Nuwara Eliya, Jaffna and Trincomalee can be seen from above on the island globe.

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # unit tests, against the real world tiles
npm run validate   # landmark data checks
npm run build      # type check and production build in dist/
```

No API key is needed. `.env.example` lists the optional ones.

- [Architecture](docs/architecture.md): how the parts fit, and how to replace one
- [Data and licences](docs/data.md): sources, accuracy, attribution
- [Adding a city](docs/adding-a-city.md)
- [Deployment](docs/deployment.md): Vercel and Supabase

## Lights of Colombo

The game inside the city. The power is out; run real Colombo streets with a lantern, light the way, call people into your parade, burn off the shadows and switch each of the nine landmarks back on.

- Run with WASD, `Q` calls people, `E` flashes shadows away, `Space` jumps. On a phone: stick, Call, Flash, Jump.
- Routes follow mapped streets and are made by `python pipeline/build_lantern.py colombo`. The power cut, people, lanterns and shadows are game fiction.
- `node scripts/play-levels.mjs` has a bot play all nine levels through the real walls, with the dev server running.

## Controls

WASD walk, Shift run, Space jump, mouse look, wheel zoom, E landmark information, F first or third person, 1 wave, 2 photo, 3 phone, 4 dance, M map, Esc menu. Touch: left stick, drag to look, on-screen buttons.
