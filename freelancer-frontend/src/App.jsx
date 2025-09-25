import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";

export default function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    if (page === "login") return <Login />;
    if (page === "signup") return <SignUp />;
    return <Home />;
  };

  return (
    <>
      <Navbar />
      <div style={{ marginTop: "80px" }}>
        {renderPage()}
      </div>

      {/* Simple navigation buttons for demo */}
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button onClick={() => setPage("home")}>Go to Home</button>
        <button onClick={() => setPage("login")}>Go to Login</button>
        <button onClick={() => setPage("signup")}>Go to SignUp</button>
      </div>
    </>
  );
}
