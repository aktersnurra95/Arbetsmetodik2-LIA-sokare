import { getCityCoordinates } from "./cityFilter.js";

export function createInternship(formData, ads) {
  const title = formData.get("title").trim();
  const company = formData.get("company").trim();
  const city = formData.get("city").trim();
  const startDate = formData.get("startDate");
  const endDate = formData.get("endDate");
  const applicationDeadline = formData.get("applicationDeadline");

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  if (end <= start) {
    throw new Error("Slutdatum måste vara efter startdatum.");
  }

  const diffDays = (end - start) / (1000 * 60 * 60 * 24);
  const weeks = Math.max(1, Math.round(diffDays / 7));

  const location = getCityCoordinates(ads, city);

  if (!location) {
    throw new Error("Orten finns inte i annonsdatan.");
  }

  const newInternship = {
    id: Date.now(),
    title: title,
    company: company,
    city: city,
    location: location,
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