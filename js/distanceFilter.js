export function distanceInKm(from, to) {
  const earthRadiusKm = 6371;
  const toRadians = degrees => degrees * Math.PI / 180;
  const deltaLat = toRadians(to.lat - from.lat);
  const deltaLng = toRadians(to.lng - from.lng);
  const a = Math.sin(deltaLat / 2) ** 2
    + Math.cos(toRadians(from.lat)) * Math.cos(toRadians(to.lat)) * Math.sin(deltaLng / 2) ** 2;
  return 2 * earthRadiusKm * Math.asin(Math.sqrt(a));
}

export function filterByMaxDistance(ads, fromCoords) {
  let maxKm = Number(document.querySelector("#max-distance-input")?.value);
  maxKm = maxKm == 0 ? 1 : maxKm;
  if (!maxKm || !fromCoords) return ads;
  return ads.filter(ad => ad.remote || (ad.location && distanceInKm(fromCoords, ad.location) <= maxKm));
}