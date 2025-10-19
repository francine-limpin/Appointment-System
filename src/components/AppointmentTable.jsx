import React from "react";
import AppointmentRow from "./AppointmentRow";
import "../styles/Admin-dashboard.css";


const AppointmentTable = ({ appointments }) => {
  return (
    <table className="appointment-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Time</th>
          <th>Patient Name</th>
          <th>Available Doctors</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {appointments.length > 0 ? (
          appointments.map((appointment) => (
            <AppointmentRow key={appointment.id} appointment={appointment} />
          ))
        ) : (
          <tr>
            <td colSpan="5" className="no-data">
              No appointments found for today
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default AppointmentTable;
