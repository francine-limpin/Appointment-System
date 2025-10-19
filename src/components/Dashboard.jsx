import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- Import useNavigate
import "../styles/Dashboard.css";

function Dashboard() {
  const [activeMenu, setActiveMenu] = useState("appointments");
  const navigate = useNavigate(); // <-- Initialize navigate
  const [userInfo, setUserInfo] = useState({
    name: "",
    birthdate: "",
    age: "",    
    email: "",
    contact: "",
    address: "",
    medicalHistory: ""
  }); 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserInfo({ ...userInfo, [name]: value });
  }
  const [isEditing, setIsEditing] = useState(false);
  const [isTwoFactorEnabled, setIsTwoFactorEnabled] = useState(false);

  const handleLogout = () => {
    // Add any logout cleanup here (e.g., clearing auth state)
    navigate("/"); // Redirect back to Home page
  };
  const handleSave = () => {
    // Save userInfo changes
    console.log("User information saved:", userInfo);
    setIsEditing(false);
  };

  return (
    <div className="dashboard-container">
      <img className="bg-image" src="/bg-image.jpg" alt="Sun Valley Health Center" />
      {/* <img className="text-logo" src="/text-logo.png" alt="Sun Valley Health Center" /> */}
      
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="sidebar-title">Menu</h2>
        <nav className="sidebar-menu">
          <button
            className={`menu-item ${activeMenu === "personalInfo" ? "active" : ""}`}
            onClick={() => setActiveMenu("personalInfo")}
          >
            Personal Information / Account
          </button>

          <button
            className={`menu-item ${activeMenu === "appointments" ? "active" : ""}`}
            onClick={() => setActiveMenu("appointments")}
          >
            Appointments
          </button>
          <button
            className={`menu-item ${activeMenu === "History" ? "active" : ""}`}
            onClick={() => setActiveMenu("History")}
          >
            History
          </button>
          
          <button
            className={`menu-item ${activeMenu === "pendings" ? "active" : ""}`}
            onClick={() => setActiveMenu("pendings")}
          >
            Pending Appointments
          </button>

          <button
            className={`menu-item ${activeMenu === "medicalRecords" ? "active" : ""}`}
            onClick={() => setActiveMenu("medicalRecords")}
          >
      
            Medical Records
          </button>

          <button
            className={`menu-item ${activeMenu === "notifications" ? "active" : ""}`}
            onClick={() => setActiveMenu("notifications")}
          >
            Notifications
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">

        <main className="content-area">
          {/* Appointments Section */}
          {activeMenu === "appointments" && (
            <div className="form-container">
              <h2>Book Appointment</h2>
              <form className="appointment-form">
                <div className="form-group">
                  <label>Date</label>
                  <input type="date" required />
                </div>

                <div className="form-group">
                  <label>Time</label>
                  <input type="time" required />
                </div>

                <div className="form-group">
                  <label>Symptoms</label>
                  <textarea
                    placeholder="Describe your symptoms..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="book-btn">
                  Book Appointment
                </button>
              </form>
            </div>
          )}

         {activeMenu === "personalInfo" && (
  <div>
    <h2>Personal Information / Account</h2>

    {/* If NOT editing, show display mode */}
    {!isEditing ? (
      <div className="info-section">
        <p>Name:</p> <span className="info-value">{userInfo.name || "Not provided"}</span>
        <p>Birthdate:</p> <span className="info-value">{userInfo.birthdate || "Not provided"}</span>
        <p>Age:</p> <span className="info-value">{userInfo.age || "Not provided"}</span>
        <p>Email:</p> <span className="info-value">{userInfo.email || "Not provided"}</span>
        <p>Contact Number:</p> <span className="info-value">{userInfo.contact || "Not provided"}</span>
        <p>Address:</p> <span className="info-value">{userInfo.address || "Not provided"}</span>
        <p>Medical History:</p> <span className="info-value">{userInfo.medicalHistory || "Not provided"}</span>

        <button
          className="edit-btn"
          onClick={() => setIsEditing(true)}
        >
          Edit Information
        </button>
        <div className="security-section">
          <h3 className="security-title">Security</h3>
          <button className="change-btn" onClick={() => navigate('/changePassword')}>
            Change Password
          </button>
          <button className="change-btn" onClick={() => navigate('/changeEmail')}>
            Change Email
          </button>
          <button className="change-btn" onClick={() => navigate('/changeContact')}>
            Change Contact Number
          </button>
          <button className="change-btn" onClick={() => navigate('/twoFactorAuth')}>
            Two-Factor Authentication
          </button>
          
        </div>
      </div>
    ) : (
      /* If editing, show form */
      <form className="edit-form" onSubmit={(e) => e.preventDefault()}>
        <div className="profile-form-group">
         
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={userInfo.name}
            onChange={handleChange}
          />
           <label>Name:</label>
        </div>

        <div className="profile-form-group">
          
          <input
            type=""
            name="birthdate"
            placeholder="Enter your birthdate"
            value={userInfo.birthdate}
            onChange={handleChange}
          />
          <label>Birthdate:</label>
        </div>

        <div className="profile-form-group">
          
          <input
            type=""
            name="age"
            placeholder="Enter your age"
            value={userInfo.age}
            onChange={handleChange}
          />
          <label>Age:</label>
        </div>

        <div className="profile-form-group">

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={userInfo.email}
            onChange={handleChange}
          />
          <label>Email:</label>
        </div>

        <div className="profile-form-group">
          <input
            type="text"
            name="contact"
            placeholder="Enter your contact number"
            value={userInfo.contact}
            onChange={handleChange}
          />
          <label>Contact:</label>
        </div>

        <div className="profile-form-group">
          <input
            type="text"
            name="address" 
            placeholder="Enter your address"
            value={userInfo.address}
            onChange={handleChange}
          />
          <label>Address:</label>
        </div>

        <div className="profile-form-group">
          
          <textarea
            name="medicalHistory"
            className="medical-history-textarea"
            value={userInfo.medicalHistory}
            onChange={handleChange}
          />
          <label>Medical History:</label>
        </div>

        <button
          type="button"
          className="save-btn"
          // onClick={() => setIsEditing(false)} // Save and exit edit mode
          onClick={handleSave}
        >
          Save
        </button>
      </form>
    )}
  </div>
)}
          {/* History Section */}
          {activeMenu === "History" && (
            <div> <h2>Appointment History</h2>
              <p>View your past appointments and their details.</p>
              <ul>
                <li><span>Previous appointment on Jan 15, 2023 - Dr. Smith</span></li>
                <li><span>Previous appointment on Feb 20, 2023 - Dr. Jones</span></li>
                <li><span>Previous appointment on Mar 10, 2023 - Dr. Brown</span></li>
              </ul>
            </div>
          )}

          {/* Medical Records */}
          {activeMenu === "medicalRecords" && (
            <div>
              <h2>Medical Records</h2>
              <p>View and download your medical records.</p>
            </div>
          )}

          {/* Notifications */}
          {activeMenu === "notifications" && (
            <div>
              <h2>Notifications</h2>
              <ul className="notification-list">
                <li><span>Your appointment on Sept 20 is confirmed.</span></li>
                <li><span>New medical record uploaded on Sept 10.</span></li>
                <li><span>{/* Display notification message here */}</span></li>
              </ul>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
