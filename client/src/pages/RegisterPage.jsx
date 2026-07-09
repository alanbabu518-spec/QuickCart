import { Link } from "react-router-dom";
import loginBg from '../assets/loginBg.png'
import { useState } from "react";
import BASE_URI from "../services/api";
import {ToastContainer,toast} from 'react-toastify'
import { useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    const handlesubmit = async (e) => {
        e.preventDefault();

        const response = await fetch(
            `${BASE_URI}/api/users/register`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    name,
                    email,
                    password
                }),
            }
        );
        const data = await response.json();

        if(response.ok){
            localStorage.setItem("token",data.token)
            localStorage.setItem("Username",data.name)
            toast.success("Registration Successfull")
            navigate("/")
        }else{
            alert(data.message)
        }
    }

    return (
        <div className="min-h-screen bg-[#111] flex items-center justify-center px-4"
            style={{ backgroundImage: `url(${loginBg})` }}>
            <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_5px_20px_rgba(0,0,0,0.3)] p-8">
                <h1 className="text-4xl font-bold text-center text-blue-600">
                    Register
                </h1>

                <p className="text-center text-gray-500 mt-2 mb-8">
                    Welcome Register to continue.
                </p>

                <form onSubmit={handlesubmit} className="space-y-5">
                    <div>
                        <label className="block mb-2 font-medium text-gray-700">Name</label>
                    </div>

                    <input type="text" placeholder="Enter your Name" value={name} onChange={(e)=>setName(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition" />

                    <div>
                        <label className="block mb-2 font-medium text-gray-700">
                            Email
                        </label>

                        <input type="email" placeholder="Enter your email" value={email} onChange={(e)=>setEmail(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition" />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium text-gray-700"> Password</label>

                        <input type="password" placeholder="Enter your password" value={password} onChange={(e)=>setPassword(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition" />
                    </div>

                    <button type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 mt-3" >
                        Register
                    </button>
                </form>

                <p className="text-center text-gray-600 mt-6">
                    Already have an account?{" "}
                    <Link to="/Login"
                        className="text-blue-600 font-semibold hover:underline" >
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;