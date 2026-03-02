import React from "react";
import { Link } from "react-router-dom";
import cropImg from "../assets/pp.jpeg";

const Home = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">

      {/* FULL SCREEN BACKGROUND WITH BLUR */}
      <img
        src={cropImg}
        alt="farm"
        className="absolute inset-0 w-full h-full object-cover blur-sm opacity-70"
      />

      {/* CONTENT */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-4xl font-bold mb-4">
          Smart Agriculture with <br /> AI & Machine Learning
        </h1>

        <p className="text-lg max-w-2xl mb-6">
          Optimize your crop yield with intelligent soil analysis, real-time weather
          updates, market insights, and AI-powered recommendations.
        </p>

        <div className="flex gap-6">
          <Link to="/soil-analysis" className="text-blue-700 underline font-semibold">
            ➤ Start Analysis
          </Link>

          <Link to="/ai" className="text-blue-700 underline font-semibold">
            ➤ Talk to AI
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;