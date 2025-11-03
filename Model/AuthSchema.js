const mongoose = require("mongoose");
const { Schema } = mongoose;

const AuthSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: Schema.Types.Mixed,
      required: true,
    },
    number: {
      type: Number,
    },
    address: [
      {
        city: {
          type: String,
          required: true,
        },
        street: {
          type: Schema.Types.Mixed,
          required: true,
        },
        pincode: {
          type: Number,
          required: true,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);
const Auth = mongoose.model("Auth", AuthSchema);
module.exports = Auth;
