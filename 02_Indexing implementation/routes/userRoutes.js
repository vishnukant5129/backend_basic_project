import express from "express";
import User from "../models/user.js";

const router = express.Router();

// POST: Create User
router.post("/", async (req, res) => {
    try {
        const { name, age, city, email, phone } = req.body;

        const user = await User.create({
            name,
            age,
            city,
            email,
            phone
        });

        console.log(name);
        

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;