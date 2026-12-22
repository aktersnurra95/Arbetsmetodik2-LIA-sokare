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
  getUniqueCities,
  getCityCoordinates,
  filterByCity,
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

//Store values so we dont have to run functions on every filter run
//Store whether you are in the favorites view or custom ads view
let favoritesView = false;
let customView = false;
let foundCity;
const selectedTechnologies = [];

//Fetch ads data from file/url and display errors in ads-container
const internshipsAds = await fetchData("./data/internships.json", adsContainer);

generateTechnologiesOptions(internshipsAds, technologyFilterInput);

//TODO: Move into city filter (optional)
const cities = getUniqueCities(internshipsAds);
cities.forEach((city) => {
  const option = document.createElement("option");

  option.textContent = city;
  option.value = city;

  locationFilterInput.appendChild(option);
});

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
window.addEventListener("custom-internship-added", () => {
  if (customView) {
    const customAds = getCustomInternships();
    printAds(customAds, adsContainer);
    printFilteredCount(customAds, filterCount);
  }
});

//Eventlisteners
technologyDropdownButton.addEventListener("click", () => {
  technologyFilterInput.hidden = !technologyFilterInput.hidden;

  technologyDropdownButton.setAttribute(
    "aria-expanded",
    String(!technologyFilterInput.hidden),
  );
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".technology-dropdown")) {
    technologyFilterInput.hidden = true;

    technologyDropdownButton.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !technologyFilterInput.hidden) {
    technologyFilterInput.hidden = true;

    technologyDropdownButton.setAttribute("aria-expanded", "false");

    technologyDropdownButton.focus();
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
    element.closest("#selected-technologies")
  ) {
    return;
  }

  if (
    element.nodeName == "BUTTON" &&
    id != "show-favorites-btn" &&
    id != "show-custom-btn"
  ) {
    switch (id) {
      case "technology-filter-reset-btn":
        selectedTechnologies.length = 0;
        updateTechnologySelection();
        break;

      case "max-distance-reset-btn":
      case "remote-filter-reset-btn":
      case "location-filter-reset-btn":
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
      const favoriteAds = getFavoriteAds([
        ...getCustomInternships(),
        ...internshipsAds,
      ]);
      printAds(favoriteAds, adsContainer);
      printFilteredCount(favoriteAds, filterCount);
      favoritesView = true;
      customView = false;
      updateAddInternshipVisibility();
    } else {
      printAds(filteredAds, adsContainer);
      printFilteredCount(filteredAds, filterCount);
      favoritesView = false;
    }
  } else if (id == "show-custom-btn") {
    if (!customView) {
      const customAds = getCustomInternships();
      printAds(customAds, adsContainer);
      printFilteredCount(customAds, filterCount);
      customView = true;
      favoritesView = false;
      updateAddInternshipVisibility();
    } else {
      printAds(filteredAds, adsContainer);
      printFilteredCount(filteredAds, filterCount);
      customView = false;
      updateAddInternshipVisibility();
    }
  }
});
// Remove a custom internship
adsContainer.addEventListener("click", (event) => {
  const button = event.target.closest(".delete-custom-btn");

  if (!button) return;

  const id = Number(button.dataset.id);

  // Only allow removing custom internships
  if (!getCustomInternships().some((ad) => ad.id === id)) return;

  if (!window.confirm("Vill du ta bort den här annonsen?")) return;

  removeCustomInternship(id);

  if (customView) {
    const customAds = getCustomInternships();
    printAds(customAds, adsContainer);
    printFilteredCount(customAds, filterCount);
  } else if (favoritesView) {
    const favoriteAds = getFavoriteAds([
      ...getCustomInternships(),
      ...internshipsAds,
    ]);
    printAds(favoriteAds, adsContainer);
    printFilteredCount(favoriteAds, filterCount);
  } else {
    filterAds();
  }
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

  const adsToPrint = customView
    ? getCustomInternships()
    : favoritesView
      ? getFavoriteAds([...getCustomInternships(), ...internshipsAds])
      : filteredAds;

  printAds(adsToPrint, adsContainer);
});

//Functions below

function filterAds() {
  const selectedCity = locationFilterInput.value;
  const fromCoords = getCityCoordinates(internshipsAds, selectedCity);

  filteredAds = internshipsAds;

  if (!showInactiveInput.checked) {
    filteredAds = filterActiveAds(filteredAds);
  }

  filteredAds = filterByTechnology(filteredAds, selectedTechnologies);

  filteredAds = filterByCity(filteredAds, selectedCity);

  filteredAds = filterByMaxDistance(filteredAds, foundCity);

  filteredAds = filterByRemote(filteredAds, remoteFilterInput.value);

  printAds(filteredAds, adsContainer);
  printFilteredCount(filteredAds, filterCount);

  favoritesView = false;
  customView = false;
  updateAddInternshipVisibility();

  saveFilters();
}

function updateAddInternshipVisibility() {
  const addInternshipElement = document.querySelector(".add-internship");
  if (addInternshipElement) {
    addInternshipElement.hidden = !customView;
  }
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

  technologyDropdownButton.textContent =
    selectedTechnologies.length === 0
      ? "Välj tekniker ▾"
      : selectedTechnologies.length === 1
        ? "1 vald teknik ▾"
        : `${selectedTechnologies.length} valda tekniker ▾`;

  technologyDropdownButton
    .closest(".filter")
    .classList.toggle("active", selectedTechnologies.length > 0);
}

//saves filters to localstorage
function saveFilters() {
  const filters = {
    technologies: selectedTechnologies,
    city: locationFilterInput.value,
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

  locationFilterInput.value = filters.city || "";
  remoteFilterInput.value = filters.remote || "";
  maxDistanceFilterInput.value = filters.maxDistance || "";
  searchInput.value = filters.search || "";

  foundCity = filters.foundCity || undefined;

  maxDistanceFilterInput.disabled = !foundCity;

  showInactiveInput.checked = filters.showInactive || false;

  updateTechnologySelection();

  filtersContainer.querySelectorAll(".filter").forEach((filter) => {
    const input = filter.querySelector("select, input");
    if (!input) return;

    filter.classList.toggle(
      "active",
      input.type === "checkbox" ? input.checked : input.value !== ""
    );
  });
}