import { fetchData } from "./fetchData.js";
import { printAds } from "./htmlFunctions.js";
import { filterActiveAds } from "./filterFunctions.js";
import { filterByMaxDistance } from "./distanceFilter.js";

//Get our containers from DOM
const filtersContainer = document.querySelector('.filters-container');
const adsContainer = document.querySelector('.ads-container');

//Fetch ads data from file/url and display errors in ads-container
const internshipsData = await fetchData("./data/internships.json", adsContainer);

//Assign filtered data to the following array.
//It gets rendered by the printAds function
let filteredAds = filterActiveAds(internshipsData);

console.log("Imported data:", internshipsData);
console.log("Filtered data:", filteredAds);

printAds(filteredAds, adsContainer);


