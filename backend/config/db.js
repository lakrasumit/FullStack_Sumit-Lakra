import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database connection success");
    } catch (error) {
        console.log("Error connecting to database");
        process.exit(1);
    }
}

export default connectDB;