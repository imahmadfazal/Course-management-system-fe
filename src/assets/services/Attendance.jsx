import React, { useState, useEffect } from "react";
import api from "../../axios";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Attendance = () => {
  const [data, setData] = useState([]);
  const [attendance, setAttendance] = useState({});
  const { section, subject } = useParams();
  const navigate = useNavigate();

  console.log(subject);

  // fetch students
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/student/api/allStudents");
        setData(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    // console.log(data.subject[1], "subject data");

    fetchData();
  }, []);

  // console.log(data, "all students data");

  // filter by section
  const filteredStudents = data.filter(
    (student) => student.section === section,
  );

  // console.log(filteredStudents, "filtered students");

  //filter by subject

  const finalStudentList = filteredStudents.filter((student) =>
    student.subjects.includes(subject),
  );

  console.log(finalStudentList.subjects, "final student list");

  // console.log(finalStudentList, "final student list");

  // handle toggle
  const handleAttendance = (id, status) => {
    setAttendance((prev) => ({
      ...prev,
      [id]: status,
    }));
  };

  // submit attendance
  const handleSubmit = async () => {
    console.log("button clicked");
    const payload = {
      date: new Date(),
      attendance: finalStudentList.map((student) => ({
        student: student._id,
        status: attendance[student._id] || "absent",
        section: section,
        subject: subject,
      })),
    };

    console.log("Submitting attendance:", payload);

    try {
      await api.post("/attendance/api/markAttendance", payload);
      alert("Attendance submitted successfully");
    } catch (err) {
      console.log(err);
    }

    console.log("attandance submitted");
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Attendance Sheet - Section {section}
      </h1>

      <div className="overflow-x-auto bg-white shadow-lg rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Name</th>
              <th className="p-3">Roll No</th>
              <th className="p-3 text-center">Present</th>
              <th className="p-3 text-center">Absent</th>
            </tr>
          </thead>

          <tbody>
            {finalStudentList.map((student, index) => (
              <tr key={student._id} className="border-b hover:bg-gray-50">
                <td className="p-3">{index + 1}</td>
                <td className="p-3">
                  {student.firstName} {student.lastName}
                </td>
                <td className="p-3">{student.rollNo}</td>

                {/* Present */}
                <td className="p-3 text-center">
                  <input
                    type="radio"
                    name={student._id}
                    checked={attendance[student._id] === "present"}
                    onChange={() => handleAttendance(student._id, "present")}
                  />
                </td>

                {/* Absent */}
                <td className="p-3 text-center">
                  <input
                    type="radio"
                    name={student._id}
                    checked={attendance[student._id] === "absent"}
                    onChange={() => handleAttendance(student._id, "absent")}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center mt-6">
        <button
          onClick={() => {
            handleSubmit() && navigate("/teacher");
          }}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700"
        >
          Submit Attendance
        </button>
      </div>
    </div>
  );
};

export default Attendance;
