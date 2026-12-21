import { getCustomInternships } from "./internshipStorage.js";
import { createFavoriteButton } from "./favoriteUI.js";

export function printAds(adsArray, adsElement) {
  const customIds = new Set(
    getCustomInternships().map(ad => ad.id)
  );
  if (adsArray.length == 0) {
    adsElement.innerHTML = `<p class="no-results">Inga resultat</p>`;
  }
  else {
    let html = adsArray.map(({ id, title, company, city, location, remote, technologies, description, weeks, startDate, applicationDeadline, postedDate, contact }) => {
      return `
    <article class="internship-card${customIds.has(id) ? ' custom-ad' : ''}">
      ${customIds.has(id) ? '<span class="custom-badge">Egen annons</span>' : ""}
      <h2>${title}</h2>
      <p><strong>${company}</strong> — ${city}${remote ? " (Distans)" : ""}</p>
      <p>${description}</p>
      ${technologies.length > 0
          ? `<p><strong>Tekniker:</strong> ${technologies.join(", ")}</p>`
          : ""
        }

${startDate || weeks > 0
          ? `<p>
        ${startDate ? `<strong>Startdatum:</strong> ${startDate}` : ""}
        ${weeks > 0 ? `<strong>Längd:</strong> ${weeks} veckor` : ""}
       </p>`
          : ""
        }
      <p><strong>Sista ansökningsdag:</strong> ${applicationDeadline}</p>
      <p><strong>Kontakt:</strong> ${contact.name} (<a href="mailto:${contact.email}">${contact.email}</a>)</p>
      ${createFavoriteButton(id)}
      ${customIds.has(id)
          ? `<button type="button" class="delete-custom-btn" data-id="${id}">
           Ta bort annons
       </button>`
          : ""}
    </article>
    `;
    }).join('');
    adsElement.innerHTML = html;
  }
}

export function printFilteredCount(filteredAds, countElement) {
  countElement.innerHTML = `${filteredAds.length} resultat`;
}