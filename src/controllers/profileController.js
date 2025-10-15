import config from "../config/config.js";
import fetchCatFact from "../services/catFactsService.js";
import logger from "../utils/logger.js";

const getProfile = async (req, res) => {
  try {
    logger.info("GET /me endpoint called");

    const catFact = await fetchCatFact();

    const timestamp = new Date().toISOString();

    const response = {
      status: "success",
      user: {
        email: config.user.email,
        name: config.user.name,
        stack: config.user.stack,
      },
      timestamp: timestamp,
      fact: catFact,
    };

    res.status(200).json(response);

    logger.info("Successfully sent profile response");
  } catch (error) {
    logger.error("Error in getProfile controller:", error.message);

    res.status(503).json({
      status: "error",
      message: "Unable to fetch cat fact. Service temporarily unavailable.",
      error: error.message,
    });
  }
};

export default getProfile;
