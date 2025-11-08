import React from "react";
import { Navbar, Nav, NavDropdown, Container, Button } from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";

import "../components/AppNavbar.css"

function AppNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <Navbar expand="lg" sticky="top" className="custom-navbar shadow">
      <Container>
        <Navbar.Brand as={Link} to="/home" className="fw-bold brand-text">
          ⛽ Kerosene Store
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link
              as={Link}
              to="/home"
              className={location.pathname === "/home" ? "active-link" : ""}
            >
              Home
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/add-sale"
              className={location.pathname === "/add-sale" ? "active-link" : ""}
            >
              Add Sale
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/sales-list"
              className={location.pathname === "/sales-list" ? "active-link" : ""}
            >
              Sale List
            </Nav.Link>

            <NavDropdown
  title="Inventory"
  id="inventory-dropdown"
  className="custom-dropdown"
>
  <NavDropdown.Item as={Link} to="/manage-stock">
    Manage Stock
  </NavDropdown.Item>
  <NavDropdown.Item as={Link} to="/report">
    Report
  </NavDropdown.Item>
</NavDropdown>


            <Button
              variant="light"
              size="sm"
              className="logout-btn ms-lg-3 mt-2 mt-lg-0"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
