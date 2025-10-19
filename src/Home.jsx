import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './styles/signUp.css';


function Home() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Add your login validation logic here
    if (password === "admin123" && email === "admin@example.com") {
  navigate('/admin-dashboard');
  return;
} else {
  navigate('/dashboard');
}
  };

  return (
    <div className="mainscreen">
      <img className="bg-image" src="/bg-image.jpg" alt="Sun Valley Health Center" />
      <img className="text-logo" src="/text-logo-green.png" alt="Sun Valley Health Center" />

      <main>
        <div className="login-card">
          <h3 className="logintext">Log In</h3>
          <form className="form" onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              className="form-input"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              className="form-input"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <Link to="/forgotPass" className="signup-link">Forgot Password?</Link>
            <p className="signupText">
              Don't have an account? 
              <Link to="/signUp" className="signup-link"> Register</Link>
            </p>
            <button type="submit" className="submit-button">Log In</button>
          </form>
        </div>
      </main>

     
    </div>
  );
}

export default Home;
