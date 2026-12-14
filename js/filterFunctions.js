export function filterActiveAds(ads) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return ads.filter(ad => {
    const deadline = new Date(ad.applicationDeadline + "T00:00:00");

    return deadline >= today;
  });
}

export function getUniqueTechnologies(ads) {
  const technologies = ads.flatMap(ad => ad.technologies);
  const uniqueTechnologies = [...new Set(technologies)];

  uniqueTechnologies.sort();

  return uniqueTechnologies;
}

export function filterByTechnology(ads, selectedTechnology) {
  if (selectedTechnology === "") {
    return ads;
  }

  return ads.filter(ad => {
    return ad.technologies.includes(selectedTechnology);
  });
}