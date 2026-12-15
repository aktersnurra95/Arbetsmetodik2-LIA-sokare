import { fetchData } from "./fetchData.js";
import { printAds } from "./htmlFunctions.js";
import { filterActiveAds, getUniqueTechnologies, filterByTechnology } from "./filterFunctions.js";
import { filterByMaxDistance } from "./distanceFilter.js";
import { getUniqueCities, getCityCoordinates, filterByCity } from "./cityFilter.js";

//Get our containers from DOM
const filtersContainer = document.querySelector('.filters-container');
const adsContainer = document.querySelector('.ads-container');
const technologyFilter = document.querySelector("#technology-filter");
const resetTechnologyFilter = document.querySelector("#reset-technology-filter");
const citySelect = document.querySelector("#citySelect");
const maxDistanceButton = document.querySelector("#maxDistanceButton");
const maxDistanceInput = document.querySelector("#maxDistanceInput");

//Fetch ads data from file/url and display errors in ads-container
const internshipsData = await fetchData("./data/internships.json", adsContainer);

//Assign filtered data to the following array.
//It gets rendered by the printAds function
let filteredAds = filterActiveAds(internshipsData);

const technologies = getUniqueTechnologies(internshipsData);

const cities = getUniqueCities(internshipsData);

technologies.forEach(technology => {
  const option = document.createElement("option");

  option.textContent = technology;
  option.value = technology;

  technologyFilter.appendChild(option);
});

cities.forEach(city => {
  const option = document.createElement("option");

  option.textContent = city;
  option.value = city;

  citySelect.appendChild(option);
});

function updateAds() {
  const selectedTechnology = technologyFilter.value;

  filteredAds = filterActiveAds(internshipsData);
  filteredAds = filterByTechnology(filteredAds, selectedTechnology);

  printAds(filteredAds, adsContainer);
}

technologyFilter.addEventListener("change", () => {
  updateAds();
});

citySelect.addEventListener("change", () => {
  const selectedCity = citySelect.value;
  const fromCoords = getCityCoordinates(internshipsData, selectedCity);

  console.log(fromCoords);
});

resetTechnologyFilter.addEventListener("click", () => {
  technologyFilter.value = "";
  updateAds();
});

maxDistanceButton.addEventListener("click", () => {
  const selectedCity = citySelect.value;
  const fromCoords = getCityCoordinates(internshipsData, selectedCity);

  filteredAds = filterActiveAds(internshipsData);
  if (maxDistanceInput.value === "") {
    filteredAds = filterByCity(filteredAds, selectedCity);
  } else {
    filteredAds = filterByMaxDistance(filteredAds, fromCoords);
  }

  printAds(filteredAds, adsContainer);
});

console.log("Imported data:", internshipsData);
console.log("Filtered data:", filteredAds);

printAds(filteredAds, adsContainer);


