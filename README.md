# Payload Microservice

A simple Node.js microservice for handling payloads, built with TypeScript, Express, and Jest.

## Features

- Get payload by ID
- Get payload by token
- Process new payloads via POST

## Tech Stack

- Node.js
- TypeScript
- Express
- Jest (for testing)
- Supertest (for HTTP assertions)

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the service:**
   ```bash
   npm start
   ```

   The service will start and listen for HTTP requests.

## API Endpoints

- `GET /payload/:id`  
  Retrieve a payload by its ID.

- `GET /payload/token/:token`  
  Retrieve a payload by its token.

- `POST /payload`  
  Process a new payload.  
  **Body:** JSON payload object.

## Running Tests

```bash
npm test
```

This will run all Jest tests and display coverage information.

## Coverage

The project enforces a minimum of 80% coverage for branches, functions, lines, and statements.  
After running `npm test`, a coverage summary will be shown in the terminal and a detailed HTML report will be available in the `coverage/` directory. Open `coverage/lcov-report/index.html` in your browser to view the detailed coverage report.

## Project Structure

- `src/app.ts` - Main Express app with API endpoints
- `tests/` - Test files for endpoints
- `package.json` - Project configuration and scripts


## Author

Josue

## License

ISC
