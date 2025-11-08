import React, { useEffect, useState } from "react";

function ManageStock() {
  const [stock, setStock] = useState(0);
  const [newStock, setNewStock] = useState("");

  useEffect(() => {
    const savedStock = localStorage.getItem("stock");
    if (savedStock) setStock(parseInt(savedStock));
  }, []);

  // ✅ Update stock manually
  const handleUpdateStock = (e) => {
    e.preventDefault();
    const updatedStock = parseInt(newStock);
    if (isNaN(updatedStock) || updatedStock < 0) {
      alert("Please enter a valid stock value!");
      return;
    }

    setStock(updatedStock);
    localStorage.setItem("stock", updatedStock);
    setNewStock("");
    alert("Stock updated successfully!");
  };

  // ⚠️ Optional: clear all sales + reset stock
  const handleResetData = () => {
    if (window.confirm("Are you sure you want to clear all sales data?")) {
      localStorage.removeItem("sales");
      localStorage.setItem("stock", 0);
      setStock(0);
      alert("All sales data cleared and stock reset!");
    }
  };

  return (
    <div
      className="container mt-5 d-flex justify-content-center align-items-center"
      style={{ minHeight: "75vh" }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          maxWidth: "500px",
          width: "100%",
          borderRadius: "15px",
          background:
            "linear-gradient(135deg, rgba(0,123,255,0.1), rgba(255,255,255,0.9))",
        }}
      >
        <div className="text-center mb-4">
          <i
            className="bi bi-fuel-pump-fill text-primary"
            style={{ fontSize: "2.5rem" }}
          ></i>
          <h3 className="fw-bold mt-2">Manage Stock</h3>
          <p className="text-muted">Easily update or reset your kerosene stock.</p>
        </div>

        <div className="text-center mb-4">
          <h5 className="fw-semibold">
            🛢️ Current Stock:{" "}
            <span className="text-success">{stock} liters</span>
          </h5>
        </div>

        <form onSubmit={handleUpdateStock}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Update Stock (Liters)</label>
            <input
              type="number"
              className="form-control form-control-lg"
              value={newStock}
              onChange={(e) => setNewStock(e.target.value)}
              placeholder="Enter new stock amount"
            />
          </div>
          <button
            className="btn btn-primary w-100 fw-semibold py-2"
            type="submit"
          >
            <i className="bi bi-arrow-repeat me-2"></i>Update Stock
          </button>
        </form>

        <hr className="my-4" />

        <button
          className="btn btn-danger w-100 fw-semibold py-2"
          onClick={handleResetData}
        >
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          Reset All Sales Data
        </button>
      </div>
    </div>
  );
}

export default ManageStock;
