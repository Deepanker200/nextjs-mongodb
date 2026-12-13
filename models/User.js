import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    company: {
        type: String,
        required: true
    }
},
    { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);
export default User;

//Note: So mongoose.models.User || mongoose.model(...) means 
// "reuse the model if it's already registered." 
// It's harmless in plain Node, just unnecessary, 
// and it's required in Next.js because 
// of HMR and per-route bundling.