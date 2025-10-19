import { useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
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
  };

  return (
    <div className="mainscreen">
      <div className="info-screen">
        <h2>Login</h2>
        <form className="info-form" onSubmit={handleSubmit}>
          <div className='input-group'>
            <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
            <label id='email-label'>Email</label>
          </div>
          <div className='input-group'>
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
            <label id='password-label'>Password</label>
          </div>
          {error ? <div style={{ color: 'red', marginBottom: 8 }}>{error}</div> : null}
          <button type="submit" className="submit-button" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
        </form>
        <div style={{ marginTop: 12 }}>
          <Link to="/forgotPass">Forgot password?</Link>
        </div>
      </div>
    </div>
  );
}


