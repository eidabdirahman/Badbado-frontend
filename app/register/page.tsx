"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import FormInput from "../components/FormInput";
import AuthCard from "../components/AuthCard";
import RoleSelector from "../components/RoleSelector";
import { useAuth } from "../contexts/auth";
import { Role } from "../contexts/auth";
import { Eye, EyeOff, UserPlus } from "lucide-react";

const roleRedirects: Record<Role, string> = {
  field_officer: "/field/dashboard",
  admin: "/admin/dashboard",
  ngo: "/ngo/dashboard",
  audit: "/audit/dashboard",
};

export default function RegisterPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;

    setIsLoading(true);

    // Simulate registration process
    setTimeout(() => {
      router.push(roleRedirects[selectedRole]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <AuthCard title="Create Account">
      <form onSubmit={handleSubmit} className="space-y-6">
        <RoleSelector
          selectedRole={selectedRole}
          onRoleSelect={setSelectedRole}
        />

        <FormInput
          label="Email or Phone"
          name="email"
          type="text"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="Enter your email or phone"
        />

        <div className="relative">
          <FormInput
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="Enter your password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 px-6 py-3 text-lg bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isLoading || !selectedRole}
        >
          {isLoading ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Creating Account...
            </div>
          ) : (
            <div className="flex items-center">
              <UserPlus className="h-4 w-4 mr-2" />
              Create Account
            </div>
          )}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:text-blue-500">
            Sign in here
          </Link>
        </p>
      </div>
    </AuthCard>
  );
}
