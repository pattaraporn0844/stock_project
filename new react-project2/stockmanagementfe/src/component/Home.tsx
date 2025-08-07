import * as React from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  Fab,
} from "@mui/material";
import { useState, useEffect } from "react";
import axios from "axios";
import { useCart } from "react-use-cart";
import TablePagination from "@mui/material/TablePagination";
import { useAppSelector } from "../store/store";
import { useDispatch } from "react-redux";
import { setAmount } from "../store/Amount";
import Input from "@mui/material/Input";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#1a237e",
    color: theme.palette.common.white,
    position: "sticky",
    top: 0,
    zIndex: 1,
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

interface Product {
  name: string;
  sellPrice: number;
  amount: number;
  id: string;
  stockId: string;
  inStock: number;
}

export default function CustomizedTables() {
  const [data, setData] = useState<Product[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedRow, setSelectedRow] = useState<Product | null>(null);
  const [amounts, setAmounts] = useState<number>(1);
  const dispatch = useDispatch();

  useEffect(() => {
    axios
      .get("http://localhost:8000/products/name&price")
      .then((res) => {
        const filteredData = res.data.data.filter(
          (product: Product) => product.inStock > 0
        );
        setData(filteredData);
      })
      .catch((err) => console.log(err.response));
  }, []);
  function increase() {
    if (selectedRow) {
      const maxAmount = selectedRow.inStock;
      setAmounts((prev) => Math.min(prev + 1, maxAmount));
    }
  }

  function decrease() {
    setAmounts((prev) => Math.max(prev - 1, 0));
  }
  const handleClickOpen = (item: Product) => {
    setSelectedRow(item);
    setAmounts(item.amount || 1);
  };

  const handleClose = () => {
    setSelectedRow(null);
    setAmounts(1);
  };

  const handleConfirm = () => {
    if (selectedRow) {
      if (amounts === 0) {
        alert("Please select a quantity before confirming.");
      } else {
        dispatch(
          setAmount({
            name: selectedRow.name,
            amount: amounts,
            productId: selectedRow.id,
            sellPrice: selectedRow.sellPrice,
            stockId: selectedRow.stockId,
            inStock: selectedRow.inStock,
          })
        );
        handleClose();
      }
    }
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value === "" ? 0 : Number(event.target.value);
    if (selectedRow) {
      const maxAmount = selectedRow.inStock;
      setAmounts(Math.min(Math.max(value), maxAmount));
    }
  };

  return (
    <Paper
      sx={{
        maxWidth: "700px",
        marginLeft: "30%",
        marginRight: "5%",
        marginTop: "5%",
      }}
    >
      <TableContainer component={Paper} className="mt-5">
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell >NO</StyledTableCell>
              <StyledTableCell align="left">NAME</StyledTableCell>
              <StyledTableCell align="center">PRICE ($)</StyledTableCell>
              <StyledTableCell align="center">ACTION</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((d, i) => (
                <StyledTableRow key={d.id}>
                  <StyledTableCell component="th" scope="row">
                    {i + 1}
                  </StyledTableCell>
                  <StyledTableCell align="left">{d.name}</StyledTableCell>
                  <StyledTableCell align="center">
                    {d.sellPrice.toLocaleString()}
                  </StyledTableCell>
                  <StyledTableCell
                    align="center"
                    onClick={() => handleClickOpen(d)}
                  >
                    <AddShoppingCartIcon />
                  </StyledTableCell>
                </StyledTableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={Boolean(selectedRow)}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle id="responsive-dialog-title">Product Details</DialogTitle>
        <DialogContent>
          {selectedRow && (
            <div>
              <div>Name: {selectedRow.name}</div>
              <div>Price: {selectedRow.sellPrice.toLocaleString()}</div>
              <div>Instock: {selectedRow.inStock.toLocaleString()}</div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Fab
                  className="mx-1"
                  color="error"
                  onClick={decrease}
                  size="small"
                >
                  -
                </Fab>
                <Input
                  value={amounts}
                  onChange={handleAmountChange}
                  inputProps={{
                    "aria-label": "amount",
                    style: { textAlign: "center" },
                  }}
                  style={{ width: "60px", margin: "0 10px" }}
                />
                <Fab
                  className="mx-1"
                  color="success"
                  onClick={increase}
                  size="small"
                >
                  +
                </Fab>
              </div>
            </div>
          )}
        </DialogContent>
        <DialogActions style={{ justifyContent: "center" }}>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-success "
            onClick={handleConfirm}
          >
            Confirm
          </button>
        </DialogActions>
      </Dialog>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={data.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}
