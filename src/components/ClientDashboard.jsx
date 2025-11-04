import React from "react";
import { useNavigate } from "react-router-dom";

const clientProjects = [
  {
    sNo: 1,
    projectName: "E-Commerce Platform",
    amount: 15000,
    stage: "Partial",
    domain: "ecommercepro.com",
    ssl: "Active",
    hosting: "Managed VPS",
    monthlyCharges: 89.99,
  },
  {
    sNo: 2,
    projectName: "Portfolio Website",
    amount: 5000,
    stage: "Completed",
    domain: "johnportfolio.in",
    ssl: "Active",
    hosting: "Shared Hosting",
    monthlyCharges: 19.99,
  },
];

const ClientDashboard = () => {
      const navigate = useNavigate(); 
  return (
    <div className="min-h-screen bg-gray-100">

      {/* ✅ NAVBAR */}
      <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">

      <h1 className="text-xl font-bold text-indigo-600">Client Dashboard</h1>

      {/* ✅ RIGHT SIDE: PROFILE + LOGOUT */}
      <div className="flex items-center space-x-4">

      {/* ✅ USER PROFILE */}
      <div className="flex items-center space-x-2 cursor-pointer"
         onClick={() => navigate("/profile")}   // ✅ Navigate on click
    >
      <img
        src="https://ui-avatars.com/api/?name=Ramya&background=6366f1&color=fff"
        alt="profile"
        className="w-8 h-8 rounded-full border"
      />
      <span className="text-gray-700 font-medium">Ramya</span>
    </div>

      {/* ✅ LOGOUT BUTTON */}
      <button
            onClick={() => console.log("logout clicked")}
            className="text-sm font-medium text-red-600 hover:text-red-700"
      >
            Logout
      </button>
      </div>
      </nav>


      {/* ✅ MAIN CONTENT */}
      <div className="max-w-6xl mx-auto p-6">

        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Your Project Details
        </h2>

        {/* ✅ TABLE */}
        <div className="overflow-x-auto bg-white shadow-lg rounded-xl border">
          <table className="w-full text-left text-sm text-gray-700">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="py-3 px-4">S.No</th>
                <th className="py-3 px-4">Project Name</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Stage</th>
                <th className="py-3 px-4">Domain Name</th>
                <th className="py-3 px-4">SSL</th>
                <th className="py-3 px-4">Hosting</th>
                <th className="py-3 px-4">Monthly Charges</th>
              </tr>
            </thead>

            <tbody>
              {clientProjects.map((item) => (
                <tr
                  key={item.sNo}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-3 px-4">{item.sNo}</td>
                  <td className="py-3 px-4 font-medium">{item.projectName}</td>
                  <td className="py-3 px-4">₹{item.amount}</td>

                  {/* ✅ Stage Colored Badge */}
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full 
                      ${
                        item.stage === "Completed"
                          ? "bg-green-100 text-green-700"
                          : item.stage === "Partial"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {item.stage}
                    </span>
                  </td>

                  <td className="py-3 px-4">{item.domain}</td>
                  <td className="py-3 px-4">{item.ssl}</td>
                  <td className="py-3 px-4">{item.hosting}</td>
                  <td className="py-3 px-4">₹{item.monthlyCharges}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ✅ NOTE + SUBMIT BUTTON */}
        <div className="mt-8 p-6 bg-white shadow-md rounded-xl border">
          <label className="block mb-2 text-gray-700 font-medium">
            Add a note (if any)
          </label>

          <textarea
            placeholder="Write your note here..."
            className="w-full p-4 border bg-gray-50 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            rows={4}
          ></textarea>

          <button
            className="mt-4 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition shadow-md"
            onClick={() => console.log("Note submitted")}
          >
            Submit Note
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;
