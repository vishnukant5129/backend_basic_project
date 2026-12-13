import "dotenv/config";
import mongoose from "mongoose";
import { faker } from "@faker-js/faker";
import User from "../models/User.js";

async function seedUsers() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected");

        const users = [];

        for (let i = 0; i < 1000; i++) {
            users.push({
                name: faker.person.fullName(),
                age: faker.number.int({ min: 18, max: 60 }),
                city: faker.location.city(),
                email: `user${i}_${faker.string.uuid()}@example.com`,
                phone: faker.string.numeric(10)
            });
        }

        await User.insertMany(users);

        console.log("1000 users inserted successfully");

    } catch (error) {
        console.error(error);
    } finally {
        await mongoose.disconnect();
    }
}

seedUsers();