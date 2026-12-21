# LIA-sökare
## About the Project

LIA Search Engine is a web application developed as a group
project in the course Arbetsmetodik 2.

The purpose of the application is to help students find
internship opportunities by collecting LIA listings in one place.

Users can search for internships, filter the results, save
favorites and add their own internship listings.

## Features

The application currently includes:

- View available internship listings
- Search for internships by location
- Filter listings by city, technologies and remote options
- Filter listings by distance from a selected location
- Show or hide inactive listings
- Save internship listings as favorites
- View saved favorites
- Add custom internship listings through a form
- Delete custom internship listings
- Save custom listings in localStorage

## Technologies Used

- HTML
- CSS
- JavaScript
- JSON
- Git and GitHub

The JavaScript code is divided into separate modules to
keep the project organized and easier to maintain.

## How to Run the Project

1. Clone the repository from GitHub.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if needed.
4. Right-click on `index.html`.
5. Select "Open with Live Server".

The application will open in your browser.

The project needs to run through a local server because
JavaScript uses fetch to load the JSON data.

## Data Structure

The internship listings are stored in:

`data/internships.json`

The JSON file contains an array of objects, where each
object represents an internship listing.

Each listing contains:

- `id` - Unique identifier
- `title` - Internship title
- `company` - Company name
- `city` - City where the company is located
- `location` - Latitude and longitude coordinates
- `remote` - Indicates whether remote work is available
- `technologies` - Array of relevant technologies
- `description` - Description of the internship
- `weeks` - Duration of the internship in weeks
- `startDate` - Internship start date
- `applicationDeadline` - Application deadline
- `postedDate` - Date when the listing was published
- `contact` - Contact person's name and email address

## Custom Internship Listings

Users can create their own internship listings using
a form on the website.

Custom listings are saved in the browser's localStorage,
allowing them to remain available after refreshing the page.

These listings appear at the top of the list and have
a special label to distinguish them from the original listings.

Users can also delete their own listings.

## Git Workflow

We use Git and GitHub for version control.

Our branch structure includes:

- `main` - Main branch for the final version
- `dev` - Shared development branch
- `feature-branches` - Separate branches for new features

The project is developed using Scrum, with sprint planning,
team collaboration and sprint reviews.

## Known Limitations

This section will be updated as development continues.

Any unfinished features, known issues or limitations
will be documented here before the final submission.