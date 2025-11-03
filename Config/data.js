const mongoose = require("mongoose");

const ConnectDB = async () => {
  try {
    mongoose.set("strictQuery", false);
    const connection = await mongoose.connect(
      process.env.mongoose
    );
    console.log(`mongoDb is connected ${(await connection).connection.host}`);
  } catch (error) {
    handleError(error);
  }
};

module.exports = ConnectDB;
