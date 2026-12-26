import type { CityManifest } from '../engine/world/format'
export function About({ m }: { m?: CityManifest | null }) {
  const s = m?.stats, n = (v: number) => v.toLocaleString('en')
  const A = ({ h, children }: { h: string; children: string }) => <a className="underline decoration-lotus underline-offset-4" href={h} target="_blank" rel="noreferrer">{children}</a>
  return <div className="space-y-4 text-[16px] leading-relaxed text-sand/90 select-text">
    <h2 className="font-display text-3xl text-sand">What is real here</h2>
    <p><b className="text-sand">Mapped:</b> streets, railways, water, parks, building footprints, landmarks, bus stops, traffic lights and bridge levels, from OpenStreetMap and satellite-traced footprints{m ? `, release ${m.release}` : ''}.</p>
    <p><b className="text-sand">Measured:</b> {s ? `${n(s.h_sat)} of ${n(s.total)} building heights come from Google's ${s.height_year} satellite height map, and ${n(s.h_mapped + s.h_floors)} from the map itself. Tested on buildings of known height, the satellite figure is typically within 2 m for low buildings and 3 m up to five floors. It reads too low above about 60 m. ${n(s.trees_canopy)} trees stand where a 1 m canopy height map shows a crown, and ${n(s.trees_mapped)} are mapped.` : 'building heights from satellite height maps, trees from a 1 m canopy height map.'}</p>
    <p><b className="text-sand">Not measured:</b> {s && s.h_est > 0 ? `${n(s.h_est)} buildings have no usable height, so they are drawn at a typical one for their size. ` : ''}Most road widths are the usual width for the type of road, narrowed to fit between buildings. Ground height comes from a smoothed 30 m elevation model.</p>
    <p><b className="text-sand">Drawn, not photographed:</b> walls, windows, most roof shapes, rooms behind windows, road wear and tree species. {s ? `The map records a wall colour for only ${n(s.wall_mapped)} buildings, so the rest are plain plaster. Roof colour is mapped for ${n(s.roof_mapped)} and read from satellite images for ${n(s.roof_sat)} large ones; other roofs use a typical colour. Shopfronts appear only where a business is mapped.` : ''} This version uses no street photos, so a building's front will not match the real one. Landmark models are hand-made to the mapped outlines. People and weather are simulated, and people can be switched off in Settings.</p>
    <p><b className="text-sand">Coverage:</b> central Colombo, about 6.5 × 6.5 km. Other cities can be seen from above but not yet walked.</p>
    <h3 className="font-display text-2xl text-sand">Sources and licences</h3>
    <ul className="space-y-2">
      <li>© <A h="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</A>, ODbL, through <A h="https://overturemaps.org">Overture Maps Foundation</A>{m ? ` release ${m.release}` : ''}. Building footprints also from Google Open Buildings and Microsoft ML Buildings.</li>
      <li>Shop names: Overture Places (CDLA Permissive 2.0). Places may have moved or closed.</li>
      <li>Building heights: <A h="https://sites.research.google/gr/open-buildings/temporal/">Google Open Buildings 2.5D Temporal</A> (CC BY 4.0). Trees: <A h="https://registry.opendata.aws/dataforgood-fb-forests/">Global Canopy Height</A>, Meta and World Resources Institute (CC BY 4.0).</li>
      <li>People and motion capture: <A h="https://github.com/microsoft/Microsoft-Rocketbox">Microsoft Rocketbox</A> (MIT). Jump: CMU Graphics Lab Motion Capture Database, created with funding from NSF EIA-0196217.</li>
      <li>Contains modified Copernicus Sentinel data 2025–2026.</li>
      <li>Elevation: <A h="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Terrain Tiles</A> on AWS, including SRTM data courtesy of the U.S. Geological Survey.</li>
      <li>Rendering: three.js and CesiumJS.</li>
    </ul>
  </div>
}
