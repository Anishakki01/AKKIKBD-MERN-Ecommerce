import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "mern_ecommerce",
    });
    console.log("MongoDB Connected 🚀");
  } catch (error) {
    console.log("MongoDB Connection Failed ❌", error);
  }
};

export default connectDB;
