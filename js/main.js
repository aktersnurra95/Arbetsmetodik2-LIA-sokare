import { fetchData } from "./fetchData.js";
import { printAds } from "./htmlFunctions.js";
import { filterActiveAds, getUniqueTechnologies, filterByTechnology } from "./filterFunctions.js";
import { filterByMaxDistance } from "./distanceFilter.js";

//Get our containers from DOM
const filtersContainer = document.querySelector('.filters-container');
const adsContainer = document.querySelector('.ads-container');
const technologyFilterInput = document.querySelector("#technology-filter-input");
const technologyFilterResetButton = document.querySelector("#reset-technology-filter-btn");
const maxDistanceButton = document.querySelector("#apply-filter-btn");

//Fetch ads data from file/url and display errors in ads-container
const internshipsData = await fetchData("./data/internships.json", adsContainer);

//Assign filtered data to the following array.
//It gets rendered by the printAds function
let filteredAds = filterActiveAds(internshipsData);

const technologies = getUniqueTechnologies(internshipsData);



technologies.forEach(technology => {
  const option = document.createElement("option");

  option.textContent = technology;
  option.value = technology;

  technologyFilterInput.appendChild(option);
});

function updateAds() {
  const selectedTechnology = technologyFilterInput.value;

  filteredAds = filterActiveAds(internshipsData);
  filteredAds = filterByTechnology(filteredAds, selectedTechnology);

  printAds(filteredAds, adsContainer);
}

technologyFilterInput.addEventListener("change", () => {
  updateAds();
});

technologyFilterResetButton.addEventListener("click", () => {
  technologyFilterInput.value = "";
  updateAds();
});

maxDistanceButton.addEventListener("click", () => {
  filteredAds = filterByMaxDistance(filteredAds, fromCoords);
  printAds(filteredAds, adsContainer);
});

console.log("Imported data:", internshipsData);
console.log("Filtered data:", filteredAds);

printAds(filteredAds, adsContainer);


