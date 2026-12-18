import { getCityCoordinates } from "./cityFilter.js";

export function createInternship(formData, ads) {
  const title = formData.get("title").trim();
  const company = formData.get("company").trim();
  const city = formData.get("city").trim();
  const applicationDeadline = formData.get("applicationDeadline");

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
    weeks: 0,
    startDate: "",
    applicationDeadline: applicationDeadline,
    postedDate: new Date().toISOString().split("T")[0],
    contact: {
      name: formData.get("contactName").trim(),
      email: formData.get("contactEmail").trim()
    }
  };

  return newInternship;
}