import { Link, useNavigate } from "react-router-dom";
import loginBg from "../assets/loginBg.png"
import { useState } from "react";
import BASE_URI from "../services/api";
import { ToastContainer, toast } from "react-toastify";

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handlesubmit = async (e) => {
    e.preventDefault()

    const response = await fetch(
      `${BASE_URI}/api/users/login`,
      {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      }
    )
    const data = await response.json()

    if (response.ok) {
      localStorage.setItem("userid", data._id);
      localStorage.setItem("Username", data.name);
      localStorage.setItem("token", data.token);
      toast.success("Login Successfull");
      navigate("/");

    } else {
      toast.error("Invalid Email or Password");
    }
  }


  return (
    <div className="min-h-screen bg-[#111] flex items-center justify-center px-4"
      style={{ backgroundImage: `url(${loginBg})` }}>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_5px_20px_rgba(0,0,0,0.3)] p-8">
        <h1 className="text-4xl font-bold text-center text-blue-600">
          Login
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Welcome Sign in to continue.
        </p>

        <form onSubmit={handlesubmit} className="space-y-5">
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Email
            </label>

            <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition" />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700"> Password</label>

            <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition" />
          </div>

          <div className="flex justify-between items-center text-sm">

            <Link to="/forgot-password" className="text-blue-600 hover:underline">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300" >
            Login
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link to="/Register"
            className="text-blue-600 font-semibold hover:underline" >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;