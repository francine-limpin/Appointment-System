import React from "react";
// import "../styles/Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <ul>
        <li><a href="#">Pending Appointments</a></li>
        <li><a href="#">Documents</a></li>
        <li><a href="#">History</a></li>
        <li><a href="#">Admin Account Management</a></li>
        <li><a href="#">Logout</a></li>
      </ul>
    </div>
  );
};

export default Sidebar;
