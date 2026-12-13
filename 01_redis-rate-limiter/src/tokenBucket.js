export function tokenBucket({
    capacity, refillRate, now = () => Date.now()
}) {

    const clients = new Map();

    function consume(clientId, cost = 1) {
        const currentTime = now();

        let bucket = clients.get(clientId);

        if (!bucket) {
            bucket = {
                tokens: capacity,
                lastRefilTime: currentTime
            };
        }

        let elapsedTime = (currentTime - bucket.lastRefilTime) / 1000;

        const newTokens = elapsedTime * refillRate;

        bucket.tokens = Math.min(capacity, bucket.tokens + newTokens);

        bucket.lastRefilTime = currentTime;

        if (bucket.tokens >= cost) {
            bucket.tokens -= cost;

            clients.set(clientId, bucket);

            return {
                allowed: true,
                remainingTokens: bucket.tokens,
                retryAfter: 0
            };
        }
        clients.set(clientId, bucket);

        const retryAfter = (cost - bucket.tokens) / refillRate;

        return {
            allowed: false,
            remainingTokens: bucket.tokens,
            retryAfter: Math.ceil(retryAfter)
        };
    }

    return { consume };
};
