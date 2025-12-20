"use client";

import { motion } from "framer-motion";
import { Role } from "../contexts/auth";
import { cn } from "../lib/utils";

interface RoleSelectorProps {
  selectedRole: Role | null;
  onRoleSelect: (role: Role) => void;
}

const roles: {
  role: Role;
  label: string;
  description: string;
  color: string;
}[] = [
  {
    role: "field_officer",
    label: "Field Worker",
    description: "Manage beneficiaries and distributions on the ground",
    color: "bg-green-100 hover:bg-green-200 border-green-300",
  },
  {
    role: "admin",
    label: "Administrator",
    description: "Oversee system operations and user management",
    color: "bg-blue-100 hover:bg-blue-200 border-blue-300",
  },
  {
    role: "ngo",
    label: "NGO Partner",
    description: "Coordinate aid programs and track donations",
    color: "bg-purple-100 hover:bg-purple-200 border-purple-300",
  },
  {
    role: "audit",
    label: "Auditor",
    description: "Review and audit system activities",
    color: "bg-orange-100 hover:bg-orange-200 border-orange-300",
  },
];

export default function RoleSelector({
  selectedRole,
  onRoleSelect,
}: RoleSelectorProps) {
  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-700">
        Select Your Role
      </label>
      <div className="grid grid-cols-1 gap-3">
        {roles.map(({ role, label, description, color }) => (
          <motion.button
            key={role}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onRoleSelect(role)}
            className={cn(
              "w-full p-4 border-2 rounded-lg text-left transition-all duration-200",
              selectedRole === role
                ? "border-blue-500 bg-blue-50"
                : `border-gray-200 ${color}`,
              "focus:outline-none focus:ring-2 focus:ring-blue-500"
            )}
          >
            <div className="font-medium text-gray-900">{label}</div>
            <div className="text-sm text-gray-600 mt-1">{description}</div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
