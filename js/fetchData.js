export async function fetchData(location) {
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