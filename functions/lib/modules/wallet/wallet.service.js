"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWallet = getWallet;
exports.creditWallet = creditWallet;
exports.debitWallet = debitWallet;
exports.listTransactions = listTransactions;
const repo = __importStar(require("./wallet.repository"));
const auditLog_1 = require("../../lib/auditLog");
const notificationService_1 = require("../../lib/notificationService");
async function getWallet(userId) {
    return (await repo.getWallet(userId)) || (await repo.createWallet(userId));
}
async function creditWallet(userId, coins = 0, diamonds = 0, reason = 'adjustment') {
    const tx = await repo.creditWallet(userId, coins, diamonds, reason);
    await (0, auditLog_1.logAction)(userId, 'wallet_credit', { coins, diamonds, reason });
    await (0, notificationService_1.sendInAppNotification)(userId, 'wallet_credit', { coins, diamonds, reason });
    return tx;
}
async function debitWallet(userId, coins = 0, diamonds = 0, reason = 'adjustment') {
    const tx = await repo.debitWallet(userId, coins, diamonds, reason);
    await (0, auditLog_1.logAction)(userId, 'wallet_debit', { coins, diamonds, reason });
    await (0, notificationService_1.sendInAppNotification)(userId, 'wallet_debit', { coins, diamonds, reason });
    return tx;
}
async function listTransactions(userId) {
    return repo.listTransactions(userId);
}
exports.default = { getWallet, creditWallet, debitWallet, listTransactions };
//# sourceMappingURL=wallet.service.js.map