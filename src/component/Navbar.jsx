import { useContext } from "react";
import { Link, Outlet } from "react-router-dom";
import { Themecontext } from "../context/Theamcontext";

import dark from "../assets/Dark_mode.svg";
import light from "../assets/Light_mode.svg";

function Navbar() {
  const { theme, setTheme } = useContext(Themecontext);

  console.log(theme);

  let myStyle = {};

  if (theme === "dark") {
    myStyle = {
      background: "red",
    };
  } else {
    myStyle = {
      background: "pink",
    };
  }

  return (
    <>
      <nav className="navbar navbar-expand-sm" style={myStyle}>
        <div className="container-fluid">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link" to="/home">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/reg">
                Register
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/login">
                Login
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/products">
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>

            <li className="nav-item ms-3">
              {theme === "light" ? (
                <img
                  src={dark}
                  alt="Dark Mode"
                  width="30"
                  style={{ cursor: "pointer" }}
                  onClick={() => setTheme("dark")}
                />
              ) : (
                <img
                  src={light}
                  alt="Light Mode"
                  width="30"
                  style={{ cursor: "pointer" }}
                  onClick={() => setTheme("light")}
                />
              )}
            </li>
          </ul>
        </div>
      </nav>

      <Outlet />
    </>
  );
}

export default Navbar;