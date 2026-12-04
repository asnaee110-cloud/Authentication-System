
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../contexts/AuthContext";

import {
  validateUsername,
  validateEmail,
  validatePassword,
  validateFullName
} from "../utils/validation";

function RegisterPage() {

  const navigate = useNavigate();

  const { register, checkUsername } = useAuth();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    fullName: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [usernameAvailable, setUsernameAvailable] = useState(null);

  // Handle input changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    let error = "";

    if (name === "username") {
      error = validateUsername(value);
      setUsernameAvailable(null);
    }

    if (name === "email") {
      error = validateEmail(value);
    }

    if (name === "password") {
      error = validatePassword(value);
    }

    if (name === "fullName") {
      error = validateFullName(value);
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error,
      general: ""
    }));
  };

  // Check username availability
  const handleUsernameBlur = async () => {

    const error = validateUsername(formData.username);

    if (error) return;

    try {

      const exists = await checkUsername(formData.username);

      setUsernameAvailable(!exists);

      setErrors((prev) => ({
        ...prev,
        username: exists ? "Username already exists" : ""
      }));

    } catch {
      setErrors((prev) => ({
        ...prev,
        username: "Unable to check username"
      }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {

    e.preventDefault();

    const newErrors = {
      username: validateUsername(formData.username),
      email: validateEmail(formData.email),
      password: validatePassword(formData.password),
      fullName: validateFullName(formData.fullName)
    };

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some(
      (error) => error !== ""
    );

    if (hasErrors) return;

    try {

      setIsSubmitting(true);

      const exists = await checkUsername(formData.username);

      if (exists) {
        setErrors((prev) => ({
          ...prev,
          username: "Username already exists"
        }));
        return;
      }

      await register({
        ...formData,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop"
      });

      alert("Registration successful!");

      navigate("/login");

    } catch (error) {

      setErrors((prev) => ({
        ...prev,
        general: error.message || "Registration failed"
      }));

    } finally {
      setIsSubmitting(false);
    }
  };

  return (

    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-8">

      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">

        <h1 className="mb-2 text-center text-3xl font-bold">
          Create Account
        </h1>

        <p className="mb-6 text-center text-gray-500">
          Register to get started
        </p>

        <form onSubmit={handleSubmit}>

          {/* Username */}
          <div className="mb-4">

            <label className="mb-2 block font-medium">
              Username
            </label>

            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              onBlur={handleUsernameBlur}
              placeholder="Enter username"
              className={`w-full rounded-lg border p-3 outline-none ${
                errors.username
                  ? "border-red-500"
                  : usernameAvailable
                    ? "border-green-500"
                    : "border-gray-300"
              }`}
            />

            {errors.username && (
              <p className="mt-1 text-sm text-red-500">
                {errors.username}
              </p>
            )}

            {!errors.username && usernameAvailable === true && (
              <p className="mt-1 text-sm text-green-600">
                Username available!
              </p>
            )}

          </div>

          {/* Email */}
          <div className="mb-4">

            <label className="mb-2 block font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              className={`w-full rounded-lg border p-3 outline-none ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
            />

            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email}
              </p>
            )}

          </div>

          {/* Password */}
          <div className="mb-4">

            <label className="mb-2 block font-medium">
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className={`w-full rounded-lg border p-3 outline-none ${
                  errors.password ? "border-red-500" : "border-gray-300"
                }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-sm text-blue-600"
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password}
              </p>
            )}

          </div>

          {/* Full Name */}
          <div className="mb-4">

            <label className="mb-2 block font-medium">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter full name"
              className={`w-full rounded-lg border p-3 outline-none ${
                errors.fullName ? "border-red-500" : "border-gray-300"
              }`}
            />

            {errors.fullName && (
              <p className="mt-1 text-sm text-red-500">
                {errors.fullName}
              </p>
            )}

          </div>

          {/* General error */}
          {errors.general && (
            <p className="mb-4 text-center text-sm text-red-500">
              {errors.general}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {isSubmitting ? "Registering..." : "Create Account"}
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-gray-600">

          Already have an account?{" "}

          <Link
            to="/login"
            className="font-semibold text-blue-600"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}

export default RegisterPage;
