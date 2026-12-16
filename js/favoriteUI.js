import { isFavorite } from "./favoriteFunctions.js";

export function createFavoriteButton(id) {
  return `
    <button class="favorite-btn" data-id="${id}">
      ${isFavorite(id) ? '<span class="icon-filled-heart" aria-hidden="true" title="Ta bort från favoriter"></span>' : '<span class="icon-empty-heart" aria-hidden="true" title="Lägg till i favoriter"></span>'}
    </button>
    `;
}