import React, { useState } from "react";
import image from "../images/heroimage.jpg";
import { ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const SelectSection = () => {
  const [section, setSection] = useState("");
  const [subject, setsubject] = useState("");
  const navigate = useNavigate();

  console.log(section);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <div className="backdrop-blur-md bg-white/70 sticky top-0 z-10 shadow-sm">
        <h1 className="text-center py-4 text-2xl font-bold text-blue-700 tracking-wide">
          Select Section
        </h1>
      </div>

      {/* Main */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-16 px-4 sm:px-6 py-8 sm:py-10">
        {/* Left Card */}
        <div
          className="bg-white/80 backdrop-blur-lg border border-gray-200 p-6 sm:p-8 rounded-3xl shadow-2xl w-full max-w-md transition hover:shadow-blue-200
                        min-h-[70vh] sm:min-h-[500px]"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Choose your section
          </h2>
          <p className="text-sm text-gray-500 mb-5">
            Select your academic section from the dropdown below
          </p>

          {/* Custom Styled Select Wrapper */}
          <div className="relative">
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
              className="appearance-none w-full p-3 pr-10 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-700 transition"
            >
              <option value="">-- Select Section --</option>
              <option value="BSSEIA">BSSE IA</option>
              <option value="BSSEIIA">BSSE IIA</option>
              <option value="BSSEIIIA">BSSE IIIA</option>
              <option value="BSSEIVA">BSSE IVA</option>
            </select>

            {/* Custom Arrow */}
            <ChevronDown
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
              size={18}
            />
          </div>
          {/* //select subject */}
          <div className="relative mt-7">
            <select
              value={subject}
              onChange={(e) => setsubject(e.target.value)}
              className="appearance-none w-full p-3 pr-10 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-700 transition"
            >
              <option value="">-- Select Subject --</option>
              <option value="Intro to software">Intro to software</option>
              <option value="intro to ai">intro to ai</option>
              <option value="calculus">calculus</option>
              <option value="linear algebra">linear algebra</option>
            </select>

            {/* Custom Arrow */}
            <ChevronDown
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
              size={18}
            />
          </div>

          {/* Selected Output */}
          {section && (
            <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 rounded-xl text-center font-medium border border-blue-100">
              You selected: <span className="font-semibold">{section}</span>
            </div>
          )}

          {/* Extra Button */}
          <button
            onClick={() => navigate(`/attendance/${section}/${subject}`)}
            disabled={!section}
            className={`mt-6 w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
              section
                ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Continue
          </button>
        </div>

        {/* Image Card (Hidden on small screens) */}
        <div className="hidden lg:block relative w-full max-w-lg group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-3xl blur opacity-30 group-hover:opacity-60 transition"></div>

          <div className="relative overflow-hidden rounded-3xl shadow-2xl">
            <img
              src={image}
              alt="Hero"
              className="w-full h-[600px] object-cover transform group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
              <p className="text-white text-xl font-semibold tracking-wide">
                Your journey starts here 🚀
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectSection;
