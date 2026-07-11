"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizePagination = normalizePagination;
exports.validateCreateUserPayload = validateCreateUserPayload;
exports.validateUpdateUserPayload = validateUpdateUserPayload;
function normalizePagination(query) {
    const page = Number(query?.page ?? 1);
    const limit = Number(query?.limit ?? 20);
    return {
        page: Number.isFinite(page) && page > 0 ? page : 1,
        limit: Number.isFinite(limit) && limit > 0 ? Math.min(limit, 100) : 20,
        search: typeof query?.search === 'string' && query.search.trim() ? query.search.trim() : undefined,
    };
}
function validateCreateUserPayload(body) {
    if (!body?.email || typeof body.email !== 'string') {
        throw new Error('Email is required');
    }
    if (!body?.display_name || typeof body.display_name !== 'string') {
        throw new Error('Display name is required');
    }
    return {
        email: body.email,
        display_name: body.display_name,
        role: body.role ?? 'member',
        status: body.status ?? 'active',
        country: body.country ?? 'unknown',
        vip_level: body.vip_level ?? 0,
        coins: body.coins ?? 0,
        diamonds: body.diamonds ?? 0,
    };
}
function validateUpdateUserPayload(body) {
    if (!body || typeof body !== 'object') {
        throw new Error('Update payload is required');
    }
    return body;
}
//# sourceMappingURL=owner.validators.js.map