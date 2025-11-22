import React from "react";

export default function HeroSection({ user, isLoggedIn = false}) {

  const company = {
    name: "Abhiwan Technology Pvt Ltd",
    founded: "June 2018",
    email: "support@abhiwan.com",
    office: "Delhi, India",
    mission: "IT Services and IT Consulting",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcscSkWEHFJdzgm2qpr4CZy8JFvqo6BUO66A&s"
  };

  return (
    <section className="w-full flex flex-col md:flex-row items-center justify-between px-35 py-20 bg-linear-to-br from-green-50 to-teal-100">

      <div className="md:w-1/2 space-y-5">
        <h1 className="md:text-4xl text-xl font-bold leading-tight text-gray-800">
          Here you can find<br /> {isLoggedIn ? "User Details" : "Company Details"}
        </h1>
        <p className="text-gray-600 md:text-lg text-xl">
          {isLoggedIn
            ? "After login or signup you get user data here."
            : "You are currently not logged in. Showing company information."}
        </p>
      </div>

      <div className="md:w-1/2 flex justify-center mt-10 md:mt-0 relative">

        <div className="bg-white shadow-xl rounded-xl p-6 w-96 h-75 relative z-10">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            {isLoggedIn ? "User Details" : "Company Details"}
          </h3>

          {isLoggedIn ? (
            <div className="space-y-2 text-gray-700">
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Username:</strong> {user.username}</p>
              <p><strong>Age:</strong> {user.age}</p>
              <p><strong>Gender:</strong> {user.gender}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Registered On:</strong> {user.registrationDate}</p>
            </div>
          ) : (
            <div className="space-y-2 text-gray-700">
              <p><strong>Company:</strong> {company.name}</p>
              <p><strong>Founded:</strong> {company.founded}</p>
              <p><strong>Email:</strong> {company.email}</p>
              <p><strong>Office:</strong> {company.office}</p>
              <p><strong>Mission:</strong> {company.mission}</p>
            </div>
          )}
        </div>

        <div className="absolute md:right-14 right-10 top-6 z-50 flex flex-col items-center">

          {isLoggedIn ? (
            <>
              <img
                src={user.profilePic}
                alt="User"
                className="w-20 h-20 rounded-full border-2 shadow-md"
              />
              <p className="mt-2 font-semibold text-sm text-gray-800">{user.name}</p>
            </>
          ) : (
            <>
              <img
                src={company.logo}
                alt="Company"
                className="w-20 h-20 rounded-full bg-white shadow-md right-2"
              />
            </>
          )}

        </div>
      </div>
    </section>
  );
}
