import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: String,
        email: String,
        password: {
            type: String,
            required: true,

        }
    }
);

const User = mongoose.model("User", userSchema);

export default User;