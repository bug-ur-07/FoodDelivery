const AUTH_SCHEMA = require("../Model/AuthSchema");
const FOOD_SCHEMA = require("../Model/ImageSchema");
const bcrypt = require("bcrypt");

const REGISTER_USER = async (req, res) => {
  try {
    const { name, email, password, number, address } = req.body;
    //************************HASHING*******************

    if (typeof address === "string") {
      console.log("ITS A STRING");
    }
    console.log(address[0].city);

    const saltRounds = 10;
    const hashing = await bcrypt.hash(password, saltRounds);

    const create = await AUTH_SCHEMA.create({
      name,
      email,
      password: hashing,
      number,
      address: [
        {
          city: address[0].city,
          street: address[0].street,
          pincode: address[0].pincode,
        },
      ],
    });
    console.log(create);
    res.status(200).send(create);
  } catch (error) {
    // console.error(error);
    res.send(error);
  }
};

const LOGIN = async (req, res) => {
  try {
    const { email, password } = req.body;
    const loggedin = await AUTH_SCHEMA.findOne({ email });

    if (!loggedin) {
      res.status(404).send("user not found");
    }

    isMatch = await bcrypt.compare(password, loggedin.password);
    if (isMatch) {
      res.send(loggedin);
    } else {
      res.status(404).send("password is incorrect");
    }
  } catch (error) {
    console.error(error);
    res.send(error);
  }
};

const FORGOT_PASSWORD = async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    const user = await AUTH_SCHEMA.findOne({ email });
    if (!user) {
      res.status(404).send("user not found");
    }

    const hashing = await bcrypt.hash(String(newPassword), 10);
    user.password = hashing;
    await user.save();

    res.send(user);
  } catch (error) {
    console.error(error);
    res.status(401).send(error);
  }
};

const IMAGE_UPLOAD = (async (req , res)=>{
  try {
    
    console.log(req.files , " file##### ");
    console.log(req.body , " body##### ");

    if(!req.files || req.files.length === 0){
      res.status(400).send(error)
      console.error(error)
    }

    const imagePaths = req.files.map(file => file.path);

    const newFood = await FOOD_SCHEMA.create({
      name: req.body.name,
      price: req.body.price,
      piece: req.body.piece,
      imagePath: imagePaths, 
    });

    res.status(200).json({
      message: "Food item added successfully",
      food: newFood,
    });

  } catch (error) {
    console.error(error);
    res.status(500).send(error.message || "Upload failed");
  }
});


module.exports = { REGISTER_USER, LOGIN, FORGOT_PASSWORD , IMAGE_UPLOAD };
