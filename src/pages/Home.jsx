import React, { useEffect, useState } from "react";

function Home() {
  const [stock, setStock] = useState(0);
  const [dailyTotal, setDailyTotal] = useState(0);
  const [monthlyTotal, setMonthlyTotal] = useState(0);

  useEffect(() => {
    // Load stock
    const savedStock = localStorage.getItem("stock");
    if (savedStock) setStock(parseInt(savedStock));

    // Load sales
    const savedSales = JSON.parse(localStorage.getItem("sales")) || [];

    const today = new Date().toISOString().split("T")[0];
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    // Daily total
    const todaySales = savedSales.filter((s) => s.date === today);
    const daily = todaySales.reduce((sum, s) => sum + s.total, 0);

    // Monthly total
    const monthSales = savedSales.filter((s) => {
      const saleDate = new Date(s.date);
      return (
        saleDate.getMonth() === currentMonth &&
        saleDate.getFullYear() === currentYear
      );
    });
    const month = monthSales.reduce((sum, s) => sum + s.total, 0);

    setDailyTotal(daily);
    setMonthlyTotal(month);
  }, []);

  return (
    <div className="position-relative">
      {/* Background Image */}
      <img
        src="/1065.jpg"
        alt="Kerosene Store"
        className="img-fluid w-100"
        style={{ height: "800px" }}
      />

      {/* Overlay Content */}
      <div
        className="position-absolute top-50 start-50 translate-middle text-center text-white"
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.55)",
          padding: "40px",
          borderRadius: "20px",
          width: "85%",
          maxWidth: "900px",
        }}
      >
        <h1 className="fw-bold mb-3">Kerosene Store Management System</h1>
        <p className="lead mb-4">
          A simple and reliable dashboard to manage kerosene stock, sales, and
          reports for your store. View real-time summaries below.
        </p>

        {/* Dashboard Summary */}
        <div className="row justify-content-center text-dark">
          <div className="col-md-3 m-2">
            <div
              className="card shadow-sm border-0"
              style={{ backgroundColor: "#F9E79F" }}
            >
              <div className="card-body">
                <h5>📦 Current Stock</h5>
                <h3>{stock} L</h3>
              </div>
            </div>
          </div>

          <div className="col-md-3 m-2">
            <div
              className="card shadow-sm border-0"
              style={{ backgroundColor: "#AED6F1" }}
            >
              <div className="card-body">
                <h5>💰 Today’s Sales</h5>
                <h3>₹{dailyTotal}</h3>
              </div>
            </div>
          </div>

          <div className="col-md-3 m-2">
            <div
              className="card shadow-sm border-0"
              style={{ backgroundColor: "#A9DFBF" }}
            >
              <div className="card-body">
                <h5>🗓️ Monthly Sales</h5>
                <h3>₹{monthlyTotal}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Info List */}
        <ul
          className="text-start d-inline-block mt-4"
          style={{ fontSize: "1.1rem" }}
        >
          <li>✅ Monitor real-time kerosene stock levels</li>
          <li>✅ Record and view daily sales data</li>
          <li>✅ Maintain customer purchase records</li>
          <li>✅ Generate monthly and yearly reports</li>
          <li>✅ Secure login for authorized users</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
