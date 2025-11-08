import React from "react";

function Footer() {
  return (
    <footer
      className="bg-dark text-white py-4 text-center"
      style={{ position: "relative", bottom: 0, width: "100%" }}
    >
      <div className="container">
        <h5 className="fw-bold">Kerosene Store Management System</h5>
        <p className="mb-2">
          Manage your kerosene stock, sales, and reports efficiently.
        </p>

        <div className="d-flex justify-content-center gap-3 mb-3">
          <a
            href="#"
            className="text-white text-decoration-none"
            style={{ fontSize: "1.2rem" }}
          >
            <i className="bi bi-facebook"></i>
          </a>
          <a
            href="#"
            className="text-white text-decoration-none"
            style={{ fontSize: "1.2rem" }}
          >
            <i className="bi bi-instagram"></i>
          </a>
          <a
            href="#"
            className="text-white text-decoration-none"
            style={{ fontSize: "1.2rem" }}
          >
            <i className="bi bi-envelope"></i>
          </a>
        </div>

        <small>
          © {new Date().getFullYear()} Kerosene Store | Designed by{" "}
          <span className="text-info fw-semibold">Jahas</span>
        </small>
      </div>
    </footer>
  );
}

export default Footer;
