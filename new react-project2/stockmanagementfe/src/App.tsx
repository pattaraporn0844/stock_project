import React, { Component } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import Home from "./component/Home";
import Stock from "./component/Stock";
import Cart from "./component/Cart";
import CreateProduct from "./component/CreateProduct";
import HistoryBuy from "./component/HistoryBuy";
import CostProfit from "./component/CostProfit";
import EditProduct from "./component/EditProduct";
import HistorySell from "./component/HistorySell";
import "bootstrap/dist/css/bootstrap.min.css";

// กำหนดRols
type UserRole = "Customer" | "Admin";

interface AppState {
  userRole: UserRole;
}
class App extends Component<{}, AppState> {
  constructor(props: {}) {
    super(props);

    // ตรวจสอบ URL ปัจจุบันเพื่อกำหนดRoleของผู้ใช้
    const pathname = window.location.pathname;
    const userRole = pathname.includes("/Admin") ? "Admin" : "Customer";

    this.state = {
      userRole,
    };
  }
  render() {
    const { userRole } = this.state;
    return (
      <div className="App">
        <Router>
          <Header userRole={userRole} />
          <Routes>
            {userRole === "Customer" && (
              <>
                <Route path="/" element={<Home />} />
                <Route path="/Home" element={<Home />} />
                <Route path="/Cart" element={<Cart />} />
              </>
            )}
            {userRole === "Admin" && (
              <>
                <Route path="/" element={<Stock />} />
                <Route path="/Admin" element={<Stock />} />

                <Route path="/Admin/Create" element={<CreateProduct />} />
                <Route path="/Admin/Edit" element={<EditProduct />} />
                <Route path="/Admin/stock" element={<Stock />} />
                <Route path="/Admin/CostProfit" element={<CostProfit />} />
                <Route path="/Admin/HistoryBuy" element={<HistoryBuy />} />
                <Route path="/Admin/HistorySell" element={<HistorySell />} />
              </>
            )}
          </Routes>
        </Router>
      </div>
    );
  }
}

export default App;
