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

export function generateCityOptions(ads, locationFilterInput) {
  const cities = getUniqueCities(ads);

  locationFilterInput.innerHTML = "";

  cities.forEach((city) => {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.value = city;

    label.classList.add("city-option");

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(city));

    locationFilterInput.appendChild(label);
  });
}

export function filterByCity(ads, selectedCities) {
  if (selectedCities.length === 0) {
    return ads;
  }

  return ads.filter((ad) => {
    return ad.remote || selectedCities.includes(ad.city);
  });
}

export function renderSelectedCities(cities, container) {
  container.innerHTML = "";

  cities.forEach((city) => {
    const tag = document.createElement("button");

    tag.type = "button";
    tag.classList.add("city-tag");
    tag.textContent = `${city} ×`;
    tag.title = `Ta bort ${city}`;
    tag.dataset.city = city;

    container.appendChild(tag);
  });
}
