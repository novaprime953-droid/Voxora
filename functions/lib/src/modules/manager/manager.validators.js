"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizePagination = normalizePagination;
exports.validateManagerActionPayload = validateManagerActionPayload;
function normalizePagination(query) {
    const page = Number(query?.page ?? 1);
    const limit = Number(query?.limit ?? 20);
    return {
        page: Number.isFinite(page) && page > 0 ? page : 1,
        limit: Number.isFinite(limit) && limit > 0 ? Math.min(limit, 100) : 20,
        search: typeof query?.search === 'string' && query.search.trim() ? query.search.trim() : undefined,
    };
}
function validateManagerActionPayload(body) {
    if (!body || typeof body !== 'object') {
        throw new Error('Action payload is required');
    }
    return {
        reason: typeof body.reason === 'string' ? body.reason : 'No reason provided',
        note: typeof body.note === 'string' ? body.note : undefined,
    };
}
//# sourceMappingURL=manager.validators.js.map