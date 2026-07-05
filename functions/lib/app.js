"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const health_1 = __importDefault(require("./routes/health"));
const authApi_1 = __importDefault(require("./api/authApi"));
const users_1 = __importDefault(require("./routes/users"));
const rooms_1 = __importDefault(require("./routes/rooms"));
const wallet_1 = __importDefault(require("./routes/wallet"));
const notifications_1 = __importDefault(require("./routes/notifications"));
const search_1 = __importDefault(require("./routes/search"));
const app = (0, express_1.default)();
app.use(body_parser_1.default.json());
app.use(health_1.default);
app.use('/auth', authApi_1.default);
app.use('/users', users_1.default);
app.use('/rooms', rooms_1.default);
app.use('/wallet', wallet_1.default);
app.use('/notifications', notifications_1.default);
app.use('/search', search_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map