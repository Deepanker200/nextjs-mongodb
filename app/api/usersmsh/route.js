import { connectToDatabase } from "@/lib/mongoose";
import { NextResponse } from "next/server";
import User from "@/models/User";


//POST API
export async function POST(req) {
    try {
        await connectToDatabase();
        const body = await req.json();

        const user = await User.create(body);

        return NextResponse.json({
            message: "User created successfully",
            data: user
        });
    } catch (error) {
        return NextResponse.json({
            message: "Error creating user",
            error: error.message,
            status: 500
        });
    }
}


//GET API
export async function GET() {
    try {
        await connectToDatabase();
        const users=await User.find();

        return NextResponse.json({
            message: "Users fetched successfully",
            data: users,
            status: 200
        });

    } catch (error) {
        return NextResponse.json({
            message: "Error fetching users",
            error: error.message,
            status: 500
        });
    }
}