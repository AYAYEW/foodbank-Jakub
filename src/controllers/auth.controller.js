const authService = require("../services/auth.service");

module.exports = {
    register: async (req, res, next) => {
        try {
            const { name, email, password } = req.body;
            await authService.register(name, email, password);
            res.json({ message: "Registration successful" });
        } catch (err) {
            next(err);
        }
    },

    login: async (req, res, next) => {
        try {
            const result = await authService.login(req.body.email, req.body.password);

            if (!result) {
                return res.status(401).json({ message: "Invalid email or password" });
            }

            res.json({
                token: result.token,
                role: result.role
            });
        } catch (err) {
            next(err);
        }
    },

    logout: async (req, res) => {
        res.json({ message: "Logged out" });
    }
};
