import { useState } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";

export default function LandingPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Dummy user object for now profile
  const user = {
    name: "Sita",
    username: "sita_01",
    age: 22,
    gender: "female",
    email: "sita@gmail.com",
    registrationDate: "2025-11-10",
    profilePic:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4QQ3eu2euWsrA5Uic3O790y5vicCyN1P-QPHyERcpTWPCDbLH3E9LJ-10nmw9m7g7clU&usqp=CAU",
    
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        isLoggedIn={isLoggedIn}
        user={user}
        onLogout={() => setIsLoggedIn(false)}
      />
      <HeroSection isLoggedIn={isLoggedIn} user={user} />
      <Footer/>
    </div>
  );
}
