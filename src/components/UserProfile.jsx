import React from "react";

const UserProfile = () => {
  // ✅ Example logged-in user data (Replace with real login data)
  const user = {
    name: "Ramya Boyina",
    email: "ramya@gmail.com",
    phone: "9876543210",

    // ✅ role: "client" or "referral"
    role: "client",

    // ✅ Client fields
    company: "RB Web Solutions",
    activeProjects: 2,
    pendingPayment: 3500,

    // ✅ Referral fields
    referralCode: "RB2025",
    totalReferrals: 8,
    earnings: 4500,
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-3xl">

        {/* ✅ Profile Header */}
        <div className="flex items-center space-x-4">
          <img
            src={`https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff`}
            alt="avatar"
            className="w-16 h-16 rounded-full shadow"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
            <p className="text-indigo-600 font-medium capitalize">
              {user.role} Account
            </p>
          </div>
        </div>

        <hr className="my-6" />

        {/* ✅ Common Info */}
        <div className="space-y-4 text-gray-800">
          <div>
            <span className="font-semibold">Email:</span> {user.email}
          </div>

          <div>
            <span className="font-semibold">Phone:</span> {user.phone}
          </div>

          {/* ✅ Client-only fields */}
          {user.role === "client" && (
            <>
              <div>
                <span className="font-semibold">Company:</span>{" "}
                {user.company || "—"}
              </div>

              <div>
                <span className="font-semibold">Active Projects:</span>{" "}
                {user.activeProjects}
              </div>

              <div>
                <span className="font-semibold">Pending Payment:</span> ₹
                {user.pendingPayment}
              </div>
            </>
          )}

          {/* ✅ Referral-only fields */}
          {user.role === "referral" && (
            <>
              <div>
                <span className="font-semibold">Referral Code:</span>{" "}
                {user.referralCode}
              </div>

              <div>
                <span className="font-semibold">Total Referrals:</span>{" "}
                {user.totalReferrals}
              </div>

              <div>
                <span className="font-semibold">Earnings:</span> ₹
                {user.earnings}
              </div>
            </>
          )}
        </div>

        <hr className="my-6" />

        {/* ✅ Buttons */}
        <div className="flex justify-end space-x-3">
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
            Edit Profile
          </button>

          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
