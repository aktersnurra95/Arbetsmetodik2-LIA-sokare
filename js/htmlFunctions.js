export function printAds(adsArray) {
  let html = adsArray.map(({ id, title, company, city, location, remote, technologies, description, weeks, startDate, applicationDeadline, postedDate, contact }) => {
    return `
    <article class="internship-card">
          <h2>${title}</h2>
          <p><strong>${company}</strong> — ${city}${remote ? " (Distans)" : ""}</p>
          <p>${description}</p>
          <p><strong>Tekniker:</strong> ${technologies.join(", ")}</p>
          <p><strong>Omfattning:</strong> ${weeks} veckor | <strong>Sista ansökningsdag:</strong> ${applicationDeadline}</p>
          <p><strong>Kontakt:</strong> ${contact.name} (${contact.email})</p>
        </article>
    `;
  }).join('');
  document.querySelector('.ads-container').innerHTML = html;
}