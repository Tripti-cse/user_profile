import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Signup = () => {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailErr, setEmailErr] = useState("");
  const [passwordErr, setPasswordErr] = useState("");
  const [confirmPasswordErr, setConfirmPasswordErr] = useState("");

  const validatePassword = (value) => {
    const errors = [];

    if (!/[A-Z]/.test(value))
      errors.push("Must include at least one uppercase letter");
    if (!/[0-9]/.test(value)) errors.push("Must be a number");
    if (!/[!@#$%^&*(),.?\":{}|<>]/.test(value))
      errors.push("Must be a special character");
    if (value.length < 6 || value.length > 10)
      errors.push("Length must be 6–10 characters");

    setPasswordErr(errors.join(", "));
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const isValidEmail = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(email);

    if (!isValidEmail) {
      setEmailErr("Please enter a valid Gmail address (test@gmail.com)");
      return;
    }

    if (passwordErr) {
      return;
    }
    if (password !== confirmPassword) {
      setConfirmPasswordErr("Passwords do not match");
      return;
    }

    setEmailErr("");

    console.log("FullName:", fullName);
    console.log("Email:", email);
    console.log("Password:", password);

    navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-green-50 to-teal-100">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-[380px] text-center">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">Sign Up</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring focus:ring-teal-300 outline-none"
            // required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailErr("");
            }}
            className={`w-full p-3 border rounded-lg outline-none 
            ${
              emailErr
                ? "border-red-500 focus:ring-red-300"
                : "focus:ring-teal-300"
            }`}
            // required
          />
          {emailErr && (
            <p className="text-red-600 text-sm text-left -mt-2">{emailErr}</p>
          )}

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              maxLength={10}
              onChange={(e) => {
                setPassword(e.target.value);
                validatePassword(e.target.value);
              }}
              className={`w-full p-3 border rounded-lg outline-none ${
                passwordErr
                  ? "border-red-500 focus:ring-red-300"
                  : "border outline-none"
              }`}
              // required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-600"
            >
              {showPassword ? <FaEye size={20} /> : <FaEyeSlash size={20} />}
            </button>
            {passwordErr && (
              <p className="text-red-500 text-sm text-left -mt-2">
                {passwordErr}
              </p>
            )}
          </div>

          <p className="text-gray-500 text-sm text-right">
            {password.length}/10
          </p>
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => {
              const value = e.target.value;
              setConfirmPassword(value);

              if (password !== value) {
                setConfirmPasswordErr("Passwords do not match");
              } else {
                setConfirmPasswordErr("");
              }
            }}
            className={`w-full p-3 border rounded-lg outline-none 
    ${
      confirmPasswordErr
        ? "border-red-500 focus:ring-red-300"
        : "focus:ring-teal-300"
    }`}
          />

          {confirmPasswordErr && (
            <p className="text-red-500 text-sm text-left -mt-2">
              {confirmPasswordErr}
            </p>
          )}
          <button
            type="submit"
            className="w-full bg-teal-700 hover:bg-teal-800 text-white py-3 rounded-lg transition"
          >
            Create Account
          </button>
        </form>

        <div className="mt-2 text-sm text-gray-600">
          <p>
            Already have an account?{" "}
            <button
              className="text-teal-700 hover:text-teal-900 font-semibold"
              onClick={() => navigate("/login")}
            >
              Log In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;   