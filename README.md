# Stage1 Project

This is a Node.js project for the HNG Internship Stage 1. The project demonstrates a simple REST API with the following structure:

## Project Structure

```
app.js
package.json
server.js
src/
  config/
    config.js
  controllers/
    profileController.js
  routes/
    profileRoutes.js
  services/
    catFactsService.js
  utils/
    logger.js
test/
  profile.test.js
```

## Features

- User profile management
- Fetches random cat facts from an external API
- Logging utility
- Unit tests for profile features

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/AdekeyeAdeniyi/hng-stage1-cat-facts-api.git
   cd Stage1
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

To start the server:

```bash
npm start
```

The server will run on the port specified in your configuration.

### Running Tests

To run tests:

```bash
npm test
```

## Project Structure Details

- `app.js` / `server.js`: Entry points for the application
- `src/config/`: Configuration files
- `src/controllers/`: Route handler logic
- `src/routes/`: API route definitions
- `src/services/`: External API and business logic
- `src/utils/`: Utility functions (e.g., logger)
- `test/`: Unit and integration tests

## License

This project is for educational purposes as part of the HNG Internship.
