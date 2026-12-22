function getUniqueTechnologies(ads) {
  const technologies = ads.flatMap((ad) => ad.technologies);
  const uniqueTechnologies = [...new Set(technologies)];

  uniqueTechnologies.sort();

  return uniqueTechnologies;
}

export function generateTechnologiesOptions(ads, technologyFilterInput) {
  const technologies = getUniqueTechnologies(ads);

  technologyFilterInput.innerHTML = "";

  technologies.forEach((technology) => {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.value = technology;

    label.classList.add("technology-option");

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(technology));

    technologyFilterInput.appendChild(label);
  });
}

export function filterByTechnology(ads, selectedTechnologies) {
  if (selectedTechnologies.length === 0) {
    return ads;
  }

  return ads.filter((ad) => {
    return selectedTechnologies.some((technology) => {
      return ad.technologies.includes(technology);
    });
  });
}

export function renderSelectedTechnologies(technologies, container) {
  container.innerHTML = "";

  technologies.forEach(technology => {
    const tag = document.createElement("button");

    tag.type = "button";
    tag.classList.add("technology-tag");
    tag.textContent = `${technology} ×`;
    tag.title = `Ta bort ${technology}`;
    tag.dataset.technology = technology;

    container.appendChild(tag);
  });
}