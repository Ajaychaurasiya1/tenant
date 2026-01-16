import { useAuth } from "../context/AuthContext";

export default function Settings() {
  const { user } = useAuth();

  if (user.role !== "Admin") {
    return <p>Access Denied: Admins only</p>;
  }

  return (
    <div>
      <h2>Settings</h2>
      <p>Only admins can view this page.</p>
    </div>
  );
}
