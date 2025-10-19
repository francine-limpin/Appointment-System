import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/forgotpass.css";

function ForgotPass() {
  const [showPhoneForm, setShowPhoneForm] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  return (
    <div className="mainscreen">
      <main>
        <div className="ForgotPass-card">
          <h3 className="logintext">Reset Password</h3>
          {!showPhoneForm ? (
            <form className="form">
              <p>Enter the code sent to your email and your new password.</p>
              <div className="input-button-group">
                <input
                  type="email"
                  placeholder="Email"
                  className="form-input"
                  required
                />
                <button
                  type="button"
                  className="send-code-button"
                  onClick={() => setShowOverlay(true)}
                >
                  Send Code
                </button>
              </div>
              <input
                type="password"
                placeholder="New Password"
                className="form-input"
                required
              />
              <input
                type="password"
                placeholder="Confirm Password"
                className="form-input"
                required
              />
              <button type="button" className="toggle-button" onClick={() => setShowPhoneForm(true)}>Use Phone Number Instead</button>
              <button type="submit" className="submit-button">
                Change Password
              </button>
            </form>
          ) : (
            <form className="form">
              <p>Enter the code sent to your phone and your new password.</p>
              <div className="input-button-group">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="form-input"
                  required
                />
                <button
                  type="button"
                  className="send-code-button"
                >
                  Send Code
                </button>
              </div>
              <input
                type="text"
                placeholder="OTP"
                className="form-input"
                required
              />
              <input
                type="password"
                placeholder="New Password"
                className="form-input"
                required
              />
              <input
                type="password"
                placeholder="Confirm Password"
                className="form-input"
                required
              />
              <button type="button" className="toggle-button" onClick={() => setShowPhoneForm(false)}>Use Email Instead</button>
              <button type="submit" className="submit-button">
                Change Password
              </button>
            </form>
          )}
        </div>
        {showOverlay && (
          <div className="overlay">
            <div className="otp-container">
              <p>A verification code has been sent to your email.</p>
              <h3> Enter the code:</h3>
              <input 
                type="text"
                placeholder="Verification Code"
                className="otp-inputs"
                required
              />
              <button className="otp-submit-button" onClick={() => setShowOverlay(false)}>Submit</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
export default ForgotPass;