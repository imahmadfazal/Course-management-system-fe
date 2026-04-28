import { Nav } from "./assets/smallcomponents/Nav";
import StudentList from "./assets/components/StudentList";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./assets/layout/Layout";
import StudentDetail from "./assets/components/StudentDetail";
import Home from "./assets/main/Home";
import Signup from "./assets/pages/Signup";
import Signin from "./assets/pages/Signin";
import Student from "./portals/Student";
import Teacher from "./portals/Teacherdashboard";
import Staff from "./portals/Staff";
import Protectedroute from "./assets/services/Protectedroute";
import SelectSection from "./assets/smallcomponents/SelectSection";
import Attendance from "./assets/services/Attendance";

function App() {
  // Apply theme

  return (
    <Router>
      <Routes>
        {/* <Route path="/" element={<Home />} /> */}
        <Route path="/home" element={<Home />} />
        //public routes
        <Route path="signup" element={<Signup />} />
        <Route path="signin" element={<Signin />} />
        <Route path="/" element={<Layout />}>
          //protected routes
          <Route element={<Protectedroute />}>
            <Route index element={<StudentList />} />
            <Route path="student" element={<Student />} />
            <Route path="teacher" element={<Teacher />} />
            <Route path="selectSection" element={<SelectSection />} />
            <Route
              path="attendance/:section/:subject"
              element={<Attendance />}
            />
            <Route path="staff" element={<Staff />} />
            <Route path="myProfile" element={<StudentDetail />} />
          </Route>
        </Route>
      </Routes>
    </Router>

    // <>
    //   <StudentList />
    // </>
  );
}

export default App;
