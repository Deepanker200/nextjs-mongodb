import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET() {
    const db = await connectDB();

    const users = await db.collection("users").find({}).toArray();

    return NextResponse.json({ users });
}

export async function POST(request) {
    const db = await connectDB();
    const userData = await request.json();
    const result = await db.collection("users").insertOne(userData);
    return NextResponse.json({
        message: 'User created successfully',
        data: result
    });
}


//For update everything of user we use PUT method
export async function PUT(request) {
    const db = await connectDB();
    const body = await request.json();

    const { id, name, age } = body;

    if (!id) {
        return NextResponse.json({
            message: "User ID is required for update",
            status: 400
        });
    }

    const result = await db.collection("users")
        .updateOne(
            { _id: new ObjectId(id) },
            { $set: { name, age } }
        );
    return NextResponse.json({
        message: 'User updated successfully using PUT API',
        data: result
    });
}

//For update specific fields of user we use PATCH method
export async function PATCH(request) {
    const db = await connectDB();
    const body = await request.json();

    const { id, ...updatedFields } = body;

    if (!id) {
        return NextResponse.json({
            error: "User ID is required for update",
            status: 400
        });
    }

    const result = await db.collection("users")
        .updateOne(
            { _id: new ObjectId(id) },
            { $set: updatedFields }
        );
    return NextResponse.json({
        message: 'User updated successfully using PATCH API',
        data: result
    });
}

export async function DELETE(request) {
    try{
        const db= await connectDB();
        const body= await request.json();
        const {id}=body;

        const result= await db.collection("users").deleteOne({_id:new ObjectId(id)});

        if(result.deletedCount===0){
            return NextResponse.json({
                message: 'User not found',
                status: 404
            });
        }

        return NextResponse.json({
            message: 'User deleted successfully',
            data: result
        });

    }catch(error){
        return NextResponse.json({
            message: 'Error deleting user',
            error: error.message,
            status: 500
        });
    }
}