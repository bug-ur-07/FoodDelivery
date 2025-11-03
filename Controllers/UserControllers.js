const AUTH_SCHEMA = require("../Model/AuthSchema");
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

module.exports = { REGISTER_USER, LOGIN, FORGOT_PASSWORD };
