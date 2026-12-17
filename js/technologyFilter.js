function getUniqueTechnologies(ads) {
  const technologies = ads.flatMap(ad => ad.technologies);
  const uniqueTechnologies = [...new Set(technologies)];

  uniqueTechnologies.sort();

  return uniqueTechnologies;
}

export function generateTechnologiesOptions(ads, technologyFilterInput) {
  const technologies = getUniqueTechnologies(ads);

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