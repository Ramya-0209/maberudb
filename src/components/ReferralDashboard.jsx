import React from "react";
import { useNavigate } from "react-router-dom";

const referralData = [
  {
    sNo: 1,
    referrerName: "John Doe",
    projectName: "E-Commerce Website",
    cost: 25000,
    amount: 5000,
    credited: 3000,
    debit: 1000,
    remaining: 1000,
  },
  {
    sNo: 2,
    referrerName: "Sarah Kumar",
    projectName: "Branding & Logo Design",
    cost: 12000,
    amount: 4000,
    credited: 2000,
    debit: 500,
    remaining: 1500,
  },
];

const ReferralDashboard = () => {
      const navigate = useNavigate(); 
  return (
    <div className="min-h-screen bg-gray-100">

      {/* ✅ NAVBAR */}
      <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">

      <h1 className="text-xl font-bold text-indigo-600">Referral Dashboard</h1>

      {/* ✅ RIGHT SIDE: PROFILE + LOGOUT */}
      <div className="flex items-center space-x-4">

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

      <div className="max-w-7xl mx-auto p-6">

        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Referral Earnings Overview
        </h2>

        {/* ✅ TABLE */}
        <div className="overflow-x-auto bg-white shadow-lg rounded-xl border">
          <table className="w-full text-left text-sm text-gray-700">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="py-3 px-4">S.No</th>
                <th className="py-3 px-4">Referrer Name</th>
                <th className="py-3 px-4">Project Name</th>
                <th className="py-3 px-4">Project Cost</th>
                <th className="py-3 px-4">Referral Amount</th>
                <th className="py-3 px-4">Credited</th>
                <th className="py-3 px-4">Debit</th>
                <th className="py-3 px-4">Remaining</th>
              </tr>
            </thead>

            <tbody>
              {referralData.map((item) => (
                <tr key={item.sNo} className="border-b hover:bg-gray-50 transition">
                  <td className="py-3 px-4">{item.sNo}</td>
                  <td className="py-3 px-4">{item.referrerName}</td>
                  <td className="py-3 px-4">{item.projectName}</td>
                  <td className="py-3 px-4">₹{item.cost}</td>
                  <td className="py-3 px-4">₹{item.amount}</td>
                  <td className="py-3 px-4 text-green-600 font-semibold">₹{item.credited}</td>
                  <td className="py-3 px-4 text-red-600 font-semibold">₹{item.debit}</td>
                  <td className="py-3 px-4 font-medium">₹{item.remaining}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ✅ NOTE + SUBMIT BUTTON */}
        {/* <div className="mt-8 p-6 bg-white shadow-md rounded-xl border">
          <label className="block mb-2 text-gray-700 font-medium">
            Add a note (if any)
          </label>

          <textarea
            placeholder="Write your note here..."
            rows={4}
            className="w-full p-4 border bg-gray-50 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          ></textarea>

          <button
            onClick={() => console.log("Note submitted")}
            className="mt-4 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition shadow-md"
          >
            Submit Note
          </button>
        </div> */}

      </div>
    </div>
  );
};

export default ReferralDashboard;
