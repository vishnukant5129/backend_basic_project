
import { tokenBucket } from "../tokenBucket.js";

export function createRateLimiter({
    capacity = 5,
    refillRate = 1
} = {}) {
    const limiter = tokenBucket({
        capacity,
        refillRate
    });

    return function rateLimiter(req, res, next) {
        const clientId = req.ip;
        const result = limiter.consume(clientId);

        res.setHeader("X-RateLimit-Limit", capacity);
        res.setHeader(
            "X-RateLimit-Remaining",
            result.remainingTokens
        );

        if (!result.allowed) {
            res.setHeader("Retry-After", result.retryAfter);

            return res.status(429).json({
                message: "Too many requests",
                retryAfter: result.retryAfter
            });
        }

        next();
    };
}