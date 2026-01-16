import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Leads from "./pages/Leads";
import CallLogs from "./pages/CallLogs";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Leads />} />
        <Route path="/calls" element={<CallLogs />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </>
  );
}
