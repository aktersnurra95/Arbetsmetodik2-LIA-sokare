import { fetchData } from "./fetchData.js";
import { printAds } from "./htmlFunctions.js";
import { filterActiveAds } from "./activeAdsFilter.js";
import { generateTechnologiesOptions, filterByTechnology } from "./technologyFilter.js";
import { filterByMaxDistance } from "./distanceFilter.js";

//Get our containers from DOM
const filtersContainer = document.querySelector('.filters-container');
const adsContainer = document.querySelector('.ads-container');

//Get our inputs from DOM | REMOVE ANY UNUSED VARIABLES LATER
const technologyFilterInput = document.querySelector("#technology-filter-input");
const technologyFilterResetButton = document.querySelector("#technology-filter-reset-btn");
const maxDistanceFilterInput = document.querySelector("#max-distance-input");
const maxDistanceFilterResetButton = document.querySelector("#max-distance-reset-btn");
const showInactiveResetButton = document.querySelector("#show-inactive-reset-btn");
const applyFilterButton = document.querySelector("#apply-filter-btn");

//Fetch ads data from file/url and display errors in ads-container
const internshipsData = await fetchData("./data/internships.json", adsContainer);

generateTechnologiesOptions(internshipsData, technologyFilterInput);

//Assign filtered data to the following array.
//It gets rendered by the printAds function
let filteredAds = filterActiveAds(internshipsData);

filtersContainer.classList.contains('active');

//Eventlisteners

//Add class 'active' to the filter container on a value change
filtersContainer.addEventListener("change", (event) => {
  event.target.parentElement.classList.add('active');
});

//
filtersContainer.addEventListener("click", (event) => {
  const id = event.target.id;
  const element = event.target;

  if (id == 'technology-filter-reset-btn' || id == 'max-distance-reset-btn') {
    element.parentElement.classList.remove('active');
    element.previousElementSibling.value = "";
  }
  else if (id == 'show-inactive-reset-btn') {
    element.parentElement.classList.remove('active');
    element.previousElementSibling.checked = false;
  }
  else if (id == 'apply-filter-btn') {
    filterAds();
  }
});

//Print ads to DOM
console.log("Imported data:", internshipsData);
console.log("Filtered data:", filteredAds);

printAds(filteredAds, adsContainer);

//Functions below

function filterAds() {
  const selectedTechnology = technologyFilterInput.value;

  filteredAds = filterActiveAds(internshipsData);
  filteredAds = filterByTechnology(filteredAds, selectedTechnology);
  filteredAds = filterByMaxDistance(filteredAds);

  printAds(filteredAds, adsContainer);
}

