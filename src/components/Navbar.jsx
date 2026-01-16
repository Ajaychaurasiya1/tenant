import { Link } from "react-router-dom";
import TenantSwitcher from "./TenantSwitcher";
import RoleBadge from "./RoleBadge";

export default function Navbar() {
  return (
    <header>
      <Link to="/">Leads</Link>
      <Link to="/calls">Call Logs</Link>
      <Link to="/settings">Settings</Link>
      <TenantSwitcher />
      <RoleBadge />
    </header>
  );
}
