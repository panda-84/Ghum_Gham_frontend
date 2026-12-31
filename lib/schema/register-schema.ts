
import { z } from "zod";

export const registerSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, "Username is required")
    .min(3, "Username must be at least 3 characters")
    .max(30, "Username cannot exceed 30 characters")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain letters, numbers and underscores"
    ),

  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),

  gender: z.enum(
    ["male", "female", "other", "prefer_not_to_say"],
    {
      error: "Please select your gender",
    }
  ),

  phoneNumber: z
    .string()
    .trim()
    .min(1, "Phone Number is required")
    .regex(
      /^(?:\+977)?9[678]\d{8}$/,
      "Please enter a valid Nepal mobile number"
    ),

  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(32, "Password cannot exceed 32 characters")
    .regex(/[A-Z]/, "Password must have at least one uppercase letter")
    .regex(/[a-z]/, "Password must have at least one lowercase letter")
    .regex(/[0-9]/, "Password must have at least one number")
    .regex(
      /[^A-Za-z0-9]/,
      "At least one special character is required"
    ),

  confirmPassword: z
    .string()
    .min(1, "Please confirm your password"),
})
.refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  }
);

export type RegisterFormValues = z.infer<typeof registerSchema>;
