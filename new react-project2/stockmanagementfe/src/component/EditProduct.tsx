import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
type Props = {};


function EditProduct({}: Props) {
  const location = useLocation();
  const RowProductId = location.state.productId;
  const RowStockId = location.state.id;
  const RowName = location.state.name;
  const RowCost = location.state.cost;
  //const sellPrice = location.state?.sellPrice;
  const navigate = useNavigate();
  const [sellPrice, setSellPrice] = useState("");
  const [product, setProduct] = useState({
    id: "",
    name: RowName, // ใช้ค่าเริ่มต้นจาก RowName
    cost: RowCost.toString(), // แปลงเป็นสตริงก่อน
    inStock: 0,
    productId: "",
  });
  
  useEffect(() => {
    const fetchSellPrice = async () => {
      try {
        const response = await axios.get("http://localhost:8000/products/name&price");
        const product = response.data.data.find((p: { stockId: any; }) => p.stockId === RowStockId);
        if (product) {
          setSellPrice(product.sellPrice.toString());
        } else {
          console.error('Product not found');
        }
      } catch (error) {
        console.error('Error fetching sell price:', error);
      }
    };
  
    if (RowStockId) {
      fetchSellPrice();
    }
  }, [RowStockId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProduct((prevState) => ({
      ...prevState,
      [name]: value, // เปลี่ยนค่าของ name และ cost ตามค่าที่ผู้ใช้ป้อน
    }));
  };
  /* const handleChangeSellPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setStocks((prevState: any) => ({
      ...prevState,
      sellPrice: value,
    }));
  }; */
  const handleChangeSellPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSellPrice(e.target.value);
  };

  const [open, setOpen] = React.useState(false);

  const handleClose = () => {
    setOpen(false);
  };
  const handleEdit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newCost = formData.get("cost");
    const newName = formData.get("name");
    const newPrice = formData.get("sellPrice");
    if (
      typeof newCost === "string" &&
      typeof newPrice === "string" &&
      RowProductId
    ) {
      if (newCost !== "" && newName !== "") {
        // ตรวจสอบให้แน่ใจว่า selectedRow มีค่าที่ไม่ใช่ null หรือ undefined
        const editProductData = {
          name: newName,
          cost: parseFloat(newCost),
        };

        try {
          const response = await axios.patch(
            `http://localhost:8000/products/${RowProductId}`,
            editProductData
          );
          if (response.status === 200) {
            handleClose();
          }
        } catch (error) {
          console.error("Error:", error);
        }
      } else if (newName !== "") {
        const editProductData = {
          name: newName,
        };
        try {
          const response = await axios.patch(
            `http://localhost:8000/products/${RowProductId}`,
            editProductData
          );
          if (response.status === 200) {
            handleClose();
          }
        } catch (error) {
          console.error("Error:", error);
        }
      } else if (newCost !== "") {
        const editProductData = {
          cost: parseFloat(newCost),
        };
        try {
          const response = await axios.patch(
            `http://localhost:8000/products/${RowProductId}`,
            editProductData
          );
          if (response.status === 200) {
            handleClose();
          }
        } catch (error) {
          console.error("Error:", error);
        }
      }
      if (newPrice !== "" && RowStockId) {
        const editStockData = {
          sellPrice: parseFloat(newPrice),
        };

        try {
          const response = await axios.patch(
            `http://localhost:8000/stocks/${RowStockId}`,
            editStockData
          );
          if (response.status === 200) {
            handleClose();
          }
        } catch (error) {
          console.error("Error:", error);
        }
      }
    }
    navigate("/Admin/stock");
  };
  return (
    <>
      <div className="row">
        <div className="offset-lg-3 col-lg-6 mt-5">
          <form className="container " onSubmit={handleEdit}>
            <div className="card bg-light" style={{ textAlign: "left" }}>
              <div className="card-title mt-1" style={{ textAlign: "center" }}>
                <h2>Edit Product</h2>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="form-group">
                      <label>Name</label>
                      <input
                        className="form-control"
                        name="name"
                        value={product.name}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="col-lg-12">
                    <div className="form-group">
                      <label>Cost</label>
                      <input
                        className="form-control"
                        name="cost"
                        value={product.cost}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-group">
                      <label>Price-Buy(per piece)</label>
                      <input
                        className="form-control"
                        name="sellPrice"
                        value={sellPrice}
                        onChange={handleChangeSellPrice}
                      />
                    </div>
                  </div>

                  <div className="col-lg-12">
                    <div className="form-group text-center my-4">
                      <button className="btn btn-primary mx-2" type="submit">
                        Save
                      </button>
                      <Link to="/Admin/stock" className="btn btn-danger mx-2">
                        Cancel
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default EditProduct;
