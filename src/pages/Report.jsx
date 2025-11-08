import React, { useEffect, useState } from "react";
import { Card, Table, Container, Row, Col, Badge, Button } from "react-bootstrap";
import Footer from "../components/Footer";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"; // ✅ safer import for new versions

function Report() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    const storedSales = JSON.parse(localStorage.getItem("sales")) || [];
    setSales(storedSales);
  }, []);

  const today = new Date().toISOString().split("T")[0];
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const dailySales = sales.filter((s) => s.date === today);
  const monthlySales = sales.filter((s) => {
    const saleDate = new Date(s.date);
    return saleDate.getMonth() === currentMonth && saleDate.getFullYear() === currentYear;
  });

  const dailyTotal = dailySales.reduce((sum, s) => sum + s.total, 0);
  const monthlyTotal = monthlySales.reduce((sum, s) => sum + s.total, 0);

  // 🧾 Function to generate and download PDF
  const downloadPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    // Title
    doc.setFontSize(18);
    doc.text("💼 Kerosene Store Sales Report", pageWidth / 2, 15, { align: "center" });

    doc.setFontSize(12);
    doc.text(`Date: ${today}`, 14, 25);

    // Daily Report
    if (dailySales.length > 0) {
      doc.setFontSize(14);
      doc.text("📅 Daily Report", 14, 35);

      autoTable(doc, {
        startY: 40,
        head: [["#", "Customer", "Liters", "Price", "Total"]],
        body: dailySales.map((s, i) => [
          i + 1,
          s.customer,
          s.liters + " L",
          `₹${s.price}`,
          `₹${s.total}`,
        ]),
        theme: "grid",
        headStyles: { fillColor: [63, 81, 181] },
      });
    } else {
      doc.text("No sales recorded today.", 14, 40);
    }

    // Monthly Report
    const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 10 : 60;
    doc.setFontSize(14);
    doc.text("🗓️ Monthly Report", 14, finalY);

    if (monthlySales.length > 0) {
      autoTable(doc, {
        startY: finalY + 5,
        head: [["#", "Date", "Customer", "Liters", "Price", "Total"]],
        body: monthlySales.map((s, i) => [
          i + 1,
          s.date,
          s.customer,
          s.liters + " L",
          `₹${s.price}`,
          `₹${s.total}`,
        ]),
        theme: "grid",
        headStyles: { fillColor: [76, 175, 80] },
      });
    } else {
      doc.text("No monthly sales data available.", 14, finalY + 10);
    }

    // Totals section
    const totalY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 15 : finalY + 20;
    doc.setFontSize(13);
    doc.text(`✅ Total Daily Sales: ₹${dailyTotal}`, 14, totalY);
    doc.text(`✅ Total Monthly Sales: ₹${monthlyTotal}`, 14, totalY + 8);

    // Save the file
    doc.save(`Sales_Report_${today}.pdf`);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <main className="flex-grow-1">
        <Container className="mt-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="text-primary fw-bold">💼 Kerosene Store Sales Report</h2>
            <Button variant="danger" onClick={downloadPDF}>
              📄 Download PDF
            </Button>
          </div>

          <Row>
            {/* Daily Report */}
            <Col md={6} className="mb-4">
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Header className="bg-primary text-white text-center fw-bold">
                  📅 Daily Report ({today})
                </Card.Header>
                <Card.Body>
                  <h5>
                    Total Sales:{" "}
                    <Badge bg="success" className="fs-6">
                      ₹{dailyTotal}
                    </Badge>
                  </h5>
                  {dailySales.length > 0 ? (
                    <Table striped bordered hover responsive className="mt-3">
                      <thead className="table-primary">
                        <tr>
                          <th>#</th>
                          <th>Customer</th>
                          <th>Liters</th>
                          <th>Price</th>
                          <th>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dailySales.map((s, i) => (
                          <tr key={i}>
                            <td>{i + 1}</td>
                            <td>{s.customer}</td>
                            <td>{s.liters} L</td>
                            <td>₹{s.price}</td>
                            <td>₹{s.total}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  ) : (
                    <p className="text-muted mt-3 text-center">No sales recorded today.</p>
                  )}
                </Card.Body>
              </Card>
            </Col>

            {/* Monthly Report */}
            <Col md={6}>
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Header className="bg-success text-white text-center fw-bold">
                  🗓️ Monthly Report
                </Card.Header>
                <Card.Body>
                  <h5>
                    Total Sales:{" "}
                    <Badge bg="info" className="fs-6">
                      ₹{monthlyTotal}
                    </Badge>
                  </h5>
                  {monthlySales.length > 0 ? (
                    <Table striped bordered hover responsive className="mt-3">
                      <thead className="table-success">
                        <tr>
                          <th>#</th>
                          <th>Date</th>
                          <th>Customer</th>
                          <th>Liters</th>
                          <th>Price</th>
                          <th>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {monthlySales.map((s, i) => (
                          <tr key={i}>
                            <td>{i + 1}</td>
                            <td>{s.date}</td>
                            <td>{s.customer}</td>
                            <td>{s.liters} L</td>
                            <td>₹{s.price}</td>
                            <td>₹{s.total}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  ) : (
                    <p className="text-muted mt-3 text-center">
                      No monthly sales data available.
                    </p>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </main>
      <Footer />
    </div>
  );
}

export default Report;
