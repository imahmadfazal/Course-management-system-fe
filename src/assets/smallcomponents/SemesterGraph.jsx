import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const SemesterGraph = () => {
  // 1. Same Dummy Data
  const data = [
    { name: "Sem 1", gpa: 3.2 },
    { name: "Sem 2", gpa: 3.5 },
    { name: "Sem 3", gpa: 3.8 },
    { name: "Sem 4", gpa: 3.4 },
    { name: "Sem 5", gpa: 3.6 },
    { name: "Sem 6", gpa: 3.9 },
    { name: "Sem 7", gpa: 3.7 },
    { name: "Sem 8", gpa: 4.0 },
  ];

  return (
    <div className="w-full p-6 bg-white dark:bg-slate-800 shadow-lg rounded-2xl border border-gray-100 dark:border-slate-700">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          Performance Trend
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Semester-wise GPA Analysis
        </p>
      </div>

      {/* Chart Container - Responsive height */}
      <div className="w-full h-64 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            {/* Defining the gradient for the area fill */}
            <defs>
              <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e5e7eb"
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9ca3af", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              domain={[0, 4]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9ca3af", fontSize: 12 }}
            />

            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
              }}
            />

            <Area
              type="monotone"
              dataKey="gpa"
              stroke="#6366f1"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorGpa)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SemesterGraph;
