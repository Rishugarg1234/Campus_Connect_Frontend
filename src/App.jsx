import { lazy, Suspense } from 'react';
import { Routes, Route, NavLink, Link } from 'react-router-dom';
import Home from './pages/Home';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './AuthContext';
import Predict from './pages/Predict';

// These pages are downloaded only when the user visits them
const EventDetails = lazy(() => import('./pages/EventDetails'));
const CreateEvent = lazy(() => import('./pages/CreateEvent'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));

export default function App() {
  const { user, logout } = useAuth();
  const initial = user?.name ? user.name.trim()[0].toUpperCase() : 'U';

  return (
    <>
      <header className='nav-wrap'>
        <nav className='nav' aria-label='Main navigation'>
          <Link to='/' className='brand'>
            <span className='brand-mark'>CC</span>
            <span>CampusConnect</span>
          </Link>

          <div className='nav-links'>
            <NavLink to='/' end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Home
            </NavLink>
            <NavLink to='/predict' className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Placement Predictor
            </NavLink>
            {user && user.role === 'admin' && (
              <NavLink to='/create' className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Create Event
              </NavLink>
            )}
          </div>

          <span className='spacer' />

          <div className='nav-actions'>
            {user ? (
              <>
                <span className='user-pill'>
                  <span className='user-avatar'>{initial}</span>
                  <span>{user.name}</span>
                  <span className='role-tag'>{user.role}</span>
                </span>
                <button className='link-button' onClick={logout}>Logout</button>
              </>
            ) : (
              <>
                <NavLink to='/login' className='nav-btn nav-btn-ghost'>Login</NavLink>
                <NavLink to='/register' className='nav-btn nav-btn-primary'>Register</NavLink>
              </>
            )}
          </div>
        </nav>
      </header>
      <Suspense fallback={<main className='container'><p className='muted'>Loading page...</p></main>}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/events/:id' element={<EventDetails />} />
          <Route
            path='/create'
            element={
              <ProtectedRoute role='admin'>
                <CreateEvent />
              </ProtectedRoute>
            }
          />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/predict' element={<Predict />} />
          <Route path='*' element={<main className='container'><p className='muted'>Page not found</p></main>} />
        </Routes>
      </Suspense>
    </>
  );
}
