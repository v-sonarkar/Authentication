import React from "react";
import Navbar from "../Components/Navbar.jsx";
import { assets } from "../assets/assets.js";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../Context/AppContext.jsx";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const { backendUrl, isLoggedIn, setIsLoggedIn, userData, setUserData } =
    React.useContext(AppContext);

  const [state, setState] = React.useState("Sign Up");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const onSubmitHandler = async (e) => {
    try{
        e.preventDefault();
        axios.defaults.withCredentials = true;
        if (state === "Sign Up") {
          const { data, status } = await axios.post(
            `${backendUrl}/api/auth/register`,
            {
              name,
              email,
              password,
            }
          );
          if (status === 201 || data?.user) {
            setIsLoggedIn(true);
            setUserData(data?.user || null);
            toast.success(data?.message || "Registered successfully");
            navigate("/");
          } else {
            toast.error(data?.message || "Registration failed");
          }
        }
        else if (state === "Login") {
          const { data, status } = await axios.post(
            `${backendUrl}/api/auth/login`,
            {
              email,
              password,
            }
          );

          if (status === 200 || data?.user) {
            setIsLoggedIn(true);
            setUserData(data?.user || null);
            toast.success(data?.message || "Logged in successfully");
            navigate("/");
          } else {
            toast.error(data?.message || "Login failed");
          }
        }
    }
    catch(error){
        const msg = error.response?.data?.message || error.message || "Request failed";
        console.error("Auth error:", {
          url: state === "Sign Up" ? `${backendUrl}/api/auth/register` : `${backendUrl}/api/auth/login`,
          status: error.response?.status,
          data: error.response?.data
        });
        toast.error(msg);
    }
  };

  return (
    <div className="flex flex-col gap-10 items-center justify-center min-h-screen px-6 sm:px-0 bg-linear-to-br from-blue-200 to-purple-400">
      <img
        onClick={() => navigate("/")}
        src={assets.logo}
        alt="header image"
        className=" rounded-full mb-6 absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer"
      />
      <div className="bg-slate-500 p-10 rounded-3xl shadow-lg w-full max-w-md text-gray-800 flex flex-col items-center sm:w-96  ">
        <h2 className="text-3xl font-semibold text-white text-center mb-3">
          {state === "Sign Up"
            ? "Create Your Account"
            : "Login to Your Account"}
        </h2>
        <p className="text-center text-md mb-6">
          {state === "Sign Up"
            ? "Join us to get started with your new account."
            : "Welcome back! Please login to continue."}
        </p>
        <form onSubmit={onSubmitHandler}>
          {state === "Sign Up" && (
            <div className="flex items-center  gap-3 w-full px-5 py-2.5 rounded-full bg-[#f0f0f0] mb-4">
              <img
                src={assets.person_icon}
                alt="person icon"
                className="inline w-6 h-6 mr-2"
              />
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                type="text"
                placeholder="Username"
                required
                className=" bg-transparent outline-none "
              />
            </div>
          )}
          <div className="flex items-center  gap-3 w-full px-5 py-2.5 rounded-full bg-[#f0f0f0] mb-4">
            <img
              src={assets.mail_icon}
              alt="person icon"
              className="inline w-6 h-6 mr-2"
            />
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              placeholder="Email"
              required
              className=" bg-transparent outline-none "
            />
          </div>

          <div className="flex items-center  gap-3 w-full px-5 py-2.5 rounded-full bg-[#f0f0f0] mb-4">
            <img
              src={assets.lock_icon}
              alt="lock icon"
              className="inline w-6 h-6 mr-2"
            />
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="password"
              placeholder="Password"
              required
              className=" bg-transparent outline-none "
            />
          </div>
          <p
            onClick={() => navigate("/reset-password")}
            className="mb-4 text-indigo-900 cursor-pointer"
          >
            Forgot Password?
          </p>
          <button className="w-full py-2.5 rounded-full bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold hover:from-blue-700 hover:to-purple-700 transition-all">
            {state === "Sign Up" ? "Sign Up" : "Login"}
          </button>
        </form>
        {state === "Sign Up" ? (
          <p
            className="mt-6 text-center text-gray-200 cursor-pointer"
            onClick={() => setState(state === "Sign Up" ? "Login" : "Sign Up")}
          >
            Already have an account?{" "}
            <span
              onClick={() => setState("Login")}
              className="text-white font-semibold "
            >
              Login here
            </span>
          </p>
        ) : (
          <p
            className="mt-6 text-center text-gray-200 cursor-pointer"
            onClick={() => setState(state === "Sign Up" ? "Login" : "Sign Up")}
          >
            Don't have an account?{" "}
            <span
              onClick={() => setState("Sign Up")}
              className="text-white font-semibold "
            >
              Sign Up here
            </span>
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
