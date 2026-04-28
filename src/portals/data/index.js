import { icons } from "../icons/index";

export const navItems = [
  { label: "Dashboard", icon: icons.dashboard, path: "/dashboard" },
  { label: "Students", icon: icons.students, path: "/students" },
  { label: "Attendance", icon: icons.attendance, path: "/attendance" },
  { label: "Submit Marks", icon: icons.marks, path: "/marks" },
  { label: "Schedule", icon: icons.schedule, path: "/schedule" },
  { label: "Results", icon: icons.results, path: "/results" },
];

export const statsCards = [
  {
    label: "Total Students",
    value: "248",
    icon: icons.students,
    color: "from-violet-500 to-purple-600",
  },
  {
    label: "Avg Attendance",
    value: "91%",
    icon: icons.check,
    color: "from-emerald-400 to-teal-600",
  },
  {
    label: "Pending Marks",
    value: "14",
    icon: icons.marks,
    color: "from-amber-400 to-orange-500",
  },
  {
    label: "Classes Today",
    value: "6",
    icon: icons.clock,
    color: "from-sky-400 to-blue-600",
  },
];

export const recentAttendance = [
  { class: "Mathematics 10A", date: "Apr 27", present: 28, total: 32, pct: 87 },
  { class: "Physics 11B", date: "Apr 27", present: 25, total: 30, pct: 83 },
  { class: "Chemistry 12A", date: "Apr 26", present: 34, total: 35, pct: 97 },
  { class: "Mathematics 9C", date: "Apr 26", present: 29, total: 33, pct: 87 },
];

export const pendingMarks = [
  {
    subject: "Mathematics Mid-Term",
    class: "10A",
    due: "Apr 28",
    status: "urgent",
  },
  {
    subject: "Physics Lab Report",
    class: "11B",
    due: "Apr 30",
    status: "pending",
  },
  {
    subject: "Chemistry Quiz #4",
    class: "12A",
    due: "May 2",
    status: "pending",
  },
  {
    subject: "Mathematics Final",
    class: "9C",
    due: "May 5",
    status: "upcoming",
  },
];

export const todaySchedule = [
  { time: "8:00", subj: "Math 10A", room: "R-201", done: true, current: false },
  {
    time: "9:30",
    subj: "Physics 11B",
    room: "Lab-1",
    done: true,
    current: false,
  },
  { time: "11:00", subj: "Math 9C", room: "R-105", done: true, current: false },
  {
    time: "12:30",
    subj: "Chemistry 12A",
    room: "Lab-2",
    done: false,
    current: true,
  },
  {
    time: "14:00",
    subj: "Math 10B",
    room: "R-201",
    done: false,
    current: false,
  },
  {
    time: "15:30",
    subj: "Physics 12B",
    room: "Lab-1",
    done: false,
    current: false,
  },
];

export const teacher = {
  name: "Dr. Sarah Khan",
  subject: "Mathematics & Physics",
  avatarSeed: "teacher42",
};
