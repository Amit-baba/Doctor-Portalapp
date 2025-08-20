import { NavLink } from "react-router-dom";
import { Home, Users, Calendar, PlusCircle, Stethoscope, BarChart2, Settings, ChevronLeft, ChevronRight } from "lucide-react";

const Item = ({ to, label, icon: Icon }) => (
  <NavLink to={to} className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
    <Icon size={18} />
    <span>{label}</span>
  </NavLink>
);

export default function Sidebar({ collapsed, setCollapsed }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-badge">🩺</div>
        <div>
          <div>Doctor Portal</div>
          <small style={{ color: "#9fb0c9" }}>Dashboard</small>
        </div>
      </div>

      <nav className="nav">
        <Item to="/" label="Dashboard" icon={Home} />
        <Item to="/patients" label="Patients" icon={Users} />
        <Item to="/appointments" label="Appointments" icon={Calendar} />
        <Item to="/add-appointment" label="Add Appointment" icon={PlusCircle} />
        <Item to="/doctors" label="Doctors" icon={Stethoscope} />
        <Item to="/reports" label="Reports" icon={BarChart2} />
        <Item to="/settings" label="Settings" icon={Settings} />
      </nav>

      <button 
        onClick={() => setCollapsed(!collapsed)} 
        style={{
          marginTop: "auto",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          padding: "10px"
        }}
      >
        {collapsed ? <ChevronRight /> : <ChevronLeft />}
      </button>
    </aside>
  );
}
