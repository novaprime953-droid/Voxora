"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.query = query;
const db_1 = __importDefault(require("../db"));
const dbClient = db_1.default;
async function query(queryText, params) {
    try {
        if (params && params.length) {
            return await dbClient(queryText, ...params);
        }
        return await dbClient(queryText);
    }
    catch (err) {
        console.error('DB query error', err);
        throw err;
    }
}
exports.default = dbClient;
//# sourceMappingURL=dbClient.js.map