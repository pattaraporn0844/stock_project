import * as React from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Link } from "react-router-dom"; // Import useNavigate
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { useState, useEffect } from "react";
import axios from "axios";
import TablePagination from "@mui/material/TablePagination";

const BlackEditIcon = styled(EditIcon)({
  color: "black", // กำหนดสีของไอคอนเป็นสีดำ
});
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#1b5e20", // ใช้สีน้ำเงินเข้ม
    //backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: "#e8f5e9", // Custom color for odd rows
  },
  "&:nth-of-type(even)": {
    backgroundColor: theme.palette.common.white, // White color for even rows
  },
  // Hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

// Define interface for the shape of your data
interface Stock {
  name: string;
  cost: number;
  inStock: number;
  id: string;
  productId: string;
}

export default function CustomizedTables() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [data, setData] = useState<Stock[]>([]);
  const [deleteItemId, setDeleteItemId] = React.useState<string>("");
  const [openDeleteDialog, setOpenDeleteDialog] =
    React.useState<boolean>(false);
  const [selectedRow, setSelectedRow] = useState<Stock | null>(null); // เก็บข้อมูลแถวที่ถูกเลือก

  useEffect(() => {
    axios
      .get("http://localhost:8000/stocks/name&cost&instock")
      .then((res) => setData(res.data.data))
      .catch((err) => console.log(err.response));
  }, []);
  const handleDelete = (id: string) => {
    setDeleteItemId(id);
    setOpenDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      const response = await axios.delete(
        `http://localhost:8000/stocks/${deleteItemId}`
      );
      if (response.status === 200) {
        console.log("Stock deleted successfully");
        setData(data.filter((item) => item.id !== deleteItemId));
        setDeleteItemId(""); // เคลียร์ ID ที่ต้องการลบ
      }
    } catch (error) {
      console.error("Error:", error);
    }
    setOpenDeleteDialog(false); // ปิด Dialog หลังจากลบเสร็จสิ้น
  };

  const [open, setOpen] = React.useState(false);

  const handleClose = () => {
    setOpen(false);
  };
  const handleAddAmountDialogOpen = (row: Stock) => {
    setSelectedRow(row);
    setOpen(true);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const quantity = formData.get("number");
    if (typeof quantity === "string" && selectedRow) {
      // ตรวจสอบให้แน่ใจว่า selectedRow มีค่าที่ไม่ใช่ null หรือ undefined
      const createData = {
        quantity: parseInt(quantity), // อัปเดตจำนวนสินค้าในสต็อก
        productId: selectedRow.productId,
        stockId: selectedRow.id,
      };

      try {
        const response = await axios.post(
          `http://localhost:8000/restocks/`,
          createData
        );
        if (response.status === 200) {
          console.log("Stock updated successfully");
          // อัปเดตข้อมูลใน state ด้วยข้อมูลใหม่ที่ได้รับจากการ post
          setData((prevData) =>
            prevData.map((item) =>
              item.id === selectedRow.id ? { ...item, ...createData } : item
            )
          );
          handleClose();
        }
        window.location.reload();
      } catch (error) {
        console.error("Error:", error);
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

  return (
    <>
      <Link to="/Admin/Create">
        <Button
          style={{ marginLeft: "27%", marginTop: "2%" }}
          variant="contained"
          color="success"
          sx={{
            borderColor: "#1b5e20",
            color: "#e8f5e9",
          }}
        >
          Create +
        </Button>
      </Link>

      <Paper
        sx={{
          maxWidth: "700px",
          margin: "auto",
          marginTop: "1%",
        }}
      >
        <TableContainer component={Paper} className="">
          <Table sx={{ minWidth: 700 }} aria-label="customized table">
            <TableHead className="col lg-12">
              <TableRow className="col lg-3">
                <StyledTableCell>NO</StyledTableCell>
                <StyledTableCell align="left">NAME</StyledTableCell>
                <StyledTableCell align="right">COST ($)</StyledTableCell>
                <StyledTableCell align="right">AMOUNT</StyledTableCell>
                <StyledTableCell align="center">ACTION</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((d, i) => (
                  <StyledTableRow key={i}>
                    <StyledTableCell component="th" scope="row">
                      {i + 1}
                    </StyledTableCell>
                    <StyledTableCell align="left">{d.name}</StyledTableCell>
                    <StyledTableCell align="right">
                      {d.cost.toLocaleString()}
                    </StyledTableCell>
                    <StyledTableCell align="right">
                      {d.inStock.toLocaleString()}
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      {/* Pass product id to Pageedit component */}
                      <Link to="/Admin/Edit" state={{ ...d }}>
                        <BlackEditIcon />
                      </Link>

                      <DeleteIcon onClick={() => handleDelete(d.id)} />
                      <AddCircleIcon
                        onClick={() => handleAddAmountDialogOpen(d)}
                      />
                    </StyledTableCell>
                  </StyledTableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Dialog
          open={open}
          onClose={handleClose}
          PaperProps={{
            component: "form",
            onSubmit: handleSubmit, // เรียกใช้ handleSubmit เมื่อฟอร์มถูกส่ง
          }}
        >
          <DialogTitle>Add Amount</DialogTitle>
          <DialogContent>
            <div>
              Please enter the quantity you would like to add to stock.
              <br />
              <br />
              Name: {selectedRow?.name}
              <br />
              Cost: ${selectedRow?.cost.toLocaleString()}
              <br />
              Instock: {selectedRow?.inStock.toLocaleString()}
              <br />
            </div>
            <TextField
              autoFocus
              margin="dense"
              id="name"
              name="number"
              label="Enter the quantity you want to add."
              type="number"
              defaultValue={ ""}
              fullWidth
              variant="standard"
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose} color="error">
              {" "}
              {/* ปิด Dialog หากกดปุ่ม Cancel */}
              Cancel
            </Button>
            <Button onClick={handleClose} type="submit" color="primary">
              {" "}
              {/* ส่งฟอร์มเมื่อกดปุ่ม Save */}
              Save
            </Button>
          </DialogActions>
        </Dialog>
        <Dialog
          open={openDeleteDialog}
          onClose={() => setOpenDeleteDialog(false)}
          PaperProps={{
            component: "form",
            onSubmit: handleDeleteConfirm,
          }}
        >
          <DialogTitle>{/* Confirm Deletion */}</DialogTitle>
          <DialogContent>
            Are you sure you want to delete this Product?
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDeleteDialog(false)} color="error">
              Cancel
            </Button>
            <Button type="submit" color="primary">
              Confirm
            </Button>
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
    </>
  );
}
