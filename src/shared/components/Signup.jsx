import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
    const [formdata, setFormdata] = useState({});
    const navigate = useNavigate();

    const handleChange = (e) =>{
        const {name, value} = e.target;
        setFormdata({...formdata, [name]: value});
    }

    const handleregister = async(e) =>{
        e.preventDefault();
        const response = await axios.post("http://localhost:5000/api/apiRegister", formdata);
        if(response.data.message === "Data saved successfully") {
            setFormdata('');
            navigate("/login")
        }
       
    }

    return (
        <>
           <section className="shadow-2xl w-[45rem] mx-auto my-40 rounded-3xl bg-white">
    <div className="py-10 px-10">
        <h1 className="font-bold text-4xl text-center mb-8 text-gray-800">
            Signup Your Account
        </h1>
        <form onSubmit={handleregister} className="space-y-8">
            <div className="flex flex-col">
                <label className="font-semibold text-lg">Name</label>
                <input  type="text"  placeholder="Enter your name" name="name" value={formdata.name} onChange={handleChange}   className="mt-2 shadow-lg px-5 py-3 rounded-xl border-2 focus:border-blue-500 outline-none"/>
            </div>
            <div className="flex flex-col">
                <label className="font-semibold text-lg">Email</label>
                <input type="email"  placeholder="Enter your email" name="email" value={formdata.email} onChange={handleChange}  className="mt-2 shadow-lg px-5 py-3 rounded-xl border-2 focus:border-blue-500 outline-none"/>
            </div>
            <div className="flex flex-col">
                <label className="font-semibold text-lg">Password</label>
                <input  type="password" placeholder="Enter your password" name="password"   value={formdata.password} onChange={handleChange}     className="mt-2 shadow-lg px-5 py-3 rounded-xl border-2 focus:border-blue-500 outline-none"/>
            </div>
            <div className="flex flex-col">
                <label className="font-semibold text-lg">Address</label>
                <input  type="text"  placeholder="Enter your address" name="address"   value={formdata.address} onChange={handleChange}    className="mt-2 shadow-lg px-5 py-3 rounded-xl border-2 focus:border-blue-500 outline-none"/>
            </div>
            <div className="grid grid-cols-2 gap-6">
                <div>
                <div className="flex flex-col">
                    <label className="font-semibold text-lg">City</label>
                    <input type="text" placeholder="City" name="city" value={formdata.city} onChange={handleChange}    className="mt-2 shadow-lg px-5 py-3 rounded-xl border-2 focus:border-blue-500 outline-none" />
                </div>
                <div className="flex flex-col">
                    <label className="font-semibold text-lg">State</label>
                    <input  type="text" placeholder="State" name="state"   value={formdata.state} onChange={handleChange}      className="mt-2 shadow-lg px-5 py-3 rounded-xl border-2 focus:border-blue-500 outline-none"/>
                </div>
                </div>
            <div >
                <div className="flex flex-col">
                    <label className="font-semibold text-lg">Pincode</label>
                    <input  type="number"  placeholder="Pincode" name="pincode" value={formdata.pincode} onChange={handleChange}      className="mt-2 shadow-lg px-5 py-3 rounded-xl border-2 focus:border-blue-500 outline-none"/>
                </div>

                <div className="flex flex-col">
                    <label className="font-semibold text-lg">Phone Number</label>
                    <input  type="number" placeholder="Phone Number" name="phonenumber" value={formdata.phonenumber} onChange={handleChange}       className="mt-2 shadow-lg px-5 py-3 rounded-xl border-2 focus:border-blue-500 outline-none"/>
                </div>
            </div>
            </div>
            <div className="flex justify-center mt-5">
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-10 py-3 rounded-2xl text-lg shadow-lg transition-all duration-300"> Submit</button>
            </div>

            <div className="flex justify-center items-center mt-5">
                <p className="text-gray-500 font-semibold"> Already a member?   <Link to="/login"> <span className="text-blue-600 ml-1 hover:underline">Sign in</span> </Link></p>
            </div>
        </form>
    </div>
</section>




        </>
    )
}