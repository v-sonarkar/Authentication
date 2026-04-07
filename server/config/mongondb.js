import mongoose  from "mongoose";

 const connectDB = async () => {

    mongoose.connection.on("connected", () => {
        console.log("Mongoose connected to DB");
    });

    mongoose.connection.on("error", (err) => {
        console.log("Mongoose connection error:", err);
    });
  try {
    await mongoose.connect(`${process.env.MONGODB_URL}/mern-auth`); 
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1); // Exit process with failurez
  } 
};

    export default connectDB;