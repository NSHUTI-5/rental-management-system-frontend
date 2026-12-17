import { NavLink, Outlet } from "react-router";

function Layout() {
  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">RM</span>
          <div>
            <strong>Rental Management</strong>
            <small>Property System</small>
          </div>
        </div>

        <p className="menu-title">Main Menu</p>

        <nav className="nav">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/tenants" className={linkClass}>Tenants</NavLink>
          <NavLink to="/caretakers" className={linkClass}>Caretakers</NavLink>
          <NavLink to="/maintenance-skills" className={linkClass}>Maintenance skills</NavLink>
          <NavLink to="/buildings" className={linkClass}>Buildings</NavLink>
          <NavLink to="/leases" className={linkClass}>Leases</NavLink>
        </nav>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;

