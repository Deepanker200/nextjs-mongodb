import { connectDB } from "@/lib/mongodb";

export async function GET() {
    await connectDB();

    console.log("API Call and DB connected");


    return Response.json({ message: "DB Connection fine on terminal" });

}