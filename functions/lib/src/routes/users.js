"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_service_1 = require("../modules/users/user.service");
const router = (0, express_1.Router)();
router.get('/:userId/profile', async (req, res) => {
    try {
        const profile = await (0, user_service_1.getProfile)(req.params.userId);
        res.json({ ok: true, profile });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to load profile' });
    }
});
router.put('/:userId/profile', async (req, res) => {
    try {
        const updated = await (0, user_service_1.updateProfile)(req.params.userId, req.body, req.headers['x-user-id']);
        res.json({ ok: true, profile: updated });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to update profile' });
    }
});
exports.default = router;
//# sourceMappingURL=users.js.map