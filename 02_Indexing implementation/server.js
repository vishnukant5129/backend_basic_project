import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(express.json());

await connectDB();

app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
    res.send("Server is running");
});

app.listen(process.env.PORT || 5000, () => {
    console.log("Server running ");
});