import { Link, Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div>
      <nav className="p-4 bg-blue-600 text-white flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>

      <div className="p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;