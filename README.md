# Fresh Harvest – CW-06 JavaScript React

**Student Name:** Thirunavukkarasu Palaniappa  
**Academic Level:** Graduate  
**Assignment:** CW-06 – React Fundamentals

## Project Overview

Fresh Harvest is an interactive React application developed to demonstrate the fundamental concepts of React, including component-based architecture, state management, props, event handling, and dynamic filtering.

The application allows users to explore a collection of fruits and vegetables using a search field and category dropdown. It also includes an interactive counter that demonstrates how React manages state and updates the user interface.

My main goal was to build a simple, functional, and user-friendly application while maintaining clean and reusable code.

## Live Application

**GitHub Pages:**  
https://thiruna31.github.io/cw6-web-/

**GitHub Repository:**  
https://github.com/thiruna31/cw6-web-

## Application Features

- Reusable React class components.
- Interactive counter using setState().
- Case-insensitive search functionality.
- Fruit, Vegetables, and All category filters.
- Combined search and category filtering.
- Reset filters functionality.
- Dynamic result count and empty-results feedback.
- Responsive layout with custom CSS styling.
- Keyboard navigation and visible focus indicators.

## Technologies Used

- React 16.14.0
- JavaScript ES6+
- JSX
- React Bootstrap 0.32.4
- Bootstrap 3.4.1
- CSS3
- Node.js and npm
- Git and GitHub Pages

The React and Bootstrap versions follow the compatibility requirements provided in the coursework.

## Component Structure

| Component | Purpose |
|---|---|
| HelloWorld.jsx | Displays the welcome message. |
| Counter.jsx | Demonstrates state management and button events. |
| List.jsx | Renders produce items received through props. |
| FilteredList.jsx | Handles search and category filtering. |
| App.js | Integrates the components and manages the produce dataset. |
| App.css | Provides custom styling and responsive layout. |
| App.test.js | Contains automated tests for application behavior. |

## Running the Application Locally

To run the application, install Node.js and open the project folder in a terminal.

First, install the required dependencies:

`npm install`

Start the development server:

`npm start`

The application will be available at:

http://localhost:3000

To execute the automated tests, use:

`npm test -- --watchAll=false`

## Testing and Validation

The following test cases are intended to verify the main functionality of the application.

| Test Case | Expected Result |
|---|---|
| Initial counter value | Displays 0 |
| Click Increment three times | Displays 3 |
| Select All | Displays eight produce items |
| Select Fruit | Displays four fruits |
| Select Vegetables | Displays four vegetables |
| Search for APP with All selected | Displays Apple and Pineapple |
| Search for APP with Vegetables selected | Displays no matching items |
| Search using special characters | Handles input without crashing |
| Reset filters | Restores all eight items |

The application has been launched locally, and the production build compiled successfully. The expected results above provide a checklist for further functional and accessibility testing.

## Custom Styling and Accessibility

I chose a green-inspired color theme to reflect the Fresh Harvest concept. The interface uses consistent spacing, rounded cards, readable typography, and a responsive layout.

I also included visible search labels, keyboard focus indicators, and result feedback to make the application easier to navigate. These design choices help improve usability while keeping the interface clean and straightforward.

## Graduate-Level Considerations

Beyond implementing the required functionality, I considered component responsibilities, predictable state updates, maintainability, and React's reconciliation process.

The application separates filtering logic from list rendering, which makes individual components easier to maintain and test. Functional state updates are used in the counter to ensure that increments correctly depend on the previous state.

For future improvements, I would explore memoization with larger datasets and compare its performance against the existing filtering approach. Any performance conclusions would be based on measured results rather than assumptions.

## Deployment

The application was built and published using the gh-pages package. GitHub Pages is configured to deploy from the gh-pages branch.

To publish future updates, run:

`npm run deploy`

## Learning Outcomes

This assignment helped me understand how React components work together to create an interactive user interface. It also provided practical experience with state management, props, event handling, filtering, custom styling, and application deployment.

The project demonstrates how separating responsibilities into smaller components can make an application easier to understand, maintain, and extend.

The five required reflection responses are included separately in REFLECTIONS.txt.

## Author

Thirunavukkarasu Palaniappa  
Graduate Student  
Georgia State University

CW-06 – JavaScript React