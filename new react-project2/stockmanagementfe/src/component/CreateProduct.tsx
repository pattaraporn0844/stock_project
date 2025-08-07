
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

type Props = {};

function CreateProduct({}: Props) {
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    cost: "",
  });
  const [restocks, setRestocks] = useState({
    quantity: "", // Default value
    productId: "", // Default value
    stockId: "", // Default value
  });

  const [stocks, setStocks] = useState({
    sellPrice: "", // Default value
    productId: "", // Default value
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProduct((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const handleChangeQuantity = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setRestocks((prevState: any) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleChangeSellPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setStocks((prevState: any) => ({
      ...prevState,
      [name]: value,
    }));
  };
  

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(product.name != "" && product.cost!= ""&& stocks.sellPrice!=""&&restocks.quantity!=""){try {
      console.log(product);

      // สร้าง Product บนเซิร์ฟเวอร์
      const response = await fetch("http://localhost:8000/products/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });

      if (response.ok) {
        console.log("Product created successfully");

        // ดึงข้อมูล Product ที่สร้างขึ้นมาใหม่
        const url = `http://localhost:8000/products/name/${product.name}`;
        const response2 = await fetch(url, {
          method: "GET",
        });

        if (response2.ok) {
          const responseDataProduct = await response2.json();
          console.log(responseDataProduct.productId);

          // สร้าง Stocks สำหรับ Product ใหม่
          const stockid = {
            sellPrice: parseFloat(stocks.sellPrice),
            productId: responseDataProduct.productId,
          };
          console.log(stockid);

          const response3 = await fetch("http://localhost:8000/stocks", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(stockid),
          });

          if (response3.ok) {
            console.log("Stocks created successfully");

            // ดึงข้อมูล Stocks ของ Product ที่สร้างขึ้นมาใหม่
            const stockurl = `http://localhost:8000/stocks/productId/${responseDataProduct.productId}`;
            const response4 = await fetch(stockurl, {
              method: "GET",
            });

            if (response4.ok) {
              const responseDataStock = await response4.json();
              console.log("Stocks retrieved successfully");

              // สร้าง Restock
              const restockdata = {
                quantity: parseInt(restocks.quantity),
                productId: responseDataProduct.productId,
                stockId: responseDataStock.stockId,
              };

              const response5 = await fetch("http://localhost:8000/restocks", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(restockdata),
              });

              if (response5.ok) {
                console.log("Restock created successfully");
              }
            }
            navigate("/Admin/stock");
          }
        } else {
          console.error("Failed to retrieve stocks");
        }
      } else {
        console.error("Failed to create product");
      }
    } catch (error) {
      console.error("Error:", error);
    }}
    
  };
  

  return (
    <>
      <div className="row">
        <div className="offset-lg-3 col-lg-6 mt-5">
          <form className="container" onSubmit={handleSubmit}>
            <div className="card bg-light" style={{ textAlign: "left" }}>
              <div className="card-title mt-1" style={{ textAlign: "center" }}>
                <h2>Create Product</h2>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="form-group">
                      <label>Name</label>
                      <input
                        required
                        className="form-control"
                        name="name"
                        value={product.name}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-group">
                      <label>Amount</label>
                      <input
                        required
                        className="form-control"
                        name="quantity"
                        value={restocks.quantity}
                        onChange={handleChangeQuantity}
                      />
                    </div>
                  </div>

                  <div className="col-lg-12">
                    <div className="form-group">
                      <label>Cost</label>
                      <input
                        required
                        className="form-control"
                        name="cost"
                        value={product.cost}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-group">
                      <label>Price Buy (per piece)</label>
                      <input
                        required
                        className="form-control"
                        name="sellPrice"
                        value={stocks.sellPrice}
                        onChange={handleChangeSellPrice}
                      />
                    </div>
                  </div>

                  <div className="col-lg-12">
                    <div className="form-group text-center my-4">
                      <button className="btn btn-primary" type="submit">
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

export default CreateProduct;
