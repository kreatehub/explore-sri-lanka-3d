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

## Seasons

Christmas, Vesak, Poya or Everyday, each by day or night, in both the game and free walking. December opens in Christmas and the week around 20 May 2027 in Vesak; anyone can switch. The decorations are ours and are not a survey of real ones; Everyday shows the mapped city with nothing added.

- Share a mood by link: `?season=christmas&time=night`, `?season=vesak`, `?season=poya`.
- Season, then Make a postcard, turns the view into a picture to save or share.
- Ready pictures and a short film are in [`promo/`](promo). `scripts/promo.mjs` renders the footage from the game.
- Carols are played by a small synthesiser from tunes in the public domain.

## Games

Every game and every place is open from the first screen, by day or by night. Lights of Colombo is about a power cut, so it is night only.

Each season has its own game, with its own rules by day and by night. All of them run on real streets.

| Season | Game | What you do |
| --- | --- | --- |
| Christmas | Santa's Tuk-Tuk | Drive the presents and throw one to every glowing door before midnight. By day, throw them to people who wave. Six places, each ending at a real church. |
| Vesak | Vesak Dansala | Run a free food stall. Every guest served lights more of the pandal. Six real places. |
| Poya | Full Moon Walk | Carry one flame to the temple and shield it from the wind. By day, carry water to the Bo tree. Six real temples. |
| Everyday, day | Tuk-Tuk Taxi | Pick people up and take them to real landmarks in time. Six shifts. |
| Everyday, night | Lights of Colombo | The power is out. Lead a lantern parade and switch nine landmarks back on. |

- Streets, landmarks, churches and temples come from the map. The tuk-tuks, presents, stalls, trees at the finish, guests, passengers and fares are made for the games.
- Places are made by `python pipeline/build_games.py colombo`, then `node scripts/place-sites.mjs` finds open ground for the stalls and Bo trees. Lights of Colombo uses `python pipeline/build_lantern.py colombo`.
- `src/engine/render/Post.ts` is the picture pipeline: glow, contact shadows, sun rays, street reflections and colour. Slow devices drop effects one at a time. `src/engine/people/Walkers.ts` draws the busy pavements.
- `node scripts/play-games.mjs santa 20.6` and `node scripts/play-levels.mjs` have a bot play them to the end, with the dev server running.

## Controls

WASD walk, Shift run, Space jump, mouse look, wheel zoom, E landmark information, F first or third person, 1 wave, 2 photo, 3 phone, 4 dance, M map, Esc menu. Touch: left stick, drag to look, on-screen buttons.
