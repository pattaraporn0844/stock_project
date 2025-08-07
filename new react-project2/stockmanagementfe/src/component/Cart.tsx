import * as React from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import Fab from "@mui/material/Fab";
import {
  AlertTitle,
  Box,
  Button,
  Card,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
// redux
import { useAppSelector } from "../store/store";
import { useDispatch } from "react-redux";
import {
  AmountState,
  removefromCart,
  confirmRemoveItem,
  clearItem,
} from "../store/Amount";
import Input from "@mui/material/Input";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";


const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#1a237e",
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: "#e8eaf6", // Custom color for odd rows
  },
  "&:nth-of-type(even)": {
    backgroundColor: theme.palette.common.white, // White color for even rows
  },
  // Hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));


export default function CustomizedTables() {
  const [open, setOpen] = React.useState(false);
  const [openSnack, setOpenSnack] = React.useState(false);
  const [productAmounts, setProduceAmounts] = useState<AmountState[]>([]);
  const [openDeleteDialog, setOpenDeleteDialog] =
    React.useState<boolean>(false);
  
  // สร้าง state เพื่อเก็บค่า index ที่ต้องการลบ
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
  const navigate = useNavigate();

  const count = useAppSelector((state) => state.counter.value);
  useEffect(() => {
    const data: AmountState[] = [];
    count.forEach((v) => {
      data.push(v);
    });

    setProduceAmounts(JSON.parse(JSON.stringify(data)));
  }, [count]);
  console.log("Cart", count);

  const cart = productAmounts.reduce((total, item) => total + item.amount, 0);
  const totalPrice = productAmounts.reduce(
    (total, item) => total + item.amount * item.sellPrice,
    0
  );
  

  const dispatch = useDispatch(); //dispatch ..ใช้อัพเดพค่า

  const increase = (index: number) => {
    const updatedProductAmounts = [...productAmounts];
    if (updatedProductAmounts[index].amount < updatedProductAmounts[index].inStock) {
      updatedProductAmounts[index].amount++;
      setProduceAmounts(updatedProductAmounts);
    } else {
      alert( `You can purchase a maximum of ${updatedProductAmounts[index].inStock.toLocaleString()} items.`);
    }
  };

  const decrease = (index: number) => {
    const updatedProductAmounts = [...productAmounts];
    if (updatedProductAmounts[index].amount > 1) {
      updatedProductAmounts[index].amount--;
      setProduceAmounts(updatedProductAmounts);
    } else {
      // ถ้าค่ามีค่าเป็น 1 หรือน้อยกว่า 1 แสดงว่าไม่สามารถลดได้อีก
      // ให้เปิดป๊อปอัพ
      setDeleteIndex(index);
      setOpenDeleteDialog(true);
    }
  };

  const removeItem = (index: number) => {
    const itemToRemove = productAmounts[index];
    dispatch(removefromCart(itemToRemove));
  };

  const confirmItem = () => {
    if (deleteIndex !== null) {
      const itemToRemove = productAmounts[deleteIndex];
      dispatch(confirmRemoveItem(itemToRemove));
    }
    //หลังจากลบเสร็จให้ปิดป๊อปอัพ
    setOpenDeleteDialog(false);
  };
  const handleConfirm = async (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    event.preventDefault();
    try {
      // Extract productId, quantity, and stockId from productAmounts
      const sellData = productAmounts.map((product) => ({
        productId: product.productId,
        quantity: product.amount,
        stockId: product.stockId,
      }));
      console.log(sellData);

      // Post sellData to http://localhost:8000/sells
      for (let i = 0; i < sellData.length; i++) {
        await axios.post("http://localhost:8000/sells", sellData[i]);
        console.log("Sell data posted successfully!");
      }

      // Clear productAmounts
      setProduceAmounts([]);

      // Clear cart data in redux store
      dispatch(clearItem());

      // Close the dialog
      setOpen(false);

      // Show the snackbar
      setOpenSnack(true);

      // Wait for 3 seconds before closing the snackbar and navigating to /Home
      setTimeout(() => {
        setOpenSnack(false);
        navigate("/Home");
      }, 1500);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleClickOpen = () => {
    // ตรวจสอบว่า amount ของทุก product ใน cart เป็น 0 หรือไม่
    for (let i = 0; i < productAmounts.length; i++) {
      if (productAmounts[i].amount === 0) {
        alert(
          "Please enter a valid amount for all products before confirming."
        );
        return; // ถ้าพบ amount = 0 ให้หยุดการทำงานและไม่เปิด Dialog
      }
    }
    // ถ้าทุก amount มีค่า > 0 ให้เปิด Dialog
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleAmountChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const value = event.target.value === "" ? "" : Number(event.target.value);
    if (productAmounts[index]) {
      const maxAmount = productAmounts[index].inStock;
      const updatedProductAmounts = [...productAmounts];
      if (value === "") {
        updatedProductAmounts[index].amount = 0;
      } else {
        updatedProductAmounts[index].amount = Math.min(
          Math.max(value, 1),
          maxAmount
        );
      }
      setProduceAmounts(updatedProductAmounts);
    }
  };

  return (
    <section className="py-4 container">
      <Snackbar
        open={openSnack}
        autoHideDuration={3000}
        onClose={() => setOpenSnack(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          severity="success"
          sx={{
            width: "100%",
            maxWidth: "600px",
            margin: "0 auto",
            boxShadow: 3,
          }}
        >
          <AlertTitle>Success</AlertTitle>
          This is a success Alert with an encouraging title.
        </Alert>
      </Snackbar>
      {productAmounts.length === 0 ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column", // เรียงตามแนวแกนตั้ง
            alignItems: "center",
            justifyContent: "center",
            height: "100vh",
          }}
        >
          <RemoveShoppingCartIcon
            style={{ transform: "scale(5)", marginBottom: "100px" }}
          />
          <h1
            style={{
              fontSize: "larger",
            }}
          >
            Your Cart is Empty!
          </h1>
          <Link to="/Home">
            <button type="button" className="btn btn-danger">
              RETURN TO HOME
            </button>
          </Link>
        </div>
      ) : (
        <>
          <h5
            style={{
              textAlign: "left",
              marginLeft: "5%",
              marginTop: "1%",
            }}
          >
            Cart({cart.toLocaleString()}) total Item:({productAmounts.length.toLocaleString()})
          </h5>
          <Paper
            sx={{
              Width: "90%",
              marginLeft: "5%",
              marginRight: "5%",
              marginTop: "1%",
            }}
          >
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 300 }} aria-label="customized table">
                <TableHead>
                  <TableRow>
                    <StyledTableCell>No</StyledTableCell>
                    <StyledTableCell align="left">NAME</StyledTableCell>
                    <StyledTableCell align="center">PRICE ($)</StyledTableCell>
                    <StyledTableCell align="center">IN STOCK</StyledTableCell>
                    <StyledTableCell align="center">AMOUNT</StyledTableCell>
                    <StyledTableCell align="center">ACTION</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {productAmounts.map((row, index) => (
                    <StyledTableRow key={index + 1}>
                      <StyledTableCell component="th" scope="row">
                        {index + 1}
                      </StyledTableCell>
                      <StyledTableCell align="left">{row.name}</StyledTableCell>
                      <StyledTableCell align="center">
                      {(row.amount * row.sellPrice).toLocaleString()}
                      </StyledTableCell>
                      <StyledTableCell align="center">{row.inStock.toLocaleString()}</StyledTableCell>
                      <StyledTableCell align="center">
                        <Fab
                          size="small"
                          color="error"
                          aria-label="add"
                          className="mx-3"
                          onClick={() => decrease(index)}
                        >
                          -
                        </Fab>
                        <Input
                          value={row.amount}
                          onChange={(
                            event: React.ChangeEvent<HTMLInputElement>
                          ) => handleAmountChange(event, index)}
                          inputProps={{
                            "aria-label": "amount",
                            style: { textAlign: "center" },
                          }}
                          style={{ width: "60px", margin: "0 10px" }}
                        />

                        <Fab
                          size="small"
                          color="success"
                          aria-label="add"
                          className="mx-3"
                          onClick={() => increase(index)}
                        >
                          +
                        </Fab>
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        <button
                          type="button"
                          className="btn btn-danger"
                          onClick={() => removeItem(index)}
                        >
                          Remove
                        </button>
                      </StyledTableCell>
                    </StyledTableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <Dialog
              open={openDeleteDialog}
              onClose={() => setOpenDeleteDialog(false)}
            >
              <DialogTitle>Confirm Deletion</DialogTitle>
              <DialogContent>
                Are you sure you want to remove this product from the cart.?
              </DialogContent>
              <DialogActions>
                <Button
                  onClick={() => setOpenDeleteDialog(false)}
                  color="error"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  color="primary"
                  onClick={() => confirmItem()}
                >
                  Confirm
                </Button>
              </DialogActions>
            </Dialog>
          </Paper>
          <Card
            sx={{
              maxWidth: "500",
              marginLeft: "50%",
              marginTop: "5%",
            }}
          >
            <h5 className="mt-2 me-4" style={{ textAlign: "right" }}>
              total Items:{" "}
              <span style={{ color: "blue" }}>({productAmounts.length.toLocaleString()})</span>{" "}
              total Price:{" "}
              <span style={{ color: "blue" }}>($ {totalPrice.toLocaleString()})</span>{" "}
              <button
                type="button"
                className="btn btn-primary mx-5"
                onClick={handleClickOpen}
              >
                Check Out
              </button>
              <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="responsive-dialog-title"
                sx={{
                  "& .MuiDialog-paper": {
                    width: "23%", // Adjust this value as needed
                    maxWidth: "none", // Prevents the default max-width
                  },
                }}
              >
                <Box sx={{ bgcolor: "#01579b", width: "100%", height: "50%" }}>
                  <DialogTitle
                    id="responsive-dialog-title"
                    sx={{ color: "white" }}
                  >
                    <ShoppingBagIcon /> {"Buy Products?"}
                  </DialogTitle>
                </Box>
                <DialogContent>
                  Are you sure confirm to buy?
                  <br />
                  Your total price will be :
                  <Typography component="span" sx={{ fontWeight: "bold" }}>
                    $ {totalPrice.toLocaleString()}
                  </Typography>
                </DialogContent>
                <DialogActions>
                  <button className="btn btn-danger mx-2" onClick={handleClose}>
                    Cancel
                  </button>

                  <button
                    className="btn btn-primary mx-2"
                    onClick={handleConfirm}
                  >
                    Confirm
                  </button>
                </DialogActions>
              </Dialog>
            </h5>
            
          </Card>
        </>
      )}
    </section>
  );
}
