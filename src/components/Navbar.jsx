import { useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Navbar({ isLoggedIn, user }) {
  const navigate = useNavigate();

  return (
    <nav className="flex justify-between items-center px-10 py-7 bg-gray-100 shadow-sm h-20">

      <div className="flex items-center gap-2">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcscSkWEHFJdzgm2qpr4CZy8JFvqo6BUO66A&s"
          alt="Logo"
          className="w-10 h-10 rounded-full"
        />
        <h1 className="text-xl font-bold text-gray-800">
          Abhiwan Technology
        </h1>
      </div>

      <div>
        {!isLoggedIn ? (
          <div className="flex gap-4">
            <button 
              onClick={() => navigate("/login")} 
              className="px-5 py-2 bg-teal-800 rounded-lg text-white hover:bg-teal-700 cursor-pointer">
              Login
            </button>

            <button 
              onClick={() => navigate("/signup")} 
              className="px-5 py-2 bg-teal-800 text-white rounded-lg hover:bg-teal-700 border cursor-pointer">
              Signup
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <span className="text-gray-700 font-medium">
              Hi, {user?.name}
            </span>

            <img
              src={user.profilePic}
              alt="User"
              className="w-10 h-10 rounded-full border shadow"
            />
          </div>
        )}
      </div>

    </nav>
  );
}
