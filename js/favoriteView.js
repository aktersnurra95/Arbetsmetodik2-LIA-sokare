import { getFavorites } from "./favoriteFunctions.js";

export function getFavoriteAds(allAds) {
  const favoriteIds = getFavorites();

  return allAds.filter((ad) =>
    favoriteIds.includes(ad.id)
  );
}