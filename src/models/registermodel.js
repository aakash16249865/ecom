import mongoose from "mongoose";
import db from "../config/db.js";

const RegisterSchema=new mongoose.Schema(
    {
        name:String,
        email:String,
        password:String,
        address:String,
        city:String,
        pincode:String,
        state:String,
        phonenumber:String

    }
)
const Register=db.model('Register',RegisterSchema);

export default Register;
