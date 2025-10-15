import axios from "axios";
import logger from "../utils/logger.js";
import config from "../config/config.js";

const fetchCatFact = async () => {
  try {
    logger.info("Fetching cat fact from external API");

    const response = await axios.get(config.catFactsApi.url, {
      timeout: config.catFactsApi.timeout,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.data && response.data.fact) {
      logger.info("Successfully fetched cat fact");
      return response.data.fact;
    }

    throw new Error("Invalid response format from Cat Facts API");
  } catch (error) {
    logger.error("Error fetching cat fact:", error.message);

    if (error.code === "ECONNABORTED") {
      throw new Error("Cat Facts API request timed out");
    }

    if (error.response) {
      throw new Error(`Cat Facts API returned status ${error.response.status}`);
    }

    if (error.request) {
      throw new Error("Unable to reach Cat Facts API");
    }

    throw error;
  }
};

export default fetchCatFact;
