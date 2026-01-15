const adminService = require("../services/admin.service");

module.exports = {
    listUsers: async (req, res, next) => {
        try {
            const users = await adminService.listUsers();
            res.json(users);
        } catch (err) {
            next(err);
        }
    },

    assignRole: async (req, res, next) => {
        try {
            const { id } = req.params;
            const { role } = req.body;
            await adminService.assignRole(id, role);
            res.json({ message: "Role updated" });
        } catch (err) {
            next(err);
        }
    },

    deactivateUser: async (req, res, next) => {
        try {
            await adminService.deactivateUser(req.params.id);
            res.json({ message: "User deactivated" });
        } catch (err) {
            next(err);
        }
    },

    activateUser: async (req, res, next) => {
        try {
            await adminService.activateUser(req.params.id);
            res.json({ message: "User activated" });
        } catch (err) {
            next(err);
        }
    }
};
