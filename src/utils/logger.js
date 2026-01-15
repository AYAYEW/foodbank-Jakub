const fs = require("fs");
const path = require("path");

const logDir = path.join(__dirname, "../../logs");

if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
}

function writeLog(filename, message) {
    const timestamp = new Date().toISOString();
    const line = `[${timestamp}] ${message}\n`;

    fs.appendFile(path.join(logDir, filename), line, (err) => {
        if (err) console.error("Failed to write log:", err);
    });
}

module.exports = {
    info(msg) {
        writeLog("app.log", `INFO: ${msg}`);
    },
    error(msg) {
        writeLog("error.log", `ERROR: ${msg}`);
    },
    hardware(msg) {
        writeLog("hardware.log", `HARDWARE: ${msg}`);
    },
    access(msg) {
        writeLog("access.log", `ACCESS: ${msg}`);
    }
};
