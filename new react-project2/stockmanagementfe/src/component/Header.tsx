import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, NavLink, useLocation } from "react-router-dom";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import styled from "@emotion/styled";
import { Badge, BadgeProps } from "react-bootstrap";

// Define the UserRole type
type UserRole = "Customer" | "Admin";

// Define the prop types for the Header component
interface HeaderProps {
  userRole: UserRole;
}
const Header: React.FC<HeaderProps> = ({ userRole }) => {

  const location = useLocation();
  const isCartPage = location.pathname === "/Cart";
  return (
    <div>
      <nav
        className="navbar bg-black border-bottom border-body"
        data-bs-theme="dark"
      >
        <div className="container">
          <header className="d-flex flex-wrap justify-content-center py-2 mb-2">
            <a className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-dark text-decoration-none">
              <Link
                className="nav-link"
                to={userRole === "Customer" ? "/Home" : "/Admin/stock"}
                style={{ color: "white" }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="33"
                  height="33"
                  fill="white"
                  className="bi bi-shop mb-3"
                  viewBox="0 0 16 16"
                >
                  <path d="M2.97 1.35A1 1 0 0 1 3.73 1h8.54a1 1 0 0 1 .76.35l2.609 3.044A1.5 1.5 0 0 1 16 5.37v.255a2.375 2.375 0 0 1-4.25 1.458A2.37 2.37 0 0 1 9.875 8 2.37 2.37 0 0 1 8 7.083 2.37 2.37 0 0 1 6.125 8a2.37 2.37 0 0 1-1.875-.917A2.375 2.375 0 0 1 0 5.625V5.37a1.5 1.5 0 0 1 .361-.976zm1.78 4.275a1.375 1.375 0 0 0 2.75 0 .5.5 0 0 1 1 0 1.375 1.375 0 0 0 2.75 0 .5.5 0 0 1 1 0 1.375 1.375 0 1 0 2.75 0V5.37a.5.5 0 0 0-.12-.325L12.27 2H3.73L1.12 5.045A.5.5 0 0 0 1 5.37v.255a1.375 1.375 0 0 0 2.75 0 .5.5 0 0 1 1 0M1.5 8.5A.5.5 0 0 1 2 9v6h1v-5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v5h6V9a.5.5 0 0 1 1 0v6h.5a.5.5 0 0 1 0 1H.5a.5.5 0 0 1 0-1H1V9a.5.5 0 0 1 .5-.5M4 15h3v-5H4zm5-5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1zm3 0h-2v3h2z" />
                </svg>
                <span className="fs-1 ms-2 me-2" style={{ color: "white" }}>
                  STORE
                </span>
              </Link>
            </a>
          </header>
          <ul className="nav nav-pills ms-auto">
            {userRole === "Customer" && (
              <li className="nav-item">
                <NavLink
                  className="nav-link"
                  to="/Home"
                  style={{ color: "white" }}
                >
                  {" "}
                  HOME{" "}
                </NavLink>
              </li>
            )}
            {userRole === "Admin" && (
              <>
                <li className="nav-item">
                  <NavLink
                    className="nav-link"
                    to="/Admin/stock"
                    style={{ color: "white" }}
                  >
                    {" "}
                    STOCK{" "}
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className="nav-link"
                    to="/Admin/CostProfit"
                    style={{ color: "white" }}
                  >
                    {" "}
                    COST PROFIT{" "}
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className="nav-link"
                    to="/Admin/HistoryBuy"
                    style={{ color: "white" }}
                  >
                    {" "}
                    HISTORY BUY{" "}
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className="nav-link"
                    to="/Admin/HistorySell"
                    style={{ color: "white" }}
                  >
                    {" "}
                    HISTORY SELL{" "}
                  </NavLink>
                </li>
              </>
            )}
            {userRole === "Customer" && (
              <NavLink to="/Cart">
                <ShoppingCartIcon
                  style={{
                    marginRight: "10px",
                    marginTop: "6px",
                    color: isCartPage ? "red" : "white",
                    marginLeft: "10px",
                    cursor: "pointer", // To indicate that the icon is clickable
                  }}
                />
              </NavLink>
            )}
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Header;
