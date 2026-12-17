import { createFavoriteButton } from "./favoriteUI.js";

export function printAds(adsArray, adsElement) {
  if (adsArray.length == 0) {
    adsElement.innerHTML = `<p class="no-results">Inga resultat</p>`;
  }
  else {
    let html = adsArray.map(({ id, title, company, city, location, remote, technologies, description, weeks, startDate, applicationDeadline, postedDate, contact }) => {
      return `
    <article class="internship-card">
      <h2>${title}</h2>
      <p><strong>${company}</strong> — ${city}${remote ? " (Distans)" : ""}</p>
      <p>${description}</p>
      <p><strong>Tekniker:</strong> ${technologies.join(", ")}</p>
      <p><strong>Startdatum:</strong> ${startDate} | <strong>Längd:</strong> ${weeks} veckor</p>
      <p><strong>Sista ansökningsdag:</strong> ${applicationDeadline}</p>
      <p><strong>Kontakt:</strong> ${contact.name} (<a href="mailto:${contact.email}">${contact.email}</a>)</p>
      ${createFavoriteButton(id)}
    </article>
    `;
    }).join('');
    adsElement.innerHTML = html;
  }
}

export function printFilteredCount(filteredAds, countElement) {
  countElement.innerHTML = `${filteredAds.length} resultat`;
}