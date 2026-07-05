"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const notification_controller_1 = require("../modules/notifications/notification.controller");
const router = (0, express_1.Router)();
router.get('/:userId', notification_controller_1.handleListNotifications);
router.patch('/:notificationId/read', notification_controller_1.handleMarkRead);
exports.default = router;
//# sourceMappingURL=notifications.js.map