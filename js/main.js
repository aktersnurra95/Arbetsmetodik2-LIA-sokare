const internshipsData = await fetchData('./data/internships.json');
const documentBody = document.body;

async function fetchData(location) {
  try {
    const response = await fetch(location);
    if (!response.ok) {
      throw new Error(response.status);
    }
    return await response.json();
  }
  catch (error) {
    throw new Error(error);
  }
}

console.log('Imported data:', internshipsData);

//temporarily display all object in DOM
internshipsData.forEach(item => {
  const p = document.createElement('p');
  p.textContent = Object.entries(item).map(([key, value]) => `${key}: ${value}`).join('\r\n');
  documentBody.append(p);
});