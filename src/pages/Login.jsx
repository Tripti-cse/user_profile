import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailErr, setEmailErr] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const isValidEmail = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(email);

    if (!isValidEmail) {
      setEmailErr("Please enter a valid Gmail address (example@gmail.com)");
      return;
    }

    setEmailErr("");

    console.log("Email:", email);
    console.log("Password:", password);

    navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-green-50 to-teal-100">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-[380px] text-center">
        <h2 className="text-2xl font-semibold mb-6">Login</h2>

        <form onSubmit={handleLogin} className="space-y-4 relative">
          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailErr("");
              }}
              className={`w-full p-3 border rounded-lg outline-none 
                ${emailErr ? "border-red-500 focus:ring-red-300" : "focus:ring-teal-300"}`}
              required
            />

            {emailErr && (
              <p className="text-red-600 text-sm mt-1 text-left">
                {emailErr}
              </p>
            )}
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring focus:ring-teal-300 outline-none"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-600"
            >
              {showPassword ? <FaEye size={20} /> : <FaEyeSlash size={20} />}
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-teal-700 hover:bg-teal-800 text-white py-3 rounded-lg transition"
          >
            Log In
          </button>
        </form>

        <div className="mt-6 text-sm text-gray-600">
          <button className="text-teal-700 hover:text-teal-900 font-medium">
            Forgot Password?
          </button>

          <p className="mt-4">
            Don't have an account?{" "}
            <button
              className="text-teal-700 hover:text-teal-900 font-semibold"
              onClick={() => navigate("/signup")}
            >
              Get Started
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
