import {
  getCustomInternships,
  removeCustomInternship,
} from "./internshipStorage.js";
import {
  addFavorite,
  removeFavorite,
  isFavorite,
} from "./favoriteFunctions.js";
import { getFavoriteAds } from "./favoriteView.js";
import { fetchData } from "./fetchData.js";
import { printAds, printFilteredCount } from "./htmlFunctions.js";
import { filterActiveAds } from "./activeAdsFilter.js";
import {
  generateTechnologiesOptions,
  filterByTechnology,
  renderSelectedTechnologies,
} from "./technologyFilter.js";
import { filterByMaxDistance } from "./distanceFilter.js";
import {
  generateCityOptions,
  filterByCity,
  renderSelectedCities,
} from "./cityFilter.js";
import { filterByRemote } from "./remoteFilter.js";
import { getLocationByCitySearch } from "./citySearch.js";

//Get our containers from DOM
const filtersContainer = document.querySelector(".filters-container");
const adsContainer = document.querySelector(".ads-container");
const filterCount = document.querySelector(".filter-count");

//Get our inputs from DOM | REMOVE ANY UNUSED VARIABLES LATER
const technologyFilterInput = document.querySelector(
  "#technology-filter-input",
);
const locationFilterInput = document.querySelector("#location-filter-input");
const remoteFilterInput = document.querySelector("#remote-filter-input");
const maxDistanceFilterInput = document.querySelector("#max-distance-input");
const maxDistanceFilterResetButton = document.querySelector(
  "#max-distance-reset-btn",
);
const showInactiveInput = document.querySelector("#show-inactive-input");
const searchInput = document.querySelector("#search-input");
const selectedTechnologiesContainer = document.querySelector(
  "#selected-technologies",
);
const technologyDropdownButton = document.querySelector(
  "#technology-dropdown-btn",
);
const selectedCitiesContainer = document.querySelector("#selected-cities");
const locationDropdownButton = document.querySelector("#location-dropdown-btn");

//Store values so we dont have to run functions on every filter run
//Store whether you are in the favorites view or not
let favoritesView = false;
let foundCity;
const selectedTechnologies = [];
const selectedCities = [];

//Fetch ads data from file/url and display errors in ads-container
const fetchedAds = await fetchData("./data/internships.json", adsContainer);

const customAds = getCustomInternships();

const internshipsAds = [...customAds, ...fetchedAds];

generateTechnologiesOptions(internshipsAds, technologyFilterInput);
generateCityOptions(internshipsAds, locationFilterInput);

//Assign filtered data to the following array.
//It gets rendered by the printAds function
let filteredAds = filterActiveAds(internshipsAds);

//Print ads to DOM intially
printAds(filteredAds, adsContainer);
printFilteredCount(filteredAds, filterCount);

//Load filters and filters ads on page load
loadFilters();
filterAds();

// Update the ad list when a custom internship is added
window.addEventListener("custom-internship-added", (event) => {
  internshipsAds.unshift(event.detail);

  filterAds();
});

//Eventlisteners
technologyDropdownButton.addEventListener("click", () => {
  technologyFilterInput.hidden = !technologyFilterInput.hidden;

  technologyDropdownButton.setAttribute(
    "aria-expanded",
    String(!technologyFilterInput.hidden),
  );
});

locationDropdownButton.addEventListener("click", () => {
  locationFilterInput.hidden = !locationFilterInput.hidden;

  locationDropdownButton.setAttribute(
    "aria-expanded",
    String(!locationFilterInput.hidden),
  );
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".technology-dropdown")) {
    technologyFilterInput.hidden = true;

    technologyDropdownButton.setAttribute("aria-expanded", "false");
  }

  if (!event.target.closest(".city-dropdown")) {
    locationFilterInput.hidden = true;

    locationDropdownButton.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!technologyFilterInput.hidden) {
      technologyFilterInput.hidden = true;
      technologyDropdownButton.setAttribute("aria-expanded", "false");
      technologyDropdownButton.focus();
    }

    if (!locationFilterInput.hidden) {
      locationFilterInput.hidden = true;
      locationDropdownButton.setAttribute("aria-expanded", "false");
      locationDropdownButton.focus();
    }
  }
});

selectedTechnologiesContainer.addEventListener("click", (event) => {
  const tag = event.target.closest(".technology-tag");

  if (!tag) return;

  const technology = tag.dataset.technology;
  const index = selectedTechnologies.indexOf(technology);

  if (index !== -1) {
    selectedTechnologies.splice(index, 1);
  }

  updateTechnologySelection();
  filterAds();
});

selectedCitiesContainer.addEventListener("click", (event) => {
  const tag = event.target.closest(".city-tag");

  if (!tag) return;

  const city = tag.dataset.city;
  const index = selectedCities.indexOf(city);

  if (index !== -1) {
    selectedCities.splice(index, 1);
  }

  updateCitySelection();
  filterAds();
});

//Add filterAds() to all buttons/eventlisteners to update results on change

//Add class 'active' to the filter container on a value change
filtersContainer.addEventListener("change", async (event) => {
  event.target.parentElement.classList.add("active");

  if (technologyFilterInput.contains(event.target)) {
    const technology = event.target.value;

    if (event.target.checked) {
      if (!selectedTechnologies.includes(technology)) {
        selectedTechnologies.push(technology);
      }
    } else {
      const index = selectedTechnologies.indexOf(technology);

      if (index !== -1) {
        selectedTechnologies.splice(index, 1);
      }
    }

    updateTechnologySelection();
  }

  if (locationFilterInput.contains(event.target)) {
    const city = event.target.value;

    if (event.target.checked) {
      if (!selectedCities.includes(city)) {
        selectedCities.push(city);
      }
    } else {
      const index = selectedCities.indexOf(city);

      if (index !== -1) {
        selectedCities.splice(index, 1);
      }
    }

    updateCitySelection();
  }

  if (event.target.id == "search-input") {
    if (searchInput.value != "") {
      foundCity = await getLocationByCitySearch(searchInput.value);
      if (!foundCity) {
        searchInput.value = "";
        searchInput.placeholder = "Orten hittades inte";
      } else {
        searchInput.value = foundCity.city;
        searchInput.placeholder = foundCity.city;
      }
      //Enable maxavstånd input
      maxDistanceFilterInput.disabled = false;
    }
  }

  filterAds();
});

//Global listener for clicks on filters, check for ID of button and do something
filtersContainer.addEventListener("click", (event) => {
  const element = event.target;
  const id = element.id;

  if (
    id === "technology-dropdown-btn" ||
    id === "location-dropdown-btn" ||
    element.closest("#selected-technologies") ||
    element.closest("#selected-cities")
  ) {
    return;
  }

  if (element.nodeName == "BUTTON" && id != "show-favorites-btn") {
    switch (id) {
      case "technology-filter-reset-btn":
        selectedTechnologies.length = 0;
        updateTechnologySelection();
        break;

      case "location-filter-reset-btn":
        selectedCities.length = 0;
        updateCitySelection();
        break;

      case "max-distance-reset-btn":
      case "remote-filter-reset-btn":
        element.parentElement.classList.remove("active");
        element.previousElementSibling.value = "";
        break;

      case "search-reset-btn":
        element.parentElement.classList.remove("active");
        searchInput.value = "";
        searchInput.placeholder = "";
        foundCity = undefined;
        //Disable and reset maxavstånd input
        maxDistanceFilterInput.disabled = true;
        maxDistanceFilterInput.parentElement.classList.remove("active");
        maxDistanceFilterInput.value = "";
        break;

      case "show-inactive-reset-btn":
        element.parentElement.classList.remove("active");
        element.previousElementSibling.checked = false;
        break;

      case "reset-filter-btn":
        selectedTechnologies.length = 0;
        updateTechnologySelection();
        selectedCities.length = 0;
        updateCitySelection();

        filtersContainer.querySelectorAll("select, input").forEach((input) => {
          if (input.type === "checkbox") {
            input.checked = false;
          } else {
            input.value = "";
          }
          maxDistanceFilterInput.disabled = true;
          input.parentElement.classList.remove("active");
          searchInput.value = "";
          searchInput.placeholder = "";
          foundCity = undefined;
        });
        break;
    }
    filterAds();
  } else if (id == "show-favorites-btn") {
    if (!favoritesView) {
      const favoriteAds = getFavoriteAds(internshipsAds);
      printAds(favoriteAds, adsContainer);
      printFilteredCount(favoriteAds, filterCount);
      favoritesView = true;
    } else {
      printAds(filteredAds, adsContainer);
      printFilteredCount(filteredAds, filterCount);
      favoritesView = false;
    }
  }
});
// Remove a custom internship
adsContainer.addEventListener("click", async (event) => {
  const button = event.target.closest(".delete-custom-btn");

  if (!button) return;

  const id = Number(button.dataset.id);

  // Only allow removing custom internships
  if (!getCustomInternships().some((ad) => ad.id === id)) return;

  const confirmed = await showDeleteConfirmation();

  if (!confirmed) return;

  removeCustomInternship(id);

  const index = internshipsAds.findIndex((ad) => ad.id === id);

  if (index !== -1) {
    internshipsAds.splice(index, 1);
  }

  filterAds();
});

adsContainer.addEventListener("click", (event) => {
  const button = event.target.closest(".favorite-btn");

  if (!button) return;

  const id = Number(button.dataset.id);

  if (isFavorite(id)) {
    removeFavorite(id);
  } else {
    addFavorite(id);
  }

  printAds(
    !favoritesView ? filteredAds : getFavoriteAds(internshipsAds),
    adsContainer,
  );
});

//Functions below

function filterAds() {
  filteredAds = internshipsAds;

  if (!showInactiveInput.checked) {
    filteredAds = filterActiveAds(filteredAds);
  }

  filteredAds = filterByTechnology(filteredAds, selectedTechnologies);

  filteredAds = filterByCity(filteredAds, selectedCities);

  filteredAds = filterByMaxDistance(filteredAds, foundCity);

  filteredAds = filterByRemote(filteredAds, remoteFilterInput.value);

  printAds(filteredAds, adsContainer);
  printFilteredCount(filteredAds, filterCount);

  favoritesView = false;

  saveFilters();
}

function updateTechnologySelection() {
  technologyFilterInput
    .querySelectorAll('input[type="checkbox"]')
    .forEach((checkbox) => {
      checkbox.checked = selectedTechnologies.includes(checkbox.value);
    });

  renderSelectedTechnologies(
    selectedTechnologies,
    selectedTechnologiesContainer,
  );

  technologyDropdownButton.querySelector(".technology-dropdown-text").textContent =
    selectedTechnologies.length === 0
      ? "Välj tekniker"
      : selectedTechnologies.length === 1
        ? "1 vald teknik"
        : `${selectedTechnologies.length} valda tekniker`;

  technologyDropdownButton
    .closest(".filter")
    .classList.toggle("active", selectedTechnologies.length > 0);
}

function updateCitySelection() {
  locationFilterInput
    .querySelectorAll('input[type="checkbox"]')
    .forEach((checkbox) => {
      checkbox.checked = selectedCities.includes(checkbox.value);
    });

  renderSelectedCities(selectedCities, selectedCitiesContainer);

  locationDropdownButton.querySelector(".location-dropdown-text").textContent =
    selectedCities.length === 0
      ? "Alla"
      : selectedCities.length === 1
        ? "1 vald ort"
        : `${selectedCities.length} valda orter`;

  locationDropdownButton
    .closest(".filter")
    .classList.toggle("active", selectedCities.length > 0);
}

//saves filters to localstorage
function saveFilters() {
  const filters = {
    technologies: selectedTechnologies,
    cities: selectedCities,
    remote: remoteFilterInput.value,
    maxDistance: maxDistanceFilterInput.value,
    search: searchInput.value,
    foundCity: foundCity,
    showInactive: showInactiveInput.checked
  };

  localStorage.setItem("savedfilters", JSON.stringify(filters));
}

//loads filters from localstorage
function loadFilters() {
  const savedfilters = localStorage.getItem("savedfilters");
  if (!savedfilters) return;

  const filters = JSON.parse(savedfilters);

  selectedTechnologies.length = 0;
  selectedTechnologies.push(...(filters.technologies || []));

  selectedCities.length = 0;
  selectedCities.push(
    ...(Array.isArray(filters.cities)
      ? filters.cities
      : filters.city
        ? [filters.city]
        : []),
  );

  remoteFilterInput.value = filters.remote || "";
  maxDistanceFilterInput.value = filters.maxDistance || "";
  searchInput.value = filters.search || "";

  foundCity = filters.foundCity || undefined;

  maxDistanceFilterInput.disabled = !foundCity;

  showInactiveInput.checked = filters.showInactive || false;

  updateTechnologySelection();
  updateCitySelection();

  filtersContainer.querySelectorAll(".filter").forEach((filter) => {
    const input = filter.querySelector("select, input");
    if (!input) return;

    filter.classList.toggle(
      "active",
      input.type === "checkbox" ? input.checked : input.value !== ""
    );
  });
}
function showDeleteConfirmation() {
  return new Promise((resolve) => {
    const overlay = document.createElement("div");
    overlay.className = "delete-modal-overlay";

    overlay.innerHTML = `
      <div class="delete-modal" role="dialog" aria-modal="true"
           aria-labelledby="delete-modal-title">
        <h3 id="delete-modal-title">Ta bort annons?</h3>
        <p>Är du säker på att du vill ta bort den här annonsen?
        Det går inte att ångra.</p>

        <div class="delete-modal-buttons">
          <button type="button" class="delete-cancel-btn">Avbryt</button>
          <button type="button" class="delete-confirm-btn">Ja, ta bort</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    const cancelButton = overlay.querySelector(".delete-cancel-btn");
    const confirmButton = overlay.querySelector(".delete-confirm-btn");

    function closeModal(confirmed) {
      overlay.remove();
      resolve(confirmed);
    }

    cancelButton.addEventListener("click", () => closeModal(false));
    confirmButton.addEventListener("click", () => closeModal(true));

    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) closeModal(false);
    });
  });
}