import React, { useState } from "react";
import "../styles/AppointmentRow.css";

const AppointmentRow = ({ appointment }) => {
  const formattedDate = new Date(appointment.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
  });

  const [showDetails, setShowDetails] = useState(false);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  // States for reschedule modal
  const [newDate, setNewDate] = useState(appointment.date);
  const [newTime, setNewTime] = useState(appointment.time);

  const toggleDetails = () => setShowDetails(!showDetails);

  // Placeholder functions for handling actions (replace with actual backend calls)
  const handleReschedule = () => {
    // Logic to reschedule appointment (e.g., API call)
    console.log("Rescheduling appointment to:", newDate, newTime);
    // Send notifications to doctor and patient (phone and email) with details
    const notificationMessage = `Appointment rescheduled. New details: ${new Date(newDate).toLocaleDateString("en-US", { month: "long", day: "numeric" })} at ${newTime}, Patient: ${appointment.patientName}, Doctor: ${appointment.doctorName}`;
    console.log("Sending reschedule notification:", notificationMessage, "to doctor and patient (phone and email)");
    setShowRescheduleModal(false);
    setShowDetails(false); // Close details after action
  };

  const handleApprove = () => {
    // Logic to approve appointment (e.g., API call)
    console.log("Approving appointment");
    // Send notifications to doctor and patient (phone and email) with details
    const notificationMessage = `Appointment approved. Details: ${formattedDate} at ${appointment.time}, Patient: ${appointment.patientName}, Doctor: ${appointment.doctorName}`;
    console.log("Sending approval notification:", notificationMessage, "to doctor and patient (phone and email)");
    setShowApproveModal(false);
    setShowDetails(false); // Close details after action
  };

  const handleCancel = () => {
    // Logic to cancel appointment (e.g., API call)
    console.log("Canceling appointment");
    // Send notifications to doctor and patient (phone and email) with details
    const notificationMessage = `Appointment cancelled. Details: ${formattedDate} at ${appointment.time}, Patient: ${appointment.patientName}, Doctor: ${appointment.doctorName}`;
    console.log("Sending cancellation notification:", notificationMessage, "to doctor and patient (phone and email)");
    setShowCancelModal(false);
    setShowDetails(false); // Close details after action
  };

  return (
    <>
      {/* Main table row */}
      <tr>
        <td>{formattedDate}</td>
        <td>{appointment.time}</td>
        <td>{appointment.patientName}</td>
        <td>{appointment.doctorName || "Not Assigned"}</td>
        <td>
          <button onClick={toggleDetails} className="view-button">
            {showDetails ? "Hide Details" : "View and Manage"}
          </button>
        </td>
      </tr>

      {/* Details Overlay */}
      {showDetails && (
        <div className="overlay">
          <div className="details-modal">
            <div className="details-content">
              <h3>Appointment Details</h3>
              <p><strong>ID:</strong> {appointment.id}</p>
              <p><strong>Patient:</strong> {appointment.patientName}</p>
              <p><strong>Doctor:</strong> {appointment.doctorName}</p>
              <p><strong>Date & Time:</strong> {formattedDate} at {appointment.time}</p>
              <p><strong>Status:</strong> {appointment.status}</p>  
              <p><strong>Actions:</strong></p>
              <button onClick={() => setShowRescheduleModal(true)} className="reschedule-button">Reschedule</button>
              <button onClick={() => setShowApproveModal(true)} className="approve-button">Approve Appointment</button>
              <button onClick={() => setShowCancelModal(true)} className="cancel-button">Cancel Appointment</button>
              <button onClick={toggleDetails}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      {showRescheduleModal && (
        <div className="overlay">
          <div className="modal">
            <h3>Reschedule Appointment</h3>
            <p>Confirm new date and time for the appointment.</p>
            <label>
              New Date: 
              <input 
                type="date" 
                value={newDate} 
                onChange={(e) => setNewDate(e.target.value)} 
              />
            </label>
            <label>
              New Time: 
              <input 
                type="time" 
                value={newTime} 
                onChange={(e) => setNewTime(e.target.value)} 
              />
            </label>
            <p><strong>Current Details:</strong> {formattedDate} at {appointment.time}, Patient: {appointment.patientName}, Doctor: {appointment.doctorName}</p>
            <button onClick={handleReschedule}>Confirm Reschedule</button>
            <button onClick={() => setShowRescheduleModal(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Approve Confirmation Modal */}
      {showApproveModal && (
        <div className="overlay">
          <div className="modal">
            <h3>Confirm Approval</h3>
            <p>Are you sure you want to approve this appointment?</p>
            <p><strong>Details:</strong> {formattedDate} at {appointment.time}, Patient: ${appointment.patientName}, Doctor: ${appointment.doctorName}</p>
            <button onClick={handleApprove}>Yes, Approve</button>
            <button onClick={() => setShowApproveModal(false)}>No</button>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="overlay">
          <div className="modal">
            <h3>Confirm Cancellation</h3>
            <p>Are you sure you want to cancel this appointment?</p>
            <p><strong>Details:</strong> {formattedDate} at ${appointment.time}, Patient: ${appointment.patientName}, Doctor: ${appointment.doctorName}</p>
            <button onClick={handleCancel}>Yes, Cancel</button>
            <button onClick={() => setShowCancelModal(false)}>No</button>
          </div>
        </div>
      )}
    </>
  );
};

export default AppointmentRow;
