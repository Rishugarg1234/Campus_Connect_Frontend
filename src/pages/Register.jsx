import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <main className='auth-wrapper'>
      <section className='auth-card'>
        <div className='auth-header'>
          <div className='auth-icon'>+</div>
          <h1>Create account</h1>
          <p className='muted'>Join CampusConnect to discover and RSVP to events</p>
        </div>

        <form className='form' onSubmit={handleSubmit}>
          <label>
            Full name
            <input
              placeholder='Alex Rivera'
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            Email address
            <input
              type='email'
              placeholder='you@campus.edu'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            Password (at least 8 characters)
            <input
              type='password'
              placeholder='Minimum 8 characters'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {error && <p role='alert' className='error'>{error}</p>}
          <button type='submit' disabled={saving}>
            {saving ? 'Creating...' : 'Create account'}
          </button>
          <p className='auth-footer'>
            Already have an account? <Link to='/login'>Login</Link>
          </p>
        </form>
      </section>
    </main>
  );
}
