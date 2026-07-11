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
exports.handleGetWallet = handleGetWallet;
exports.handleCreditWallet = handleCreditWallet;
exports.handleDebitWallet = handleDebitWallet;
exports.handleListTransactions = handleListTransactions;
const service = __importStar(require("./wallet.service"));
async function handleGetWallet(req, res) {
    try {
        const wallet = await service.getWallet(req.params.userId);
        res.json({ ok: true, wallet });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to load wallet' });
    }
}
async function handleCreditWallet(req, res) {
    try {
        const tx = await service.creditWallet(req.params.userId, req.body.coins ?? 0, req.body.diamonds ?? 0, req.body.reason);
        res.json({ ok: true, transaction: tx });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to credit wallet' });
    }
}
async function handleDebitWallet(req, res) {
    try {
        const tx = await service.debitWallet(req.params.userId, req.body.coins ?? 0, req.body.diamonds ?? 0, req.body.reason);
        res.json({ ok: true, transaction: tx });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to debit wallet' });
    }
}
async function handleListTransactions(req, res) {
    try {
        const transactions = await service.listTransactions(req.params.userId);
        res.json({ ok: true, transactions });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to list transactions' });
    }
}
exports.default = { handleGetWallet, handleCreditWallet, handleDebitWallet, handleListTransactions };
//# sourceMappingURL=wallet.controller.js.map