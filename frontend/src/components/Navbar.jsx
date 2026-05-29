import { Link, NavLink as RouterNavLink, useNavigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  if (!user) return null;

  return (
    <nav>
      <div className="">
        <div className="">
          <div className="">
            <Link to="/" className="">
              <div className="">
                {/* Keep design intent without relying on missing icon component */}
                <span className="">⦿</span>
              </div>
              <div className="">
                <span className="">SmartPark</span>
                <span className="">CWSMS</span>
              </div>
            </Link>

            <div className="">
              <RouterNavLink
                to="/"
                className={isActive("/") ? "" : ""}
              >
                Dashboard
              </RouterNavLink>
              <RouterNavLink
                to="/cars"
                className={isActive("/cars") ? "" : ""}
              >
                Cars
              </RouterNavLink>
              <RouterNavLink
                to="/packages"
                className={isActive("/packages") ? "" : ""}
              >
                Packages
              </RouterNavLink>
              <RouterNavLink
                to="/services"
                className={isActive("/services") ? "" : ""}
              >
                Services
              </RouterNavLink>
              <RouterNavLink
                to="/payments"
                className={isActive("/payments") ? "" : ""}
              >
                Payments
              </RouterNavLink>
              <RouterNavLink
                to="/reports"
                className={isActive("/reports") ? "" : ""}
              >
                Reports
              </RouterNavLink>
            </div>
          </div>

          <div className="">
            <div className="">
              <div className="">{user.username?.[0]?.toUpperCase?.()}</div>
              <div className="">
                <span className="">{user.username}</span>
                <span className="">Receptionist</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              className=""
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

