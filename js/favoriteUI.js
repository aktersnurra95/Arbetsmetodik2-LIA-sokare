import { isFavorite } from "./favoriteFunctions.js";

export function createFavoriteButton(id) {
  return `
        <button
            class="favorite-btn"
            data-id="${id}">
            ${isFavorite(id) ? "💖 Favorit" : "🤍 Favorit"}
        </button>
    `;
}