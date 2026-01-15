const fs = require("fs");
const path = require("path");

const logDir = path.join(__dirname, "../../logs");
const MAX_SIZE = 5 * 1024 * 1024; // 5 MB

fs.readdirSync(logDir).forEach(file => {
    const filePath = path.join(logDir, file);
    const stats = fs.statSync(filePath);

    if (stats.size > MAX_SIZE) {
        fs.renameSync(filePath, filePath + ".old");
        fs.writeFileSync(filePath, "");
    }
});
