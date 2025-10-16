# Stage 1 Project --- HNG Internship

This is a **Node.js** project developed for the **HNG Internship Stage
1**.\
It demonstrates a simple REST API with structured modules for profile
management, external API integration, and testing.

---

## 📁 Project Structure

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

---

## ✨ Features

- User profile management (Name, Email, Stack)
- Fetches random cat facts from an external API
- Centralized logging utility
- Unit tests for profile functionality

---

## 🧩 Prerequisites

- Node.js **v14** or higher\
- npm (Node Package Manager)

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/AdekeyeAdeniyi/hng-stage1-cat-facts-api.git
cd Stage1
```

### 2. Install dependencies

```bash
npm install
```

---

## ⚙️ Environment Variables

Create a `.env` file in the project root and add the following
variables:

---

Variable Example Value Description

---

**PORT** `3000` Port number the Express
server will listen on.

**USER_EMAIL** `adekyeimmanuel@gmail.com` Identifying email
address of the
developer.

**USER_NAME** `Emmanuel Adekeye` Full name of the user
or developer.

**USER_STACK** `Node.js/Express` Primary technology
stack used.

**CAT_FACTS_API_URL** `https://catfact.ninja/fact` API endpoint for
fetching random cat
facts.
**CAT_FACTS_API_TIMEOUT** `5000` API endpoint for
Timeout (in ms) for API requests.

---

---

## 📦 Dependencies

### Production

Package Version Description

---

**axios** `^1.12.2` Promise-based HTTP client.
**cors** `^2.8.5` Enables CORS for API access.
**dotenv** `^17.2.3` Loads environment variables.
**express** `^5.1.0` Web application framework.
**supertest** `^7.1.4` HTTP assertion testing library.

### Development

---

Package Version Description

---

**jest** `^30.2.0` JavaScript testing
framework.

**nodemon** `^3.1.10` Automatically restarts
the server during
development.

---

---

## ▶️ Running the Application

Start the server with:

```bash
npm start
```

The server will run on the port defined in your `.env` file (default:
**3000**).

---

## 🧪 Running Tests

To execute all test cases:

```bash
npm test
```

## 📜 License

This project is for **educational purposes** as part of the **HNG
Internship** program.
