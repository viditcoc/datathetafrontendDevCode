import { useState } from "react";
import logo from "../assets/logo.svg";
import { useNavigate } from "react-router-dom";
import ForgotPassword from "@components/layouts/ForgotPassword";

function Login() {
  const [formType, setFormType] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="bg-[#0D0F24] login-bg">
      <div className="min-h-screen text-white max-w-3/4 mx-auto justify-between flex flex-col">
        {/* Top Bar */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/10">
          <div className="flex items-center space-x-4 gap-4">
            <img src={logo} className="w-30 object-contain mx-auto" />
          </div>
          <div className="flex items-center space-x-2 text-white/60 hover:text-white cursor-pointer hidden">
            <span>About</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path
                fillRule="evenodd"
                d="M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5zM10.5 9.75A.75.75 0 0112 9h.007a.75.75 0 01.743.648l.007.102V15a.75.75 0 01-1.493.102l-.007-.102V9.75zm.75-3a.75.75 0 100 1.5.75.75 0 000-1.5z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        <div className="flex flex-col md:flex-row w-full max-w-7xl px-6 py-12 max-auto">
          {/* Left Side */}
          <div className="md:w-1/2 flex flex-col justify-center space-y-6">
             
              <ForgotPassword onBack={() => navigate(-1)} />
           
          </div>

          {/* Right Side */}
          <div className="md:w-1/2 mt-10 md:mt-0 flex items-center justify-center">{/* Right section optional */}</div>
        </div>

        <footer className="text-xs text-gray-500 pt-6 pb-6 px-6">
          © DataTheta 2025. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default Login;
