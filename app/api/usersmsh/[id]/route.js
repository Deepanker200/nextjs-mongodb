import {connectToDatabase} from "@/lib/mongoose";
import {NextResponse} from "next/server";
import User from "@/models/User";

export async function PUT(req,{params}) {
    try{
        await connectToDatabase();
        const body = await req.json();
        const {id} = await params;
        const user = await User.findByIdAndUpdate(id, body, { new: true });

        return NextResponse.json({
            message: "User updated successfully",
            data: user
        });
    }
    catch(error){
        return NextResponse.json({
            message: "Error updating user",
            error: error.message,
            status: 500
        });
    }
}

export async function DELETE(req,{params}) {
    try{
        await connectToDatabase();
        const {id} = await params;
        const user = await User.findByIdAndDelete(id);
        return NextResponse.json({
            message: "User deleted successfully",
            data: user
        });
    }
    catch(error){
        return NextResponse.json({
            message: "Error deleting user",
            error: error.message,
            status: 500
        });
    }
}