import React, { useEffect, useState } from "react";
import {
  Form,
  Button,
  Card,
  Container,
  Row,
  Col,
  Badge,
} from "react-bootstrap";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddSale() {
  const [customer, setCustomer] = useState("");
  const [liters, setLiters] = useState("");
  const [price, setPrice] = useState("");
  const [date, setDate] = useState("");
  const [stock, setStock] = useState(500);

  useEffect(() => {
    const savedStock = localStorage.getItem("stock");
    if (savedStock) setStock(parseInt(savedStock));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (liters > stock) {
      toast.error(" Insufficient stock for this sale!");
      return;
    }

    const newSale = {
      customer,
      liters: Number(liters),
      price: Number(price),
      date,
      total: Number(liters) * Number(price),
    };

    const existingSales = JSON.parse(localStorage.getItem("sales")) || [];
    const updatedSales = [...existingSales, newSale];
    localStorage.setItem("sales", JSON.stringify(updatedSales));

    const newStock = stock - liters;
    setStock(newStock);
    localStorage.setItem("stock", newStock);

    setCustomer("");
    setLiters("");
    setPrice("");
    setDate("");

    toast.success(" Sale added successfully!");
  };

  return (
    <div
      style={{
        backgroundImage: "url('/smooth-wave-pattern-pouring-liquid-refreshment-creativity-generated-by-ai.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ToastContainer position="top-center" autoClose={3000} theme="colored" />

      <Container>
        <Row className="justify-content-center">
          <Col md={6}>
            <Card
              className="shadow-lg border-0 rounded-4 p-3"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(6px)", 
              }}
            >
              <Card.Body>
                <h3 className="text-center text-primary fw-bold mb-3">
                   Add New Sale
                </h3>

                <div className="text-center mb-3">
                  <h6>
                    Current Stock:{" "}
                    <Badge bg={stock > 100 ? "success" : "danger"}>
                      {stock} Liters
                    </Badge>
                  </h6>
                </div>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Customer Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter customer name"
                      value={customer}
                      onChange={(e) => setCustomer(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Liters Sold</Form.Label>
                    <Form.Control
                      type="number"
                      placeholder="Enter liters sold"
                      value={liters}
                      onChange={(e) => setLiters(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Price per Liter (₹)</Form.Label>
                    <Form.Control
                      type="number"
                      placeholder="Enter price per liter"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Date of Sale</Form.Label>
                    <Form.Control
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <div className="d-grid">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="fw-bold"
                    >
                       Add Sale
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default AddSale;
