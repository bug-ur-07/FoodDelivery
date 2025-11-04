const mongoose = require("mongoose");

const ConnectDB = async () => {
  try {
    mongoose.set("strictQuery", false);
    const connection = await mongoose.connect(
      process.env.MONGOOSE
    );
     console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
  }
};

module.exports = ConnectDB;
