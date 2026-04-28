import React from "react";
import { Nav } from "../smallcomponents/Nav";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { TiThMenuOutline } from "react-icons/ti";
import image from "../images/heroimage.jpg";
import image2 from "../images/hero2.jpg";
import achivement1 from "../images/achivement1.jpg";
import achivement2 from "../images/achivement2.jpg";
import achivement3 from "../images/achivement3.jpg";
import { PiStudentFill } from "react-icons/pi";
import { LiaChalkboardTeacherSolid } from "react-icons/lia";
import { RiAdminFill } from "react-icons/ri";
import { MdCastForEducation } from "react-icons/md";
import { BiBasketball } from "react-icons/bi";
import { BiCalendar } from "react-icons/bi";
import {Link,useNavigate} from "react-router-dom";

const Home = () => {
  const { navOpen, setNavopen } = useContext(ThemeContext);
  const navigate = useNavigate();

  // Common background style to avoid repetition
  const glassBackground = {
    background: `
      radial-gradient(circle at 30% 30%, rgba(0,114,255,0.08), transparent 40%),
      radial-gradient(circle at 70% 70%, rgba(0,198,255,0.08), transparent 40%),
      #f8fafc
    `,
  };

  return (
    <div className="min-h-screen font-sans" style={glassBackground}>
      {/* Header/Nav Toggle */}
      <div
        className="flex justify-end p-5 text-3xl cursor-pointer text-blue-600 transition-transform hover:scale-110"
        onClick={() => setNavopen(true)}
      >
        {!navOpen && <TiThMenuOutline />}
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden shadow-xl mx-4 rounded-3xl">
        <img
          src={image}
          alt="Hero"
          className="w-full object-cover max-h-[500px]"
        />
      </div>

      {/* Portal Cards Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          {[
            { icon: <RiAdminFill />, label: "Admin Portal" , route: "/signin",  },
            { icon: <LiaChalkboardTeacherSolid />, label: "Staff Portal", route: "/signin", },
            { icon: <PiStudentFill />, label: "Student Portal", route: "/signin", },
          ].map((portal, idx) => (
            <div
              key={idx}
              onClick={() => navigate(portal.route)}
              className="bg-white/70 backdrop-blur-md border border-white shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 w-full md:w-80 h-32 md:h-52 rounded-3xl flex flex-row md:flex-col justify-around md:justify-center items-center gap-4 p-4 cursor-pointer group"
            >
              <div className="text-4xl md:text-7xl text-blue-500 group-hover:scale-110 transition-transform">
                {portal.icon}
              </div>
              <div className="text-xl md:text-2xl font-extrabold text-gray-800">
                {portal.label}
              </div>
            </div>
          ))}
        </div>

        {/* Info Text Section */}
        <div className="mt-16 bg-blue-900 text-white p-8 md:p-12 rounded-[2rem] shadow-xl hidden md:block leading-relaxed">
          <p className="text-xl font-medium mb-6">
            A student, admin, and teacher portal helps keep the education system
            organized and connected. Students can access materials, results, and
            timetables, teachers can manage classes and track performance, and
            admins handle overall operations. Together, they improve efficiency
            and make learning more structured and effective.
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-sm opacity-90">
            <div>
              <strong className="block text-lg mb-2">For Students:</strong> It
              shifts them from being passive learners to active managers of
              their own progress through instant access to GPAs, attendance, and
              resources.
            </div>
            <div>
              <strong className="block text-lg mb-2">For Staff:</strong> It
              eliminates the "paperwork bottleneck," allowing teachers to focus
              more on instruction and less on manual data entry or grade
              calculation.
            </div>
            <div>
              <strong className="block text-lg mb-2">For Admins:</strong> It
              provides a "birds-eye view" of the entire institution, making it
              possible to identify struggling students or resource gaps before
              they become major issues.
            </div>
          </div>
        </div>

        {/* Achievement List */}
        <div className="flex flex-col gap-6 mt-16 max-w-4xl mx-auto">
          {[
            { img: achivement1, text: "Our junior winners" },
            { img: achivement2, text: "Our Gold medalist" },
            { img: achivement3, text: "Winner of teachers trophey" },
            { img: achivement1, text: "Our junior winners" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center bg-white/50 backdrop-blur-sm p-3 rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-all group"
            >
              <img
                className="w-24 h-24 md:w-32 md:h-32 rounded-xl object-cover shadow-inner group-hover:scale-105 transition-transform"
                src={item.img}
                alt=""
              />
              <div className="ml-6 font-bold text-lg md:text-2xl text-gray-700">
                {item.text}
              </div>
            </div>
          ))}
        </div>

        {/* Secondary Image Section */}
        <div className="my-16 rounded-[2rem] overflow-hidden shadow-2xl">
          <img src={image2} alt="Features" className="w-full object-cover" />
        </div>

        {/* Footer Features Section */}
        <div className="bg-blue-900 text-white rounded-[3rem] p-8 md:p-16 mb-10">
          <div className="flex flex-col items-center">
            <div className="flex justify-around w-full max-w-3xl mb-10">
              {[
                { icon: <MdCastForEducation />, label: "Studies" },
                { icon: <BiBasketball />, label: "Games" },
                { icon: <BiCalendar />, label: "TimeTable" },
              ].map((feat, idx) => (
                <div key={idx} className="flex flex-col items-center group">
                  <div className="w-16 h-16 md:w-24 md:h-24 bg-white/10 rounded-2xl flex items-center justify-center text-3xl md:text-5xl mb-3 group-hover:bg-blue-500 transition-colors">
                    {feat.icon}
                  </div>
                  <div className="font-bold text-sm md:text-xl uppercase tracking-wider">
                    {feat.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center text-blue-100 max-w-4xl leading-loose md:text-lg italic">
              Our education website is designed to make learning simple,
              engaging, and effective for students. It offers well-organized
              study materials to help you understand concepts easily, along with
              interactive educational games that make learning fun and improve
              your problem-solving skills. The platform also includes a smart
              timetable feature, allowing students to manage their daily study
              routine efficiently and stay consistent with their goals. By
              combining studies, games, and proper time management, our website
              helps students learn better while enjoying the process.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
