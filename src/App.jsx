import { Link, Outlet } from 'react-router'
import { useAuth } from './auth/useAuth'
import './App.css'

function App() {
  const {isAuthenticated, logout} = useAuth();

  return (
    <>
      <div>
        <h2>Auth + Dashboard</h2>
        <nav style={{padding: '10px', borderBottom: '1px solid #eee', marginBottom: '20px'}}>
          <Link to="/" style={{marginRight: '10px'}}>Home</Link>
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" style={{marginRight: '10px'}}>Dashboard</Link>
              <Link to="/settings" style={{marginRight: '10px'}}>Settings</Link>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={{marginRight: '10px'}}>Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
        <main>
          <Outlet />
        </main>
      </div>
    </>
  )
}

export default App
