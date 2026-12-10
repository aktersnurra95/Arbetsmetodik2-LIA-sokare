const insternshipsData = await fetchData('internships.json');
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

console.log('Imported data:', insternshipsData);

//temporarily display all object in DOM
insternshipsData.forEach(item => {
  const p = document.createElement('p');
  p.textContent = Object.entries(item).map(([key, value]) => `${key}: ${value}`).join('\r\n');
  documentBody.append(p);
});

