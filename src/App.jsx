import React, { useState } from "react";
import "./App.css";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/pages/Dashboard";
import Patients from "./components/pages/Patients";
import PatientProfile from "./components/pages/PatientProfile";
import Appointments from "./components/pages/Appointments";
import AddAppointment from "./components/pages/AddAppointment";
import Doctors from "./components/pages/Doctors";
import DoctorProfile from "./components/pages/DoctorProfile";
import Reports from "./components/pages/Reports";
import Settings from "./components/pages/Settings";
import Login from "./components/pages/Login";

function App() {
  const [isAuthed] = useState(true);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`layout ${collapsed ? "collapsed" : ""}`}>
      {isAuthed ? (
        <>
          <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
          <div className="main-area">
            <Navbar />
            <main className="page">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/patients" element={<Patients />} />
                <Route path="/patient/:id" element={<PatientProfile />} />
                <Route path="/appointments" element={<Appointments />} />
                <Route path="/add-appointment" element={<AddAppointment />} />
                <Route path="/doctors" element={<Doctors />} />
                <Route path="/doctor/:id" element={<DoctorProfile />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/login" element={<Navigate to="/" />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
              <Outlet />
            </main>
          </div>
        </>
      ) : (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </div>
  );
}

export default App;
