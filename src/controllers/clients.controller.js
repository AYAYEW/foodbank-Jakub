const clientsService = require("../services/clients.service");

module.exports = {
    getAll: async (req, res, next) => {
        try {
            const clients = await clientsService.getAll();
            res.json(clients);
        } catch (err) {
            next(err);
        }
    },

    getToday: async (req, res, next) => {
        try {
            const list = await clientsService.getToday();
            res.json(list);
        } catch (err) {
            next(err);
        }
    },

    getOne: async (req, res, next) => {
        try {
            const client = await clientsService.getOne(req.params.id);
            res.json(client);
        } catch (err) {
            next(err);
        }
    },

    create: async (req, res, next) => {
        try {
            await clientsService.create(req.body);
            res.json({ message: "Client created" });
        } catch (err) {
            next(err);
        }
    },

    update: async (req, res, next) => {
        try {
            await clientsService.update(req.params.id, req.body);
            res.json({ message: "Client updated" });
        } catch (err) {
            next(err);
        }
    },

    updateStatus: async (req, res, next) => {
        try {
            await clientsService.updateStatus(req.params.id, req.body.status);
            res.json({ message: "Status updated" });
        } catch (err) {
            next(err);
        }
    },

    reschedulePickup: async (req, res, next) => {
        try {
            await clientsService.reschedulePickup(req.user.id, req.body.new_date);
            res.json({ message: "Pickup rescheduled" });
        } catch (err) {
            next(err);
        }
    }
};
