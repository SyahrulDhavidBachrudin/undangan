import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import IconShow from "../assets/icon/buka.svg";
import IconHide from "../assets/icon/nutup.svg";

const Login = () => {
  const [roleUI, setRoleUI] = useState("client"); // UI toggle, tidak dipakai saat login
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  const navigate = useNavigate();

  // 🔒 Jika sudah login, redirect ke halaman sesuai role
  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    const userRole = localStorage.getItem("userRole") || sessionStorage.getItem("userRole");
    if (token && userRole) navigate(`/${userRole}`);
  }, []);

  // 🔐 LOGIN handler
  const handleLogin = async () => {
    if (!username || !password) {
      setErrMsg("Username dan password wajib diisi");
      return;
    }

    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_BASE}/api/login`,
        { username, password }
      );

      const { token, role } = data;
      const stayLoggedIn = document.getElementById("stay").checked;

      const storage = stayLoggedIn ? localStorage : sessionStorage;
      storage.setItem("token", token);
      storage.setItem("userRole", role);

      navigate(`/${role}`);
    } catch (err) {
      setErrMsg(
        err.response?.data?.message ||
        err.message ||
        "Terjadi kesalahan saat login"
      );
    }
  };

  return (
    <div className="min-h-screen bg-white px-4 pt-20">
      <div className="bg-white mx-auto max-w-sm w-full p-8 shadow-xl rounded-lg">
        {/* LOGO */}
        <div className="text-center mb-6">
          <h1 className="text-6xl font-spicyrice tracking-widest text-[#0F0E83] leading-tight">
            RAYA<br />RAYU
          </h1>
        </div>

        {/* Judul */}
        <h2 className="text-center font-medium text-lg mb-3">Log in for</h2>

        {/* Error */}
        {errMsg && <p className="text-center text-red-600 text-sm mb-4">{errMsg}</p>}

        {/* Toggle Role UI (kosmetik) */}
        <div className="flex justify-center mb-6">
          <div className="relative bg-[#F6F6FB] rounded-full p-1 flex w-full max-w-[280px] shadow-inner">
            <div
              className={`absolute top-1 bottom-1 w-1/2 rounded-full transition-all duration-300 bg-[#0381FE] z-0 ${
                roleUI === "client" ? "left-1" : "left-1/2"
              }`}
            ></div>
            <button
              type="button"
              onClick={() => setRoleUI("client")}
              className={`w-1/2 py-2 z-10 font-semibold rounded-full transition-colors duration-300 ${
                roleUI === "client" ? "text-white" : "text-black"
              }`}
            >
              Client
            </button>
            <button
              type="button"
              onClick={() => setRoleUI("usher")}
              className={`w-1/2 py-2 z-10 font-semibold rounded-full transition-colors duration-300 ${
                roleUI === "usher" ? "text-white" : "text-black"
              }`}
            >
              Usher
            </button>
          </div>
        </div>

        {/* Input Username */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Username"
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        {/* Input Password */}
        <div className="relative mb-4">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full px-3 py-2 border rounded pr-10 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-2.5"
          >
            <img
              src={showPassword ? IconShow : IconHide}
              alt="toggle password"
              className="w-5 h-5 opacity-70"
            />
          </button>
        </div>

        {/* Stay Logged In */}
        <div className="flex items-center text-sm mb-4">
          <input type="checkbox" id="stay" className="mr-2" />
          <label htmlFor="stay">Tetap login</label>
        </div>

        {/* Button Login */}
        <button
          onClick={handleLogin}
          className="w-full bg-[#0381FE] text-white py-2 rounded-full hover:bg-blue-600 transition"
        >
          Log in
        </button>
      </div>
    </div>
  );
};

export default Login;
