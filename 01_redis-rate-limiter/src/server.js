import express from "express";
import { createRateLimiter } from "./middleware/rateLimiter.js";

const app = express();

app.get("/", (req, res) => {
    res.send("Rate Limiter Server Running");
});

app.get(
    "/api/test",
    createRateLimiter({
        capacity: 5,
        refillRate: 1
    }),
    (req, res) => {
        res.json({ message: "Request successful" });
    }
);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});