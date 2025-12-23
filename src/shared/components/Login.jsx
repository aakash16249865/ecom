import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
     const [formdata, setFormdata] = useState({});
    const navigate = useNavigate();

    const handleChange = (e) =>{
        const {name, value} = e.target;
        setFormdata({...formdata, [name]: value});
    }

    const handlelogin = async(e) =>{
        e.preventDefault();
        const response = await axios.post("http://localhost:5000/api/apiadmin", formdata);
        if(response.data.role === "admin") {
            setFormdata('');
            navigate("/admin/dash")
        }
        
        if(response.data.message === "Data saved successfully") {
            setFormdata('');
            navigate("/login")
        }
       
    }
    return (
        <>
            <section className="shadow-2xl w-[40rem] h-[40rem] mx-auto my-70 rounded-2xl  ">
                <div className="py-8">
                <div className="">
                    <div>
                        <h1 className="font-bold text-4xl  flex justify-center items-center">Sign In your account ?</h1>
                    </div>
                <div>
            <form className=" " onSubmit={handlelogin} >
                <div className="flex justify-center items-center mt-10">
               <div>
                   <label className="font-semibold text-lg">Email</label>
                   <div>
                      <input type="email" placeholder="enter your email" value={formdata.email} onChange={handleChange} className="mt-3 shadow-2xl px-10 py-2 rounded-2xl border-2" />
                      </div>
                </div>
                </div>
                <div className="flex justify-center items-center mt-10">
               <div>
                   <label className="font-semibold text-lg">Password</label>
                   <div>
                      <input type="text" placeholder="enter your password"  value={formdata.password} onChange={handleChange}  className="mt-3 shadow-2xl px-10 py-2 rounded-2xl border-2" />
                      </div>
                </div>
                </div>
                   <div className=" mt-10 ml-60">
                 <div className=" mt-5">
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-10 py-3 rounded-2xl text-lg shadow-lg transition-all duration-300"> Submit</button>
            </div>

            <div className=" mt-5">
                <p className="text-gray-500 font-semibold"> not a member?   <Link to="/signup"> <span className="text-blue-600 ml-1 hover:underline">Sign up</span> </Link></p>
            </div>
                </div>

        
                 
            </form>
                    </div>
                </div>
                </div>

            </section>

        </>
    )
}