import { useTenant } from "../context/TenantContext";
import { callLogsData } from "../data/mockData";

export default function CallLogs() {
  const { tenant } = useTenant();
  const calls = callLogsData[tenant];

  return (
    <div>
      <h2>Call Logs ({tenant})</h2>

      {calls.length === 0 ? (
        <p>No call logs</p>
      ) : (
        <ul>
          {calls.map((c) => (
            <li key={c.id}>
              {c.lead} | {c.time} | {c.duration} | {c.outcome}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
