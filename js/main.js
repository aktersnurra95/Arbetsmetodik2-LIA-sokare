import { fetchData } from "./fetchData.js";
import { printAds } from "./htmlFunctions.js";
import { filterActiveAds, getUniqueTechnologies, filterByTechnology } from "./filterFunctions.js";

const internshipsData = await fetchData("./data/internships.json");
const documentBody = document.body;

//assign filtered data to the following array.
//it gets rendered by the printAds function
let filteredAds = filterActiveAds(internshipsData);

const technologies = getUniqueTechnologies(internshipsData);

const technologyFilter = document.querySelector("#technology-filter");
technologies.forEach(technology => {
  const option = document.createElement("option");

  option.textContent = technology;
  option.value = technology;

  technologyFilter.appendChild(option);
});

technologyFilter.addEventListener("change", () => {
  const selectedTechnology = technologyFilter.value;

  filteredAds = filterActiveAds(internshipsData);
  filteredAds = filterByTechnology(filteredAds, selectedTechnology);

  printAds(filteredAds);
});

console.log("Imported data:", internshipsData);
printAds(filteredAds);


