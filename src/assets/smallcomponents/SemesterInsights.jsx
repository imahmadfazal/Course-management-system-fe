import React from "react";

const SemesterInsights = () => {
  // 1. Clean Dummy Data (Purely numbers and names)
  const dummyData = [
    { name: "Semester 1", gpa: 3.2 },
    { name: "Semester 2", gpa: 3.5 },
    { name: "Semester 3", gpa: 3.8 },
    { name: "Semester 4", gpa: 3.4 },
    { name: "Semester 5", gpa: 3.6 },
    { name: "Semester 6", gpa: 3.9 },
    { name: "Semester 7", gpa: 3.7 },
    { name: "Semester 8", gpa: 4.0 },
  ];

  // 2. Logic to determine status and style dynamically
  const getStatusDetails = (gpa) => {
    if (gpa === 4.0)
      return {
        label: "Perfect",
        classes: "bg-amber-100 text-amber-700 border-amber-200",
      };
    if (gpa >= 3.7)
      return {
        label: "Dean's List",
        classes: "bg-purple-100 text-purple-700 border-purple-200",
      };
    if (gpa >= 3.5)
      return {
        label: "Excellent",
        classes: "bg-green-100 text-green-700 border-green-200",
      };
    return {
      label: "Good Standing",
      classes: "bg-blue-100 text-blue-700 border-blue-200",
    };
  };

  return (
    <div className="w-full mt-8 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 dark:border-slate-700">
        <h3 className="text-lg font-bold text-gray-800 dark:text-white">
          Semester Breakdown
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 dark:bg-slate-700/50">
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Semester
              </th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                GPA
              </th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
            {dummyData.map((sem, index) => {
              const { label, classes } = getStatusDetails(sem.gpa);
              return (
                <tr
                  key={index}
                  className="group hover:bg-gray-50 dark:hover:bg-slate-700/30 transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                    {sem.name}
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white">
                    {sem.gpa.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${classes}`}
                    >
                      {label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer Info */}
      <div className="bg-gray-50 dark:bg-slate-900/50 px-6 py-3">
        <p className="text-xs text-gray-500 dark:text-gray-400 italic">
          * Recognition is based on the standard university grading scale.
        </p>
      </div>
    </div>
  );
};

export default SemesterInsights;
