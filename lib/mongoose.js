import mongoose from "mongoose";
import { log } from "node:console";

const MONGODB_URI = process.env.MONGODB_URI;

export async function connectToDatabase() {
    try {
        if (mongoose.connection.readyState >= 1) {
            console.log("Already connected to MongoDB");
            return
        }

        await mongoose.connect(MONGODB_URI)
        console.log("MongoDB connected successfully");
        
    }
    catch (error) {
        console.log('Error connecting to MongoDB:', error);
    }
}