
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  UserRound,
  Mail,
  Users,
  Phone,
  KeyRound,
  Eye,
  EyeOff,
} from "lucide-react";

type FormErrors = {
  username: string;
  email: string;
  gender: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
};

export default function RightSec() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({
    username: "",
    email: "",
    gender: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: FormErrors = {
      username: "",
      email: "",
      gender: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
    };

    if (!username.trim()) {
      newErrors.username = "Username is required";
    } else if (username.trim().length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    } else if (!/^[a-zA-Z0-9_]+$/.test(username.trim())) {
      newErrors.username = "Use only letters, numbers and underscores";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!gender) {
      newErrors.gender = "Please select your gender";
    }

    const cleanedPhone = phoneNumber.replace(/[\s-]/g, "");

    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^(?:\+977)?9[678]\d{8}$/.test(cleanedPhone)) {
      newErrors.phoneNumber = "Enter a valid Nepal mobile number";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    } else if (!/[A-Z]/.test(password)) {
      newErrors.password = "Include at least one uppercase letter";
    } else if (!/[a-z]/.test(password)) {
      newErrors.password = "Include at least one lowercase letter";
    } else if (!/[0-9]/.test(password)) {
      newErrors.password = "Include at least one number";
    } else if (!/[^A-Za-z0-9]/.test(password)) {
      newErrors.password = "Include at least one special character";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.values(newErrors).every((error) => !error)) {
      console.log("Registration form is valid", {
        username,
        email,
        gender,
        phoneNumber,
      });

      // Connect your registration API here.
    }
  };

  const inputClass = (error: string) =>
    `h-[68px] w-full rounded-[14px] border-2 bg-transparent pl-[68px] pr-5 text-lg text-black outline-none transition placeholder:text-gray-500 ${
      error
        ? "border-red-500 focus:border-red-500"
        : "border-[#aaa98f] focus:border-[#315900]"
    }`;

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#EAE8CC] px-7 py-8 sm:px-12 lg:px-14">

      {/* Registration Content */}
      <div className="mx-auto flex w-full max-w-[680px] flex-1 flex-col justify-center py-6">

        {/* Logo */}
        <div className="mb-5 flex justify-center">
          <Link href="/">
            <img
              src="/images/logo.png"
              alt="GhumGham Logo"
              className="h-auto w-[250px] object-contain sm:w-[280px]"
            />
          </Link>
        </div>

        {/* Heading */}
        <div className="mb-9 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-black sm:text-5xl">
            Create Account
          </h1>

          <p className="mt-3 text-lg text-black">
            Sign up to start your journey with GhumGham
          </p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleRegister} noValidate className="space-y-5">

          {/* Username */}
          <div>
            <div className="relative">
              <UserRound
                size={25}
                strokeWidth={2}
                className="absolute left-6 top-1/2 -translate-y-1/2 text-black"
              />

              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setErrors((prev) => ({ ...prev, username: "" }));
                }}
                className={inputClass(errors.username)}
              />
            </div>

            {errors.username && (
              <p className="mt-2 text-sm text-red-600">
                {errors.username}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <div className="relative">
              <Mail
                size={25}
                strokeWidth={2}
                className="absolute left-6 top-1/2 -translate-y-1/2 text-black"
              />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: "" }));
                }}
                className={inputClass(errors.email)}
              />
            </div>

            {errors.email && (
              <p className="mt-2 text-sm text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          {/* Gender */}
          <div>
            <div className="relative">
              <Users
                size={25}
                strokeWidth={2}
                className="absolute left-6 top-1/2 -translate-y-1/2 text-black"
              />

              <select
                value={gender}
                onChange={(e) => {
                  setGender(e.target.value);
                  setErrors((prev) => ({ ...prev, gender: "" }));
                }}
                className={`${inputClass(errors.gender)} appearance-none`}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer_not_to_say">
                  Prefer not to say
                </option>
              </select>
            </div>

            {errors.gender && (
              <p className="mt-2 text-sm text-red-600">
                {errors.gender}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <div className="relative">
              <Phone
                size={25}
                strokeWidth={2}
                className="absolute left-6 top-1/2 -translate-y-1/2 text-black"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value);
                  setErrors((prev) => ({ ...prev, phoneNumber: "" }));
                }}
                className={inputClass(errors.phoneNumber)}
              />
            </div>

            {errors.phoneNumber && (
              <p className="mt-2 text-sm text-red-600">
                {errors.phoneNumber}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="relative">
              <KeyRound
                size={25}
                strokeWidth={2}
                className="absolute left-6 top-1/2 -translate-y-1/2 text-black"
              />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((prev) => ({ ...prev, password: "" }));
                }}
                className={`${inputClass(errors.password)} pr-16`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-6 top-1/2 -translate-y-1/2 text-black"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={25} />
                ) : (
                  <Eye size={25} />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="mt-2 text-sm text-red-600">
                {errors.password}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <div className="relative">
              <KeyRound
                size={25}
                strokeWidth={2}
                className="absolute left-6 top-1/2 -translate-y-1/2 text-black"
              />

              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setErrors((prev) => ({
                    ...prev,
                    confirmPassword: "",
                  }));
                }}
                className={`${inputClass(errors.confirmPassword)} pr-16`}
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="absolute right-6 top-1/2 -translate-y-1/2 text-black"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={25} />
                ) : (
                  <Eye size={25} />
                )}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className="mt-2 text-sm text-red-600">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="mt-4 h-[68px] w-full rounded-[14px] bg-[#315900] text-xl font-semibold text-white transition hover:bg-[#244400]"
          >
            Create Account
          </button>
        </form>

        {/* Divider */}
        <div className="my-8 flex items-center gap-6">
          <div className="h-px flex-1 bg-[#aaa98f]" />
          <span className="text-base text-gray-600">
            or sign up with
          </span>
          <div className="h-px flex-1 bg-[#aaa98f]" />
        </div>

        {/* Google Sign Up */}
        <button
          type="button"
          className="mx-auto flex h-[65px] w-[265px] items-center justify-center gap-4 rounded-xl border border-[#d3d1bc] bg-[#f5f3e5] text-2xl text-[#4285F4] transition hover:bg-white"
        >
          <span className="font-bold text-3xl">G</span>
          <span>Google</span>
        </button>

        {/* Login Link */}
        <p className="mt-9 text-center text-base text-gray-700">
          Already have an Account?{" "}
          <Link
            href="/login"
            className="font-bold text-[#087c68] hover:underline"
          >
            Login here
          </Link>
        </p>

      </div>
    </div>
  );
}
