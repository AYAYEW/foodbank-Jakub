const volunteersService = require("../services/volunteers.service");

module.exports = {
    getAll: async (req, res, next) => {
        try {
            const volunteers = await volunteersService.getAll();
            res.json(volunteers);
        } catch (err) {
            next(err);
        }
    },

    getOne: async (req, res, next) => {
        try {
            const volunteer = await volunteersService.getOne(req.params.id);
            res.json(volunteer);
        } catch (err) {
            next(err);
        }
    },

    create: async (req, res, next) => {
        try {
            await volunteersService.create(req.body);
            res.json({ message: "Volunteer created" });
        } catch (err) {
            next(err);
        }
    },

    update: async (req, res, next) => {
        try {
            await volunteersService.update(req.params.id, req.body);
            res.json({ message: "Volunteer updated" });
        } catch (err) {
            next(err);
        }
    },

    updateStatus: async (req, res, next) => {
        try {
            await volunteersService.updateStatus(req.params.id, req.body.status);
            res.json({ message: "Status updated" });
        } catch (err) {
            next(err);
        }
    }
};
