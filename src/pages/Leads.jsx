import { useState } from "react";
import { useTenant } from "../context/TenantContext";
import { useAuth } from "../context/AuthContext";
import { leadsData } from "../data/mockData";

export default function Leads() {
  const { tenant } = useTenant();
  const { user } = useAuth();
  const [filter, setFilter] = useState("All");

  const leads = leadsData[tenant].filter(
    l => filter === "All" || l.status === filter
  );

  return (
    <div>
      <h2>Leads ({tenant})</h2>

      <select onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>New</option>
        <option>Closed</option>
      </select>

      {leads.length === 0 ? (
        <p>No leads found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td>{lead.name}</td>
                <td>{lead.phone}</td>
                <td>
                  {user.role === "Admin" ? (
                    <select defaultValue={lead.status}>
                      <option>New</option>
                      <option>Closed</option>
                    </select>
                  ) : (
                    lead.status
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
