import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import AddSale from "./pages/AddSale";
import SaleList from "./pages/SaleList";
import ManageStock from "./pages/ManageStoke";
import Navbar from "./components/NavBar";
import Report from "./pages/Report";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/home"
          element={
            <>
              <Navbar />
              <Home />
              <Footer />
            </>
          }
        />
        <Route
          path="/add-sale"
          element={
            <>
              <Navbar />
              <AddSale />
              
              <Footer />
            </>
          }
        />
        <Route
          path="/sales-list"
          element={
            <>
              <Navbar />
              <SaleList />
            </>
          }
        />
        <Route
          path="/manage-stock"
          element={
            <>
              <Navbar />
              <ManageStock />
              <Footer />
            </>
          }
        />
        <Route
          path="/report"
          element={
            <>
              <Navbar />
              <Report/>
            </>
          }
        />
      </Routes>
    </>
  );
}

export default App;
