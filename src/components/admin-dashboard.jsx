import React, { useState } from "react";
import AppointmentTable from "./AppointmentTable";
import Sidebar from "./Sidebar";
import "../styles/Admin-dashboard.css";

const AdminDashboard = () => {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      date: "2025-10-18",
      time: "9:00 AM",
      patientName: "Gian P. Mariano",
      doctorName: "Dr. Henry Gutierrez",
      status: "Pending",
    },
    {
      id: 2,
      date: "2025-10-18",
      time: "11:00 AM",
      patientName: "Yara M. Medina",
      doctorName: "Dr. Shaine Alvarez",
      status: "Pending",
    },
    {
      id: 3,
      date: "2025-10-19",
      time: "1:30 PM",
      patientName: "Tristan Yao",
      doctorName: "Dr. Joan Hernandez",
      status: "Pending",
    },
  ]);

  // Filter today's appointments
  const todayAppointments = appointments.filter(
    (appt) => new Date(appt.date).toDateString() === new Date().toDateString()
  );

  return (
    <div className="admin-dashboard">
      <Sidebar />

      <div className="dashboard-content">
        <h2>ADMIN DASHBOARD</h2>
        <p className="today-date">
          Today’s Date: {new Date().toLocaleDateString("en-US")}
        </p>

        <h3>Pending Appointments</h3>
        <AppointmentTable appointments={todayAppointments} />
      </div>
    </div>
  );
};

export default AdminDashboard;
