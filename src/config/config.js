import dotenv from "dotenv";
dotenv.config();

const config = {
  port: process.env.PORT || 3000,
  user: {
    email: process.env.USER_EMAIL || "adekeyeimmanuel@gmail.com",
    name: process.env.USER_NAME || "Emmanuel Adekeye",
    stack: process.env.USER_STACK || "Node.js/Express",
  },
  catFactsApi: {
    url: process.env.CAT_FACTS_API_URL || "https://catfact.ninja/fact",
    timeout: parseInt(process.env.CAT_FACTS_API_TIMEOUT) || 5000,
  },
};

export default config;
