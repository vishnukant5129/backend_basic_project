
import { describe, it, expect, vi } from "vitest";
import { tokenBucket } from "../src/tokenBucket.js";

describe("Token Bucket Rate Limiter", () => {


    it("should refill tokens as time passes", () => {
        let currentTime = 1000;

        const now = vi.fn(() => currentTime);

        const limiter = tokenBucket({
            capacity: 5,
            refillRate: 2,
            now
        });

        // Empty the bucket
        for (let i = 0; i < 5; i++) {
            limiter.consume("client-A");
        }

        // Simulate 500 milliseconds passing
        currentTime += 500;

        const result = limiter.consume("client-A");

        expect(result.allowed).toBe(true);
        expect(result.remainingTokens).toBe(0);
    });


});
