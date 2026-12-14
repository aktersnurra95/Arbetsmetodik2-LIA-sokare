const internshipsData = await fetchData('./data/internships.json');
const documentBody = document.body;

async function fetchData(location) {
  try {
    const response = await fetch(location);
    if (!response.ok) {
      throw new Error(response.status);
    }
    return await response.json();
  }
  catch (error) {
    throw new Error(error);
  }
}

console.log('Imported data:', internshipsData);

//temporarily display all object in DOM
internshipsData.forEach(item => {
  const p = document.createElement('p');
  p.textContent = Object.entries(item).map(([key, value]) => `${key}: ${value}`).join('\r\n');
  documentBody.append(p);
});


function distanceInKm(from, to) {
  const earthRadiusKm = 6371;
  const toRadians = degrees => degrees * Math.PI / 180;
  const deltaLat = toRadians(to.lat - from.lat);
  const deltaLng = toRadians(to.lng - from.lng);
  const a = Math.sin(deltaLat / 2) ** 2
    + Math.cos(toRadians(from.lat)) * Math.cos(toRadians(to.lat)) * Math.sin(deltaLng / 2) ** 2;
  return 2 * earthRadiusKm * Math.asin(Math.sqrt(a));
}

function filterByMaxDistance(ads, fromCoords) {
  const maxKm = Number(document.querySelector("#maxDistanceInput")?.value);
  if (!maxKm || !fromCoords) return ads;
  return ads.filter(ad => ad.location && distanceInKm(fromCoords, ad.location) <= maxKm);
}