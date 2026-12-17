export function filterByRemote(ads, selection) {
  if (selection === "") {
    return ads;
  }

  return ads.filter(ad => {
    return ad.remote.toString() === selection;
  });
}