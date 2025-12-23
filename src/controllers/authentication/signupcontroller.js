import Register from "../../models/registermodel.js";

export const signup = async (req, res) => {
  const registerData = await new Register(req.body).save();
  res.send({registerData, message: "Data saved successfully"})
  
}
