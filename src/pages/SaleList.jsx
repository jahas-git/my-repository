import React, { useEffect, useState } from "react";
import Footer from "../components/Footer";

function SaleList() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    const savedSales = JSON.parse(localStorage.getItem("sales")) || [];
    setSales(savedSales);
  }, []);

  const handleClear = () => {
    if (window.confirm("Are you sure you want to delete all sales records?")) {
      localStorage.removeItem("sales");
      setSales([]);
      alert("All sales records cleared!");
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <main className="flex-grow-1">
        <div className="container mt-4">
          <h3 className="mb-3">Sales List</h3>

          {sales.length === 0 ? (
            <p className="text-muted">No sales recorded yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-striped shadow-sm">
                <thead className="table-primary">
                  <tr>
                    <th>#</th>
                    <th>Customer</th>
                    <th>Liters</th>
                    <th>Price/Liter</th>
                    <th>Total</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {sales.map((s, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{s.customer}</td>
                      <td>{s.liters}</td>
                      <td>₹{s.price}</td>
                      <td>₹{s.total}</td>
                      <td>{s.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {sales.length > 0 && (
            <button className="btn btn-danger mt-3" onClick={handleClear}>
              Clear All Sales
            </button>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default SaleList;
