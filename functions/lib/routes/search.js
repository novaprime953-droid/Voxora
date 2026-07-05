"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const search_controller_1 = require("../modules/search/search.controller");
const router = (0, express_1.Router)();
router.get('/search', search_controller_1.handleSearch);
router.get('/trending', search_controller_1.handleTrendingKeywords);
exports.default = router;
//# sourceMappingURL=search.js.map