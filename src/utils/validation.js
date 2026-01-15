module.exports = {
    requireFields: (obj, fields) => {
        for (const field of fields) {
            if (!obj[field]) {
                throw new Error(`Missing required field: ${field}`);
            }
        }
    }
};
