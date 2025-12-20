import { Role } from "../contexts/auth";

interface RoleBadgeProps {
  role: Role;
}

const roleColors: Record<Role, string> = {
  field_officer: "bg-green-100 text-green-800",
  admin: "bg-blue-100 text-blue-800",
  ngo: "bg-purple-100 text-purple-800",
  audit: "bg-orange-100 text-orange-800",
};

export const RoleBadge = ({ role }: RoleBadgeProps) => {
  return (
    <span
      className={`px-2 py-1 text-xs font-medium rounded-full ${roleColors[role]}`}
    >
      {role}
    </span>
  );
};
