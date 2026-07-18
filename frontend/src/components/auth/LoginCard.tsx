import { useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

import Button from "../ui/Button";
import Card from "../ui/Card";
import Checkbox from "../ui/Checkbox";
import Divider from "../ui/Divider";
import Input from "../ui/Input";
import { authService } from "@/services/auth.service";

export default function LoginCard() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Card
      glass
      className="w-full max-w-md rounded-[32px] p-8"
    >
      {/* Logo */}

      <div className="mb-8 flex justify-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-xl font-bold text-white shadow-lg">
          CA
        </div>
      </div>

      {/* Heading */}

      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Welcome Back
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Sign in to continue exploring opportunities.
        </p>
      </div>

      {/* Google */}

      <Button
        variant="secondary"
        fullWidth
        className="mb-6"
        onClick={() => authService.loginWithGoogle()}
      >
        Continue with Google
      </Button>

      <Divider />

      {/* Form */}

      <div className="mt-6 space-y-5">
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          leftIcon={<Mail size={18} />}
        />

        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
          leftIcon={<Lock size={18} />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="transition hover:text-blue-600"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          }
        />

        <div className="flex items-center justify-between">
          <Checkbox label="Remember Me" />

          <button
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Forgot Password?
          </button>
        </div>

        <Button fullWidth>
          Login
        </Button>
      </div>

      {/* Footer */}

      <p className="mt-8 text-center text-sm text-slate-500">
        Don't have an account?{" "}
        <button className="font-semibold text-blue-600 hover:text-blue-700">
          Sign Up
        </button>
      </p>
    </Card>
  );
}