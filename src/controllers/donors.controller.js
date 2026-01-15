const donorsService = require("../services/donors.service");

module.exports = {
    getMine: async (req, res, next) => {
        try {
            const donor = await donorsService.getMine(req.user.id);
            res.json(donor);
        } catch (err) {
            next(err);
        }
    },

    getOne: async (req, res, next) => {
        try {
            const donor = await donorsService.getOne(req.params.id);
            res.json(donor);
        } catch (err) {
            next(err);
        }
    },

    create: async (req, res, next) => {
        try {
            await donorsService.create(req.body);
            res.json({ message: "Donor created" });
        } catch (err) {
            next(err);
        }
    }
};
