const mongoose = require("mongoose");
const { Schema } = mongoose;

const ImageSchema = new Schema(
  {
    name: {
      type: String,
      required: true, 
      trim: true,
    },
    price: {
      type: Number,
      required: true, 
    },
    piece: {
      type: Number,
    },
   imagePath: [{ type: String, required: true }],
  },
  { timestamps: true }
);

const Food = mongoose.model("Food", ImageSchema);
module.exports = Food;