import { fetchData } from "./fetchData.js";
import { appendArticleToElement } from "./htmlFunctions.js";

const internshipsData = await fetchData('./data/internships.json');
const documentBody = document.body;

console.log('Imported data:', internshipsData);

//temporarily display all object in DOM
internshipsData.forEach(item => {
  const content = Object.entries(item).map(([key, value]) => `${key}: ${value}`).join('\r\n');
  appendArticleToElement(content, documentBody);
});