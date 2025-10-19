import React from "react";
import { Link } from "react-router-dom";    
import "../styles/Documents.css";

function Documents() {
  // Create a folder to store user's files if it doesn't exist
  // (This is a UI component; actual folder creation should be handled on the backend/server)
  return (
    <div className="mainscreen">
      <search className="search-bar">
        <input type="text" placeholder="Search documents..." />
        <button type="submit">Search</button>
      </search>
      <div className="admin-container">
        <h2>Admin Documents Section</h2>
        <p>This is where admin documents will be managed.</p>
        <div className="document-folder">
        <button className="create-folder-btn"
          onClick={() => {
            // Example: call API to create a folder for user's files
            fetch('/api/create-user-folder', { method: 'POST' })
              .then(res => res.json())
              .then(data => alert(data.message))
              .catch(err => alert('Error creating folder'));
          }}
        >
          Create User Folder
        </button>
        </div>
        <Link to="/admin-dashboard" className="back-link">Back to Dashboard</Link>
      </div>
    </div>
  );
}

export default Documents;
