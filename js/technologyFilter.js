export function getUniqueTechnologies(ads, technologyFilterInput) {
  const technologies = ads.flatMap(ad => ad.technologies);
  const uniqueTechnologies = [...new Set(technologies)];

  uniqueTechnologies.sort();

  generateOptions(uniqueTechnologies, technologyFilterInput);
}

function generateOptions(technologies, technologyFilterInput) {
  technologies.forEach(technology => {
    const option = document.createElement("option");

    option.textContent = technology;
    option.value = technology;

    technologyFilterInput.appendChild(option);
  });
}

export function filterByTechnology(ads, selectedTechnology) {
  if (selectedTechnology === "") {
    return ads;
  }

  return ads.filter(ad => {
    return ad.technologies.includes(selectedTechnology);
  });
}