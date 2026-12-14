export async function fetchData(location, errorElement) {
  try {
    const response = await fetch(location);
    if (!response.ok) {
      throw new Error(`Hämtning av data misslyckades. Status: ${response.status}`);
    }
    return await response.json();
  }
  catch (error) {
    errorElement.innerHTML = error;
    throw error;
  }
}