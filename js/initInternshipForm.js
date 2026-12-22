import { saveCustomInternship } from "./internshipStorage.js";
import { createInternshipForm } from "./addInternshipForm.js";
import { createInternship } from "./createInternship.js";

// Display the form above the ads
const adsContainer = document.querySelector(".ads-container");

adsContainer.insertAdjacentHTML(
  "beforebegin",
  createInternshipForm()
);

// Handle form submission
document
  .querySelector("#add-internship-form")
  .addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    try {
      const newInternship = await createInternship(formData);

      saveCustomInternship(newInternship);

      window.dispatchEvent(
        new CustomEvent("custom-internship-added", {
          detail: newInternship
        })
      );

      console.log("Sparad annons:", newInternship);
    }
    catch (error) {
      alert(error.message);
    }
  });
