const jwt = require("jsonwebtoken");
const logger = require("../utils/logger");

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).send("Unauthorized");
    }

    const token = authHeader.split(" ")[1];

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: payload.id, role: payload.role };

        logger.access(`${req.user.role} accessed ${req.method} ${req.originalUrl}`);

        next();
    } catch (err) {
        logger.error(`Auth error: ${err.message}`);
        return res.status(401).send("Invalid token");
    }
};
