"use client";

import React, { useState } from "react";
import { FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiX } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialView?: "login" | "register";
}

const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialView = "register",
}) => {
  const [view, setView] = useState<"login" | "register">(initialView);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle authentication logic here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === "checkbox" ? checked : value,
    }));
  };

  const toggleView = () => {
    setView(view === "login" ? "register" : "login");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <div
            className="relative w-full max-w-150 bg-white dark:bg-[#1a2e20] rounded-xl shadow-2xl transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors z-10"
              aria-label="Close modal"
            >
              <FiX className="text-2xl" />
            </button>

            {/* Header */}
            <div className="p-6 sm:p-8 pb-0">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 text-[#2bee6c]">
                  <svg
                    fill="none"
                    viewBox="0 0 48 48"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M42.1739 20.1739L27.8261 5.82609C29.1366 7.13663 28.3989 10.1876 26.2002 13.7654C24.8538 15.9564 22.9595 18.3449 20.6522 20.6522C18.3449 22.9595 15.9564 24.8538 13.7654 26.2002C10.1876 28.3989 7.13663 29.1366 5.82609 27.8261L20.1739 42.1739C21.4845 43.4845 24.5355 42.7467 28.1133 40.548C30.3042 39.2016 32.6927 37.3073 35 35C37.3073 32.6927 39.2016 30.3042 40.548 28.1133C42.7467 24.5355 43.4845 21.4845 42.1739 20.1739Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </div>
                <span className="text-xl font-black tracking-tight dark:text-white">
                  ElectroHub
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black tracking-tight dark:text-white">
                {view === "login" ? "Welcome Back" : "Join the Hub"}
              </h2>
              <p className="mt-1 sm:mt-2 text-sm sm:text-base text-[#61896f] dark:text-[#a1c1ac]">
                {view === "login"
                  ? "Sign in to continue your journey"
                  : "Start your journey with ElectroHub today."}
              </p>
            </div>

            {/* Form with key prop to prevent input state mixing */}
            <form
              key={view}
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 space-y-4"
            >
              {view === "register" ? (
                <>
                  {/* Full Name and Email - Same row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block pb-2 text-xs sm:text-sm font-semibold text-[#111813] dark:text-white"
                        htmlFor="fullName"
                      >
                        Full Name
                      </label>
                      <div className="relative">
                        <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#61896f] text-base sm:text-lg" />
                        <input
                          id="fullName"
                          type="text"
                          value={formData.fullName}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-[#dbe6df] bg-white py-3 sm:py-4 pl-10 pr-3 text-sm sm:text-base transition-all focus:border-[#2bee6c] focus:outline-none focus:ring-1 focus:ring-[#2bee6c] dark:border-[#2a4533] dark:bg-[#102216] dark:text-white dark:placeholder-[#61896f]"
                          placeholder="Full name"
                          required={view === "register"}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        className="block pb-2 text-xs sm:text-sm font-semibold text-[#111813] dark:text-white"
                        htmlFor="email"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#61896f] text-base sm:text-lg" />
                        <input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-[#dbe6df] bg-white py-3 sm:py-4 pl-10 pr-3 text-sm sm:text-base transition-all focus:border-[#2bee6c] focus:outline-none focus:ring-1 focus:ring-[#2bee6c] dark:border-[#2a4533] dark:bg-[#102216] dark:text-white dark:placeholder-[#61896f]"
                          placeholder="name@example.com"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Password and Confirm Password - Same row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block pb-2 text-xs sm:text-sm font-semibold text-[#111813] dark:text-white"
                        htmlFor="password"
                      >
                        Password
                      </label>
                      <div className="relative">
                        <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#61896f] text-base sm:text-lg" />
                        <input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-[#dbe6df] bg-white py-3 sm:py-4 pl-10 pr-10 text-sm sm:text-base transition-all focus:border-[#2bee6c] focus:outline-none focus:ring-1 focus:ring-[#2bee6c] dark:border-[#2a4533] dark:bg-[#102216] dark:text-white dark:placeholder-[#61896f]"
                          placeholder="Create password"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#61896f] hover:text-[#2bee6c] transition-colors"
                        >
                          {showPassword ? (
                            <FiEyeOff className="text-base sm:text-lg" />
                          ) : (
                            <FiEye className="text-base sm:text-lg" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        className="block pb-2 text-xs sm:text-sm font-semibold text-[#111813] dark:text-white"
                        htmlFor="confirmPassword"
                      >
                        Confirm Password
                      </label>
                      <div className="relative">
                        <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#61896f] text-base sm:text-lg" />
                        <input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-[#dbe6df] bg-white py-3 sm:py-4 pl-10 pr-10 text-sm sm:text-base transition-all focus:border-[#2bee6c] focus:outline-none focus:ring-1 focus:ring-[#2bee6c] dark:border-[#2a4533] dark:bg-[#102216] dark:text-white dark:placeholder-[#61896f]"
                          placeholder="Repeat password"
                          required={view === "register"}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#61896f] hover:text-[#2bee6c] transition-colors"
                        >
                          {showConfirmPassword ? (
                            <FiEyeOff className="text-base sm:text-lg" />
                          ) : (
                            <FiEye className="text-base sm:text-lg" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Terms & Conditions */}
                  <div className="flex items-start py-2">
                    <div className="flex h-5 items-center">
                      <input
                        id="terms"
                        type="checkbox"
                        checked={formData.terms}
                        onChange={handleChange}
                        className="h-4 w-4 sm:h-5 sm:w-5 rounded border-[#dbe6df] text-[#2bee6c] focus:ring-[#2bee6c] dark:border-[#2a4533] dark:bg-[#102216]"
                        required
                      />
                    </div>
                    <div className="ml-2 sm:ml-3 text-xs sm:text-sm">
                      <label
                        className="font-medium text-[#61896f] dark:text-[#a1c1ac]"
                        htmlFor="terms"
                      >
                        I agree to the{" "}
                        <a href="#" className="text-[#2bee6c] hover:underline">
                          Terms
                        </a>{" "}
                        and{" "}
                        <a href="#" className="text-[#2bee6c] hover:underline">
                          Privacy Policy
                        </a>
                        .
                      </label>
                    </div>
                  </div>
                </>
              ) : (
                // Login Form
                <>
                  <div>
                    <label
                      className="block pb-2 text-xs sm:text-sm font-semibold text-[#111813] dark:text-white"
                      htmlFor="email"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#61896f] text-base sm:text-lg" />
                      <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-[#dbe6df] bg-white py-3 sm:py-4 pl-10 pr-3 text-sm sm:text-base transition-all focus:border-[#2bee6c] focus:outline-none focus:ring-1 focus:ring-[#2bee6c] dark:border-[#2a4533] dark:bg-[#102216] dark:text-white dark:placeholder-[#61896f]"
                        placeholder="name@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="block pb-2 text-xs sm:text-sm font-semibold text-[#111813] dark:text-white"
                      htmlFor="password"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#61896f] text-base sm:text-lg" />
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-[#dbe6df] bg-white py-3 sm:py-4 pl-10 pr-10 text-sm sm:text-base transition-all focus:border-[#2bee6c] focus:outline-none focus:ring-1 focus:ring-[#2bee6c] dark:border-[#2a4533] dark:bg-[#102216] dark:text-white dark:placeholder-[#61896f]"
                        placeholder="Enter your password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#61896f] hover:text-[#2bee6c] transition-colors"
                      >
                        {showPassword ? (
                          <FiEyeOff className="text-base sm:text-lg" />
                        ) : (
                          <FiEye className="text-base sm:text-lg" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center">
                      <input
                        id="remember"
                        type="checkbox"
                        defaultChecked={false}
                        className="h-4 w-4 rounded border-[#dbe6df] text-[#2bee6c] focus:ring-[#2bee6c] dark:border-[#2a4533] dark:bg-[#102216]"
                      />
                      <label
                        htmlFor="remember"
                        className="ml-2 text-xs sm:text-sm text-[#61896f] dark:text-[#a1c1ac]"
                      >
                        Remember me
                      </label>
                    </div>
                    <a
                      href="#"
                      className="text-xs sm:text-sm text-[#2bee6c] hover:underline"
                    >
                      Forgot password?
                    </a>
                  </div>
                </>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-[#2bee6c] py-3 sm:py-4 text-sm sm:text-base font-black tracking-wide text-[#111813] shadow-lg shadow-[#2bee6c]/20 transition-all hover:brightness-105 active:scale-[0.98]"
              >
                {view === "login" ? "Sign In" : "Create Account"}
              </button>
            </form>

            {/* Social Login - Only Google */}
            <div className="px-6 sm:px-8 pb-6 sm:pb-8">
              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-[#dbe6df] dark:border-[#2a4533]"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-[#61896f] dark:bg-[#1a2e20]">
                    Or continue with
                  </span>
                </div>
              </div>

              <button className="w-full flex items-center justify-center gap-2 rounded-lg border border-[#dbe6df] px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-bold transition-all hover:bg-[#f6f8f6] dark:border-[#2a4533] dark:text-white dark:hover:bg-[#102216]">
                <FcGoogle className="h-4 w-4 sm:h-5 sm:w-5" />
                Google
              </button>
            </div>

            {/* Toggle between login/register */}
            <div className="px-6 sm:px-8 pb-6 sm:pb-8 text-center text-xs sm:text-sm font-medium text-[#61896f] dark:text-[#a1c1ac]">
              {view === "login" ? (
                <>
                  Don't have an account?{" "}
                  <button
                    onClick={toggleView}
                    className="font-bold text-[#2bee6c] hover:underline"
                  >
                    Sign up
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    onClick={toggleView}
                    className="font-bold text-[#2bee6c] hover:underline"
                  >
                    Log in
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthModal;
