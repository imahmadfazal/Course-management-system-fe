import React from "react";
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  PolarAngleAxis,
} from "recharts";

const Bar = () => {
  // 1. Dummy Data
  const dummyData = [
    { name: "Sem 1", gpa: 3.2 },
    { name: "Sem 2", gpa: 3.5 },
    { name: "Sem 3", gpa: 3.8 },
    { name: "Sem 4", gpa: 3.4 },
    { name: "Sem 5", gpa: 3.6 },
    { name: "Sem 6", gpa: 3.9 },
    { name: "Sem 7", gpa: 3.7 },
    { name: "Sem 8", gpa: 4.0 },
  ];

  // 2. Logic
  const totalGPA = dummyData.reduce((acc, curr) => acc + curr.gpa, 0);
  const overallCGPA = (totalGPA / dummyData.length).toFixed(2);

  const chartData = [
    {
      name: "Overall CGPA",
      value: parseFloat(overallCGPA),
      fill: "#6366f1", // Tailwind indigo-500
    },
  ];

  return (
    /* Responsive Container: Full width on mobile, max-width on larger screens */
    <div className="w-full max-w-md mx-auto p-6 bg-white dark:bg-slate-800 shadow-lg rounded-2xl border border-gray-100 dark:border-slate-700 transition-all">
      <h2 className="text-center text-xl font-bold text-gray-800 dark:text-white mb-2">
        Academic Progress
      </h2>
      <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-4">
        Cumulative GPA Performance
      </p>

      {/* Chart wrapper with fixed aspect ratio for responsiveness */}
      <div className="w-full h-64 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            innerRadius="75%"
            outerRadius="100%"
            data={chartData}
            startAngle={90}
            endAngle={-270}
          >
            <PolarAngleAxis
              type="number"
              domain={[0, 4]}
              angleAxisId={0}
              tick={false}
            />

            <RadialBar
              background={{ fill: "#e5e7eb" }} // Tailwind gray-200
              dataKey="value"
              cornerRadius={15}
            />

            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
              <tspan
                x="50%"
                dy="-0.5em"
                className="text-3xl font-extrabold fill-gray-900 dark:fill-white"
              >
                {overallCGPA}
              </tspan>
              <tspan
                x="50%"
                dy="1.5em"
                className="text-sm font-medium fill-gray-500 dark:fill-gray-400"
              >
                out of 4.0
              </tspan>
            </text>
          </RadialBarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex justify-between items-center px-4 py-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">
        <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">
          Status: Good Standing
        </span>
        <span className="text-xs text-indigo-500 font-bold uppercase">
          {dummyData.length} Semesters
        </span>
      </div>
    </div>
  );
};

export default Bar;
