import { Bell } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
     
      <div className="search">
        <input type="text" placeholder="Search patients, reports..." />
      </div>

    
      <div className="profile">
        <Bell size={20} style={{ cursor: "pointer" }} />

        <div className="profile-box" onClick={() => setOpen(!open)}>
          <img src="amit.png" alt="Profile" />
          <span>Dr. Amit Bisht</span>
        </div>

        {open && (
          <div className="dropdown">
            <a href="/settings">⚙ Settings</a>
            <a href="/logout">🚪 Logout</a>
          </div>
        )}
      </div>
    </header>
  );
}
