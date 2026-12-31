
"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, KeyRound, Eye, EyeOff } from "lucide-react";

export default function RightSec() {
  const [showPassword, setShowPassword] = useState(false);

  // Input states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Error states
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  // Login validation
  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = {
      email: "",
      password: "",
    };

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);

    if (!newErrors.email && !newErrors.password) {
      console.log("Login form is valid");
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#E6E4C9] px-10 md:px-14 lg:px-16">

      {/* Navigation */}
      <nav className="flex justify-end gap-12 pt-12 text-base font-medium text-black">
        <Link href="/" className="hover:text-[#385500]">Home</Link>
        <Link href="/tours" className="hover:text-[#385500]">Tours</Link>
        <Link href="/about" className="hover:text-[#385500]">About</Link>
      </nav>

      {/* Login Form */}
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center pb-16">

        {/* Logo */}
        <div className="mb-6">
          <img
            src="/images/logo.png"
            alt="GhumGham Logo"
            className="h-auto w-[260px] object-contain"
          />
        </div>

        {/* Heading */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold tracking-tight text-black">
            Welcome Back!
          </h1>

          <p className="mt-3 text-lg text-black">
            Sign in to continue your journey
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} noValidate className="space-y-6">

          {/* Email Input */}
          <div>
            <div
              className={`flex h-[70px] items-center gap-4 rounded-xl border-2 px-5 transition ${
                errors.email
                  ? "border-red-500"
                  : "border-[#A5A493] focus-within:border-[#385500]"
              }`}
            >
              <Mail
                size={27}
                strokeWidth={1.8}
                className="shrink-0 text-black"
              />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({
                    ...prev,
                    email: "",
                  }));
                }}
                className="h-full w-full bg-transparent text-xl text-black outline-none placeholder:text-[#77776D]"
              />
            </div>

            {errors.email && (
              <p className="mt-2 text-sm font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password Input */}
          <div>
            <div
              className={`flex h-[70px] items-center gap-4 rounded-xl border-2 px-5 transition ${
                errors.password
                  ? "border-red-500"
                  : "border-[#A5A493] focus-within:border-[#385500]"
              }`}
            >
              <KeyRound
                size={27}
                strokeWidth={1.8}
                className="shrink-0 text-black"
              />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((prev) => ({
                    ...prev,
                    password: "",
                  }));
                }}
                className="h-full w-full bg-transparent text-xl text-black outline-none placeholder:text-[#77776D]"
              />

              {/* Show / Hide Password */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="shrink-0 text-black hover:text-[#385500]"
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={27} strokeWidth={1.8} />
                ) : (
                  <Eye size={27} strokeWidth={1.8} />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="mt-2 text-sm font-medium text-red-600">
                {errors.password}
              </p>
            )}
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="text-base font-semibold text-black hover:text-green-800"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="h-[58px] w-full rounded-xl bg-[#385500] text-lg font-medium text-white transition hover:bg-[#2d4400]"
          >
            Login
          </button>

        </form>

        {/* Divider */}
        <div className="my-7 flex items-center gap-6">
          <div className="h-px flex-1 bg-[#77776D]" />

          <span className="text-base text-gray-600">
            or sign up
          </span>

          <div className="h-px flex-1 bg-[#77776D]" />
        </div>

        {/* Google Button */}
        <button
          type="button"
          className="mx-auto flex h-[58px] w-[250px] items-center justify-center gap-5 rounded-xl border border-[#D2D0BF] bg-[#F0EFDF] transition hover:bg-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="34"
            height="34"
            viewBox="0 0 48 48"
          >
            <path
              fill="#EA4335"
              d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.8 6C12.3 13.3 17.7 9.5 24 9.5Z"
            />
            <path
              fill="#4285F4"
              d="M46.1 24.5c0-1.6-.1-3.2-.4-4.7H24v9h12.4c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.5-4.1 7-10.1 7-17.3Z"
            />
            <path
              fill="#FBBC05"
              d="M10.4 28.7c-.5-1.5-.8-3.1-.8-4.7s.3-3.2.8-4.7l-7.8-6C1 16.6 0 20.1 0 24s1 7.4 2.6 10.7l7.8-6Z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.3 0 11.6-2.1 15.1-6.2l-7.5-5.8c-2.1 1.4-4.6 2.2-7.6 2.2-6.3 0-11.7-3.8-13.6-9.3l-7.8 6C6.5 42.6 14.6 48 24 48Z"
            />
          </svg>

          <span className="text-3xl font-medium text-[#4285F4]">
            Google
          </span>
        </button>

        {/* Sign Up Link */}
        <p className="mt-7 text-center text-base text-gray-700">
          Don’t have an Account?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#00866A] hover:underline"
          >
            Sign up here
          </Link>
        </p>

      </div>
    </div>
  );
}
