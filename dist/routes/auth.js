"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRoutes = void 0;
const express_1 = require("express");
const authcontroller_1 = require("../controllers/authcontroller");
//middleware to verify token
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
exports.authRoutes = router;
// POST /auth/register
router.post("/register", authcontroller_1.register);
// POST /auth/login
router.post("/login", authcontroller_1.login);
// POST /auth/logout
router.post("/logout", auth_1.auth, authcontroller_1.logout);
// GET /auth/me
router.get("/me", auth_1.auth, (req, res) => {
    res.json({ user: req.user });
});
