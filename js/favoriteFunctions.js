export function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || [];
}

export function saveFavorites(favorites) {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

export function addFavorite(id) {
  const favorites = getFavorites();

  if (!favorites.includes(id)) {
    favorites.push(id);
    saveFavorites(favorites);
  }
}

export function removeFavorite(id) {
  const favorites = getFavorites().filter(
    favoriteId => favoriteId !== id
  );

  saveFavorites(favorites);
}
export function isFavorite(id) {
  const favorites = getFavorites();

  return favorites.includes(id);
}