const distributionsService = require("../services/distributions.service");

module.exports = {
    create: async (req, res, next) => {
        try {
            const { client_id, items } = req.body;
            const volunteer_id = req.user.id;

            await distributionsService.createDistribution(client_id, volunteer_id, items);

            res.json({ message: "Distribution created" });
        } catch (err) {
            next(err);
        }
    },

    getAll: async (req, res, next) => {
        try {
            const list = await distributionsService.getAll();
            res.json(list);
        } catch (err) {
            next(err);
        }
    },

    getByClient: async (req, res, next) => {
        try {
            const list = await distributionsService.getByClient(req.params.id);
            res.json(list);
        } catch (err) {
            next(err);
        }
    },

    getMine: async (req, res, next) => {
        try {
            const list = await distributionsService.getByClient(req.user.id);
            res.json(list);
        } catch (err) {
            next(err);
        }
    }
};
