export function createFavoriteButton(id) {
  return `
        <button
            class="favorite-btn"
            data-id="${id}">
            ❤️ Favorit
        </button>
    `;
}
