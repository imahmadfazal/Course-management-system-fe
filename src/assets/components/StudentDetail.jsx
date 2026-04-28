import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoCloseCircleOutline } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";

import Bar from "../smallcomponents/Bar";
import SemesterGraph from "../smallcomponents/SemesterGraph";
import SemesterInsights from "../smallcomponents/SemesterInsights";
import api from "../../axios";
import Protectedroute from "../services/Protectedroute";

const StudentDetail = () => {
  const [student, setStudent] = useState(null);
  const [sidebar, setSidebar] = useState(false);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/home");
  };

  useEffect(() => {
    const getdata = async () => {
      try {
        const res = await api.get(`/student/api/myProfile`);
        setStudent(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    getdata();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-10 text-xl font-bold">Loading...</div>
    );
  }

  if (!student) {
    return (
      <div className="text-center mt-10 text-red-500">
        No student data found
      </div>
    );
  }

  return (
    <div
      className="flex flex-col gap-15"
      style={{
        background: `
          radial-gradient(circle at 30% 30%, rgba(0,114,255,0.1), transparent 40%),
          radial-gradient(circle at 70% 70%, rgba(0,198,255,0.1), transparent 40%),
          #f5f7fa
        `,
      }}
    >
      {/* HEADER MENU */}
      {!sidebar && (
        <div
          className="text-3xl flex justify-end pr-5 pt-4"
          onClick={() => setSidebar(true)}
        >
          <GiHamburgerMenu />
        </div>
      )}

      {/* SIDEBAR */}
      {sidebar && (
        <div className="min-h-screen">
          <div
            className="text-3xl flex justify-end p-4"
            onClick={() => setSidebar(false)}
          >
            <IoCloseCircleOutline />
          </div>

          <div className="flex flex-col gap-5">
            <button
              onClick={() => navigate("/myProfile")}
              className="bg-blue-100 h-12 font-bold"
            >
              Dashboard
            </button>

            <button className="bg-blue-100 h-12 font-bold">Roll No Slip</button>
            <button className="bg-blue-100 h-12 font-bold">Time Table</button>
            <button className="bg-blue-100 h-12 font-bold">
              Attendance Report
            </button>
            <button className="bg-blue-100 h-12 font-bold">Grade Report</button>
            <button className="bg-blue-100 h-12 font-bold">Marks Report</button>
            <button className="bg-blue-100 h-12 font-bold">
              Digital Library
            </button>
            <button
              className="bg-blue-100 h-12 font-bold"
              onClick={handleLogout}
            >
              LogOut
            </button>
          </div>
        </div>
      )}

      {/* PROFILE CARD */}
      <div className="bg-white flex flex-col items-center gap-5 pt-5 rounded-3xl md:flex-row md:h-120">
        <img
          className="rounded-full w-55 h-55 md:w-60 md:h-60 md:ml-10 lg:w-80 lg:h-80"
          src={
            student.image
              ? `http://localhost:4000/uploads/${student.image}`
              : "/default-user.png"
          }
          alt="student"
        />

        <div className="flex flex-col gap-5 w-full items-center pb-5">
          <div className="flex gap-2">
            <span className="font-bold">Name:</span>
            {student.firstName} {student.lastName}
          </div>

          <div className="flex gap-2">
            <span className="font-bold">Email:</span>
            {student.email}
          </div>

          <div className="flex gap-2">
            <span className="font-bold">Roll No:</span>
            {student.rollNo}
          </div>

          <div className="flex gap-2">
            <span className="font-bold">Section:</span>
            {student.section}
          </div>

          <div className="flex gap-2">
            <span className="font-bold">Department:</span>
            {student.degree}
          </div>
        </div>
      </div>

      {/* FEES */}
      <div className="flex justify-around md:text-2xl">
        <div className="w-40 h-28 bg-white rounded-4xl flex flex-col justify-center items-center">
          <h1 className="font-bold">Semester Fee</h1>
          <div>Rs: 125000</div>
        </div>

        <div className="w-40 h-28 bg-white rounded-4xl flex flex-col justify-center items-center">
          <h1 className="font-bold">Fee Status</h1>
          <div>Paid</div>
        </div>
      </div>

      <div className="flex justify-center">
        <button className="btn-grad font-bold">Fee Details</button>
      </div>

      {/* CHARTS */}
      <div className="flex flex-col items-center gap-8">
        <Bar student={student} />
        <button className="btn-grad font-bold">View Details</button>
      </div>

      <SemesterGraph student={student} />
      <SemesterInsights student={student} />
    </div>
  );
};

export default StudentDetail;
