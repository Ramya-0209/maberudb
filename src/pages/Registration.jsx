import React, { useState } from "react";

const Registration = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    userType: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); 
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Simple Password Match Validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    console.log("Form Submitted:", formData);
    // API call here
  };

  const inputClasses =
    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out placeholder-gray-500 shadow-sm";

  const buttonClasses =
    "w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition duration-200 ease-in-out shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6 sm:p-10">
      <div className="bg-white shadow-2xl rounded-2xl p-8 sm:p-10 w-full max-w-lg border border-gray-200">

        {/* Header */}
        <hgroup className="mb-8 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-1">Sign Up</h2>
          <p className="text-gray-500">Join us and start your journey!</p>
        </hgroup>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* ✅ INLINE ERROR */}
          {error && (
            <p className="text-red-600 text-sm font-medium text-center">{error}</p>
          )}

          {/* Name */}
          <div>
            <label className="text-sm text-gray-700 mb-1 block">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              className={inputClasses}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-700 mb-1 block">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="example@email.com"
              className={inputClasses}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm text-gray-700 mb-1 block">Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="e.g., 9876543210"
              className={inputClasses}
              onChange={handleChange}
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-700 mb-1 block">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              className={inputClasses}
              onChange={handleChange}
              required
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-sm text-gray-700 mb-1 block">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Re-enter password"
              className={inputClasses}
              onChange={handleChange}
              required
            />
          </div>

          {/* User Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              I am a
            </label>
            <select
              name="userType"
              className={inputClasses + " appearance-none bg-white"}
              onChange={handleChange}
              value={formData.userType}
              required
            >
              <option value="" disabled>
                Select your role
              </option>
              <option value="client">Client</option>
              <option value="referral">Referral Partner</option>
            </select>
          </div>

          {/* Submit Button */}
          <button type="submit" className={buttonClasses}>
            Create My Account
          </button>
        </form>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-gray-600">
          Already have an account?
          <a
            href="/login"
            className="font-medium text-indigo-600 hover:text-indigo-500 ml-1"
          >
            Log in here
          </a>
        </p>
      </div>
    </div>
  );
};

export default Registration;
