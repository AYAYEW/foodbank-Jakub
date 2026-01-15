module.exports = {
    isExpired: (expirationDate) => {
        if (!expirationDate) return false;
        return new Date(expirationDate) < new Date();
    },

    isExpiringSoon: (expirationDate) => {
        if (!expirationDate) return false;

        const now = new Date();
        const exp = new Date(expirationDate);

        const diff = (exp - now) / (1000 * 60 * 60 * 24);
        return diff <= 7 && diff >= 0;
    }
};
