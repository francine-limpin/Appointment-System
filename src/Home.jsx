import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from './auth/AuthContext';
import './styles/signUp.css';


function Home() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  return (
    <div className="mainscreen">
      <img className="bg-image" src="/bg-image.jpg" alt="Sun Valley Health Center" />
      <img className="text-logo" src="/text-logo-green.png" alt="Sun Valley Health Center" />

      <main>
        <div className="login-card">
          <h3 className="logintext">Log In</h3>
          <form
            className="form"
            onSubmit={async (e) => {
              e.preventDefault();
              setError('');
              setLoading(true);
              try {
                const usr = await login(email, password);
                navigate(usr?.role === 'admin' ? '/admin-dashboard' : '/dashboard');
              } catch (err) {
                setError(err.message || 'Login failed');
              } finally {
                setLoading(false);
              }
            }}
          >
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
            {error ? <div style={{ color: 'red', marginBottom: 8 }}>{error}</div> : null}
            <Link to="/forgotPass" className="signup-link">Forgot Password?</Link>
            <p className="signupText">
              Don't have an account? <Link to="/signUp" className="signup-link">Register</Link>
            </p>
            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>
        </div>
      </main>

     
    </div>
  );
}

export default Home;
