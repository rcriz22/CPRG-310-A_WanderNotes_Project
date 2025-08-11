import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../firebase/useAuth';
import { Navigate } from "react-router-dom";
import '../css/Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/" />;

  return (
    <div className="dashboard-container">
      
      <aside className="dashboard-sidebar">
        <h2>Dashboard</h2>
        <nav className="dashboard-nav">
          <ul>
            <li>
              <NavLink 
                to="profile" 
                className={({ isActive }) => isActive ? "active" : ""}
              >
                Profile Settings
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="theme" 
                className={({ isActive }) => isActive ? "active" : ""}
              >
                Theme Settings
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="favorites" 
                className={({ isActive }) => isActive ? "active" : ""}
              >
                Favorites
              </NavLink>
            </li>

            <li>
              <NavLink 
                to="travelstats" 
                className={({ isActive }) => isActive ? "active" : ""}
              >
                Country Population
              </NavLink>
            </li>

            <li>
              <NavLink 
                to="currencyrates" 
                className={({ isActive }) => isActive ? "active" : ""}
              >
                Currency Rates
              </NavLink>
            </li>


          </ul>
        </nav>
      </aside>

      <main className="dashboard-main">
        <h1>Welcome, { user.firstName || user.displayName } 👋</h1>
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
