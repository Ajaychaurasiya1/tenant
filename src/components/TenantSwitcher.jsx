import { useTenant } from "../context/TenantContext";

export default function TenantSwitcher() {
  const { tenant, setTenant } = useTenant();

  return (
    <select value={tenant} onChange={(e) => setTenant(e.target.value)}>
      <option value="orgA">Organization A</option>
      <option value="orgB">Organization B</option>
    </select>
  );
}
