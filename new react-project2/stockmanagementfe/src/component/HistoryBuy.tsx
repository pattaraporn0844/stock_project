import * as React from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import axios from "axios";
import { useEffect, useState } from "react";
import { DateSlashFormat } from "../Helper/Date";
import TablePagination from "@mui/material/TablePagination";
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#006064", // ใช้สีน้ำเงินเข้ม
    //backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: "#e0f7fa", // Custom color for odd rows
  },
  "&:nth-of-type(even)": {
    backgroundColor: theme.palette.common.white, // White color for even rows
  },
  // Hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

interface stock {
  restock: any;
  stock: any;
  name: string;
  quantity: number;
  boughtPrice: number;
}

export default function HistoryBuy() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [data, setData] = useState<stock[]>([]);
  useEffect(() => {
    axios
      .get("http://localhost:8000/restocks/")
      .then((res) => {
        const data = res.data.data.sort((a: any, b: any) => {
          if (a.restock.stock.products.date > b.restock.stock.products.date) {
            return -1;
          } else {
            return 1;
          }
        });
        setData(data);
      })
      .catch((err) => console.log(err));
  }, []);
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
    <Paper
      sx={{
        maxWidth: "700px",
        margin: "auto",
        marginTop: "5%",
      }}
    >
      <TableContainer className="mt-5" component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell>No</StyledTableCell>
              <StyledTableCell align="left">NAME</StyledTableCell>
              <StyledTableCell align="right">COST ($)</StyledTableCell>
              <StyledTableCell align="right">AMOUNT</StyledTableCell>
              <StyledTableCell align="center">DATE</StyledTableCell>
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
                  <StyledTableCell align="left">
                    {d.restock.stock.products.name}
                  </StyledTableCell>
                  <StyledTableCell align="right">
                  {d.restock.stock.products.boughtPrice.toLocaleString()}
                  </StyledTableCell>
                  <StyledTableCell align="right">
                    {d.restock.stock.products.quantity.toLocaleString()}
                  </StyledTableCell>
                  <StyledTableCell align="center">
                    {DateSlashFormat(d.restock.stock.products.date)}
                  </StyledTableCell>
                </StyledTableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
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
