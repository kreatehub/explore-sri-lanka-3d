# Adding a city

1. Add its bounds and origin to `pipeline/cities.json`. Keep the first area near 4 × 4 km.
2. Set up Python: `pip install -r pipeline/requirements.txt`.
3. Run `python pipeline/fetch_overture.py <city>`, `python pipeline/fetch_imagery.py`, `python pipeline/fetch_measured.py <city>`, `python pipeline/fetch_roofs.py <city>`, then `python pipeline/build_city.py <city>`.
4. Add landmarks to `data/landmarks.json` with their OpenStreetMap ids, and models in `src/engine/landmarks/index.ts`.
5. In `src/data/cities.ts` set `available_status: 'playable'` and a `spawn`.
6. Run `npm run validate`, `npm run seed` and `npm test`.

Building styles in `build_city.py` are tuned for Colombo. Kandy and Nuwara Eliya need steeper terrain handling and hill housing before they will look right.

`fetch_imagery.py` still names Colombo for the play-area elevation; change that line for the new city.

## People

`pipeline/people.json` lists the cast. To rebuild, download the matching folders from the Microsoft Rocketbox repository and `16_01.bvh` from the CMU database, then run `python pipeline/people_textures.py <Assets>` and `node pipeline/build_people.mjs <Assets> <bvh folder>`.
