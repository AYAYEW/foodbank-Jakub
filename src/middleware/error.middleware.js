const logger = require("../utils/logger");

module.exports = (err, req, res, next) => {
    logger.error(`${req.method} ${req.originalUrl} - ${err.message}`);
    console.error(err);
    res.status(500).send("Internal server error");
};
