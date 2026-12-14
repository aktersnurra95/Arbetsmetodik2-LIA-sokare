import { fetchData } from "./fetchData.js";
import { printAds } from "./htmlFunctions.js";
import { filterActiveAds } from "./filterFunctions.js";

const internshipsData = await fetchData("./data/internships.json");
const documentBody = document.body;

//assign filtered data to the following array.
//it gets rendered by the printAds function
let filteredAds = filterActiveAds(internshipsData);

console.log("Imported data:", internshipsData);
console.log("Filtered data:", filteredAds);

printAds(filteredAds);


