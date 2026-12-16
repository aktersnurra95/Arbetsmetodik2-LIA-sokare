export function getUniqueCities(ads) {
  const cities = ads.map((ad) => ad.city);
  const uniqueCities = [...new Set(cities)];

  uniqueCities.sort();
  return uniqueCities;
}

export function getCityCoordinates(ads, selectedCity) {
  const getCity = ads.find((ad) => ad.city === selectedCity);

  if (!getCity) {
    return null;
  }

  return getCity.location;
}

export function filterByCity(ads, selectedCity) {
  if (selectedCity === "") {
    return ads;
  }

  return ads.filter((ad) => {
    return ad.remote || ad.city === selectedCity;
  });
}
