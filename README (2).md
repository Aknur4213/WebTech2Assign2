# Assignment 2: Web Application Architecture with Express

## Personal Portfolio Management System

**Student:** Aknur Kulbay  
**Group:** SE-2509  
**Project:** WebTechAssign2

## Objective

The objective of this assignment is to develop a backend application using Node.js and Express.js for managing personal portfolio information. The project demonstrates MVC architecture, modular routing, controllers, models, middleware, CRUD operations, and centralized error handling.

The application is a JSON-based REST API. No frontend or external database is required. Profile information is stored in a JavaScript array in memory, so changes are lost when the server restarts.

## Technologies Used

- Node.js
- Express.js
- JavaScript (CommonJS)
- Postman
- Git and GitHub
- Visual Studio Code

## How to Run the Project

Open a terminal in the project folder, install the dependencies and start the Express server:

```bash
npm install
node app.js
```

The server runs at `http://localhost:3000`. Send HTTP requests to the API using Postman. Select **Body → raw → JSON** when submitting POST and PUT requests.

## Project Structure

```text
WebTechAssign2/
├── controllers/
│   └── profileController.js
├── models/
│   └── profileModel.js
├── routes/
│   └── profileRoutes.js
├── middleware/
│   └── validateProfile.js
├── screenshots/
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Description | Success status |
| --- | --- | --- | --- |
| GET | `/api/profiles` | Retrieve all profiles | 200 OK |
| GET | `/api/profiles/:id` | Retrieve a specific profile | 200 OK |
| POST | `/api/profiles` | Create a profile | 201 Created |
| PUT | `/api/profiles/:id` | Update an existing profile | 200 OK |
| DELETE | `/api/profiles/:id` | Delete a profile | 200 OK |

### Profile Data

Each profile contains an automatically generated numeric ID, a name, email, professional title, biography and an optional array of skills.

Example JSON body for creating a profile:

```json
{
    "name": "Dana",
    "email": "dana@example.com",
    "title": "Web Developer",
    "biography": "Interested in web technologies.",
    "skills": ["HTML", "CSS"]
}
```

## Implementation Steps

### Step 1. Node.js Project Initialization

I initialized the Node.js project using `npm init -y` and installed Express using `npm install express`. This created the necessary package configuration and dependency files. I also initialized Git and created a `.gitignore` file to exclude unnecessary files, including the `node_modules` directory.

![Project initialization and Express installation](screenshots/01-project-setup.png)

![Initial project files](screenshots/01-initial-project-files.png)

### Step 2. Creating the Express Server

I created the main application in `app.js`, imported Express, configured port 3000 and added `express.json()` middleware to parse incoming JSON requests. I used a temporary GET endpoint to check whether the server could return a successful JSON response in Postman.

![Express server configuration](screenshots/02-express-server.png)

![Successful initial server test](screenshots/02-postman-server-test.png)

### Step 3. MVC Architecture and Project Structure

I separated the application into models, controllers, routes and middleware. The model manages profile data, the controller processes requests and prepares HTTP responses, and the router maps endpoints to controller functions. This separation makes the application more organized and maintainable. JSON responses are used instead of a separate frontend view.

![MVC project structure](screenshots/03-mvc-project-structure.png)

### Step 4. Profile Model

I implemented `profileModel.js` to store profiles in an array and perform all CRUD data operations. The model provides the functions `getAll()`, `getById(id)`, `create(data)`, `update(id, data)` and `remove(id)`. It also generates unique incremental IDs for new profiles.

![Profile model — data storage, retrieval and creation](screenshots/04-profile-model-part1.png)

![Profile model — updating, deletion and exports](screenshots/04-profile-model-part2.png)

### Step 5. Profile Controller

I implemented `profileController.js` to connect HTTP requests with model functions. The controller reads URL parameters and request bodies, validates numeric IDs, calls the corresponding model methods and returns JSON responses with appropriate HTTP status codes. It also generates errors when a profile cannot be found.

![Profile controller — imports, error creation and retrieving profiles](screenshots/05-profile-controller-part1.png)

![Profile controller — deletion and exported functions](screenshots/05-profile-controller-part2.png)

### Step 6. Modular Routing

I created `profileRoutes.js` using `express.Router()` and connected each HTTP method to its corresponding controller function. The router was then mounted in `app.js` at the base path `/api/profiles`. I tested the GET endpoint to confirm that the router, controller and model communicated correctly.

![Modular profile routes](screenshots/06-profile-routes.png)

![Router integration in app.js](screenshots/06-router-integration.png)

![Successful profile retrieval](screenshots/06-get-profile-test.png)

### Step 7. Validation Middleware

I implemented `validateProfile.js` and attached it to POST and PUT routes. The middleware checks that the request body is a JSON object, the required fields are non-empty strings, the email follows a valid basic format and skills, when supplied, are an array of non-empty strings. Valid requests proceed with `next()`; invalid requests are forwarded as 400 errors using `next(error)`.

![Validation middleware — request body and required fields](screenshots/07-validation-middleware-part1.png)

![Validation middleware — email and skills validation](screenshots/07-validation-middleware-part2.png)

**Valid POST request:** The submitted profile was created successfully with status 201.

![Valid POST request](screenshots/07-valid-post-request.png)

**Invalid POST request:** The middleware rejected an empty name with status 400. At this stage, Express returned its default HTML error response, which was replaced with structured JSON in Step 8.

![Validation error before centralized error handling](screenshots/07-invalid-post-before-error-handler.png)

### Step 8. Centralized Error Handling

I implemented centralized error-handling middleware in `app.js` and added middleware for unknown routes. The application returns structured JSON error responses for invalid requests, nonexistent profiles, unknown routes and unexpected server errors.

![Centralized error-handling middleware](screenshots/08-error-handler.png)

#### Invalid profile ID — 400 Bad Request

![Invalid profile ID](screenshots/08-invalid-id-400.png)

#### Nonexistent profile — 404 Not Found

![Nonexistent profile](screenshots/08-nonexistent-profile-404.png)

#### Unknown route — 404 Not Found

![Unknown route](screenshots/08-unknown-route-404.png)

#### Invalid request body — 400 Bad Request

![Invalid request body](screenshots/08-invalid-body-400.png)

#### Unexpected server error — 500 Internal Server Error

A temporary test route can be used to simulate an unexpected server error. This route is only intended for testing and is not part of the final API.

![Internal server error test](screenshots/08-server-error-500.png)

### Step 9. Postman Testing

I tested the CRUD endpoints in Postman with valid and invalid requests, checking HTTP status codes and JSON responses.

#### GET — Retrieve all profiles

The GET request to `/api/profiles` successfully returned the stored profiles as a JSON array with status 200 OK.

![GET all profiles](screenshots/09-get-all.png)

#### GET — Retrieve a specific profile

The GET request to `/api/profiles/1` successfully returned the profile with ID 1.

![GET profile by ID](screenshots/09-get-by-id.png)

#### POST — Create a profile

I submitted a valid JSON object to `/api/profiles`. The model generated ID 2 for the new profile, and the server returned status 201 Created.

![POST create profile](screenshots/09-post-create.png)

#### PUT — Update a profile

I updated the profile with ID 2 through a PUT request to `/api/profiles/2`. The title, biography and skills were modified while the original ID remained unchanged.

![PUT update profile](screenshots/09-put-update.png)

#### DELETE — Delete a profile

I sent a DELETE request to `/api/profiles/2`. The server returned status 200 OK with a confirmation message and the deleted profile.

![DELETE profile](screenshots/09-delete.png)

#### Verify deletion

I attempted to retrieve the deleted profile again. The server returned 404 Not Found, confirming that the profile had been removed.

![Verify profile deletion](screenshots/09-verify-deletion.png)

## Testing Summary

| Test | HTTP status |
| --- | --- |
| Retrieve all profiles | 200 OK |
| Retrieve a specific profile | 200 OK |
| Create a valid profile | 201 Created |
| Update an existing profile | 200 OK |
| Delete an existing profile | 200 OK |
| Retrieve a deleted profile | 404 Not Found |
| Submit invalid profile data | 400 Bad Request |
| Submit an invalid ID | 400 Bad Request |
| Retrieve a nonexistent profile | 404 Not Found |
| Access an unknown route | 404 Not Found |
| Simulate an unexpected error | 500 Internal Server Error |

## Conclusion

During this assignment, I created a backend application for managing personal portfolio profiles using Node.js and Express.js. I learned how to organize a backend using MVC architecture, separate responsibilities between models, controllers and routes, implement CRUD operations, validate input through middleware and handle errors in one centralized location.

Testing the application in Postman helped me understand how HTTP requests, JSON responses and status codes work together. The project demonstrates the main principles of modular backend development without requiring a frontend or external database.
