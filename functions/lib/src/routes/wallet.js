"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const wallet_controller_1 = require("../modules/wallet/wallet.controller");
const router = (0, express_1.Router)();
router.get('/:userId', wallet_controller_1.handleGetWallet);
router.post('/:userId/credit', wallet_controller_1.handleCreditWallet);
router.post('/:userId/debit', wallet_controller_1.handleDebitWallet);
router.get('/:userId/transactions', wallet_controller_1.handleListTransactions);
exports.default = router;
//# sourceMappingURL=wallet.js.map