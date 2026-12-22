const STORAGE_KEY = "customInternships";

export function getCustomInternships() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Could not load custom internships:", error);
    return [];
  }
}

export function saveCustomInternship(internship) {
  const internships = getCustomInternships();

  internships.push(internship);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(internships)
  );
}
export function removeCustomInternship(id) {
  const internships = getCustomInternships();

  const updatedInternships = internships.filter(
    internship => internship.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedInternships)
  );
}