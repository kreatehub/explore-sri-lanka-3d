/** WGS84 <-> local metres. x = east, z = south, y = up. Constants come from the city manifest so
 *  the browser uses exactly the projection the data pipeline used. */
export interface Origin { lon: number; lat: number; mPerLon: number; mPerLat: number }
export const toLocal = (o: Origin, lon: number, lat: number) => ({ x: (lon - o.lon) * o.mPerLon, z: (o.lat - lat) * o.mPerLat })
export const toGeo = (o: Origin, x: number, z: number) => ({ lon: o.lon + x / o.mPerLon, lat: o.lat - z / o.mPerLat })
export const formatGeo = (lat: number, lon: number) => `${Math.abs(lat).toFixed(5)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(5)}° ${lon >= 0 ? 'E' : 'W'}`
