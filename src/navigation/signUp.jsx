// import { BrowserRouter, Route, Link } from "react-router-dom";
import '../styles/signUp.css';
import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    birthdate: "",
    age: "",
    gender: "",
    address: "",
    contact: "",
    medicalHistory: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    try {
      const payload = { name: formData.name, email: formData.email, password: formData.password };
      await register(payload);
      navigate('/dashboard');
    } catch (err) {
      alert(err.message || 'Registration failed');
    }
  };
  const Password = () => {
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return false;
    }
    // Password validation logic
  };

  return (
    <>
      <div className='mainscreen'>

    <div className="info-screen">
      {/* <img className="logo" src="/logo.png" alt="Sun Valley Health Center" /> */}
      <h2>Patient Information Form</h2>
      <form className="info-form" onSubmit={handleSubmit}>
        <div className='input-group'>
          <input type="text" name="name" placeholder="Last Name, First Name, Middle Name" value={formData.name} onChange={handleChange} required />
          <label id='name-label'>Name</label>

        </div>

        <div className='input-group'>
          <input  name="birthdate" placeholder="Birthdate e.g. YYYY-MM-DD" value={formData.birthdate} onChange={handleChange} required />
          <label id='birthdate-label'>Birthdate</label>

        </div>

        <div className='input-group'>
          <input  name="age" placeholder="Age" value={formData.age} onChange={handleChange} required />
          <label id='age-label'>Age</label>

        </div>

        <div className='input-group'>
          <select name="gender" value={formData.gender} onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <label id='gender-label'>Gender</label>

        </div>
        <div className='input-group'>
          <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
          <label id='address-label'>Address</label>
        </div>

        <div className='input-group'>
          <input type="tel" name="contact" placeholder="Contact Number" value={formData.contact} onChange={handleChange} required />
          <label id='contact-label'>Contact Number</label>
        </div>

        <div className='input-group'>
          <textarea name="medicalHistory" placeholder="Medical History" value={formData.medicalHistory} onChange={handleChange}></textarea>
          <label id='medicalHistory-label'>Medical History</label>
        </div>

        <div className='input-group'>
          <input type="email" name="email" placeholder='Email' value={formData.email} onChange={handleChange} required />
          <label id='email-label'>Email</label>
        </div>
        <div className='input-group'>
          <input type="password" name="password" placeholder='Password' value={formData.password} onChange={handleChange} required />
          <label id='password-label'>Password</label>
        </div>
        <div className='input-group'>
          <input type="password" name="confirmPassword" placeholder='Confirm Password' value={formData.confirmPassword} onChange={handleChange} required />
          <label id='confirmPassword-label'>Confirm Password</label>
        </div>

        <button type="submit" className="submit-button">Submit</button>
      </form>
    </div>
    </div>
    </>
  );
}

export default SignUp;