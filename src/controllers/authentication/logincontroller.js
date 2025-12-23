import Admin from "../../models/adminmodel.js";

import Register from "../../models/registermodel.js";

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;


    const loginData = await Admin.findOne({
      email,
      Status: "Active"
    }).lean();

    if (!loginData) {
      return res.status(404).send({ message: "Admin not found or inactive" });
    }


    const validPassword = await Register.findOne(password, loginData.password);

    if (!validPassword) {
      return res.status(400).send({ message: "Invalid password" });
    }


    return res.send({
      adminId: loginData._id,
      email: loginData.email,
      message: "Login successfully",
      role: "admin"
    });

  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).send({ message: "An error occurred during login" });
  }
};