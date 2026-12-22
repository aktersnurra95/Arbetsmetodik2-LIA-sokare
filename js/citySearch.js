export async function getLocationByCitySearch(searchQuery) {
  let result;
  try {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchQuery)}&count=1&language=en&format=json&countryCode=SE`);
    if (!response.ok) {
      throw new Error(`Sökningen misslyckades. Status: ${response.status}`);
    }
    result = await response.json();
  }
  catch (error) {
    //errorElement.innerHTML = error;
    throw error;
  }

  if (Object.hasOwn(result, "results") && result.results.length > 0) {
    const { name, latitude, longitude } = result.results[0];
    const location = { city: name, lat: latitude, lng: longitude };
    return location;
  }
  else {
    return false;
  }
}