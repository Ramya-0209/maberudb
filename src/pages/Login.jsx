import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "",   // ✅ New field
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Validation
    if (!formData.email || !formData.password || !formData.role) {
      setError("Please fill all fields including role.");
      return;
    }

    console.log("Login Attempted:", formData);

    // ✅ Redirect based on role
    if (formData.role === "client") {
      navigate("/dashboard");
    } else if (formData.role === "referral") {
      navigate("/referral-dashboard");
    }
  };

  const inputClasses =
    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out placeholder-gray-500 shadow-sm";

  const buttonClasses =
    "w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition duration-200 ease-in-out shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6 sm:p-10">
      <div className="bg-white shadow-2xl rounded-2xl p-8 sm:p-10 w-full max-w-md border border-gray-200">

        {/* Header */}
        <hgroup className="mb-8 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-1">
            Welcome Back
          </h2>
          <p className="text-gray-500">Sign in to continue to your account.</p>
        </hgroup>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* ✅ Inline error */}
          {error && (
            <p className="text-red-600 text-sm font-medium text-center">{error}</p>
          )}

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

          {/* Password */}
          <div>
            <label className="text-sm text-gray-700 mb-1 block">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              className={inputClasses}
              onChange={handleChange}
              required
            />
          </div>

          {/* ✅ Role Select */}
          <div>
            <label className="text-sm text-gray-700 mb-1 block">Select Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className={inputClasses + " appearance-none bg-white"}
              required
            >
              <option value="" disabled>Select your role</option>
              <option value="client">Client</option>
              <option value="referral">Referral Partner</option>
            </select>
          </div>

          {/* Options Section */}
          <div className="flex items-center justify-between text-sm pt-2">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <label
                htmlFor="remember-me"
                className="ml-2 block text-gray-900 cursor-pointer"
              >
                Remember me
              </label>
            </div>

            <a
              href="/forgot-password"
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <button type="submit" className={buttonClasses + " mt-6"}>
            Sign In
          </button>
        </form>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-gray-600">
          Don't have an account?
          <a
            href="/register"
            className="font-medium text-indigo-600 hover:text-indigo-500 ml-1"
          >
            Create an Account
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
