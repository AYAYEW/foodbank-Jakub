module.exports = {
    today: () => {
        const d = new Date();
        return d.toISOString().split("T")[0];
    },

    addDays: (days) => {
        const d = new Date();
        d.setDate(d.getDate() + days);
        return d.toISOString().split("T")[0];
    }
};
