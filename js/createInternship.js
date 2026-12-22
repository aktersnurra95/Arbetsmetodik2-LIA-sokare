import { getLocationByCitySearch } from "./citySearch.js";

export async function createInternship(formData) {
  const title = formData.get("title").trim();
  const company = formData.get("company").trim();
  const city = formData.get("city").trim();
  const startDate = formData.get("startDate");
  const endDate = formData.get("endDate");
  const applicationDeadline = formData.get("applicationDeadline");

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const deadline = new Date(`${applicationDeadline}T00:00:00`);

  if (end <= start) {
    throw new Error("Slutdatum måste vara efter startdatum.");
  }

  if (deadline > start) {
    throw new Error("Sista ansökningsdag kan inte vara efter startdatum.");
  }

  const diffDays = (end - start) / (1000 * 60 * 60 * 24);
  const weeks = Math.max(1, Math.round(diffDays / 7));

  const location = await getLocationByCitySearch(city);

  if (!location) {
    throw new Error("Orten hittades inte.");
  }

  const newInternship = {
    id: Date.now(),
    title: title,
    company: company,
    city: city.toLowerCase() == location.city.toLowerCase() ? location.city : `${location.city} (${city})`,
    location: { lat: location.lat, lng: location.lng },
    remote: false,
    technologies: [],
    description: "",
    weeks: weeks,
    startDate: startDate,
    applicationDeadline: applicationDeadline,
    postedDate: new Date().toISOString().split("T")[0],
    contact: {
      name: formData.get("contactName").trim(),
      email: formData.get("contactEmail").trim()
    }
  };

  return newInternship;
}