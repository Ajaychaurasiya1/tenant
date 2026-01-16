import { useAuth } from "../context/AuthContext";

export default function RoleBadge() {
  const { user } = useAuth();
  return <span>Role: {user.role}</span>;
}
