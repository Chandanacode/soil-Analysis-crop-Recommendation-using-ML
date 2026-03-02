import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-white border-b shadow-sm fixed w-full top-0 left-0 z-50">
      <div className="w-full px-10 py-4 flex items-center justify-between">

        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <span className="text-green-700 text-2xl">🌱</span>
          <h1 className="text-green-700 font-bold text-2xl">AgroTech</h1>
        </div>

        {/* Navigation Menu */}
        <nav className="flex items-center gap-10">
          <Link to="/">🌿 Home</Link>
          <Link to="/soil">🧪 Soil Analysis</Link>
          <Link to="/weather">☁ Weather</Link>
          <Link to="/market">📊 Market Prices</Link>
          <Link to="/chat">💬 AI Assistant</Link>
        </nav>
      </div>
    </header>
  );
}
