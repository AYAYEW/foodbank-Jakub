const inventoryService = require("../services/inventory.service");

module.exports = {
    getAll: async (req, res, next) => {
        try {
            const items = await inventoryService.getAll();
            res.json(items);
        } catch (err) {
            next(err);
        }
    },

    getOne: async (req, res, next) => {
        try {
            const item = await inventoryService.getOne(req.params.id);
            res.json(item);
        } catch (err) {
            next(err);
        }
    },

    create: async (req, res, next) => {
        try {
            await inventoryService.create(req.body);
            res.json({ message: "Item created" });
        } catch (err) {
            next(err);
        }
    },

    update: async (req, res, next) => {
        try {
            await inventoryService.update(req.params.id, req.body);
            res.json({ message: "Item updated" });
        } catch (err) {
            next(err);
        }
    },

    remove: async (req, res, next) => {
        try {
            await inventoryService.remove(req.params.id);
            res.json({ message: "Item removed" });
        } catch (err) {
            next(err);
        }
    }
};
