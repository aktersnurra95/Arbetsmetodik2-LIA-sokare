export function createInternshipForm() {
  return `
        <details class="add-internship" hidden>
            <summary> Lägg till egen LIA-annons</summary>

            <form id="add-internship-form">

                <label for="internship-title">Titel:</label>
                <input
                    type="text"
                    id="internship-title"
                    name="title"
                    required
                >

                <label for="internship-company">Företag:</label>
                <input
                    type="text"
                    id="internship-company"
                    name="company"
                    required
                >

                <label for="internship-city">Ort:</label>
                <input
                    type="text"
                    id="internship-city"
                    name="city"
                    required
                >

                <label for="internship-start-date">Startdatum:</label>
                <input
                    type="date"
                    id="internship-start-date"
                    name="startDate"
                    required
                >

                <label for="internship-end-date">Slutdatum:</label>
                <input
                    type="date"
                    id="internship-end-date"
                    name="endDate"
                    required
                >

                <label for="internship-deadline">Sista ansökningsdag:</label>
                <input
                    type="date"
                    id="internship-deadline"
                    name="applicationDeadline"
                    required
                >
                <label for="internship-contact-name">Kontaktperson:</label>
<input
    type="text"
    id="internship-contact-name"
    name="contactName"
    required
>

<label for="internship-contact-email">E-postadress:</label>
<input
    type="email"
    id="internship-contact-email"
    name="contactEmail"
    required
>

                <button type="submit">
                    Lägg till annons
                </button>

            </form>
        </details>
    `;
}