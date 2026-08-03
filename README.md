# Arcade Mission List

A responsive mission-based task management application with an arcade-inspired interface. Users can create missions, assign due dates and priorities, track progress, filter missions by status, and save data in the browser.

## Live Demo

[View Live Demo](https://pariya-v.github.io/arcade-mission-list/)

## Preview

### Mission List Overview

![Mission List Overview](./assets/mission-list-overview.png)

<details>
<summary>View more screenshots</summary>

### Empty Mission List

The initial application state before any missions are added.

![Empty Mission List](./assets/empty-mission-list.png)

### Active Missions Filter

Displays only missions that have not been completed.

![Active Missions Filter](./assets/active-missions-filter.png)

### Cleared Missions Filter

Displays only missions that have been completed.

![Cleared Missions Filter](./assets/cleared-missions-filter.png)

### Due Date Selection

Users can assign an optional due date using the date picker.

![Due Date Selection](./assets/due-date-picker.png)

### Priority Selection

Users can assign low, medium, or high priority to each mission.

![Priority Selection](./assets/priority-selector.png)

</details>

## Features

- Add and delete missions
- Mark missions as completed or active
- Assign due dates to missions
- Set low, medium, or high priority
- Filter by all, active, and completed missions
- Clear all completed missions
- Display the number of remaining missions
- Preserve mission data after refreshing the page
- Responsive layout for mobile and desktop

## Tech Stack

- HTML5
- Tailwind CSS v4
- Vanilla JavaScript
- DOM API
- Browser Local Storage
- Google Fonts

## Technical Highlights

- Dynamically renders mission elements using the DOM API
- Uses event delegation to manage generated elements
- Manages application data with JavaScript arrays and objects
- Uses `find()`, `filter()`, and `some()` for mission operations
- Serializes and restores data with `JSON.stringify()` and `JSON.parse()`
- Organizes JavaScript into focused event, rendering, storage, and helper functions

## Project Structure

```text
arcade-mission-list/
├── assets/
│   └── mission-list-preview.png
├── js/
│   └── app.js
├── index.html
└── README.md
```

## Run Locally

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Open the project directory:

```bash
cd arcade-mission-list
```

3. Open `index.html` directly in a browser or run it with the VS Code Live Server extension.

## What I Learned

This project helped me practice:

- DOM selection and manipulation
- Form and click event handling
- Event delegation
- JavaScript arrays and objects
- Dynamic UI rendering
- Basic application state management
- Local Storage and JSON serialization
- Responsive interface design with Tailwind CSS
- Organizing JavaScript into reusable functions

## Limitations

- Data is stored only in the current browser
- Missions are not synchronized across devices
- The application has no user authentication
- No backend or external database is used

## Future Improvements

- Edit existing missions
- Search missions by name
- Sort missions by due date or priority
- Highlight overdue missions
- Add confirmation before deletion
- Improve keyboard navigation and accessibility
- Connect the application to a backend API

## Author

**Pariya**

- GitHub: [pariya-v](https://github.com/pariya-v)
- Portfolio: [Portfolio](https://pariya-v.github.io/pariya-portfolio/)
- LinkedIn: [LinkedIn](linkedin.com/in/pariya-vorawatvisarn-172165404)

## License

This project is available under the MIT License.
